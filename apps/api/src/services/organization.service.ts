import crypto from 'node:crypto';
import {
  AcceptInvitationInput,
  CreateInvitationInput,
  CreateOrganizationInput,
  ORG_ROLE_LABELS,
  OrgRole,
  UpdateOrganizationInput,
  UpdateOrganizationMemberInput,
  canManageTargetRole,
  hasOrgPermission,
} from '@strata/shared';
import { env } from '../config/env';
import { getStore, isValidEntityId } from '../repositories';
import { OrganizationMemberRecord, UserRecord } from '../repositories/types';
import { emitToOrganization } from '../sockets';
import { generateRandomToken, hashPassword, sha256 } from '../utils/crypto';
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from '../utils/errors';
import {
  toInvitationDto,
  toOrganizationDto,
  toOrganizationMemberDto,
  toUserDto,
} from '../utils/serializers';
import { recordActivity } from './activity.service';
import { emailService } from './email.service';
import { createNotification } from './notification.service';
import { getProviderInstance, storageService } from './storage/storage.service';

async function generateUniqueOrgSlug(name: string): Promise<string> {
  const store = getStore();
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'org';
  let slug = base;
  while (await store.organizations.existsBySlug(slug)) {
    slug = `${base}-${crypto.randomBytes(2).toString('hex')}`;
  }
  return slug;
}

export async function listUserOrganizations(userId: string) {
  const store = getStore();
  const memberships = await store.organizationMembers.findActiveByUser(userId);
  if (memberships.length === 0) return [];

  const orgIds = memberships.map((m) => m.organizationId);
  const [orgs, memberCountMap, projectCountMap] = await Promise.all([
    store.organizations.listByIds(orgIds),
    store.organizationMembers.countActiveByOrgIds(orgIds),
    store.projects.countActiveByOrgIds(orgIds),
  ]);

  orgs.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const roleMap = new Map(memberships.map((m) => [m.organizationId, m.role]));

  return orgs.map((org) =>
    toOrganizationDto(org, {
      myRole: roleMap.get(org.id),
      memberCount: memberCountMap.get(org.id) ?? 1,
      projectCount: projectCountMap.get(org.id) ?? 0,
    })
  );
}

export async function createOrganization(userId: string, input: CreateOrganizationInput) {
  const slug = await generateUniqueOrgSlug(input.name);
  const { organization } = await getStore().organizations.createWithOwner({
    name: input.name,
    slug,
    description: input.description ?? null,
    ownerId: userId,
  });

  return toOrganizationDto(organization, {
    myRole: 'org_owner',
    memberCount: 1,
    projectCount: 0,
  });
}

export async function getOrganizationDetails(orgId: string, myRole: OrgRole) {
  const store = getStore();
  const [org, memberCounts, projectCounts] = await Promise.all([
    store.organizations.findById(orgId),
    store.organizationMembers.countActiveByOrgIds([orgId]),
    store.projects.countActiveByOrgIds([orgId]),
  ]);

  if (!org) throw new NotFoundError('Organization not found');
  return toOrganizationDto(org, {
    myRole,
    memberCount: memberCounts.get(orgId) ?? 0,
    projectCount: projectCounts.get(orgId) ?? 0,
  });
}

export async function updateOrganization(
  orgId: string,
  _actorId: string,
  actorRole: OrgRole,
  input: UpdateOrganizationInput
) {
  const store = getStore();
  const org = await store.organizations.findById(orgId);
  if (!org) throw new NotFoundError('Organization not found');

  if (input.settings?.planTier !== undefined || input.settings?.billingEmail !== undefined) {
    if (!hasOrgPermission(actorRole, 'org:billing')) {
      throw new ForbiddenError('Only organization owners can update billing settings');
    }
  }
  if (input.settings?.customTaskStatuses !== undefined) {
    if (!hasOrgPermission(actorRole, 'workflow:manage')) {
      throw new ForbiddenError('Missing workflow management permission');
    }
  }

  const patch: Parameters<typeof store.organizations.updateById>[1] = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.description !== undefined) patch.description = input.description;
  if (input.settings) {
    patch.settings = {
      ...org.settings,
      ...input.settings,
    };
  }

  await store.organizations.updateById(orgId, patch);
  return getOrganizationDetails(orgId, actorRole);
}

export async function uploadOrganizationLogo(orgId: string, file: Express.Multer.File) {
  const store = getStore();
  const org = await store.organizations.findById(orgId, true);
  if (!org) throw new NotFoundError('Organization not found');

  const oldKey = org.logoStorageKey;
  const uploaded = await storageService.upload({
    buffer: file.buffer,
    mimeType: file.mimetype,
    originalName: file.originalname,
    folder: `org-logos/${orgId}`,
  });

  const nextUrl =
    uploaded.url ?? `${env.API_URL}/api/media/logos/${org.id}?v=${Date.now()}`;

  const updated =
    (await store.organizations.updateById(org.id, {
      logoStorageKey: uploaded.storageKey,
      logoUrl: nextUrl,
    })) ?? org;

  if (oldKey) {
    await getProviderInstance(storageService.providerName)
      .delete(oldKey)
      .catch(() => undefined);
  }

  return toOrganizationDto(updated);
}

export async function deleteOrganization(orgId: string) {
  const org = await getStore().organizations.updateById(orgId, { deletedAt: new Date() });
  if (!org) throw new NotFoundError('Organization not found');
}

export async function listOrganizationMembers(orgId: string) {
  const store = getStore();
  const members = await store.organizationMembers.findByOrg(orgId);
  members.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const userIds = Array.from(new Set(members.map((m) => m.userId)));
  const users = userIds.length ? await store.users.findByIds(userIds) : [];
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));

  return members
    .map((m) => {
      const user = userMap.get(m.userId);
      return user ? toOrganizationMemberDto(m, user) : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);
}

export async function updateOrganizationMember(
  orgId: string,
  memberId: string,
  actorId: string,
  actorRole: OrgRole,
  input: UpdateOrganizationMemberInput
) {
  if (!isValidEntityId(memberId)) throw new NotFoundError('Organization member not found');
  const store = getStore();
  const target = await store.organizationMembers.findByIdAndOrg(memberId, orgId);
  if (!target) throw new NotFoundError('Organization member not found');

  if (target.userId === actorId && input.role && input.role !== actorRole) {
    throw new BadRequestError('You cannot change your own organization role');
  }

  if (target.role === 'org_owner') {
    throw new ForbiddenError('Organization owner role cannot be modified here');
  }

  if (!canManageTargetRole(actorRole, target.role)) {
    throw new ForbiddenError('You cannot modify a member with an equal or higher role');
  }

  if (input.role) {
    if (input.role === 'org_owner') {
      throw new ForbiddenError('Cannot promote another user to organization owner directly');
    }
    if (input.role === 'org_admin' && actorRole !== 'org_owner') {
      throw new ForbiddenError('Only organization owners can assign Organization Admin role');
    }
  }

  const prevRole = target.role;
  const updated =
    (await store.organizationMembers.updateById(target.id, {
      ...(input.role ? { role: input.role } : {}),
      ...(input.status ? { status: input.status } : {}),
    })) ?? target;

  if (input.role && input.role !== prevRole) {
    await recordActivity({
      organizationId: orgId,
      actorId,
      actionType: 'member.role_updated',
      entityType: 'organization_member',
      entityId: updated.id,
      previousValue: { role: prevRole },
      newValue: { role: updated.role },
    });
  }

  const user = await store.users.findById(updated.userId);
  if (!user) throw new NotFoundError('User not found');
  return toOrganizationMemberDto(updated, user);
}

export async function removeOrganizationMember(
  orgId: string,
  memberId: string,
  actorId: string,
  actorRole: OrgRole
) {
  if (!isValidEntityId(memberId)) throw new NotFoundError('Organization member not found');
  const store = getStore();
  const target = await store.organizationMembers.findByIdAndOrg(memberId, orgId);
  if (!target) throw new NotFoundError('Organization member not found');
  if (target.role === 'org_owner') {
    throw new ForbiddenError('Organization owner cannot be removed');
  }
  if (target.userId === actorId) {
    throw new BadRequestError('You cannot remove yourself from the organization');
  }
  if (!canManageTargetRole(actorRole, target.role)) {
    throw new ForbiddenError('You do not have permission to remove this member');
  }

  await store.organizationMembers.deleteById(target.id);
  await store.teamMembers.deleteByOrgAndUser(orgId, target.userId);
  await store.projectMembers.deleteByOrgAndUser(orgId, target.userId);
  await recordActivity({
    organizationId: orgId,
    actorId,
    actionType: 'member.removed',
    entityType: 'organization_member',
    entityId: target.id,
    previousValue: { userId: target.userId, role: target.role },
  });
}

export async function listInvitations(orgId: string) {
  const store = getStore();
  const invitations = await store.invitations.findByOrg(orgId);
  invitations.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const inviterIds = Array.from(new Set(invitations.map((i) => i.invitedBy)));
  const inviters = inviterIds.length ? await store.users.findByIds(inviterIds) : [];
  const inviterMap = new Map<string, UserRecord>(inviters.map((u) => [u.id, u]));

  return invitations.map((inv) =>
    toInvitationDto(inv, {
      invitedBy: inviterMap.get(inv.invitedBy) ?? null,
    })
  );
}

export async function createInvitation(
  orgId: string,
  actorId: string,
  actorRole: OrgRole,
  actorUser: UserRecord,
  input: CreateInvitationInput
) {
  const store = getStore();
  const org = await store.organizations.findById(orgId);
  if (!org) throw new NotFoundError('Organization not found');

  if (actorRole === 'project_manager') {
    if (!org.settings.allowProjectManagerInvites) {
      throw new ForbiddenError('Project manager invitations are disabled in organization settings');
    }
    if (input.role !== 'team_member' && input.role !== 'guest') {
      throw new ForbiddenError('Project managers can only invite Team Members or Guests');
    }
  } else if (input.role === 'org_admin' && !hasOrgPermission(actorRole, 'member:invite_admin')) {
    throw new ForbiddenError('Only Organization Owners can invite Organization Admins');
  }

  const email = input.email.toLowerCase();
  const existingUser = await store.users.findByEmail(email);
  if (existingUser) {
    const existingMember = await store.organizationMembers.findByOrgAndUser(orgId, existingUser.id);
    if (existingMember) {
      throw new ConflictError('User is already a member of this organization', 'ALREADY_MEMBER');
    }
  }

  const existingPending = await store.invitations.findPendingByOrgAndEmail(orgId, email);
  if (existingPending) {
    throw new ConflictError(
      'A pending invitation already exists for this email',
      'INVITATION_EXISTS'
    );
  }

  let validProjectIds: string[] = [];
  if (input.projectIds && input.projectIds.length > 0) {
    const requestedIds = input.projectIds.filter((id) => isValidEntityId(id));
    if (requestedIds.length > 0) {
      const validProjects = await store.projects.findByIds(requestedIds);
      validProjectIds = validProjects
        .filter((p) => p.organizationId === orgId)
        .map((p) => p.id);
    }
  }

  const rawToken = generateRandomToken(32);
  const tokenHash = sha256(rawToken);
  const expiresAt = new Date(
    Date.now() + (input.expiresInDays ?? 7) * 24 * 60 * 60 * 1000
  );

  const invitation = await store.invitations.create({
    organizationId: orgId,
    email,
    role: input.role,
    projectIds: validProjectIds,
    tokenHash,
    invitedBy: actorId,
    expiresAt,
  });

  await recordActivity({
    organizationId: orgId,
    actorId,
    actionType: 'member.invited',
    entityType: 'invitation',
    entityId: invitation.id,
    newValue: { email, role: input.role },
  });

  await emailService.sendInvitationEmail({
    to: email,
    organizationName: org.name,
    inviterName: actorUser.name,
    roleLabel: ORG_ROLE_LABELS[input.role],
    token: rawToken,
  });

  if (existingUser) {
    await createNotification({
      organizationId: orgId,
      recipientId: existingUser.id,
      actorId,
      type: 'project_invitation',
      title: `Invited to ${org.name}`,
      description: `${actorUser.name} invited you to join ${org.name} as ${ORG_ROLE_LABELS[input.role]}.`,
      entityType: 'invitation',
      entityId: invitation.id,
      actionUrl: `/invitations/accept?token=${encodeURIComponent(rawToken)}`,
    });
  }

  return {
    invitation: toInvitationDto(invitation, {
      organizationName: org.name,
      invitedBy: actorUser,
    }),
  };
}

export async function resendInvitation(
  orgId: string,
  invitationId: string,
  actorUser: UserRecord
) {
  if (!isValidEntityId(invitationId)) throw new NotFoundError('Invitation not found');
  const store = getStore();
  const [org, invitation] = await Promise.all([
    store.organizations.findById(orgId),
    store.invitations.findByIdAndOrg(invitationId, orgId),
  ]);

  if (!org) throw new NotFoundError('Organization not found');
  if (!invitation) throw new NotFoundError('Invitation not found');
  if (invitation.status !== 'pending') {
    throw new BadRequestError('Only pending invitations can be resent');
  }

  const rawToken = generateRandomToken(32);
  const updated =
    (await store.invitations.updateById(invitation.id, {
      tokenHash: sha256(rawToken),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    })) ?? invitation;

  await emailService.sendInvitationEmail({
    to: updated.email,
    organizationName: org.name,
    inviterName: actorUser.name,
    roleLabel: ORG_ROLE_LABELS[updated.role],
    token: rawToken,
  });

  return toInvitationDto(updated, {
    organizationName: org.name,
    invitedBy: actorUser,
  });
}

export async function revokeInvitation(orgId: string, invitationId: string) {
  if (!isValidEntityId(invitationId)) throw new NotFoundError('Invitation not found');
  const store = getStore();
  const invitation = await store.invitations.findByIdAndOrg(invitationId, orgId);
  if (!invitation) throw new NotFoundError('Invitation not found');
  if (invitation.status !== 'pending') {
    throw new BadRequestError('Only pending invitations can be revoked');
  }

  const updated =
    (await store.invitations.updateById(invitation.id, { status: 'revoked' })) ?? invitation;
  return toInvitationDto(updated);
}

export async function getInvitationPreviewByToken(rawToken: string) {
  const store = getStore();
  const tokenHash = sha256(rawToken);
  const invitation = await store.invitations.findByTokenHash(tokenHash);
  if (!invitation) {
    throw new NotFoundError('Invitation not found');
  }
  if (invitation.status !== 'pending') {
    throw new BadRequestError(`This invitation has already been ${invitation.status}`);
  }
  if (invitation.expiresAt.getTime() < Date.now()) {
    await store.invitations.updateById(invitation.id, { status: 'expired' });
    throw new BadRequestError('This invitation has expired');
  }

  const [org, inviter, existingUser] = await Promise.all([
    store.organizations.findById(invitation.organizationId),
    store.users.findById(invitation.invitedBy),
    store.users.findByEmail(invitation.email),
  ]);
  if (!org) throw new NotFoundError('Organization no longer exists');

  return {
    invitation: toInvitationDto(invitation, {
      organizationName: org.name,
      invitedBy: inviter,
    }),
    accountExists: Boolean(existingUser),
  };
}

export async function acceptInvitation(
  input: AcceptInvitationInput,
  authenticatedUserId?: string
) {
  const store = getStore();
  const tokenHash = sha256(input.token);
  const invitation = await store.invitations.findByTokenHash(tokenHash);
  if (!invitation) {
    throw new NotFoundError('Invitation not found');
  }
  if (invitation.status !== 'pending') {
    throw new BadRequestError(`Invitation is already ${invitation.status}`);
  }
  if (invitation.expiresAt.getTime() < Date.now()) {
    await store.invitations.updateById(invitation.id, { status: 'expired' });
    throw new BadRequestError('Invitation has expired', 'INVITATION_EXPIRED');
  }

  const org = await store.organizations.findById(invitation.organizationId);
  if (!org) throw new NotFoundError('Organization no longer exists');

  let user: UserRecord | null = null;
  if (authenticatedUserId) {
    user = await store.users.findById(authenticatedUserId);
    if (!user) throw new UnauthorizedError();
    if (user.email.toLowerCase() !== invitation.email.toLowerCase()) {
      throw new ForbiddenError(
        'This invitation was sent to a different email address',
        'INVITATION_EMAIL_MISMATCH'
      );
    }
  } else {
    const existing = await store.users.findByEmail(invitation.email.toLowerCase());
    if (existing) {
      throw new UnauthorizedError(
        'An account already exists for this email. Please sign in to accept the invitation.',
        'LOGIN_REQUIRED'
      );
    }
    if (!input.name || !input.password) {
      throw new BadRequestError(
        'Name and password are required to create your account and accept the invitation'
      );
    }
  }

  let resolvedUser = user;
  if (!resolvedUser) {
    const passwordHash = await hashPassword(input.password!);
    resolvedUser = await store.users.create({
      name: input.name!,
      email: invitation.email.toLowerCase(),
      passwordHash,
      isEmailVerified: true,
      lastLoginAt: new Date(),
    });
  }

  const existingMembership = await store.organizationMembers.findByOrgAndUser(
    org.id,
    resolvedUser.id
  );

  let membership: OrganizationMemberRecord =
    existingMembership ??
    (await store.organizationMembers.create({
      organizationId: org.id,
      userId: resolvedUser.id,
      role: invitation.role,
      status: 'active',
      invitedBy: invitation.invitedBy,
    }));

  for (const pid of invitation.projectIds ?? []) {
    const alreadyInProject = await store.projectMembers.findByProjectAndUser(pid, resolvedUser.id);
    if (!alreadyInProject) {
      await store.projectMembers.upsert({
        organizationId: org.id,
        projectId: pid,
        userId: resolvedUser.id,
        role: invitation.role === 'guest' ? 'guest' : 'member',
        addedBy: invitation.invitedBy,
      });
    }
  }

  await store.invitations.updateById(invitation.id, {
    status: 'accepted',
    acceptedAt: new Date(),
  });

  await recordActivity({
    organizationId: org.id,
    actorId: resolvedUser.id,
    actionType: 'member.joined',
    entityType: 'organization_member',
    entityId: membership.id,
    newValue: { role: invitation.role, email: resolvedUser.email },
  });

  const memberDto = toOrganizationMemberDto(membership, resolvedUser);
  emitToOrganization(org.id, 'member:joined', {
    organizationId: org.id,
    member: memberDto,
  });

  return {
    organization: toOrganizationDto(org, { myRole: membership.role }),
    member: memberDto,
    user: toUserDto(resolvedUser),
  };
}
