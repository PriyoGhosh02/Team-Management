import { NextFunction, Request, Response } from 'express';
import * as commentService from '../services/comment.service';

export async function listTaskComments(req: Request, res: Response, next: NextFunction) {
  try {
    const comments = await commentService.listTaskComments(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: comments });
  } catch (err) {
    next(err);
  }
}

export async function createTaskComment(req: Request, res: Response, next: NextFunction) {
  try {
    const comment = await commentService.createTaskComment(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.auth!.user,
      req.orgContext!.role,
      req.body
    );
    res.status(201).json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
}

export async function updateComment(req: Request, res: Response, next: NextFunction) {
  try {
    const comment = await commentService.updateComment(
      req.orgContext!.organizationId,
      String(req.params.commentId),
      req.auth!.userId,
      req.auth!.user,
      req.body
    );
    res.json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
}

export async function deleteComment(req: Request, res: Response, next: NextFunction) {
  try {
    await commentService.deleteComment(
      req.orgContext!.organizationId,
      String(req.params.commentId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}
