'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  KeyRound,
  Mail,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ActivityLogDto,
  InvitationDto,
  ORG_PLAN_TIERS,
  ORG_ROLES,
  ORG_ROLE_LABELS,
  OrganizationDto,
  OrganizationMemberDto,
  OrgPlanTier,
  OrgRole,
  TaskStatusDefinition,
  UserDto,
  canManageTargetRole,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { InviteMemberDialog } from '@/components/modals/invite-member-dialog';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/empty-state';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function SettingsContent() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'profile';

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const setOrganizations = useAuthStore((s) => s.setOrganizations);
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;

  const [inviteOpen, setInviteOpen] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name ?? '',
    jobTitle: user?.jobTitle ?? '',
    bio: user?.bio ?? '',
  });
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name,
        jobTitle: user.jobTitle ?? '',
        bio: user.bio ?? '',
      });
    }
  }, [user]);

  // Password form state
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  // Organization form state
  const [orgForm, setOrgForm] = useState({
    name: activeOrg?.name ?? '',
    description: activeOrg?.description ?? '',
    timezone: activeOrg?.settings.timezone ?? 'UTC',
    billingEmail: activeOrg?.settings.billingEmail ?? '',
    planTier: (activeOrg?.settings.planTier ?? 'pro') as OrgPlanTier,
    allowProjectManagerInvites: activeOrg?.settings.allowProjectManagerInvites ?? true,
  });
  const [statusesDraft, setStatusesDraft] = useState<TaskStatusDefinition[]>(
    activeOrg?.settings.customTaskStatuses ?? []
  );

  useEffect(() => {
    if (activeOrg) {
      setOrgForm({
        name: activeOrg.name,
        description: activeOrg.description ?? '',
        timezone: activeOrg.settings.timezone,
        billingEmail: activeOrg.settings.billingEmail ?? '',
        planTier: activeOrg.settings.planTier,
        allowProjectManagerInvites: activeOrg.settings.allowProjectManagerInvites,
      });
      setStatusesDraft(activeOrg.settings.customTaskStatuses);
    }
  }, [activeOrg]);

  const { data: sessions = [] } = useQuery({
    queryKey: ['auth-sessions'],
    queryFn: async () =>
      (
        await api.get<
          Array<{
            id: string;
            userAgent: string;
            ipAddress: string;
            createdAt: string;
            isCurrent: boolean;
          }>
        >('/api/auth/sessions', { orgId: null })
      ).data,
  });

  const { data: members = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: Boolean(activeOrgId) && hasOrgPermission(myRole, 'member:view'),
  });

  const { data: invitations = [] } = useQuery({
    queryKey: ['invitations', activeOrgId],
    queryFn: async () =>
      (await api.get<InvitationDto[]>(`/api/organizations/${activeOrgId}/invitations`)).data,
    enabled: Boolean(activeOrgId) && hasOrgPermission(myRole, 'member:invite'),
  });

  const { data: auditLogs = [] } = useQuery({
    queryKey: ['audit-logs', activeOrgId],
    queryFn: async () =>
      (await api.get<ActivityLogDto[]>(`/api/organizations/${activeOrgId}/audit-logs`)).data,
    enabled: Boolean(activeOrgId) && hasOrgPermission(myRole, 'org:view_audit'),
  });

  const { data: adminOverview } = useQuery({
    queryKey: ['platform-admin-overview'],
    queryFn: async () =>
      (
        await api.get<{
          totals: {
            totalUsers: number;
            totalOrganizations: number;
            totalProjects: number;
            totalTasks: number;
          };
          organizations: OrganizationDto[];
        }>('/api/admin/overview', { orgId: null })
      ).data,
    enabled: user?.platformRole === 'platform_super_admin',
  });

  const updateProfileMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      api.patch<UserDto>('/api/auth/me', payload, { orgId: null }),
    onSuccess: ({ data }) => {
      setUser(data);
      toast.success('Profile updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const uploadAvatarMutation = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('avatar', file);
      return api.upload<UserDto>('/api/auth/avatar', fd, { orgId: null });
    },
    onSuccess: ({ data }) => {
      setUser(data);
      toast.success('Avatar updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const changePasswordMutation = useMutation({
    mutationFn: () =>
      api.post('/api/auth/change-password', pwForm, { orgId: null }),
    onSuccess: () => {
      setPwForm({ currentPassword: '', newPassword: '' });
      void queryClient.invalidateQueries({ queryKey: ['auth-sessions'] });
      toast.success('Password updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const revokeSessionMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/auth/sessions/${id}`, { orgId: null }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['auth-sessions'] });
      toast.success('Session revoked');
    },
  });

  const updateOrgMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      api.patch<OrganizationDto>(`/api/organizations/${activeOrgId}`, payload),
    onSuccess: ({ data }) => {
      setOrganizations(organizations.map((o) => (o.id === data.id ? data : o)));
      toast.success('Organization updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const uploadLogoMutation = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('logo', file);
      return api.upload<OrganizationDto>(`/api/organizations/${activeOrgId}/logo`, fd);
    },
    onSuccess: ({ data }) => {
      setOrganizations(organizations.map((o) => (o.id === data.id ? { ...o, logoUrl: data.logoUrl } : o)));
      toast.success('Organization logo updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const updateMemberRoleMutation = useMutation({
    mutationFn: ({ memberId, role }: { memberId: string; role: OrgRole }) =>
      api.patch(`/api/organizations/${activeOrgId}/members/${memberId}`, { role }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['org-members', activeOrgId] });
      toast.success('Member role updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const removeMemberMutation = useMutation({
    mutationFn: (memberId: string) =>
      api.delete(`/api/organizations/${activeOrgId}/members/${memberId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['org-members', activeOrgId] });
      toast.success('Member removed');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const resendInviteMutation = useMutation({
    mutationFn: (invId: string) =>
      api.post(`/api/organizations/${activeOrgId}/invitations/${invId}/resend`),
    onSuccess: () => toast.success('Invitation resent'),
    onError: (err: Error) => toast.error(err.message),
  });

  const revokeInviteMutation = useMutation({
    mutationFn: (invId: string) =>
      api.delete(`/api/organizations/${activeOrgId}/invitations/${invId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['invitations', activeOrgId] });
      toast.success('Invitation revoked');
    },
  });

  const addCustomStatus = () => {
    const idx = statusesDraft.length;
    setStatusesDraft((prev) => [
      ...prev,
      {
        key: `stage_${idx + 1}`,
        label: `Stage ${idx + 1}`,
        color: '#8b5cf6',
        category: 'in_progress',
        order: idx,
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, account security, organization preferences, team roles, and workflow."
        breadcrumbs={[{ label: 'Strata' }, { label: 'Settings' }]}
      />

      <Tabs defaultValue={initialTab}>
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security & Sessions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          {hasOrgPermission(myRole, 'member:view') ? (
            <TabsTrigger value="members">Members & Invitations</TabsTrigger>
          ) : null}
          {hasOrgPermission(myRole, 'org:update') ? (
            <TabsTrigger value="organization">Organization</TabsTrigger>
          ) : null}
          {hasOrgPermission(myRole, 'workflow:manage') ? (
            <TabsTrigger value="workflow">Workflow Statuses</TabsTrigger>
          ) : null}
          {hasOrgPermission(myRole, 'org:view_audit') ? (
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          ) : null}
          {user?.platformRole === 'platform_super_admin' ? (
            <TabsTrigger value="platform">Platform Admin</TabsTrigger>
          ) : null}
        </TabsList>

        {/* Profile */}
        <TabsContent value="profile">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
              <CardDescription>Update your avatar and workspace profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <UserAvatar name={user?.name ?? 'User'} src={user?.avatarUrl} size="lg" />
                <div>
                  <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-muted">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadAvatarMutation.isPending ? 'Uploading...' : 'Change Avatar'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadAvatarMutation.mutate(f);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    PNG, JPG, or WebP up to 2 MB.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Full Name</Label>
                  <Input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Job Title</Label>
                  <Input
                    value={profileForm.jobTitle}
                    placeholder="e.g. Senior Engineer"
                    onChange={(e) => setProfileForm((p) => ({ ...p, jobTitle: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Bio</Label>
                <Textarea
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
                />
              </div>

              <Button
                onClick={() =>
                  updateProfileMutation.mutate({
                    name: profileForm.name,
                    jobTitle: profileForm.jobTitle || null,
                    bio: profileForm.bio || null,
                  })
                }
              >
                Save Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Email Verification</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-xs">
              <div>
                <p className="font-medium">{user?.email}</p>
                <p className="text-muted-foreground">
                  {user?.isEmailVerified ? 'Verified' : 'Pending verification'}
                </p>
              </div>
              {!user?.isEmailVerified ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    api
                      .post('/api/auth/resend-verification', {}, { orgId: null })
                      .then(() => toast.success('Verification email sent'))
                  }
                >
                  <Mail className="h-3.5 w-3.5" />
                  Resend Verification
                </Button>
              ) : (
                <Badge variant="success">Verified</Badge>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Updating your password signs out other active sessions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label>Current Password</Label>
                <Input
                  type="password"
                  value={pwForm.currentPassword}
                  onChange={(e) =>
                    setPwForm((p) => ({ ...p, currentPassword: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>New Password</Label>
                <Input
                  type="password"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                />
              </div>
              <Button onClick={() => changePasswordMutation.mutate()}>
                <KeyRound className="h-3.5 w-3.5" />
                Update Password
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Sessions ({sessions.length})</CardTitle>
              <CardDescription>Refresh token families signed in across browsers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3 text-xs"
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-medium">{s.userAgent}</span>
                      {s.isCurrent ? <Badge variant="success">Current</Badge> : null}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      IP: {s.ipAddress} · Started {formatRelativeTime(s.createdAt)}
                    </p>
                  </div>
                  {!s.isCurrent ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => revokeSessionMutation.mutate(s.id)}
                    >
                      Revoke
                    </Button>
                  ) : null}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Preferences */}
        <TabsContent value="notifications">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control which workspace events alert you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {user ? (
                (
                  [
                    ['taskAssigned', 'Task assigned to you'],
                    ['deadlineChanged', 'Task deadline updated'],
                    ['mentioned', 'Mentioned in a comment'],
                    ['statusChanged', 'Task status changes'],
                    ['projectAssigned', 'Project assigned to your team'],
                    ['deadlineApproaching', 'Approaching deadline reminders (24h)'],
                    ['invitation', 'Workspace invitations'],
                    ['emailDigest', 'Email notifications digest'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="flex items-center justify-between text-xs">
                    <span>{label}</span>
                    <Switch
                      checked={user.notificationPreferences[key]}
                      onCheckedChange={(val) =>
                        updateProfileMutation.mutate({
                          notificationPreferences: { [key]: val },
                        })
                      }
                    />
                  </div>
                ))
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Members & Invitations */}
        <TabsContent value="members" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Organization Members ({members.length})</CardTitle>
                <CardDescription>Manage roles and organization membership</CardDescription>
              </div>
              {hasOrgPermission(myRole, 'member:invite') ? (
                <Button size="sm" onClick={() => setInviteOpen(true)}>
                  <UserPlus className="h-3.5 w-3.5" />
                  Invite Member
                </Button>
              ) : null}
            </CardHeader>
            <CardContent className="space-y-2.5">
              {members.map((m) => {
                const canModify =
                  myRole &&
                  m.user.id !== user?.id &&
                  canManageTargetRole(myRole, m.role) &&
                  hasOrgPermission(myRole, 'member:update_role');

                return (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <UserAvatar name={m.user.name} src={m.user.avatarUrl} size="md" />
                      <div>
                        <p className="font-semibold">{m.user.name}</p>
                        <p className="text-[11px] text-muted-foreground">{m.user.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {canModify ? (
                        <Select
                          value={m.role}
                          onValueChange={(role) =>
                            updateMemberRoleMutation.mutate({
                              memberId: m.id,
                              role: role as OrgRole,
                            })
                          }
                        >
                          <SelectTrigger className="h-8 w-44 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ORG_ROLES.filter((r) => r !== 'org_owner').map((r) => (
                              <SelectItem key={r} value={r}>
                                {ORG_ROLE_LABELS[r]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge variant="secondary">{ORG_ROLE_LABELS[m.role]}</Badge>
                      )}

                      {canModify && hasOrgPermission(myRole, 'member:remove') ? (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-destructive"
                          onClick={() => removeMemberMutation.mutate(m.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {hasOrgPermission(myRole, 'member:invite') ? (
            <Card>
              <CardHeader>
                <CardTitle>Invitations ({invitations.length})</CardTitle>
                <CardDescription>Pending and historical email invitations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {invitations.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted-foreground">
                    No invitations sent yet.
                  </p>
                ) : (
                  invitations.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3 text-xs"
                    >
                      <div>
                        <p className="font-medium">{inv.email}</p>
                        <p className="text-[11px] text-muted-foreground">
                          Role: {ORG_ROLE_LABELS[inv.role]} · Status: {inv.status}
                        </p>
                      </div>
                      {inv.status === 'pending' ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => resendInviteMutation.mutate(inv.id)}
                          >
                            <RefreshCw className="h-3 w-3" />
                            Resend
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => revokeInviteMutation.mutate(inv.id)}
                          >
                            Revoke
                          </Button>
                        </div>
                      ) : (
                        <Badge variant="outline" className="capitalize">
                          {inv.status}
                        </Badge>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        {/* Organization Settings */}
        <TabsContent value="organization">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Organization Settings</CardTitle>
              <CardDescription>Branding, workspace permissions, and billing-ready metadata</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <UserAvatar
                  name={activeOrg?.name ?? 'Org'}
                  src={activeOrg?.logoUrl}
                  size="lg"
                />
                <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-muted">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadLogoMutation.isPending ? 'Uploading...' : 'Upload Org Logo'}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadLogoMutation.mutate(f);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <Label>Organization Name</Label>
                <Input
                  value={orgForm.name}
                  onChange={(e) => setOrgForm((o) => ({ ...o, name: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea
                  value={orgForm.description}
                  onChange={(e) => setOrgForm((o) => ({ ...o, description: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Timezone</Label>
                  <Input
                    value={orgForm.timezone}
                    onChange={(e) => setOrgForm((o) => ({ ...o, timezone: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Billing Email</Label>
                  <Input
                    type="email"
                    disabled={!hasOrgPermission(myRole, 'org:billing')}
                    value={orgForm.billingEmail}
                    onChange={(e) => setOrgForm((o) => ({ ...o, billingEmail: e.target.value }))}
                  />
                </div>
              </div>

              {hasOrgPermission(myRole, 'org:billing') ? (
                <div className="space-y-1.5">
                  <Label>Plan Tier (Billing-Ready)</Label>
                  <Select
                    value={orgForm.planTier}
                    onValueChange={(v) =>
                      setOrgForm((o) => ({ ...o, planTier: v as OrgPlanTier }))
                    }
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ORG_PLAN_TIERS.map((tier) => (
                        <SelectItem key={tier} value={tier} className="uppercase">
                          {tier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ) : null}

              <div className="flex items-center justify-between pt-2 text-xs">
                <span>Allow Project Managers to invite Team Members & Guests</span>
                <Switch
                  checked={orgForm.allowProjectManagerInvites}
                  onCheckedChange={(v) =>
                    setOrgForm((o) => ({ ...o, allowProjectManagerInvites: v }))
                  }
                />
              </div>

              <Button
                onClick={() =>
                  updateOrgMutation.mutate({
                    name: orgForm.name,
                    description: orgForm.description || null,
                    settings: {
                      timezone: orgForm.timezone,
                      allowProjectManagerInvites: orgForm.allowProjectManagerInvites,
                      ...(hasOrgPermission(myRole, 'org:billing')
                        ? {
                            billingEmail: orgForm.billingEmail || null,
                            planTier: orgForm.planTier,
                          }
                        : {}),
                    },
                  })
                }
              >
                Save Organization Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workflow Statuses */}
        <TabsContent value="workflow">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Custom Kanban Task Statuses</CardTitle>
              <CardDescription>
                Customize columns displayed on your organization&apos;s Kanban boards
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {statusesDraft.map((st, idx) => (
                <div
                  key={`${st.key}-${idx}`}
                  className="grid grid-cols-12 items-center gap-2 rounded-lg border border-border p-2.5"
                >
                  <input
                    type="color"
                    value={st.color}
                    onChange={(e) =>
                      setStatusesDraft((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, color: e.target.value } : item
                        )
                      )
                    }
                    className="col-span-1 h-8 w-full rounded border border-input"
                  />
                  <Input
                    value={st.label}
                    onChange={(e) =>
                      setStatusesDraft((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    className="col-span-5 h-8 text-xs"
                  />
                  <Input
                    value={st.key}
                    onChange={(e) =>
                      setStatusesDraft((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? {
                                ...item,
                                key: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_'),
                              }
                            : item
                        )
                      )
                    }
                    className="col-span-3 h-8 font-mono text-xs"
                  />
                  <Select
                    value={st.category}
                    onValueChange={(v) =>
                      setStatusesDraft((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, category: v as TaskStatusDefinition['category'] }
                            : item
                        )
                      )
                    }
                  >
                    <SelectTrigger className="col-span-2 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in_progress">Active</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={statusesDraft.length <= 2}
                    onClick={() =>
                      setStatusesDraft((prev) => prev.filter((_, i) => i !== idx))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              ))}

              <div className="flex justify-between pt-2">
                <Button variant="outline" size="sm" onClick={addCustomStatus}>
                  <Plus className="h-3.5 w-3.5" />
                  Add Column
                </Button>
                <Button
                  size="sm"
                  onClick={() =>
                    updateOrgMutation.mutate({
                      settings: {
                        customTaskStatuses: statusesDraft.map((s, order) => ({ ...s, order })),
                      },
                    })
                  }
                >
                  Save Workflow
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Logs */}
        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>Organization Audit & Activity Log</CardTitle>
              <CardDescription>Security, membership, and project events</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <span className="font-semibold">{log.actor?.name ?? 'System'}</span>{' '}
                    <span className="font-mono text-[11px] text-primary">
                      {log.actionType}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {formatRelativeTime(log.createdAt)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Platform Super Admin */}
        {user?.platformRole === 'platform_super_admin' && adminOverview ? (
          <TabsContent value="platform">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Platform Super Admin Overview
                </CardTitle>
                <CardDescription>Global cross-tenant infrastructure counts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-lg border border-border p-3 text-xs">
                    <p className="text-muted-foreground">Users</p>
                    <p className="mt-1 text-xl font-bold">{adminOverview.totals.totalUsers}</p>
                  </div>
                  <div className="rounded-lg border border-border p-3 text-xs">
                    <p className="text-muted-foreground">Organizations</p>
                    <p className="mt-1 text-xl font-bold">
                      {adminOverview.totals.totalOrganizations}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3 text-xs">
                    <p className="text-muted-foreground">Projects</p>
                    <p className="mt-1 text-xl font-bold">{adminOverview.totals.totalProjects}</p>
                  </div>
                  <div className="rounded-lg border border-border p-3 text-xs">
                    <p className="text-muted-foreground">Tasks</p>
                    <p className="mt-1 text-xl font-bold">{adminOverview.totals.totalTasks}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>

      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <SettingsContent />
    </Suspense>
  );
}
