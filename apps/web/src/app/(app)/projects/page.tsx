'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Archive,
  FolderKanban,
  LayoutGrid,
  List,
  Lock,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  PRIORITIES,
  PROJECT_STATUSES,
  ProjectDto,
  TeamDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, PROJECT_STATUS_CONFIG, cn, formatDueDate } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';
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
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const { activeOrgId, organizations } = useAuthStore();
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole;

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all_active');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [teamFilter, setTeamFilter] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);

  const { data: teams = [] } = useQuery({
    queryKey: ['teams', activeOrgId],
    queryFn: async () => (await api.get<TeamDto[]>('/api/teams')).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects', activeOrgId, statusFilter, priorityFilter, teamFilter, search],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter === 'all') {
        params.set('includeArchived', 'true');
      } else if (statusFilter !== 'all_active') {
        params.set('status', statusFilter);
        if (statusFilter === 'archived') params.set('includeArchived', 'true');
      }
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (teamFilter !== 'all') params.set('teamId', teamFilter);
      if (search.trim()) params.set('search', search.trim());
      return (await api.get<ProjectDto[]>(`/api/projects?${params.toString()}`)).data;
    },
    enabled: Boolean(activeOrgId),
  });

  const archiveMutation = useMutation({
    mutationFn: ({ id, restore }: { id: string; restore: boolean }) =>
      api.post(`/api/projects/${id}/${restore ? 'restore' : 'archive'}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] });
      toast.success('Project updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Track initiatives, sprint progress, owners, and multi-view project workspaces."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Projects' }]}
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={cn(
                  'rounded-md p-1.5 transition-colors',
                  viewMode === 'grid'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={cn(
                  'rounded-md p-1.5 transition-colors',
                  viewMode === 'list'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
            {hasOrgPermission(myRole, 'project:create') ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                New Project
              </Button>
            ) : null}
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="pl-9 h-9 text-xs"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-40 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all_active">Active Projects</SelectItem>
            <SelectItem value="all">All (incl. Archived)</SelectItem>
            {PROJECT_STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">
                {PROJECT_STATUS_CONFIG[s].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="h-9 w-36 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {PRIORITIES.map((p) => (
              <SelectItem key={p} value={p} className="capitalize">
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {teams.length > 0 ? (
          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger className="h-9 w-40 text-xs">
              <SelectValue placeholder="All Teams" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teams</SelectItem>
              {teams.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-44 rounded-lg" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="Create a new project or adjust your status/search filters."
          action={
            hasOrgPermission(myRole, 'project:create') ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Create Project
              </Button>
            ) : undefined
          }
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const statusCfg = PROJECT_STATUS_CONFIG[p.status];
            const prioCfg = PRIORITY_CONFIG[p.priority];
            const due = formatDueDate(p.deadline);
            return (
              <Card key={p.id} className="group transition-all hover:border-primary/40">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/projects/${p.id}`} className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: p.color }}
                        />
                        <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                          {p.key}
                        </span>
                        {p.isPrivate ? <Lock className="h-3 w-3 text-muted-foreground" /> : null}
                      </div>
                      <h3 className="truncate text-sm font-semibold group-hover:text-primary">
                        {p.name}
                      </h3>
                    </Link>

                    {hasOrgPermission(myRole, 'project:archive') ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        title={p.status === 'archived' ? 'Restore project' : 'Archive project'}
                        onClick={() =>
                          archiveMutation.mutate({
                            id: p.id,
                            restore: p.status === 'archived',
                          })
                        }
                      >
                        {p.status === 'archived' ? (
                          <RotateCcw className="h-3.5 w-3.5" />
                        ) : (
                          <Archive className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    ) : null}
                  </div>

                  <p className="line-clamp-2 min-h-[32px] text-xs text-muted-foreground">
                    {p.description || 'No description added yet.'}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge className={statusCfg.badgeClass}>{statusCfg.label}</Badge>
                    <Badge className={prioCfg.badgeClass}>{prioCfg.label}</Badge>
                    {p.team ? <Badge variant="outline">{p.team.name}</Badge> : null}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>
                        Progress ({p.completedTaskCount}/{p.taskCount})
                      </span>
                      <span className="font-semibold text-foreground tabular-nums">{p.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                    <div className="flex items-center gap-2">
                      {p.manager ? (
                        <>
                          <UserAvatar name={p.manager.name} src={p.manager.avatarUrl} size="xs" />
                          <span>{p.manager.name}</span>
                        </>
                      ) : (
                        <span>{p.memberCount} members</span>
                      )}
                    </div>
                    {p.deadline ? (
                      <span className={cn(due.isOverdue && 'text-destructive font-medium')}>
                        Due {due.label}
                      </span>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((p) => {
                const statusCfg = PROJECT_STATUS_CONFIG[p.status];
                const prioCfg = PRIORITY_CONFIG[p.priority];
                const due = formatDueDate(p.deadline);
                return (
                  <TableRow key={p.id}>
                    <TableCell>
                      <Link href={`/projects/${p.id}`} className="flex items-center gap-2.5 hover:text-primary">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: p.color }}
                        />
                        <span className="font-mono text-xs text-muted-foreground">{p.key}</span>
                        <span className="font-semibold text-foreground">{p.name}</span>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusCfg.badgeClass}>{statusCfg.label}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={prioCfg.badgeClass}>{prioCfg.label}</Badge>
                    </TableCell>
                    <TableCell>
                      {p.manager ? (
                        <div className="flex items-center gap-2">
                          <UserAvatar name={p.manager.name} src={p.manager.avatarUrl} size="xs" />
                          <span className="text-xs">{p.manager.name}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">{p.memberCount} members</span>
                      )}
                    </TableCell>
                    <TableCell className="w-36">
                      <div className="flex items-center gap-2 text-xs">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                        <span className="tabular-nums font-medium">{p.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell className={cn('text-xs', due.isOverdue && 'text-destructive font-medium')}>
                      {p.deadline ? due.label : '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      {hasOrgPermission(myRole, 'project:archive') ? (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          title={p.status === 'archived' ? 'Restore' : 'Archive'}
                          onClick={() =>
                            archiveMutation.mutate({ id: p.id, restore: p.status === 'archived' })
                          }
                        >
                          {p.status === 'archived' ? (
                            <RotateCcw className="h-3.5 w-3.5" />
                          ) : (
                            <Archive className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}

      <CreateProjectDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
