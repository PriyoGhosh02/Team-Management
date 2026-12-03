import mongoose, { Document, Schema } from 'mongoose';
import { NotificationPreferencesDto, PLATFORM_ROLES, PlatformRole } from '@strata/shared';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl: string | null;
  avatarStorageKey: string | null;
  jobTitle: string | null;
  bio: string | null;
  platformRole: PlatformRole;
  isEmailVerified: boolean;
  emailVerificationTokenHash: string | null;
  emailVerificationExpiresAt: Date | null;
  passwordResetTokenHash: string | null;
  passwordResetExpiresAt: Date | null;
  notificationPreferences: NotificationPreferencesDto;
  lastLoginAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const notificationPreferencesSchema = new Schema<NotificationPreferencesDto>(
  {
    taskAssigned: { type: Boolean, default: true },
    deadlineChanged: { type: Boolean, default: true },
    mentioned: { type: Boolean, default: true },
    invitation: { type: Boolean, default: true },
    statusChanged: { type: Boolean, default: true },
    projectAssigned: { type: Boolean, default: true },
    deadlineApproaching: { type: Boolean, default: true },
    emailDigest: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    passwordHash: { type: String, required: true, select: false },
    avatarUrl: { type: String, default: null },
    avatarStorageKey: { type: String, default: null, select: false },
    jobTitle: { type: String, default: null, trim: true, maxlength: 80 },
    bio: { type: String, default: null, trim: true, maxlength: 400 },
    platformRole: { type: String, enum: PLATFORM_ROLES, default: 'user' },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationTokenHash: { type: String, default: null, select: false },
    emailVerificationExpiresAt: { type: Date, default: null, select: false },
    passwordResetTokenHash: { type: String, default: null, select: false },
    passwordResetExpiresAt: { type: Date, default: null, select: false },
    notificationPreferences: { type: notificationPreferencesSchema, default: () => ({}) },
    lastLoginAt: { type: Date, default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ emailVerificationTokenHash: 1 }, { sparse: true });
userSchema.index({ passwordResetTokenHash: 1 }, { sparse: true });

export const UserModel = mongoose.model<IUser>('User', userSchema);
