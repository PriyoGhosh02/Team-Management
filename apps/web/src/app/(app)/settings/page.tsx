'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Bell,
  Building2,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  PlugZap,
  Plus,
  RefreshCw,
  Settings2,
  Shield,
  Sliders,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ActivityLogDto,
  InvitationDto,
  ORG_PLAN_TIERS,
  ORG_ROLES,
  ORG_ROLE_LABELS,
  OrgPermission,
  OrgPlanTier,
  OrgRole,
  OrganizationDto,
  OrganizationMemberDto,
  TaskStatusDefinition,
  UserDto,
  canManageTargetRole,
  hasOrgPermission,
} from '@strata/shared';
import { API_BASE_URL, api } from '@/lib/api';
import { cn, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/empty-state';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { InviteMemberDialog } from '@/components/modals/invite-member-dialog';

type SettingsSection =
  | 'general'
  | 'organization'
  | 'members'
  | 'roles'
  | 'notifications'
  | 'security'
  | 'billing'
  | 'integrations'
  | 'personal'
  | 'platform';

const PERMISSION_MATRIX_ROWS: Array<{ label: string; perm: OrgPermission }> = [
  { label: 'Update organization settings', perm: 'org:update' },
  { label: 'Manage billing & plan tier', perm: 'org:billing' },
  { label: 'Invite & manage members', perm: 'member:invite' },
  { label: 'Create & delete teams', perm: 'team:create' },
  { label: 'Create & edit projects', perm: 'project:create' },
  { label: 'Customize Kanban columns', perm: 'workflow:manage' },
  { label: 'Create & update tasks', perm: 'task:create' },
  { label: 'Upload project files', perm: 'file:upload' },
];

function SettingsContent() {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { theme, setTheme } = useTheme();
  const { user, setUser, activeOrgId, organizations, setOrganizations } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;

  const requestedTab = (searchParams.get('tab') as SettingsSection | null) ?? 'general';
  const [section, setSection] = useState<SettingsSection>(requestedTab);
  const [inviteOpen, setInviteOpen] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [defaultHome, setDefaultHome] = useState('overview');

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

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem('worksphere_preferences');
        if (raw) {
          const parsed = JSON.parse(raw) as { defaultLanding?: string };
          if (parsed.defaultLanding) setDefaultHome(parsed.defaultLanding);
        }
      } catch {
        // Ignore parse error
      }
    }
  }, []);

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
      toast.success('Preferences saved');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const changePasswordMutation = useMutation({
    mutationFn: () => api.post('/api/auth/change-password', pwForm, { orgId: null }),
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
      toast.success('Workspace settings saved');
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
      setOrganizations(
        organizations.map((o) => (o.id === data.id ? { ...o, logoUrl: data.logoUrl } : o))
      );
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
        color: '#635BFF',
        category: 'in_progress',
        order: idx,
      },
    ]);
  };

  const navItems: Array<{
    id: SettingsSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    visible?: boolean;
  }> = [
    { id: 'general', label: 'General Settings', icon: Settings2, visible: true },
    { id: 'organization', label: 'Organization Profile', icon: Building2, visible: true },
    { id: 'members', label: 'Members', icon: Users, visible: hasOrgPermission(myRole, 'member:view') },
    { id: 'roles', label: 'Roles & Permissions', icon: Lock, visible: true },
    { id: 'notifications', label: 'Notifications', icon: Bell, visible: true },
    { id: 'security', label: 'Security', icon: Shield, visible: true },
    { id: 'billing', label: 'Billing', icon: CreditCard, visible: true },
    { id: 'integrations', label: 'Integrations', icon: PlugZap, visible: true },
    { id: 'personal', label: 'Personal Preferences', icon: Sliders, visible: true },
    {
      id: 'platform',
      label: 'Platform Admin',
      icon: Shield,
      visible: user?.platformRole === 'platform_super_admin',
    },
  ];

  const canUpdateOrg = hasOrgPermission(myRole, 'org:update');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workspace Settings"
        description="Configure organization defaults, members, RBAC permissions, security, billing, and personal preferences."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Settings' }]}
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link href="/profile">Open User Profile</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_1fr]">
        {/* Section Navigation */}
        <aside className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
          {navItems
            .filter((item) => item.visible)
            .map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={cn(
                    'flex items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-left text-xs font-medium transition-colors',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
        </aside>

        {/* Content Pane */}
        <div className="space-y-6 min-w-0">
          {/* 1. General Settings */}
          {section === 'general' && (
            <div className="space-y-5 max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle>General Workspace Settings</CardTitle>
                  <CardDescription>Timezone, invitation policy, and workspace operational controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Default Timezone</Label>
                    <Input
                      disabled={!canUpdateOrg}
                      value={orgForm.timezone}
                      onChange={(e) => setOrgForm((o) => ({ ...o, timezone: e.target.value }))}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <div>
                      <p className="font-medium text-foreground">Project Manager Invites</p>
                      <p className="text-muted-foreground">
                        Allow Project Managers to invite team members and client guests
                      </p>
                    </div>
                    <Switch
                      disabled={!canUpdateOrg}
                      checked={orgForm.allowProjectManagerInvites}
                      onCheckedChange={(v) =>
                        setOrgForm((o) => ({ ...o, allowProjectManagerInvites: v }))
                      }
                    />
                  </div>
                  {canUpdateOrg ? (
                    <Button
                      onClick={() =>
                        updateOrgMutation.mutate({
                          settings: {
                            timezone: orgForm.timezone,
                            allowProjectManagerInvites: orgForm.allowProjectManagerInvites,
                          },
                        })
                      }
                    >
                      Save General Settings
                    </Button>
                  ) : null}
                </CardContent>
              </Card>

              {hasOrgPermission(myRole, 'workflow:manage') ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Workflow Statuses</CardTitle>
                    <CardDescription>Customize Kanban columns shared across projects</CardDescription>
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
              ) : null}
            </div>
          )}

          {/* 2. Organization Profile */}
          {section === 'organization' && (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Organization Profile</CardTitle>
                <CardDescription>Logo, workspace name, slug, and company summary</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <UserAvatar name={activeOrg?.name ?? 'Org'} src={activeOrg?.logoUrl} size="lg" />
                  {canUpdateOrg ? (
                    <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-muted">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadLogoMutation.isPending ? 'Uploading...' : 'Upload Logo'}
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
                  ) : null}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Organization Name</Label>
                    <Input
                      disabled={!canUpdateOrg}
                      value={orgForm.name}
                      onChange={(e) => setOrgForm((o) => ({ ...o, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Workspace Slug</Label>
                    <Input disabled value={activeOrg?.slug ?? ''} className="font-mono text-xs" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Description</Label>
                  <Textarea
                    disabled={!canUpdateOrg}
                    value={orgForm.description}
                    onChange={(e) => setOrgForm((o) => ({ ...o, description: e.target.value }))}
                  />
                </div>
                {canUpdateOrg ? (
                  <Button
                    onClick={() =>
                      updateOrgMutation.mutate({
                        name: orgForm.name,
                        description: orgForm.description || null,
                      })
                    }
                  >
                    Save Organization Profile
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          )}

          {/* 3. Members & Invitations */}
          {section === 'members' && hasOrgPermission(myRole, 'member:view') && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Members ({members.length})</CardTitle>
                    <CardDescription>Manage collaborator access across projects</CardDescription>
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
                    <CardDescription>Track pending, accepted, or revoked workspace invites</CardDescription>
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
            </div>
          )}

          {/* 4. Roles and Permissions */}
          {section === 'roles' && (
            <Card>
              <CardHeader>
                <CardTitle>Roles & Permissions Matrix</CardTitle>
                <CardDescription>
                  Your current workspace role is{' '}
                  <strong className="text-foreground">
                    {myRole ? ORG_ROLE_LABELS[myRole] : 'Member'}
                  </strong>
                  . Permissions are enforced identically across API routes and UI controls.
                </CardDescription>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Capability</TableHead>
                    {ORG_ROLES.map((role) => (
                      <TableHead key={role} className="text-center">
                        {ORG_ROLE_LABELS[role].replace('Organization ', '')}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PERMISSION_MATRIX_ROWS.map((row) => (
                    <TableRow key={row.perm}>
                      <TableCell className="font-medium">{row.label}</TableCell>
                      {ORG_ROLES.map((role) => {
                        const allowed = hasOrgPermission(role, row.perm);
                        return (
                          <TableCell key={role} className="text-center">
                            {allowed ? (
                              <Check className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <span className="text-muted-foreground/50">—</span>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {/* 5. Notifications */}
          {section === 'notifications' && (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose which project and mention events alert your Inbox</CardDescription>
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
          )}

          {/* 6. Security */}
          {section === 'security' && (
            <div className="space-y-6 max-w-2xl">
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
                  <CardDescription>Updating your password revokes other active sessions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1.5">
                    <Label>Current Password</Label>
                    <div className="relative">
                      <Input
                        type={showCurrentPw ? 'text' : 'password'}
                        className="pr-9"
                        value={pwForm.currentPassword}
                        onChange={(e) =>
                          setPwForm((p) => ({ ...p, currentPassword: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPw((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showCurrentPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>New Password</Label>
                    <div className="relative">
                      <Input
                        type={showNewPw ? 'text' : 'password'}
                        className="pr-9"
                        value={pwForm.newPassword}
                        onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPw((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showNewPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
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
                  <CardDescription>Refresh-token sessions authenticated on your account</CardDescription>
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

              {hasOrgPermission(myRole, 'org:view_audit') ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Workspace Audit Log</CardTitle>
                    <CardDescription>Recent security, role, and project changes</CardDescription>
                  </CardHeader>
                  <CardContent className="divide-y divide-border">
                    {auditLogs.slice(0, 15).map((log) => (
                      <div key={log.id} className="flex items-center justify-between py-2 text-xs">
                        <div>
                          <span className="font-semibold">{log.actor?.name ?? 'System'}</span>{' '}
                          <span className="font-mono text-[11px] text-primary">{log.actionType}</span>
                        </div>
                        <span className="text-[11px] text-muted-foreground">
                          {formatRelativeTime(log.createdAt)}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ) : null}
            </div>
          )}

          {/* 7. Billing */}
          {section === 'billing' && (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Billing & Subscription Plan</CardTitle>
                <CardDescription>Configure billing contact email and organization plan tier</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/30 p-3.5 flex items-center justify-between">
                  <div className="text-xs">
                    <p className="font-semibold text-foreground uppercase">
                      Current Plan: {orgForm.planTier}
                    </p>
                    <p className="text-muted-foreground">
                      Includes multi-project Kanban, calendar views, RBAC, and team file storage.
                    </p>
                  </div>
                  <Badge variant="default" className="uppercase">
                    {orgForm.planTier}
                  </Badge>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Billing Email</Label>
                    <Input
                      type="email"
                      disabled={!hasOrgPermission(myRole, 'org:billing')}
                      value={orgForm.billingEmail}
                      onChange={(e) => setOrgForm((o) => ({ ...o, billingEmail: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Plan Tier</Label>
                    <Select
                      disabled={!hasOrgPermission(myRole, 'org:billing')}
                      value={orgForm.planTier}
                      onValueChange={(v) =>
                        setOrgForm((o) => ({ ...o, planTier: v as OrgPlanTier }))
                      }
                    >
                      <SelectTrigger>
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
                </div>

                {hasOrgPermission(myRole, 'org:billing') ? (
                  <Button
                    onClick={() =>
                      updateOrgMutation.mutate({
                        settings: {
                          billingEmail: orgForm.billingEmail || null,
                          planTier: orgForm.planTier,
                        },
                      })
                    }
                  >
                    Save Billing Settings
                  </Button>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Only the Organization Owner can modify billing settings.
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* 8. Integrations */}
          {section === 'integrations' && (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Connected Platform Services</CardTitle>
                <CardDescription>Active infrastructure & workspace connectors configured for WorkSphere</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                {[
                  {
                    name: 'Google Authentication (Firebase Auth)',
                    detail: 'Federated OAuth sign-in linked with WorkSphere sessions',
                    status: 'Connected',
                  },
                  {
                    name: 'Firebase SQL Connect (PostgreSQL)',
                    detail: 'Primary relational store for organizations, projects, tasks & activity',
                    status: 'Active',
                  },
                  {
                    name: 'Cloud File Attachments',
                    detail: 'Authenticated upload & signed download pipeline per project',
                    status: 'Active',
                  },
                  {
                    name: 'Real-Time Socket.IO Sync',
                    detail: `Connected to ${API_BASE_URL} for instant task & notification updates`,
                    status: 'Enabled',
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="text-[11px] text-muted-foreground">{item.detail}</p>
                    </div>
                    <Badge variant="success">{item.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* 9. Personal Preferences */}
          {section === 'personal' && (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Personal Workspace Preferences</CardTitle>
                <CardDescription>Customize appearance, default start route, and personal profile</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Theme</Label>
                    <Select value={theme ?? 'light'} onValueChange={(v) => setTheme(v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light Theme</SelectItem>
                        <SelectItem value="dark">Dark Theme</SelectItem>
                        <SelectItem value="system">System Default</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Default Home View</Label>
                    <Select
                      value={defaultHome}
                      onValueChange={(v) => {
                        setDefaultHome(v);
                        if (typeof window !== 'undefined') {
                          try {
                            window.localStorage.setItem(
                              'worksphere_preferences',
                              JSON.stringify({ defaultLanding: v })
                            );
                            toast.success('Default home preference saved');
                          } catch {
                            // Ignore storage error
                          }
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="overview">Workspace Overview</SelectItem>
                        <SelectItem value="dashboard">Executive Dashboard</SelectItem>
                        <SelectItem value="my-tasks">My Tasks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="pt-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/profile">Edit Avatar, Bio & Password in Profile →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Optional Platform Admin */}
          {section === 'platform' &&
            user?.platformRole === 'platform_super_admin' &&
            adminOverview && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    Platform Super Admin Overview
                  </CardTitle>
                  <CardDescription>Global cross-tenant metrics</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-4">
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
                </CardContent>
              </Card>
            )}
        </div>
      </div>

      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-lg" />}>
      <SettingsContent />
    </Suspense>
  );
}
