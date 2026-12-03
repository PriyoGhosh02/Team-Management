import {
  CreateCommentInput,
  OrgRole,
  UpdateCommentInput,
  hasOrgPermission,
} from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { UserRecord } from '../repositories/types';
import { emitToProject } from '../sockets';
import { ForbiddenError, NotFoundError } from '../utils/errors';
import { toTaskCommentDto } from '../utils/serializers';
import { assertProjectAccess } from './access.service';
import { recordActivity } from './activity.service';
import { createNotification } from './notification.service';

export async function listTaskComments(
  orgId: string,
  taskId: string,
  userId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId,
    orgRole,
    mode: 'read',
  });

  const comments = await store.comments.findByTask(task.id);
  comments.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const userIds = Array.from(
    new Set(comments.flatMap((c) => [c.authorId, ...c.mentions]))
  );
  const users = userIds.length ? await store.users.findByIds(userIds) : [];
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));

  return comments
    .map((c) => {
      const author = userMap.get(c.authorId);
      if (!author) return null;
      const mentionedUsers = c.mentions
        .map((id) => userMap.get(id))
        .filter((u): u is UserRecord => Boolean(u));
      return toTaskCommentDto(c, author, mentionedUsers);
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);
}

export async function createTaskComment(
  orgId: string,
  taskId: string,
  actorId: string,
  actorUser: UserRecord,
  orgRole: OrgRole,
  input: CreateCommentInput
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId: actorId,
    orgRole,
    mode: 'read', // Guests with explicit project access can comment on shared projects
  });

  let validMentionIds: string[] = [];
  let mentionedUsers: UserRecord[] = [];
  if (input.mentions && input.mentions.length > 0) {
    const orgMembers = await store.organizationMembers.findByOrg(orgId);
    const activeSet = new Set(
      orgMembers.filter((m) => m.status === 'active').map((m) => m.userId)
    );
    const filteredIds = input.mentions.filter((id) => activeSet.has(id));
    if (filteredIds.length > 0) {
      mentionedUsers = await store.users.findByIds(filteredIds);
      validMentionIds = mentionedUsers.map((u) => u.id);
    }
  }

  const comment = await store.comments.create({
    organizationId: orgId,
    projectId: task.projectId,
    taskId: task.id,
    authorId: actorId,
    parentId: input.parentId ?? null,
    body: input.body,
    mentions: validMentionIds,
  });

  await recordActivity({
    organizationId: orgId,
    projectId: task.projectId,
    taskId: task.id,
    actorId,
    actionType: 'comment.added',
    entityType: 'comment',
    entityId: comment.id,
    newValue: { preview: input.body.slice(0, 120) },
  });

  const actionUrl = `/projects/${task.projectId}?task=${task.id}`;
  await Promise.all(
    mentionedUsers.map((mentioned) =>
      createNotification({
        organizationId: orgId,
        recipientId: mentioned.id,
        actorId,
        type: 'comment_mentioned',
        title: `${actorUser.name} mentioned you in ${task.identifier}`,
        description: input.body.slice(0, 160),
        entityType: 'comment',
        entityId: comment.id,
        actionUrl,
      })
    )
  );

  const dto = toTaskCommentDto(comment, actorUser, mentionedUsers);
  emitToProject(task.projectId, 'comment:created', {
    comment: dto,
    taskId: task.id,
    projectId: task.projectId,
  });
  return dto;
}

export async function updateComment(
  orgId: string,
  commentId: string,
  actorId: string,
  actorUser: UserRecord,
  input: UpdateCommentInput
) {
  if (!isValidEntityId(commentId)) throw new NotFoundError('Comment not found');
  const store = getStore();
  const comment = await store.comments.findByIdAndOrg(commentId, orgId);
  if (!comment) throw new NotFoundError('Comment not found');

  if (comment.authorId !== actorId) {
    throw new ForbiddenError('You can only edit your own comments');
  }

  let nextMentions = comment.mentions;
  if (input.mentions) {
    const orgMembers = await store.organizationMembers.findByOrg(orgId);
    const activeSet = new Set(
      orgMembers.filter((m) => m.status === 'active').map((m) => m.userId)
    );
    nextMentions = input.mentions.filter((id) => activeSet.has(id));
  }

  const updated =
    (await store.comments.updateById(comment.id, {
      body: input.body,
      editedAt: new Date(),
      ...(input.mentions ? { mentions: nextMentions } : {}),
    })) ?? comment;

  await recordActivity({
    organizationId: orgId,
    projectId: updated.projectId,
    taskId: updated.taskId,
    actorId,
    actionType: 'comment.updated',
    entityType: 'comment',
    entityId: updated.id,
  });

  const mentionedUsers = updated.mentions.length
    ? await store.users.findByIds(updated.mentions)
    : [];
  return toTaskCommentDto(updated, actorUser, mentionedUsers);
}

export async function deleteComment(
  orgId: string,
  commentId: string,
  actorId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(commentId)) throw new NotFoundError('Comment not found');
  const store = getStore();
  const comment = await store.comments.findByIdAndOrg(commentId, orgId);
  if (!comment) throw new NotFoundError('Comment not found');

  const isAuthor = comment.authorId === actorId;
  if (!isAuthor && !hasOrgPermission(orgRole, 'comment:moderate')) {
    throw new ForbiddenError('You can only delete your own comments');
  }

  await store.comments.updateById(comment.id, { deletedAt: new Date() });

  await recordActivity({
    organizationId: orgId,
    projectId: comment.projectId,
    taskId: comment.taskId,
    actorId,
    actionType: 'comment.deleted',
    entityType: 'comment',
    entityId: comment.id,
  });
}
