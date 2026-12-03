import { AttachmentDto, OrgRole, hasOrgPermission } from '@strata/shared';
import { env } from '../config/env';
import { getStore, isValidEntityId } from '../repositories';
import { AttachmentRecord, UserRecord } from '../repositories/types';
import { signFileDownloadToken, verifyFileDownloadToken } from '../utils/crypto';
import { BadRequestError, ForbiddenError, NotFoundError } from '../utils/errors';
import { toUserSummary } from '../utils/serializers';
import { assertProjectAccess, getAccessibleProjectIds } from './access.service';
import { recordActivity } from './activity.service';
import { getProviderInstance, storageService } from './storage/storage.service';

export function buildSignedDownloadUrl(
  attachmentId: string,
  viewerUserId: string,
  inline = false
): string {
  const exp = Date.now() + 60 * 60 * 1000; // 1 hour signed URL
  const sig = signFileDownloadToken(attachmentId, viewerUserId, exp);
  const inlineParam = inline ? '&inline=1' : '';
  return `${env.API_URL}/api/files/${attachmentId}/download?uid=${encodeURIComponent(viewerUserId)}&exp=${exp}&sig=${sig}${inlineParam}`;
}

function toAttachmentDto(
  doc: AttachmentRecord,
  uploader: UserRecord,
  viewerUserId: string
): AttachmentDto {
  return {
    id: doc.id,
    organizationId: doc.organizationId,
    projectId: doc.projectId,
    taskId: doc.taskId ?? null,
    commentId: doc.commentId ?? null,
    uploadedBy: toUserSummary(uploader),
    originalName: doc.originalName,
    mimeType: doc.mimeType,
    sizeBytes: doc.sizeBytes,
    storageProvider: doc.storageProvider,
    downloadUrl: buildSignedDownloadUrl(doc.id, viewerUserId, doc.mimeType.startsWith('image/')),
    createdAt: doc.createdAt.toISOString(),
  };
}

export async function uploadAttachment(params: {
  orgId: string;
  projectId: string;
  taskId?: string | null;
  commentId?: string | null;
  actorId: string;
  actorUser: UserRecord;
  orgRole: OrgRole;
  file: Express.Multer.File;
}) {
  await assertProjectAccess({
    organizationId: params.orgId,
    projectId: params.projectId,
    userId: params.actorId,
    orgRole: params.orgRole,
    mode: 'contribute',
  });

  const store = getStore();
  if (params.taskId) {
    const task = await store.tasks.findByIdAndOrg(params.taskId, params.orgId);
    if (!task || task.projectId !== params.projectId) {
      throw new NotFoundError('Task not found in this project');
    }
  }

  if (params.commentId) {
    const comment = await store.comments.findByIdAndOrg(params.commentId, params.orgId);
    if (!comment || comment.projectId !== params.projectId) {
      throw new NotFoundError('Comment not found in this project');
    }
  }

  const uploaded = await storageService.upload({
    buffer: params.file.buffer,
    mimeType: params.file.mimetype,
    originalName: params.file.originalname,
    folder: `attachments/${params.orgId}/${params.projectId}`,
  });

  const attachment = await store.attachments.create({
    organizationId: params.orgId,
    projectId: params.projectId,
    taskId: params.taskId ?? null,
    commentId: params.commentId ?? null,
    uploadedBy: params.actorId,
    originalName: params.file.originalname,
    mimeType: params.file.mimetype,
    sizeBytes: params.file.size,
    storageProvider: uploaded.storageProvider,
    storageKey: uploaded.storageKey,
    url: uploaded.url,
  });

  await recordActivity({
    organizationId: params.orgId,
    projectId: params.projectId,
    taskId: params.taskId ?? null,
    actorId: params.actorId,
    actionType: 'file.uploaded',
    entityType: 'attachment',
    entityId: attachment.id,
    newValue: { originalName: attachment.originalName, sizeBytes: attachment.sizeBytes },
  });

  return toAttachmentDto(attachment, params.actorUser, params.actorId);
}

export async function listAttachments(
  orgId: string,
  userId: string,
  orgRole: OrgRole,
  filters: {
    projectId?: string;
    taskId?: string;
    search?: string;
    mimeGroup?: string;
  }
) {
  let projectIds: string[];
  if (filters.projectId) {
    await assertProjectAccess({
      organizationId: orgId,
      projectId: filters.projectId,
      userId,
      orgRole,
      mode: 'read',
    });
    projectIds = [filters.projectId];
  } else {
    projectIds = await getAccessibleProjectIds(orgId, userId, orgRole);
  }

  if (projectIds.length === 0) return [];

  const projectSet = new Set(projectIds);
  const store = getStore();
  let docs = await store.attachments.findByOrg(orgId);
  docs = docs.filter((d) => projectSet.has(d.projectId));

  if (filters.taskId && isValidEntityId(filters.taskId)) {
    docs = docs.filter((d) => d.taskId === filters.taskId);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    docs = docs.filter((d) => d.originalName.toLowerCase().includes(q));
  }
  if (filters.mimeGroup === 'image') {
    docs = docs.filter((d) => d.mimeType.startsWith('image/'));
  } else if (filters.mimeGroup === 'document') {
    docs = docs.filter((d) => /^application\/(pdf|vnd\.)/.test(d.mimeType));
  } else if (filters.mimeGroup === 'archive') {
    docs = docs.filter((d) => /zip/i.test(d.mimeType));
  }

  docs = docs
    .slice()
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 200);

  const uploaderIds = Array.from(new Set(docs.map((d) => d.uploadedBy)));
  const uploaders = uploaderIds.length ? await store.users.findByIds(uploaderIds) : [];
  const uploaderMap = new Map<string, UserRecord>(uploaders.map((u) => [u.id, u]));

  return docs
    .map((doc) => {
      const uploader = uploaderMap.get(doc.uploadedBy);
      return uploader ? toAttachmentDto(doc, uploader, userId) : null;
    })
    .filter((v): v is AttachmentDto => v !== null);
}

export async function resolveAuthorizedDownload(params: {
  fileId: string;
  authenticatedUserId?: string;
  signedUid?: string;
  signedExp?: string;
  signedSig?: string;
}) {
  if (!isValidEntityId(params.fileId)) {
    throw new NotFoundError('Attachment not found');
  }

  const store = getStore();
  const attachment = await store.attachments.findById(params.fileId);
  if (!attachment) throw new NotFoundError('Attachment not found');

  let viewerUserId = params.authenticatedUserId;

  if (!viewerUserId) {
    if (!params.signedUid || !params.signedExp || !params.signedSig) {
      throw new ForbiddenError('Authentication or valid signed token required');
    }
    const expMs = Number(params.signedExp);
    const valid = verifyFileDownloadToken(
      params.fileId,
      params.signedUid,
      expMs,
      params.signedSig
    );
    if (!valid) {
      throw new ForbiddenError('Download link is invalid or expired');
    }
    viewerUserId = params.signedUid;
  }

  const membership = await store.organizationMembers.findByOrgAndUser(
    attachment.organizationId,
    viewerUserId
  );

  if (!membership || membership.status !== 'active') {
    throw new ForbiddenError('You do not have access to this attachment');
  }

  await assertProjectAccess({
    organizationId: attachment.organizationId,
    projectId: attachment.projectId,
    userId: viewerUserId,
    orgRole: membership.role,
    mode: 'read',
  });

  const provider = getProviderInstance(attachment.storageProvider);
  if (provider.providerName === 'firebase') {
    const signedUrl = provider.getSignedUrl
      ? await provider.getSignedUrl(
          attachment.storageKey,
          attachment.originalName,
          attachment.mimeType.startsWith('image/') || attachment.mimeType === 'application/pdf'
        )
      : null;
    if (signedUrl) {
      return { attachment, buffer: null, redirectUrl: signedUrl };
    }
    if (provider.getLocalStreamBuffer) {
      const buffer = await provider.getLocalStreamBuffer(attachment.storageKey);
      return { attachment, buffer, redirectUrl: null };
    }
  }

  if (provider.providerName === 'local' && provider.getLocalStreamBuffer) {
    const buffer = await provider.getLocalStreamBuffer(attachment.storageKey);
    return { attachment, buffer, redirectUrl: null };
  }

  if (provider.providerName === 's3' && provider.getSignedUrl) {
    const signedUrl = await provider.getSignedUrl(
      attachment.storageKey,
      attachment.originalName,
      attachment.mimeType.startsWith('image/') || attachment.mimeType === 'application/pdf'
    );
    return { attachment, buffer: null, redirectUrl: signedUrl };
  }

  if (attachment.url) {
    return { attachment, buffer: null, redirectUrl: attachment.url };
  }

  throw new BadRequestError('Attachment storage object is unavailable');
}

export async function deleteAttachment(
  orgId: string,
  fileId: string,
  actorId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(fileId)) throw new NotFoundError('Attachment not found');
  const store = getStore();
  const attachment = await store.attachments.findById(fileId);
  if (!attachment || attachment.organizationId !== orgId) {
    throw new NotFoundError('Attachment not found');
  }

  await assertProjectAccess({
    organizationId: orgId,
    projectId: attachment.projectId,
    userId: actorId,
    orgRole,
    mode: 'read',
  });

  const isUploader = attachment.uploadedBy === actorId;
  if (!isUploader && !hasOrgPermission(orgRole, 'file:delete_any')) {
    throw new ForbiddenError('You can only delete files you uploaded');
  }

  await store.attachments.softDeleteById(attachment.id);

  const provider = getProviderInstance(attachment.storageProvider);
  await provider.delete(attachment.storageKey).catch(() => undefined);

  await recordActivity({
    organizationId: orgId,
    projectId: attachment.projectId,
    taskId: attachment.taskId,
    actorId,
    actionType: 'file.deleted',
    entityType: 'attachment',
    entityId: attachment.id,
    previousValue: { originalName: attachment.originalName },
  });
}
