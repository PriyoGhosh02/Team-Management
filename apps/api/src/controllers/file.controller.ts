import { NextFunction, Request, Response } from 'express';
import * as fileService from '../services/file.service';
import { verifyAccessToken } from '../utils/crypto';
import { BadRequestError } from '../utils/errors';

export async function listFiles(req: Request, res: Response, next: NextFunction) {
  try {
    const files = await fileService.listAttachments(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role,
      {
        projectId: req.query.projectId as string | undefined,
        taskId: req.query.taskId as string | undefined,
        search: req.query.search as string | undefined,
        mimeGroup: req.query.mimeGroup as string | undefined,
      }
    );
    res.json({ success: true, data: files });
  } catch (err) {
    next(err);
  }
}

export async function uploadFile(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new BadRequestError('File is required');
    }
    const projectId = String(req.body.projectId || '');
    if (!projectId) {
      throw new BadRequestError('projectId is required');
    }

    const attachment = await fileService.uploadAttachment({
      orgId: req.orgContext!.organizationId,
      projectId,
      taskId: req.body.taskId ? String(req.body.taskId) : null,
      commentId: req.body.commentId ? String(req.body.commentId) : null,
      actorId: req.auth!.userId,
      actorUser: req.auth!.user,
      orgRole: req.orgContext!.role,
      file: req.file,
    });

    res.status(201).json({ success: true, data: attachment });
  } catch (err) {
    next(err);
  }
}

export async function downloadFile(req: Request, res: Response, next: NextFunction) {
  try {
    let authenticatedUserId: string | undefined;
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      try {
        authenticatedUserId = verifyAccessToken(authHeader.slice(7).trim()).sub;
      } catch {
        // Fallback to signed URL verification
      }
    }

    const result = await fileService.resolveAuthorizedDownload({
      fileId: String(req.params.fileId),
      authenticatedUserId,
      signedUid: req.query.uid as string | undefined,
      signedExp: req.query.exp as string | undefined,
      signedSig: req.query.sig as string | undefined,
    });

    if (result.redirectUrl) {
      res.redirect(result.redirectUrl);
      return;
    }

    const inline = req.query.inline === '1' &&
      (result.attachment.mimeType.startsWith('image/') ||
        result.attachment.mimeType === 'application/pdf');
    const disposition = inline ? 'inline' : 'attachment';
    const safeName = result.attachment.originalName.replace(/["\r\n]/g, '_');

    res.setHeader('Content-Type', result.attachment.mimeType);
    res.setHeader('Content-Disposition', `${disposition}; filename="${safeName}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.send(result.buffer);
  } catch (err) {
    next(err);
  }
}

export async function deleteFile(req: Request, res: Response, next: NextFunction) {
  try {
    await fileService.deleteAttachment(
      req.orgContext!.organizationId,
      String(req.params.fileId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}
