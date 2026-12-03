import mongoose from 'mongoose';
import {
  ActivityLogModel,
  AttachmentModel,
  IActivityLog,
  IAttachment,
  IInvitation,
  ILabel,
  INotification,
  IOrganization,
  IOrganizationMember,
  IProject,
  IProjectMember,
  IRefreshToken,
  ITask,
  ITaskChecklist,
  ITaskComment,
  ITeam,
  ITeamMember,
  IUser,
  InvitationModel,
  LabelModel,
  NotificationModel,
  OrganizationMemberModel,
  OrganizationModel,
  ProjectMemberModel,
  ProjectModel,
  RefreshTokenModel,
  TaskChecklistModel,
  TaskCommentModel,
  TaskModel,
  TeamMemberModel,
  TeamModel,
  UserModel,
} from '../models';
import { withTransaction } from '../config/database';
import {
  ActivityLogRecord,
  AttachmentRecord,
  DatabaseStore,
  InvitationRecord,
  LabelRecord,
  NotificationRecord,
  OrganizationMemberRecord,
  OrganizationRecord,
  ProjectMemberRecord,
  ProjectRecord,
  RefreshTokenRecord,
  TaskChecklistRecord,
  TaskCommentRecord,
  TaskRecord,
  TeamMemberRecord,
  TeamRecord,
  UserRecord,
} from './types';

function toUserRecord(doc: IUser): UserRecord {
  return {
    id: doc._id.toHexString(),
    name: doc.name,
    email: doc.email,
    passwordHash: doc.passwordHash,
    avatarUrl: doc.avatarUrl ?? null,
    avatarStorageKey: doc.avatarStorageKey ?? null,
    jobTitle: doc.jobTitle ?? null,
    bio: doc.bio ?? null,
    platformRole: doc.platformRole,
    isEmailVerified: doc.isEmailVerified,
    emailVerificationTokenHash: doc.emailVerificationTokenHash ?? null,
    emailVerificationExpiresAt: doc.emailVerificationExpiresAt ?? null,
    passwordResetTokenHash: doc.passwordResetTokenHash ?? null,
    passwordResetExpiresAt: doc.passwordResetExpiresAt ?? null,
    notificationPreferences: doc.notificationPreferences,
    lastLoginAt: doc.lastLoginAt ?? null,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toRefreshTokenRecord(doc: IRefreshToken): RefreshTokenRecord {
  return {
    id: doc._id.toHexString(),
    userId: doc.userId.toHexString(),
    familyId: doc.familyId,
    tokenHash: doc.tokenHash,
    expiresAt: doc.expiresAt,
    revokedAt: doc.revokedAt ?? null,
    replacedByHash: doc.replacedByHash ?? null,
    userAgent: doc.userAgent ?? null,
    ipAddress: doc.ipAddress ?? null,
    createdAt: doc.createdAt,
  };
}

function toOrgRecord(doc: IOrganization): OrganizationRecord {
  return {
    id: doc._id.toHexString(),
    name: doc.name,
    slug: doc.slug,
    description: doc.description ?? null,
    logoUrl: doc.logoUrl ?? null,
    logoStorageKey: doc.logoStorageKey ?? null,
    ownerId: doc.ownerId.toHexString(),
    settings: doc.settings,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toOrgMemberRecord(doc: IOrganizationMember): OrganizationMemberRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    userId: doc.userId.toHexString(),
    role: doc.role,
    status: doc.status,
    invitedBy: doc.invitedBy ? doc.invitedBy.toHexString() : null,
    joinedAt: doc.joinedAt,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toInvitationRecord(doc: IInvitation): InvitationRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    email: doc.email,
    role: doc.role,
    projectIds: (doc.projectIds ?? []).map((id) => id.toHexString()),
    tokenHash: doc.tokenHash,
    invitedBy: doc.invitedBy.toHexString(),
    status: doc.status,
    expiresAt: doc.expiresAt,
    acceptedAt: doc.acceptedAt ?? null,
    createdAt: doc.createdAt,
  };
}

function toTeamRecord(doc: ITeam): TeamRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    name: doc.name,
    description: doc.description ?? null,
    color: doc.color,
    leaderId: doc.leaderId ? doc.leaderId.toHexString() : null,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toTeamMemberRecord(doc: ITeamMember): TeamMemberRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    teamId: doc.teamId.toHexString(),
    userId: doc.userId.toHexString(),
    role: doc.role,
    joinedAt: doc.joinedAt,
  };
}

function toProjectRecord(doc: IProject): ProjectRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    name: doc.name,
    key: doc.key,
    description: doc.description ?? null,
    status: doc.status,
    priority: doc.priority,
    startDate: doc.startDate ?? null,
    deadline: doc.deadline ?? null,
    managerId: doc.managerId ? doc.managerId.toHexString() : null,
    teamId: doc.teamId ? doc.teamId.toHexString() : null,
    color: doc.color,
    isPrivate: doc.isPrivate,
    taskCounter: doc.taskCounter,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toProjectMemberRecord(doc: IProjectMember): ProjectMemberRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId.toHexString(),
    userId: doc.userId.toHexString(),
    role: doc.role,
    addedBy: doc.addedBy ? doc.addedBy.toHexString() : null,
    createdAt: doc.createdAt,
  };
}

function toLabelRecord(doc: ILabel): LabelRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId ? doc.projectId.toHexString() : null,
    name: doc.name,
    color: doc.color,
  };
}

function toTaskRecord(doc: ITask): TaskRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId.toHexString(),
    identifier: doc.identifier,
    title: doc.title,
    description: doc.description ?? null,
    status: doc.status,
    priority: doc.priority,
    order: doc.order,
    assigneeId: doc.assigneeId ? doc.assigneeId.toHexString() : null,
    reporterId: doc.reporterId.toHexString(),
    startDate: doc.startDate ?? null,
    dueDate: doc.dueDate ?? null,
    estimatedHours: doc.estimatedHours ?? null,
    labelIds: (doc.labelIds ?? []).map((id) => id.toHexString()),
    completedAt: doc.completedAt ?? null,
    deadlineReminderSentAt: doc.deadlineReminderSentAt ?? null,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toChecklistRecord(doc: ITaskChecklist): TaskChecklistRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId.toHexString(),
    taskId: doc.taskId.toHexString(),
    title: doc.title,
    items: (doc.items ?? []).map((i) => ({
      id: i._id.toHexString(),
      text: i.text,
      completed: i.completed,
      completedAt: i.completedAt ?? null,
      completedBy: i.completedBy ? i.completedBy.toHexString() : null,
      order: i.order,
    })),
    createdAt: doc.createdAt,
  };
}

function toCommentRecord(doc: ITaskComment): TaskCommentRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId.toHexString(),
    taskId: doc.taskId.toHexString(),
    authorId: doc.authorId.toHexString(),
    parentId: doc.parentId ? doc.parentId.toHexString() : null,
    body: doc.body,
    mentions: (doc.mentions ?? []).map((id) => id.toHexString()),
    editedAt: doc.editedAt ?? null,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
  };
}

function toAttachmentRecord(doc: IAttachment): AttachmentRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId.toHexString(),
    taskId: doc.taskId ? doc.taskId.toHexString() : null,
    commentId: doc.commentId ? doc.commentId.toHexString() : null,
    uploadedBy: doc.uploadedBy.toHexString(),
    originalName: doc.originalName,
    mimeType: doc.mimeType,
    sizeBytes: doc.sizeBytes,
    storageProvider: doc.storageProvider,
    storageKey: doc.storageKey,
    url: doc.url ?? null,
    deletedAt: doc.deletedAt ?? null,
    createdAt: doc.createdAt,
  };
}

function toNotificationRecord(doc: INotification): NotificationRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    recipientId: doc.recipientId.toHexString(),
    actorId: doc.actorId ? doc.actorId.toHexString() : null,
    type: doc.type,
    title: doc.title,
    description: doc.description,
    entityType: doc.entityType,
    entityId: doc.entityId,
    actionUrl: doc.actionUrl ?? null,
    isRead: doc.isRead,
    readAt: doc.readAt ?? null,
    createdAt: doc.createdAt,
  };
}

function toActivityRecord(doc: IActivityLog): ActivityLogRecord {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId.toHexString(),
    projectId: doc.projectId ? doc.projectId.toHexString() : null,
    taskId: doc.taskId ? doc.taskId.toHexString() : null,
    teamId: doc.teamId ? doc.teamId.toHexString() : null,
    actorId: doc.actorId ? doc.actorId.toHexString() : null,
    actionType: doc.actionType,
    entityType: doc.entityType,
    entityId: doc.entityId,
    previousValue: doc.previousValue ?? null,
    newValue: doc.newValue ?? null,
    metadata: doc.metadata ?? null,
    createdAt: doc.createdAt,
  };
}

export class MongoDatabaseStore implements DatabaseStore {
  users: DatabaseStore['users'] = {
    async findById(id, includeSensitive = false) {
      if (!mongoose.isValidObjectId(id)) return null;
      const q = UserModel.findOne({ _id: id, deletedAt: null });
      if (includeSensitive) q.select('+passwordHash +avatarStorageKey');
      const doc = await q;
      return doc ? toUserRecord(doc) : null;
    },
    async findByEmail(email, includePassword = false) {
      const q = UserModel.findOne({ email: email.toLowerCase(), deletedAt: null });
      if (includePassword) q.select('+passwordHash');
      const doc = await q;
      return doc ? toUserRecord(doc) : null;
    },
    async findByIds(ids) {
      const valid = ids.filter((id) => mongoose.isValidObjectId(id));
      if (valid.length === 0) return [];
      const docs = await UserModel.find({ _id: { $in: valid }, deletedAt: null });
      return docs.map(toUserRecord);
    },
    async findByVerificationToken(tokenHash) {
      const doc = await UserModel.findOne({
        emailVerificationTokenHash: tokenHash,
        emailVerificationExpiresAt: { $gt: new Date() },
        deletedAt: null,
      });
      return doc ? toUserRecord(doc) : null;
    },
    async findByResetToken(tokenHash) {
      const doc = await UserModel.findOne({
        passwordResetTokenHash: tokenHash,
        passwordResetExpiresAt: { $gt: new Date() },
        deletedAt: null,
      });
      return doc ? toUserRecord(doc) : null;
    },
    async create(data) {
      const doc = await UserModel.create({
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        platformRole: data.platformRole ?? 'user',
        isEmailVerified: data.isEmailVerified ?? false,
        emailVerificationTokenHash: data.emailVerificationTokenHash ?? null,
        emailVerificationExpiresAt: data.emailVerificationExpiresAt ?? null,
        lastLoginAt: data.lastLoginAt ?? null,
      });
      return toUserRecord(doc);
    },
    async updateById(id, patch) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await UserModel.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: patch },
        { new: true }
      );
      return doc ? toUserRecord(doc) : null;
    },
    async countActive() {
      return UserModel.countDocuments({ deletedAt: null });
    },
  };

  refreshTokens: DatabaseStore['refreshTokens'] = {
    async findByHash(tokenHash) {
      const doc = await RefreshTokenModel.findOne({ tokenHash });
      return doc ? toRefreshTokenRecord(doc) : null;
    },
    async create(data) {
      const doc = await RefreshTokenModel.create(data);
      return toRefreshTokenRecord(doc);
    },
    async revokeAndReplace(id, replacedByHash) {
      const updated = await RefreshTokenModel.findOneAndUpdate(
        { _id: id, revokedAt: null },
        { $set: { revokedAt: new Date(), replacedByHash } },
        { new: true }
      );
      return Boolean(updated);
    },
    async revokeFamily(familyId) {
      await RefreshTokenModel.updateMany(
        { familyId, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
    },
    async revokeByHash(tokenHash) {
      await RefreshTokenModel.updateOne(
        { tokenHash, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
    },
    async revokeAllForUser(userId) {
      await RefreshTokenModel.updateMany(
        { userId, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
    },
    async revokeOthersForUser(userId, keepId) {
      await RefreshTokenModel.updateMany(
        { userId, _id: { $ne: keepId }, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
    },
    async listActiveForUser(userId) {
      const docs = await RefreshTokenModel.find({
        userId,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      }).sort({ createdAt: -1 });
      return docs.map(toRefreshTokenRecord);
    },
    async revokeSpecificForUser(userId, sessionId) {
      if (!mongoose.isValidObjectId(sessionId)) return false;
      const res = await RefreshTokenModel.findOneAndUpdate(
        { _id: sessionId, userId, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
      return Boolean(res);
    },
  };

  organizations: DatabaseStore['organizations'] = {
    async findById(id, includeLogoKey = false) {
      if (!mongoose.isValidObjectId(id)) return null;
      const q = OrganizationModel.findOne({ _id: id, deletedAt: null });
      if (includeLogoKey) q.select('+logoStorageKey');
      const doc = await q;
      return doc ? toOrgRecord(doc) : null;
    },
    async existsBySlug(slug) {
      return Boolean(await OrganizationModel.exists({ slug }));
    },
    async listByIds(ids) {
      const valid = ids.filter((id) => mongoose.isValidObjectId(id));
      if (valid.length === 0) return [];
      const docs = await OrganizationModel.find({ _id: { $in: valid }, deletedAt: null }).sort({
        createdAt: 1,
      });
      return docs.map(toOrgRecord);
    },
    async listRecent(limit) {
      const docs = await OrganizationModel.find({ deletedAt: null })
        .sort({ createdAt: -1 })
        .limit(limit);
      return docs.map(toOrgRecord);
    },
    async countActive() {
      return OrganizationModel.countDocuments({ deletedAt: null });
    },
    async createWithOwner(data) {
      return withTransaction(async (session) => {
        const [org] = await OrganizationModel.create(
          [
            {
              name: data.name,
              slug: data.slug,
              description: data.description ?? null,
              ownerId: data.ownerId,
            },
          ],
          { session }
        );
        const [member] = await OrganizationMemberModel.create(
          [
            {
              organizationId: org!._id,
              userId: data.ownerId,
              role: 'org_owner',
              status: 'active',
            },
          ],
          { session }
        );
        return { organization: toOrgRecord(org!), membership: toOrgMemberRecord(member!) };
      });
    },
    async updateById(id, patch) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await OrganizationModel.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: patch },
        { new: true }
      );
      return doc ? toOrgRecord(doc) : null;
    },
  };

  organizationMembers: DatabaseStore['organizationMembers'] = {
    async findByOrgAndUser(orgId, userId) {
      if (!mongoose.isValidObjectId(orgId) || !mongoose.isValidObjectId(userId)) return null;
      const doc = await OrganizationMemberModel.findOne({ organizationId: orgId, userId });
      return doc ? toOrgMemberRecord(doc) : null;
    },
    async findActiveByUser(userId) {
      const docs = await OrganizationMemberModel.find({ userId, status: 'active' });
      return docs.map(toOrgMemberRecord);
    },
    async findByOrg(orgId) {
      const docs = await OrganizationMemberModel.find({ organizationId: orgId }).sort({
        createdAt: 1,
      });
      return docs.map(toOrgMemberRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await OrganizationMemberModel.findOne({ _id: id, organizationId: orgId });
      return doc ? toOrgMemberRecord(doc) : null;
    },
    async countActiveByOrgIds(orgIds) {
      const objIds = orgIds
        .filter((id) => mongoose.isValidObjectId(id))
        .map((id) => new mongoose.Types.ObjectId(id));
      const rows = await OrganizationMemberModel.aggregate<{
        _id: mongoose.Types.ObjectId;
        count: number;
      }>([
        { $match: { organizationId: { $in: objIds }, status: 'active' } },
        { $group: { _id: '$organizationId', count: { $sum: 1 } } },
      ]);
      return new Map(rows.map((r) => [r._id.toHexString(), r.count]));
    },
    async create(data) {
      const doc = await OrganizationMemberModel.create({
        organizationId: data.organizationId,
        userId: data.userId,
        role: data.role,
        status: data.status ?? 'active',
        invitedBy: data.invitedBy ?? null,
      });
      return toOrgMemberRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await OrganizationMemberModel.findByIdAndUpdate(
        id,
        { $set: patch },
        { new: true }
      );
      return doc ? toOrgMemberRecord(doc) : null;
    },
    async deleteById(id) {
      await OrganizationMemberModel.deleteOne({ _id: id });
    },
  };

  invitations: DatabaseStore['invitations'] = {
    async findByOrg(orgId) {
      const docs = await InvitationModel.find({ organizationId: orgId }).sort({ createdAt: -1 });
      return docs.map(toInvitationRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await InvitationModel.findOne({ _id: id, organizationId: orgId });
      return doc ? toInvitationRecord(doc) : null;
    },
    async findByTokenHash(tokenHash) {
      const doc = await InvitationModel.findOne({ tokenHash });
      return doc ? toInvitationRecord(doc) : null;
    },
    async findPendingByOrgAndEmail(orgId, email) {
      const doc = await InvitationModel.findOne({
        organizationId: orgId,
        email: email.toLowerCase(),
        status: 'pending',
      });
      return doc ? toInvitationRecord(doc) : null;
    },
    async create(data) {
      const doc = await InvitationModel.create({
        organizationId: data.organizationId,
        email: data.email.toLowerCase(),
        role: data.role,
        projectIds: data.projectIds,
        tokenHash: data.tokenHash,
        invitedBy: data.invitedBy,
        status: 'pending',
        expiresAt: data.expiresAt,
      });
      return toInvitationRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await InvitationModel.findByIdAndUpdate(
        id,
        { $set: patch },
        { new: true }
      );
      return doc ? toInvitationRecord(doc) : null;
    },
  };

  teams: DatabaseStore['teams'] = {
    async findByOrg(orgId) {
      const docs = await TeamModel.find({ organizationId: orgId, deletedAt: null }).sort({
        name: 1,
      });
      return docs.map(toTeamRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await TeamModel.findOne({ _id: id, organizationId: orgId, deletedAt: null });
      return doc ? toTeamRecord(doc) : null;
    },
    async findByOrgAndName(orgId, name) {
      const doc = await TeamModel.findOne({ organizationId: orgId, name, deletedAt: null });
      return doc ? toTeamRecord(doc) : null;
    },
    async findByIds(ids) {
      const valid = ids.filter((id) => mongoose.isValidObjectId(id));
      if (valid.length === 0) return [];
      const docs = await TeamModel.find({ _id: { $in: valid }, deletedAt: null });
      return docs.map(toTeamRecord);
    },
    async create(data) {
      const doc = await TeamModel.create({
        organizationId: data.organizationId,
        name: data.name,
        description: data.description ?? null,
        color: data.color ?? '#6366f1',
        leaderId: data.leaderId ?? null,
      });
      return toTeamRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await TeamModel.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: patch },
        { new: true }
      );
      return doc ? toTeamRecord(doc) : null;
    },
  };

  teamMembers: DatabaseStore['teamMembers'] = {
    async findByOrg(orgId) {
      const docs = await TeamMemberModel.find({ organizationId: orgId });
      return docs.map(toTeamMemberRecord);
    },
    async findByTeam(teamId) {
      const docs = await TeamMemberModel.find({ teamId }).sort({ role: 1, joinedAt: 1 });
      return docs.map(toTeamMemberRecord);
    },
    async findByUserInOrg(orgId, userId) {
      const docs = await TeamMemberModel.find({ organizationId: orgId, userId });
      return docs.map(toTeamMemberRecord);
    },
    async findByTeamAndUser(teamId, userId) {
      const doc = await TeamMemberModel.findOne({ teamId, userId });
      return doc ? toTeamMemberRecord(doc) : null;
    },
    async upsert(data) {
      const doc = await TeamMemberModel.findOneAndUpdate(
        { teamId: data.teamId, userId: data.userId },
        {
          $set: { role: data.role },
          $setOnInsert: { organizationId: data.organizationId, joinedAt: new Date() },
        },
        { upsert: true, new: true }
      );
      return toTeamMemberRecord(doc!);
    },
    async deleteByTeamAndUser(teamId, userId) {
      const res = await TeamMemberModel.findOneAndDelete({ teamId, userId });
      return Boolean(res);
    },
    async deleteByTeam(teamId) {
      await TeamMemberModel.deleteMany({ teamId });
    },
    async deleteByOrgAndUser(orgId, userId) {
      await TeamMemberModel.deleteMany({ organizationId: orgId, userId });
    },
  };

  projects: DatabaseStore['projects'] = {
    async findByOrg(orgId) {
      const docs = await ProjectModel.find({ organizationId: orgId, deletedAt: null }).sort({
        updatedAt: -1,
      });
      return docs.map(toProjectRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await ProjectModel.findOne({ _id: id, organizationId: orgId, deletedAt: null });
      return doc ? toProjectRecord(doc) : null;
    },
    async findByKey(orgId, key) {
      const doc = await ProjectModel.findOne({
        organizationId: orgId,
        key: key.toUpperCase(),
        deletedAt: null,
      });
      return doc ? toProjectRecord(doc) : null;
    },
    async findByIds(ids) {
      const valid = ids.filter((id) => mongoose.isValidObjectId(id));
      if (valid.length === 0) return [];
      const docs = await ProjectModel.find({ _id: { $in: valid }, deletedAt: null });
      return docs.map(toProjectRecord);
    },
    async countActiveByOrgIds(orgIds) {
      const objIds = orgIds
        .filter((id) => mongoose.isValidObjectId(id))
        .map((id) => new mongoose.Types.ObjectId(id));
      const rows = await ProjectModel.aggregate<{
        _id: mongoose.Types.ObjectId;
        count: number;
      }>([
        { $match: { organizationId: { $in: objIds }, deletedAt: null } },
        { $group: { _id: '$organizationId', count: { $sum: 1 } } },
      ]);
      return new Map(rows.map((r) => [r._id.toHexString(), r.count]));
    },
    async countActiveAll() {
      return ProjectModel.countDocuments({ deletedAt: null });
    },
    async create(data) {
      const doc = await ProjectModel.create({
        organizationId: data.organizationId,
        name: data.name,
        key: data.key.toUpperCase(),
        description: data.description ?? null,
        status: data.status,
        priority: data.priority,
        startDate: data.startDate ?? null,
        deadline: data.deadline ?? null,
        managerId: data.managerId ?? null,
        teamId: data.teamId ?? null,
        color: data.color,
        isPrivate: data.isPrivate,
      });
      return toProjectRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await ProjectModel.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: patch },
        { new: true }
      );
      return doc ? toProjectRecord(doc) : null;
    },
    async clearTeamFromProjects(orgId, teamId) {
      await ProjectModel.updateMany(
        { organizationId: orgId, teamId },
        { $set: { teamId: null } }
      );
    },
    async incrementTaskCounter(id, orgId) {
      const doc = await ProjectModel.findOneAndUpdate(
        { _id: id, organizationId: orgId, deletedAt: null },
        { $inc: { taskCounter: 1 } },
        { new: true }
      );
      return doc ? toProjectRecord(doc) : null;
    },
  };

  projectMembers: DatabaseStore['projectMembers'] = {
    async findByOrg(orgId) {
      const docs = await ProjectMemberModel.find({ organizationId: orgId });
      return docs.map(toProjectMemberRecord);
    },
    async findByProject(projectId) {
      const docs = await ProjectMemberModel.find({ projectId }).sort({ role: 1, createdAt: 1 });
      return docs.map(toProjectMemberRecord);
    },
    async findByProjectAndUser(projectId, userId) {
      const doc = await ProjectMemberModel.findOne({ projectId, userId });
      return doc ? toProjectMemberRecord(doc) : null;
    },
    async findByUserInOrg(orgId, userId) {
      const docs = await ProjectMemberModel.find({ organizationId: orgId, userId });
      return docs.map(toProjectMemberRecord);
    },
    async upsert(data) {
      const doc = await ProjectMemberModel.findOneAndUpdate(
        { projectId: data.projectId, userId: data.userId },
        {
          $set: { role: data.role },
          $setOnInsert: {
            organizationId: data.organizationId,
            addedBy: data.addedBy ?? null,
          },
        },
        { upsert: true, new: true }
      );
      return toProjectMemberRecord(doc!);
    },
    async deleteByProjectAndUser(projectId, userId) {
      const res = await ProjectMemberModel.findOneAndDelete({ projectId, userId });
      return Boolean(res);
    },
    async deleteByOrgAndUser(orgId, userId) {
      await ProjectMemberModel.deleteMany({ organizationId: orgId, userId });
    },
  };

  labels: DatabaseStore['labels'] = {
    async findByOrg(orgId, projectId) {
      const query: Record<string, unknown> = { organizationId: orgId };
      if (projectId && mongoose.isValidObjectId(projectId)) {
        query.$or = [{ projectId }, { projectId: null }];
      }
      const docs = await LabelModel.find(query).sort({ name: 1 });
      return docs.map(toLabelRecord);
    },
    async findByIds(ids) {
      const valid = ids.filter((id) => mongoose.isValidObjectId(id));
      if (valid.length === 0) return [];
      const docs = await LabelModel.find({ _id: { $in: valid } });
      return docs.map(toLabelRecord);
    },
    async create(data) {
      const doc = await LabelModel.create(data);
      return toLabelRecord(doc);
    },
    async updateByIdAndOrg(id, orgId, patch) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await LabelModel.findOneAndUpdate(
        { _id: id, organizationId: orgId },
        { $set: patch },
        { new: true }
      );
      return doc ? toLabelRecord(doc) : null;
    },
    async deleteByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return false;
      const doc = await LabelModel.findOneAndDelete({ _id: id, organizationId: orgId });
      if (doc) {
        await TaskModel.updateMany(
          { organizationId: orgId, labelIds: doc._id },
          { $pull: { labelIds: doc._id } }
        );
      }
      return Boolean(doc);
    },
  };

  tasks: DatabaseStore['tasks'] = {
    async findByOrg(orgId) {
      const docs = await TaskModel.find({ organizationId: orgId, deletedAt: null }).sort({
        order: 1,
        createdAt: 1,
      });
      return docs.map(toTaskRecord);
    },
    async findByProject(projectId, orgId) {
      const docs = await TaskModel.find({
        organizationId: orgId,
        projectId,
        deletedAt: null,
      }).sort({ order: 1, createdAt: 1 });
      return docs.map(toTaskRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await TaskModel.findOne({ _id: id, organizationId: orgId, deletedAt: null });
      return doc ? toTaskRecord(doc) : null;
    },
    async findUpcomingForReminders(now, horizon) {
      const docs = await TaskModel.find({
        deletedAt: null,
        assigneeId: { $ne: null },
        deadlineReminderSentAt: null,
        dueDate: { $gte: now, $lte: horizon },
      }).limit(200);
      return docs.map(toTaskRecord);
    },
    async claimDeadlineReminder(taskId, now) {
      const res = await TaskModel.findOneAndUpdate(
        { _id: taskId, deadlineReminderSentAt: null },
        { $set: { deadlineReminderSentAt: now } }
      );
      return Boolean(res);
    },
    async countActiveAll() {
      return TaskModel.countDocuments({ deletedAt: null });
    },
    async create(data) {
      const doc = await TaskModel.create(data);
      return toTaskRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await TaskModel.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: patch },
        { new: true }
      );
      return doc ? toTaskRecord(doc) : null;
    },
    async softDeleteByProject(projectId, deletedAt) {
      await TaskModel.updateMany(
        { projectId, deletedAt: null },
        { $set: { deletedAt } }
      );
    },
  };

  checklists: DatabaseStore['checklists'] = {
    async findByOrg(orgId) {
      const docs = await TaskChecklistModel.find({ organizationId: orgId });
      return docs.map(toChecklistRecord);
    },
    async findByTask(taskId) {
      const docs = await TaskChecklistModel.find({ taskId }).sort({ createdAt: 1 });
      return docs.map(toChecklistRecord);
    },
    async findByIdAndTask(id, taskId, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await TaskChecklistModel.findOne({ _id: id, taskId, organizationId: orgId });
      return doc ? toChecklistRecord(doc) : null;
    },
    async create(data) {
      const doc = await TaskChecklistModel.create(data);
      return toChecklistRecord(doc);
    },
    async addItem(checklistId, item) {
      const doc = await TaskChecklistModel.findByIdAndUpdate(
        checklistId,
        {
          $push: {
            items: {
              _id: new mongoose.Types.ObjectId(),
              text: item.text,
              completed: false,
              completedAt: null,
              completedBy: null,
              order: item.order,
            },
          },
        },
        { new: true }
      );
      return doc ? toChecklistRecord(doc) : null;
    },
    async updateItem(checklistId, itemId, patch) {
      const cl = await TaskChecklistModel.findById(checklistId);
      if (!cl) return null;
      const item = cl.items.find((i) => i._id.toHexString() === itemId);
      if (!item) return null;
      if (patch.text !== undefined) item.text = patch.text;
      if (patch.completed !== undefined) item.completed = patch.completed;
      if (patch.completedAt !== undefined) item.completedAt = patch.completedAt;
      if (patch.completedBy !== undefined) {
        item.completedBy = patch.completedBy
          ? new mongoose.Types.ObjectId(patch.completedBy)
          : null;
      }
      await cl.save();
      return toChecklistRecord(cl);
    },
    async deleteItem(checklistId, itemId) {
      const cl = await TaskChecklistModel.findById(checklistId);
      if (!cl) return null;
      cl.items = cl.items.filter((i) => i._id.toHexString() !== itemId);
      await cl.save();
      return toChecklistRecord(cl);
    },
  };

  comments: DatabaseStore['comments'] = {
    async findByOrg(orgId) {
      const docs = await TaskCommentModel.find({ organizationId: orgId, deletedAt: null }).sort({
        createdAt: 1,
      });
      return docs.map(toCommentRecord);
    },
    async findByTask(taskId) {
      const docs = await TaskCommentModel.find({ taskId, deletedAt: null }).sort({ createdAt: 1 });
      return docs.map(toCommentRecord);
    },
    async findByIdAndOrg(id, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await TaskCommentModel.findOne({
        _id: id,
        organizationId: orgId,
        deletedAt: null,
      });
      return doc ? toCommentRecord(doc) : null;
    },
    async create(data) {
      const doc = await TaskCommentModel.create(data);
      return toCommentRecord(doc);
    },
    async updateById(id, patch) {
      const doc = await TaskCommentModel.findByIdAndUpdate(
        id,
        { $set: patch },
        { new: true }
      );
      return doc ? toCommentRecord(doc) : null;
    },
  };

  attachments: DatabaseStore['attachments'] = {
    async findByOrg(orgId) {
      const docs = await AttachmentModel.find({ organizationId: orgId, deletedAt: null }).sort({
        createdAt: -1,
      });
      return docs.map(toAttachmentRecord);
    },
    async findById(id) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await AttachmentModel.findOne({ _id: id, deletedAt: null });
      return doc ? toAttachmentRecord(doc) : null;
    },
    async create(data) {
      const doc = await AttachmentModel.create(data);
      return toAttachmentRecord(doc);
    },
    async softDeleteById(id) {
      await AttachmentModel.updateOne({ _id: id }, { $set: { deletedAt: new Date() } });
    },
  };

  notifications: DatabaseStore['notifications'] = {
    async findByRecipientInOrg(orgId, recipientId, unreadOnly = false) {
      const query: Record<string, unknown> = {
        organizationId: orgId,
        recipientId,
      };
      if (unreadOnly) query.isRead = false;
      const docs = await NotificationModel.find(query).sort({ createdAt: -1 }).limit(100);
      return docs.map(toNotificationRecord);
    },
    async countUnread(orgId, recipientId) {
      return NotificationModel.countDocuments({
        organizationId: orgId,
        recipientId,
        isRead: false,
      });
    },
    async create(data) {
      const doc = await NotificationModel.create({ ...data, isRead: false });
      return toNotificationRecord(doc);
    },
    async markRead(id, recipientId, orgId) {
      if (!mongoose.isValidObjectId(id)) return null;
      const doc = await NotificationModel.findOneAndUpdate(
        { _id: id, recipientId, organizationId: orgId },
        { $set: { isRead: true, readAt: new Date() } },
        { new: true }
      );
      return doc ? toNotificationRecord(doc) : null;
    },
    async markAllRead(orgId, recipientId) {
      await NotificationModel.updateMany(
        { organizationId: orgId, recipientId, isRead: false },
        { $set: { isRead: true, readAt: new Date() } }
      );
    },
    async deleteById(id, recipientId, orgId) {
      if (!mongoose.isValidObjectId(id)) return false;
      const res = await NotificationModel.findOneAndDelete({
        _id: id,
        recipientId,
        organizationId: orgId,
      });
      return Boolean(res);
    },
  };

  activityLogs: DatabaseStore['activityLogs'] = {
    async findByOrg(orgId, limit = 100) {
      const docs = await ActivityLogModel.find({ organizationId: orgId })
        .sort({ createdAt: -1 })
        .limit(limit);
      return docs.map(toActivityRecord);
    },
    async create(data) {
      const doc = await ActivityLogModel.create(data);
      return toActivityRecord(doc);
    },
  };
}
