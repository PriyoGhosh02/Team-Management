import mongoose, { Document, Schema } from 'mongoose';
import { PRIORITIES, PROJECT_STATUSES, Priority, ProjectStatus } from '@strata/shared';

export interface IProject extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  name: string;
  key: string;
  description: string | null;
  status: ProjectStatus;
  priority: Priority;
  startDate: Date | null;
  deadline: Date | null;
  managerId: mongoose.Types.ObjectId | null;
  teamId: mongoose.Types.ObjectId | null;
  color: string;
  isPrivate: boolean;
  taskCounter: number;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    key: { type: String, required: true, trim: true, uppercase: true, maxlength: 10 },
    description: { type: String, default: null, trim: true, maxlength: 2000 },
    status: { type: String, enum: PROJECT_STATUSES, default: 'planning' },
    priority: { type: String, enum: PRIORITIES, default: 'medium' },
    startDate: { type: Date, default: null },
    deadline: { type: Date, default: null },
    managerId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    color: { type: String, default: '#4f46e5' },
    isPrivate: { type: Boolean, default: false },
    taskCounter: { type: Number, default: 0 },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

projectSchema.index(
  { organizationId: 1, key: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);
projectSchema.index({ organizationId: 1, status: 1, updatedAt: -1 });
projectSchema.index({ organizationId: 1, teamId: 1 });
projectSchema.index({ name: 'text', description: 'text', key: 'text' });

export const ProjectModel = mongoose.model<IProject>('Project', projectSchema);
