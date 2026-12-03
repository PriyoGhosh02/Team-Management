import { NextFunction, Request, Response } from 'express';
import * as taskService from '../services/task.service';

export async function listTasks(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await taskService.listTasks(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role,
      {
        projectId: req.query.projectId as string | undefined,
        assigneeId: req.query.assigneeId as string | undefined,
        status: req.query.status as string | undefined,
        priority: req.query.priority as string | undefined,
        teamId: req.query.teamId as string | undefined,
        labelId: req.query.labelId as string | undefined,
        dueBefore: req.query.dueBefore as string | undefined,
        dueAfter: req.query.dueAfter as string | undefined,
        search: req.query.search as string | undefined,
        mine: req.query.mine === 'true',
        sortBy: req.query.sortBy as string | undefined,
        sortOrder: (req.query.sortOrder as 'asc' | 'desc' | undefined) ?? 'asc',
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 100,
      }
    );
    res.json({ success: true, data: result.items, meta: result.meta });
  } catch (err) {
    next(err);
  }
}

export async function createTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await taskService.createTask(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      req.body
    );
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function getTask(req: Request, res: Response, next: NextFunction) {
  try {
    const detail = await taskService.getTaskDetail(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: detail });
  } catch (err) {
    next(err);
  }
}

export async function updateTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await taskService.updateTask(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function reorderTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await taskService.reorderTask(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function deleteTask(req: Request, res: Response, next: NextFunction) {
  try {
    await taskService.deleteTask(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}

export async function createChecklist(req: Request, res: Response, next: NextFunction) {
  try {
    const checklist = await taskService.createChecklist(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.status(201).json({ success: true, data: checklist });
  } catch (err) {
    next(err);
  }
}

export async function addChecklistItem(req: Request, res: Response, next: NextFunction) {
  try {
    const checklist = await taskService.addChecklistItem(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      String(req.params.checklistId),
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.status(201).json({ success: true, data: checklist });
  } catch (err) {
    next(err);
  }
}

export async function updateChecklistItem(req: Request, res: Response, next: NextFunction) {
  try {
    const checklist = await taskService.updateChecklistItem(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      String(req.params.checklistId),
      String(req.params.itemId),
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: checklist });
  } catch (err) {
    next(err);
  }
}

export async function deleteChecklistItem(req: Request, res: Response, next: NextFunction) {
  try {
    const checklist = await taskService.deleteChecklistItem(
      req.orgContext!.organizationId,
      String(req.params.taskId),
      String(req.params.checklistId),
      String(req.params.itemId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: checklist });
  } catch (err) {
    next(err);
  }
}
