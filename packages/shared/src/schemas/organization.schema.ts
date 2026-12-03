import { z } from 'zod';
import { ORG_ROLES } from '../constants/roles';
import { ORG_PLAN_TIERS, TASK_STATUS_CATEGORIES } from '../constants/statuses';

export const taskStatusDefinitionSchema = z.object({
  key: z
    .string()
    .trim()
    .min(2)
    .max(32)
    .regex(/^[a-z0-9_]+$/, 'Status key must use lowercase letters, numbers, and underscores'),
  label: z.string().trim().min(1).max(40),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  category: z.enum(TASK_STATUS_CATEGORIES),
  order: z.number().int().min(0).max(50),
});

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(2, 'Organization name must be at least 2 characters').max(80),
  description: z.string().trim().max(500).optional(),
});

export const updateOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(500).optional().nullable(),
  settings: z
    .object({
      customTaskStatuses: z.array(taskStatusDefinitionSchema).min(2).max(12).optional(),
      allowProjectManagerInvites: z.boolean().optional(),
      timezone: z.string().trim().min(2).max(60).optional(),
      billingEmail: z.string().trim().email().optional().nullable(),
      planTier: z.enum(ORG_PLAN_TIERS).optional(),
    })
    .optional(),
});

export const createInvitationSchema = z.object({
  email: z.string().trim().email('Invalid email address').toLowerCase(),
  role: z.enum(ORG_ROLES).refine((r) => r !== 'org_owner', {
    message: 'Cannot invite directly as organization owner',
  }),
  projectIds: z.array(z.string().min(1)).optional(),
  expiresInDays: z.number().int().min(1).max(30).optional(),
});

export const acceptInvitationSchema = z.object({
  token: z.string().min(10, 'Invalid invitation token'),
  name: z.string().trim().min(2).max(80).optional(),
  password: z
    .string()
    .min(8)
    .max(128)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/)
    .optional(),
});

export const updateOrganizationMemberSchema = z.object({
  role: z.enum(ORG_ROLES).optional(),
  status: z.enum(['active', 'suspended']).optional(),
});

export const createTeamSchema = z.object({
  name: z.string().trim().min(2, 'Team name must be at least 2 characters').max(80),
  description: z.string().trim().max(400).optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  leaderId: z.string().min(1).optional().nullable(),
  memberIds: z.array(z.string().min(1)).optional(),
});

export const updateTeamSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(400).optional().nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  leaderId: z.string().min(1).optional().nullable(),
});

export const addTeamMemberSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(['leader', 'member']).default('member'),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
export type CreateInvitationInput = z.infer<typeof createInvitationSchema>;
export type AcceptInvitationInput = z.infer<typeof acceptInvitationSchema>;
export type UpdateOrganizationMemberInput = z.infer<typeof updateOrganizationMemberSchema>;
export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;
export type AddTeamMemberInput = z.infer<typeof addTeamMemberSchema>;
