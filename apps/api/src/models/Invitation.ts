import mongoose, { Document, Schema } from 'mongoose';
import { INVITATION_STATUSES, InvitationStatus, ORG_ROLES, OrgRole } from '@strata/shared';

export interface IInvitation extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  email: string;
  role: OrgRole;
  projectIds: mongoose.Types.ObjectId[];
  tokenHash: string;
  invitedBy: mongoose.Types.ObjectId;
  status: InvitationStatus;
  expiresAt: Date;
  acceptedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const invitationSchema = new Schema<IInvitation>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    role: { type: String, enum: ORG_ROLES, required: true },
    projectIds: [{ type: Schema.Types.ObjectId, ref: 'Project' }],
    tokenHash: { type: String, required: true, select: false },
    invitedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: INVITATION_STATUSES, default: 'pending' },
    expiresAt: { type: Date, required: true },
    acceptedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

invitationSchema.index({ tokenHash: 1 }, { unique: true });
invitationSchema.index(
  { organizationId: 1, email: 1 },
  { unique: true, partialFilterExpression: { status: 'pending' } }
);
invitationSchema.index({ email: 1, status: 1 });

export const InvitationModel = mongoose.model<IInvitation>('Invitation', invitationSchema);
