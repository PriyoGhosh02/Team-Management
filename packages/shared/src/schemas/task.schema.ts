import { z } from 'zod';
import { PRIORITIES } from '../constants/statuses';

const optionalTaskDateSchema = z
  .union([
    z.string().datetime({ offset: true }),
    z.string().regex(/^\d{4}-\d{2}-\d{2}/),
    z.literal(''),
  ])
  .optional()
  .nullable()
  .transform((v) => (v === '' ? null : v));

export const createTaskSchema = z.object({
  projectId: z.string().min(1, 'Project is required'),
  title: z.string().trim().min(2, 'Task title must be at least 2 characters').max(180),
  description: z.string().trim().max(5000).optional(),
  status: z.string().trim().min(1).max(40).default('todo'),
  priority: z.enum(PRIORITIES).default('medium'),
  assigneeId: z.string().min(1).optional().nullable(),
  startDate: optionalTaskDateSchema,
  dueDate: optionalTaskDateSchema,
  estimatedHours: z.number().min(0).max(5000).optional().nullable(),
  labelIds: z.array(z.string().min(1)).optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().trim().min(2).max(180).optional(),
  description: z.string().trim().max(5000).optional().nullable(),
  status: z.string().trim().min(1).max(40).optional(),
  priority: z.enum(PRIORITIES).optional(),
  assigneeId: z.string().min(1).optional().nullable(),
  startDate: optionalTaskDateSchema,
  dueDate: optionalTaskDateSchema,
  estimatedHours: z.number().min(0).max(5000).optional().nullable(),
  labelIds: z.array(z.string().min(1)).optional(),
  order: z.number().min(0).optional(),
});

export const reorderTaskSchema = z.object({
  status: z.string().trim().min(1).max(40),
  targetIndex: z.number().int().min(0),
});

export const createChecklistSchema = z.object({
  title: z.string().trim().min(1).max(100).default('Checklist'),
  items: z
    .array(
      z.object({
        text: z.string().trim().min(1).max(240),
        completed: z.boolean().default(false),
      })
    )
    .optional(),
});

export const addChecklistItemSchema = z.object({
  text: z.string().trim().min(1).max(240),
});

export const updateChecklistItemSchema = z.object({
  text: z.string().trim().min(1).max(240).optional(),
  completed: z.boolean().optional(),
});

export const createCommentSchema = z.object({
  body: z.string().trim().min(1, 'Comment cannot be empty').max(4000),
  parentId: z.string().min(1).optional().nullable(),
  mentions: z.array(z.string().min(1)).optional(),
});

export const updateCommentSchema = z.object({
  body: z.string().trim().min(1, 'Comment cannot be empty').max(4000),
  mentions: z.array(z.string().min(1)).optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ReorderTaskInput = z.infer<typeof reorderTaskSchema>;
export type CreateChecklistInput = z.infer<typeof createChecklistSchema>;
export type AddChecklistItemInput = z.infer<typeof addChecklistItemSchema>;
export type UpdateChecklistItemInput = z.infer<typeof updateChecklistItemSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
