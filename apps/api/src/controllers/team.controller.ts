import { NextFunction, Request, Response } from 'express';
import * as teamService from '../services/team.service';

export async function listTeams(req: Request, res: Response, next: NextFunction) {
  try {
    const teams = await teamService.listTeams(req.orgContext!.organizationId);
    res.json({ success: true, data: teams });
  } catch (err) {
    next(err);
  }
}

export async function createTeam(req: Request, res: Response, next: NextFunction) {
  try {
    const team = await teamService.createTeam(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.body
    );
    res.status(201).json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
}

export async function getTeam(req: Request, res: Response, next: NextFunction) {
  try {
    const detail = await teamService.getTeamDetail(
      req.orgContext!.organizationId,
      String(req.params.teamId)
    );
    res.json({ success: true, data: detail });
  } catch (err) {
    next(err);
  }
}

export async function updateTeam(req: Request, res: Response, next: NextFunction) {
  try {
    const team = await teamService.updateTeam(
      req.orgContext!.organizationId,
      String(req.params.teamId),
      req.auth!.userId,
      req.body
    );
    res.json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
}

export async function deleteTeam(req: Request, res: Response, next: NextFunction) {
  try {
    await teamService.deleteTeam(
      req.orgContext!.organizationId,
      String(req.params.teamId),
      req.auth!.userId
    );
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}

export async function addMember(req: Request, res: Response, next: NextFunction) {
  try {
    const member = await teamService.addTeamMember(
      req.orgContext!.organizationId,
      String(req.params.teamId),
      req.body
    );
    res.status(201).json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
}

export async function removeMember(req: Request, res: Response, next: NextFunction) {
  try {
    await teamService.removeTeamMember(
      req.orgContext!.organizationId,
      String(req.params.teamId),
      String(req.params.userId)
    );
    res.json({ success: true, data: { removed: true } });
  } catch (err) {
    next(err);
  }
}
