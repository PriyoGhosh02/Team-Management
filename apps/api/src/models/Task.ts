import mongoose, { Document, Schema } from 'mongoose';
import { PRIORITIES, Priority } from '@strata/shared';

export interface ITask extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  identifier: string;
  title: string;
  description: string | null;
  status: string;
  priority: Priority;
  order: number;
  assigneeId: mongoose.Types.ObjectId | null;
  reporterId: mongoose.Types.ObjectId;
  startDate: Date | null;
  dueDate: Date | null;
  estimatedHours: number | null;
  labelIds: mongoose.Types.ObjectId[];
  completedAt: Date | null;
  deadlineReminderSentAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    identifier: { type: String, required: true, trim: true, uppercase: true },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, default: null, trim: true, maxlength: 5000 },
    status: { type: String, required: true, trim: true, default: 'todo' },
    priority: { type: String, enum: PRIORITIES, default: 'medium' },
    order: { type: Number, required: true, default: 0 },
    assigneeId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    reporterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    startDate: { type: Date, default: null },
    dueDate: { type: Date, default: null },
    estimatedHours: { type: Number, default: null, min: 0 },
    labelIds: [{ type: Schema.Types.ObjectId, ref: 'Label' }],
    completedAt: { type: Date, default: null },
    deadlineReminderSentAt: { type: Date, default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

taskSchema.index(
  { organizationId: 1, identifier: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);
taskSchema.index({ projectId: 1, status: 1, order: 1 });
taskSchema.index({ organizationId: 1, assigneeId: 1, dueDate: 1 });
taskSchema.index({ organizationId: 1, dueDate: 1, status: 1 });
taskSchema.index({ title: 'text', description: 'text', identifier: 'text' });

export const TaskModel = mongoose.model<ITask>('Task', taskSchema);
