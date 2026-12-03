import mongoose, { Document, Schema } from 'mongoose';
import { ACTIVITY_ACTION_TYPES, ActivityActionType } from '@strata/shared';

export interface IActivityLog extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId | null;
  taskId: mongoose.Types.ObjectId | null;
  teamId: mongoose.Types.ObjectId | null;
  actorId: mongoose.Types.ObjectId | null;
  actionType: ActivityActionType;
  entityType: string;
  entityId: string;
  previousValue: unknown;
  newValue: unknown;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', default: null },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', default: null },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    actorId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    actionType: { type: String, enum: ACTIVITY_ACTION_TYPES, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true },
    previousValue: { type: Schema.Types.Mixed, default: null },
    newValue: { type: Schema.Types.Mixed, default: null },
    metadata: { type: Schema.Types.Mixed, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

activityLogSchema.index({ organizationId: 1, createdAt: -1 });
activityLogSchema.index({ projectId: 1, createdAt: -1 });
activityLogSchema.index({ taskId: 1, createdAt: -1 });

export const ActivityLogModel = mongoose.model<IActivityLog>('ActivityLog', activityLogSchema);
