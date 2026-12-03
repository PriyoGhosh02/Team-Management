import mongoose, { Document, Schema } from 'mongoose';
import {
  DEFAULT_TASK_STATUSES,
  ORG_PLAN_TIERS,
  OrganizationSettingsDto,
  TASK_STATUS_CATEGORIES,
  TaskStatusDefinition,
} from '@strata/shared';

export interface IOrganization extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  logoStorageKey: string | null;
  ownerId: mongoose.Types.ObjectId;
  settings: OrganizationSettingsDto;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskStatusDefSchema = new Schema<TaskStatusDefinition>(
  {
    key: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    color: { type: String, required: true },
    category: { type: String, enum: TASK_STATUS_CATEGORIES, required: true },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const organizationSettingsSchema = new Schema<OrganizationSettingsDto>(
  {
    customTaskStatuses: {
      type: [taskStatusDefSchema],
      default: () => DEFAULT_TASK_STATUSES,
    },
    allowProjectManagerInvites: { type: Boolean, default: true },
    timezone: { type: String, default: 'UTC' },
    billingEmail: { type: String, default: null },
    planTier: { type: String, enum: ORG_PLAN_TIERS, default: 'pro' },
  },
  { _id: false }
);

const organizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 100 },
    description: { type: String, default: null, trim: true, maxlength: 500 },
    logoUrl: { type: String, default: null },
    logoStorageKey: { type: String, default: null, select: false },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    settings: { type: organizationSettingsSchema, default: () => ({}) },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

organizationSchema.index({ slug: 1 }, { unique: true });
organizationSchema.index({ ownerId: 1 });

export const OrganizationModel = mongoose.model<IOrganization>('Organization', organizationSchema);
