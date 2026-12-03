'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  Plus,
  Users,
} from 'lucide-react';
import {
  DashboardOverviewDto,
  ProjectDto,
  TeamDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, PROJECT_STATUS_CONFIG, cn, formatDueDate, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';

export default function WorkspaceOverviewPage() {
  const user = useAuthStore((s) => s.user);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createProjOpen, setCreateProjOpen] = useState(false);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);

  const { data: overview, isLoading } = useQuery({
    queryKey: ['dashboard', activeOrgId],
    queryFn: async () => (await api.get<DashboardOverviewDto>('/api/dashboard/overview')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: teams = [] } = useQuery({
    queryKey: ['teams', activeOrgId],
    queryFn: async () => (await api.get<TeamDto[]>('/api/teams')).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user?.name.split(' ')[0] ?? 'there'}`}
        description={
          activeOrg
            ? `${activeOrg.name} — ${activeOrg.description || 'Centralized workspace overview'}`
            : 'Workspace overview'
        }
        breadcrumbs={[{ label: 'Strata' }, { label: 'Workspace Overview' }]}
        actions={
          <div className="flex gap-2">
            {hasOrgPermission(myRole, 'task:create') ? (
              <Button variant="outline" size="sm" onClick={() => setCreateTaskOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                New Task
              </Button>
            ) : null}
            {hasOrgPermission(myRole, 'project:create') ? (
              <Button size="sm" onClick={() => setCreateProjOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                New Project
              </Button>
            ) : null}
          </div>
        }
      />

      {!user?.isEmailVerified ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs">
          <span>
            Please verify your email address (<strong>{user?.email}</strong>) to receive important account recovery and workspace alerts.
          </span>
          <Link href="/settings" className="font-semibold text-primary hover:underline">
            Manage verification in Settings →
          </Link>
        </div>
      ) : null}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Active Projects</p>
                <p className="mt-1 text-2xl font-bold">{overview?.summary.activeProjects ?? 0}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FolderKanban className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">My Open Tasks</p>
                <p className="mt-1 text-2xl font-bold">{overview?.myTasks.length ?? 0}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Layers className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Completed This Week</p>
                <p className="mt-1 text-2xl font-bold">
                  {overview?.summary.tasksCompletedThisWeek ?? 0}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Overdue Tasks</p>
                <p className="mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400">
                  {overview?.summary.overdueTasks ?? 0}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <Clock className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Active Projects Grid */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Active Projects</CardTitle>
              <CardDescription>Jump directly into boards, lists, and milestones.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/projects">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <EmptyState
                icon={FolderKanban}
                title="No projects yet"
                description="Create your first project to organize tasks, deadlines, and files."
                action={
                  hasOrgPermission(myRole, 'project:create') ? (
                    <Button size="sm" onClick={() => setCreateProjOpen(true)}>
                      Create Project
                    </Button>
                  ) : undefined
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {projects.slice(0, 6).map((p) => {
                  const statusCfg = PROJECT_STATUS_CONFIG[p.status];
                  return (
                    <Link
                      key={p.id}
                      href={`/projects/${p.id}`}
                      className="group rounded-xl border border-border bg-background/60 p-4 transition-all hover:border-primary/40 hover:shadow-subtle"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: p.color }}
                          />
                          <span className="truncate text-sm font-semibold group-hover:text-primary">
                            {p.name}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-muted-foreground">{p.key}</span>
                      </div>
                      <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">
                        {p.description || 'No description provided'}
                      </p>
                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className={cn('rounded px-1.5 py-0.5 font-medium', statusCfg.badgeClass)}>
                            {statusCfg.label}
                          </span>
                          <span className="text-muted-foreground">
                            {p.completedTaskCount}/{p.taskCount} tasks ({p.progress}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right column: My Tasks + Teams */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Focus Tasks</CardTitle>
                <CardDescription>Assigned to you</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/my-tasks">All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {(overview?.myTasks ?? []).length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  No open tasks assigned to you right now.
                </p>
              ) : (
                overview!.myTasks.slice(0, 5).map((t) => {
                  const due = formatDueDate(t.dueDate);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTaskId(t.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-lg border border-border/70 px-3 py-2 text-left text-xs transition-colors hover:bg-muted/50"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {t.identifier}
                          </span>
                          <Badge variant="outline" className="text-[10px] py-0">
                            {PRIORITY_CONFIG[t.priority].label}
                          </Badge>
                        </div>
                        <p className="mt-0.5 truncate font-medium">{t.title}</p>
                      </div>
                      {t.dueDate ? (
                        <span
                          className={`shrink-0 text-[11px] ${
                            due.isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'
                          }`}
                        >
                          {due.label}
                        </span>
                      ) : null}
                    </button>
                  );
                })
              )}
            </CardContent>
          </Card>

          {myRole !== 'guest' ? (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Teams</CardTitle>
                  <CardDescription>Department & squad groups</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/teams">Manage</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {teams.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted-foreground">No teams yet.</p>
                ) : (
                  teams.slice(0, 4).map((tm) => (
                    <Link
                      key={tm.id}
                      href={`/teams/${tm.id}`}
                      className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-xs hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-primary" />
                        <span className="font-medium">{tm.name}</span>
                      </div>
                      <span className="text-[11px] text-muted-foreground">
                        {tm.memberCount} members · {tm.projectCount} projects
                      </span>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Workspace Activity</CardTitle>
          <CardDescription>Live timeline of project, task, and team updates.</CardDescription>
        </CardHeader>
        <CardContent>
          {(overview?.recentActivity ?? []).length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">No activity recorded yet.</p>
          ) : (
            <div className="divide-y divide-border">
              {overview!.recentActivity.slice(0, 8).map((log) => (
                <div key={log.id} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <span className="font-semibold">{log.actor?.name ?? 'System'}</span>{' '}
                    <span className="text-muted-foreground">
                      {log.actionType.replace('.', ' → ')}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {formatRelativeTime(log.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <TaskDetailDialog
        taskId={selectedTaskId}
        open={Boolean(selectedTaskId)}
        onOpenChange={(o) => !o && setSelectedTaskId(null)}
      />
      <CreateProjectDialog open={createProjOpen} onOpenChange={setCreateProjOpen} />
      <CreateTaskDialog open={createTaskOpen} onOpenChange={setCreateTaskOpen} />
    </div>
  );
}
