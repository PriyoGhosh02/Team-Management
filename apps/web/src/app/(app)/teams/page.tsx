'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  FolderKanban,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  InvitationDto,
  ORG_ROLES,
  ORG_ROLE_LABELS,
  OrgRole,
  OrganizationMemberDto,
  TeamDto,
  canManageTargetRole,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CreateTeamDialog } from '@/components/modals/create-team-dialog';
import { InviteMemberDialog } from '@/components/modals/invite-member-dialog';

export default function TeamsPage() {
  const queryClient = useQueryClient();
  const { user, activeOrgId, organizations } = useAuthStore();
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole;
  const [createOpen, setCreateOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');

  const { data: teams = [], isLoading } = useQuery({
    queryKey: ['teams', activeOrgId],
    queryFn: async () => (await api.get<TeamDto[]>('/api/teams')).data,
    enabled: Boolean(activeOrgId),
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

  const deleteTeamMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/teams/${id}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const updateRoleMutation = useMutation({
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

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.user.name.toLowerCase().includes(q) ||
        m.user.email.toLowerCase().includes(q) ||
        (m.user.jobTitle ?? '').toLowerCase().includes(q)
    );
  }, [members, memberSearch]);

  const pendingInvites = invitations.filter((i) => i.status === 'pending').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Management"
        description="Manage squads, member directory, role permissions, and workspace invitations."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Teams' }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {hasOrgPermission(myRole, 'member:invite') ? (
              <Button variant="outline" size="sm" onClick={() => setInviteOpen(true)}>
                <UserPlus className="h-3.5 w-3.5" />
                Invite Member
              </Button>
            ) : null}
            {hasOrgPermission(myRole, 'team:create') ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                New Team
              </Button>
            ) : null}
          </div>
        }
      />

      {/* Compact Stats Strip */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Active Teams</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{teams.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Workspace Members</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{members.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Pending Invitations</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{pendingInvites}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="teams" className="w-full">
        <TabsList>
          <TabsTrigger value="teams">Teams ({teams.length})</TabsTrigger>
          {hasOrgPermission(myRole, 'member:view') ? (
            <TabsTrigger value="directory">Member Directory ({members.length})</TabsTrigger>
          ) : null}
          {hasOrgPermission(myRole, 'member:invite') ? (
            <TabsTrigger value="invitations">Invitations ({invitations.length})</TabsTrigger>
          ) : null}
        </TabsList>

        {/* Teams Grid */}
        <TabsContent value="teams">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-36 rounded-lg" />
              ))}
            </div>
          ) : teams.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No teams created yet"
              description="Group engineers, designers, or stakeholders into teams to streamline project ownership."
              action={
                hasOrgPermission(myRole, 'team:create') ? (
                  <Button size="sm" onClick={() => setCreateOpen(true)}>
                    <Plus className="h-3.5 w-3.5" />
                    Create Team
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {teams.map((team) => (
                <Card key={team.id} className="group transition-all hover:border-primary/40">
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/teams/${team.id}`} className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: team.color }}
                          />
                          <h3 className="truncate text-sm font-semibold group-hover:text-primary">
                            {team.name}
                          </h3>
                        </div>
                        <p className="line-clamp-2 text-xs text-muted-foreground">
                          {team.description || 'No description provided'}
                        </p>
                      </Link>
                      {hasOrgPermission(myRole, 'team:delete') ? (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-destructive"
                          onClick={() => deleteTeamMutation.mutate(team.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        {team.leader ? (
                          <>
                            <UserAvatar
                              name={team.leader.name}
                              src={team.leader.avatarUrl}
                              size="xs"
                            />
                            <span>Lead: {team.leader.name}</span>
                          </>
                        ) : (
                          <span>No leader assigned</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3 w-3" /> {team.memberCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FolderKanban className="h-3 w-3" /> {team.projectCount}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Member Directory */}
        {hasOrgPermission(myRole, 'member:view') ? (
          <TabsContent value="directory">
            <Card>
              <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3">
                <div>
                  <CardTitle>Member Directory</CardTitle>
                  <CardDescription>All organization members and assigned RBAC roles</CardDescription>
                </div>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    placeholder="Search members..."
                    className="pl-8 h-8 text-xs"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {filteredMembers.length === 0 ? (
                  <p className="py-6 text-center text-xs text-muted-foreground">
                    No members match your search.
                  </p>
                ) : (
                  filteredMembers.map((m) => {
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
                        <div className="flex items-center gap-3 min-w-0">
                          <UserAvatar name={m.user.name} src={m.user.avatarUrl} size="md" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold truncate text-foreground">{m.user.name}</p>
                              <Badge variant={m.status === 'active' ? 'success' : 'warning'} className="text-[10px]">
                                {m.status}
                              </Badge>
                            </div>
                            <p className="text-[11px] text-muted-foreground truncate">
                              {m.user.email}
                              {m.user.jobTitle ? ` · ${m.user.jobTitle}` : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {canModify ? (
                            <Select
                              value={m.role}
                              onValueChange={(role) =>
                                updateRoleMutation.mutate({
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
                  })
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}

        {/* Invitations */}
        {hasOrgPermission(myRole, 'member:invite') ? (
          <TabsContent value="invitations">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Workspace Invitations</CardTitle>
                  <CardDescription>Pending, accepted, and revoked collaborator invites</CardDescription>
                </div>
                <Button size="sm" onClick={() => setInviteOpen(true)}>
                  <Mail className="h-3.5 w-3.5" />
                  Send Invite
                </Button>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {invitations.length === 0 ? (
                  <EmptyState
                    icon={Mail}
                    title="No invitations sent"
                    description="Invite team members or client guests by email with tailored permissions."
                  />
                ) : (
                  invitations.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-foreground">{inv.email}</p>
                        <p className="text-[11px] text-muted-foreground">
                          Role: {ORG_ROLE_LABELS[inv.role]} · Status:{' '}
                          <span className="capitalize">{inv.status}</span>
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
          </TabsContent>
        ) : null}
      </Tabs>

      <CreateTeamDialog open={createOpen} onOpenChange={setCreateOpen} />
      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}
