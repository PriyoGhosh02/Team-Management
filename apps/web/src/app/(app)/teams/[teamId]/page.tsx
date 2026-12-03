'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Trash2, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import {
  ActivityLogDto,
  OrganizationMemberDto,
  ProjectDto,
  TeamDto,
  TeamMemberDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { PROJECT_STATUS_CONFIG, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/empty-state';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function TeamDetailPage() {
  const { teamId } = useParams<{ teamId: string }>();
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole;
  const canManageMembers = hasOrgPermission(myRole, 'team:manage_members');

  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedTeamRole, setSelectedTeamRole] = useState<'member' | 'leader'>('member');

  const { data, isLoading } = useQuery({
    queryKey: ['team-detail', activeOrgId, teamId],
    queryFn: async () =>
      (
        await api.get<{
          team: TeamDto;
          members: TeamMemberDto[];
          projects: ProjectDto[];
          activity: ActivityLogDto[];
        }>(`/api/teams/${teamId}`)
      ).data,
    enabled: Boolean(activeOrgId && teamId),
  });

  const { data: orgMembers = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: Boolean(activeOrgId) && canManageMembers,
  });

  const addMemberMutation = useMutation({
    mutationFn: () =>
      api.post(`/api/teams/${teamId}/members`, {
        userId: selectedUserId,
        role: selectedTeamRole,
      }),
    onSuccess: () => {
      setSelectedUserId('');
      void queryClient.invalidateQueries({ queryKey: ['team-detail', activeOrgId, teamId] });
      void queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Member added to team');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const removeMemberMutation = useMutation({
    mutationFn: (uid: string) => api.delete(`/api/teams/${teamId}/members/${uid}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['team-detail', activeOrgId, teamId] });
      void queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Member removed from team');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (isLoading || !data) {
    return <Skeleton className="h-96 w-full rounded-xl" />;
  }

  const { team, members, projects, activity } = data;

  return (
    <div className="space-y-6">
      <PageHeader
        title={team.name}
        description={team.description || 'Team members, assigned projects, and activity'}
        breadcrumbs={[
          { label: 'WorkSphere', href: '/overview' },
          { label: 'Teams', href: '/teams' },
          { label: team.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Members */}
        <Card>
          <CardHeader>
            <CardTitle>Members ({members.length})</CardTitle>
            <CardDescription>Team leads and contributors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {canManageMembers ? (
              <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
                <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Add organization member..." />
                  </SelectTrigger>
                  <SelectContent>
                    {orgMembers
                      .filter(
                        (om) =>
                          om.role !== 'guest' &&
                          !members.some((tm) => tm.user.id === om.user.id)
                      )
                      .map((om) => (
                        <SelectItem key={om.user.id} value={om.user.id}>
                          {om.user.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Select
                    value={selectedTeamRole}
                    onValueChange={(v) => setSelectedTeamRole(v as 'member' | 'leader')}
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="leader">Leader</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    disabled={!selectedUserId}
                    onClick={() => addMemberMutation.mutate()}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Add
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="space-y-2">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <UserAvatar name={m.user.name} src={m.user.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{m.user.name}</p>
                      <Badge variant={m.role === 'leader' ? 'default' : 'secondary'} className="text-[10px]">
                        {m.role}
                      </Badge>
                    </div>
                  </div>
                  {canManageMembers ? (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive"
                      onClick={() => removeMemberMutation.mutate(m.user.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  ) : null}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Projects & Activity */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Assigned Projects ({projects.length})</CardTitle>
              <CardDescription>Projects owned by this team</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {projects.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  No projects assigned to this team yet.
                </p>
              ) : (
                projects.map((p) => (
                  <Link
                    key={p.id}
                    href={`/projects/${p.id}`}
                    className="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5 text-xs hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="font-mono text-muted-foreground">{p.key}</span>
                      <span className="font-semibold">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{p.progress}%</span>
                      <Badge className={PROJECT_STATUS_CONFIG[p.status].badgeClass}>
                        {PROJECT_STATUS_CONFIG[p.status].label}
                      </Badge>
                    </div>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Team Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {activity.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">No activity recorded.</p>
              ) : (
                activity.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between border-b border-border/60 py-2 text-xs last:border-0"
                  >
                    <div>
                      <span className="font-semibold">{a.actor?.name ?? 'System'}</span>{' '}
                      <span className="text-muted-foreground">{a.actionType.replace('.', ' → ')}</span>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      {formatRelativeTime(a.createdAt)}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
