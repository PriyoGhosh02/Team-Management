import { z } from 'zod';
import { PRIORITIES, PROJECT_STATUSES } from '../constants/statuses';
import { PROJECT_MEMBER_ROLES } from '../constants/roles';

const optionalDateSchema = z
  .union([
    z.string().datetime({ offset: true }),
    z.string().regex(/^\d{4}-\d{2}-\d{2}/),
    z.literal(''),
  ])
  .optional()
  .nullable()
  .transform((v) => (v === '' ? null : v));

export const createProjectSchema = z.object({
  name: z.string().trim().min(2, 'Project name must be at least 2 characters').max(100),
  key: z
    .string()
    .trim()
    .toUpperCase()
    .min(2, 'Project key must be 2-10 characters')
    .max(10)
    .regex(/^[A-Z][A-Z0-9]{1,9}$/, 'Key must start with a letter and use A-Z or 0-9'),
  description: z.string().trim().max(2000).optional(),
  status: z.enum(PROJECT_STATUSES).default('planning'),
  priority: z.enum(PRIORITIES).default('medium'),
  startDate: optionalDateSchema,
  deadline: optionalDateSchema,
  managerId: z.string().min(1).optional().nullable(),
  teamId: z.string().min(1).optional().nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  isPrivate: z.boolean().default(false),
  memberIds: z.array(z.string().min(1)).optional(),
});

export const updateProjectSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().max(2000).optional().nullable(),
  status: z.enum(PROJECT_STATUSES).optional(),
  priority: z.enum(PRIORITIES).optional(),
  startDate: optionalDateSchema,
  deadline: optionalDateSchema,
  managerId: z.string().min(1).optional().nullable(),
  teamId: z.string().min(1).optional().nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  isPrivate: z.boolean().optional(),
});

export const addProjectMemberSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(PROJECT_MEMBER_ROLES).default('member'),
});

export const createLabelSchema = z.object({
  name: z.string().trim().min(1).max(32),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  projectId: z.string().min(1).optional().nullable(),
});

export const updateLabelSchema = z.object({
  name: z.string().trim().min(1).max(32).optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type AddProjectMemberInput = z.infer<typeof addProjectMemberSchema>;
export type CreateLabelInput = z.infer<typeof createLabelSchema>;
export type UpdateLabelInput = z.infer<typeof updateLabelSchema>;
