import mongoose, { Document, Schema } from 'mongoose';
import { TEAM_MEMBER_ROLES, TeamMemberRole } from '@strata/shared';

export interface ITeamMember extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  teamId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  role: TeamMemberRole;
  joinedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const teamMemberSchema = new Schema<ITeamMember>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: TEAM_MEMBER_ROLES, default: 'member' },
    joinedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

teamMemberSchema.index({ teamId: 1, userId: 1 }, { unique: true });
teamMemberSchema.index({ organizationId: 1, userId: 1 });

export const TeamMemberModel = mongoose.model<ITeamMember>('TeamMember', teamMemberSchema);
