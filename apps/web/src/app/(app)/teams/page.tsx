'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FolderKanban, Plus, Trash2, Users } from 'lucide-react';
import { toast } from 'sonner';
import { TeamDto, hasOrgPermission } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { CreateTeamDialog } from '@/components/modals/create-team-dialog';
import { UserAvatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';

export default function TeamsPage() {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole;
  const [createOpen, setCreateOpen] = useState(false);

  const { data: teams = [], isLoading } = useQuery({
    queryKey: ['teams', activeOrgId],
    queryFn: async () => (await api.get<TeamDto[]>('/api/teams')).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  const deleteMutation = useMutation({
    mutationFn: (teamId: string) => api.delete(`/api/teams/${teamId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (myRole === 'guest') {
    return (
      <EmptyState
        icon={Users}
        title="Teams directory restricted"
        description="Guest accounts only have access to explicitly shared projects."
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teams"
        description="Organize department squads, assign leaders, and connect projects."
        breadcrumbs={[{ label: 'Strata' }, { label: 'Teams' }]}
        actions={
          hasOrgPermission(myRole, 'team:create') ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              Create Team
            </Button>
          ) : null
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : teams.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No teams created yet"
          description="Group members into engineering, design, or operations teams."
          action={
            hasOrgPermission(myRole, 'team:create') ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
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
                      onClick={() => deleteMutation.mutate(team.id)}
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
                  <div className="flex items-center gap-3 text-[11px]">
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

      <CreateTeamDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
