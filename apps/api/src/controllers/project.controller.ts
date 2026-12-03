import { NextFunction, Request, Response } from 'express';
import * as projectService from '../services/project.service';

export async function listProjects(req: Request, res: Response, next: NextFunction) {
  try {
    const projects = await projectService.listProjects(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role,
      {
        status: req.query.status as string | undefined,
        priority: req.query.priority as string | undefined,
        search: req.query.search as string | undefined,
        teamId: req.query.teamId as string | undefined,
      }
    );
    res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
}

export async function createProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await projectService.createProject(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.auth!.user.name,
      req.body
    );
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}

export async function getProject(req: Request, res: Response, next: NextFunction) {
  try {
    const detail = await projectService.getProjectDetail(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: detail });
  } catch (err) {
    next(err);
  }
}

export async function updateProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await projectService.updateProject(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}

export async function archiveProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await projectService.updateProject(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      { status: 'archived' }
    );
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}

export async function restoreProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await projectService.updateProject(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.auth!.user.name,
      req.orgContext!.role,
      { status: 'in_progress' }
    );
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}

export async function deleteProject(req: Request, res: Response, next: NextFunction) {
  try {
    await projectService.deleteProject(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}

export async function addMember(req: Request, res: Response, next: NextFunction) {
  try {
    const member = await projectService.addProjectMember(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.status(201).json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
}

export async function removeMember(req: Request, res: Response, next: NextFunction) {
  try {
    await projectService.removeProjectMember(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.orgContext!.role,
      String(req.params.userId)
    );
    res.json({ success: true, data: { removed: true } });
  } catch (err) {
    next(err);
  }
}

export async function getActivity(req: Request, res: Response, next: NextFunction) {
  try {
    const logs = await projectService.getProjectActivity(
      req.orgContext!.organizationId,
      String(req.params.projectId),
      req.auth!.userId,
      req.orgContext!.role,
      Number(req.query.limit || 50)
    );
    res.json({ success: true, data: logs });
  } catch (err) {
    next(err);
  }
}

export async function listLabels(req: Request, res: Response, next: NextFunction) {
  try {
    const labels = await projectService.listLabels(
      req.orgContext!.organizationId,
      req.query.projectId as string | undefined
    );
    res.json({ success: true, data: labels });
  } catch (err) {
    next(err);
  }
}

export async function createLabel(req: Request, res: Response, next: NextFunction) {
  try {
    const label = await projectService.createLabel(req.orgContext!.organizationId, req.body);
    res.status(201).json({ success: true, data: label });
  } catch (err) {
    next(err);
  }
}

export async function updateLabel(req: Request, res: Response, next: NextFunction) {
  try {
    const label = await projectService.updateLabel(
      req.orgContext!.organizationId,
      String(req.params.labelId),
      req.body
    );
    res.json({ success: true, data: label });
  } catch (err) {
    next(err);
  }
}

export async function deleteLabel(req: Request, res: Response, next: NextFunction) {
  try {
    await projectService.deleteLabel(
      req.orgContext!.organizationId,
      String(req.params.labelId)
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}
