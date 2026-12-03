'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  Plus,
  Users,
} from 'lucide-react';
import {
  DashboardOverviewDto,
  NotificationDto,
  ProjectDto,
  TeamDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PRIORITY_CONFIG, PROJECT_STATUS_CONFIG, cn, formatDueDate, formatRelativeTime } from '@/lib/utils';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function getGreetingPrefix(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function OverviewPage() {
  const { user, activeOrgId, organizations } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole ?? 'team_member';

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createProjOpen, setCreateProjOpen] = useState(false);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);
  const [dateWindow, setDateWindow] = useState<'7d' | '30d' | 'all'>('30d');

  const { data: overview, isLoading } = useQuery({
    queryKey: ['dashboard-overview', activeOrgId],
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

  const { data: notifData } = useQuery({
    queryKey: ['notifications', activeOrgId, 'overview-preview'],
    queryFn: async () =>
      (await api.get<{ notifications: NotificationDto[]; unreadCount: number }>('/api/notifications?limit=4')).data,
    enabled: Boolean(activeOrgId),
  });

  const filteredActivity = useMemo(() => {
    const logs = overview?.recentActivity ?? [];
    if (dateWindow === 'all') return logs;
    const days = dateWindow === '7d' ? 7 : 30;
    const cutoff = Date.now() - days * 86_400_000;
    return logs.filter((log) => new Date(log.createdAt).getTime() >= cutoff);
  }, [overview?.recentActivity, dateWindow]);

  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${getGreetingPrefix()}, ${firstName}`}
        description={`Workspace pulse for ${activeOrg?.name ?? 'your organization'}. Track priorities, deadlines, and ongoing team activity.`}
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Overview' }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select value={dateWindow} onValueChange={(v) => setDateWindow(v as '7d' | '30d' | 'all')}>
              <SelectTrigger className="h-8 w-[135px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="all">All activity</SelectItem>
              </SelectContent>
            </Select>
            {hasOrgPermission(myRole, 'task:create') ? (
              <Button variant="outline" size="sm" onClick={() => setCreateTaskOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                New Task
              </Button>
            ) : null}
            {hasOrgPermission(myRole, 'project:create') ? (
              <Button size="sm" onClick={() => setCreateProjOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Create Project
              </Button>
            ) : null}
          </div>
        }
      />

      {!user?.isEmailVerified ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs">
          <span>
            Verify your email address (<strong>{user?.email}</strong>) to unlock account recovery and
            digest notifications.
          </span>
          <Link href="/settings" className="font-semibold text-primary hover:underline">
            Manage verification in Settings →
          </Link>
        </div>
      ) : null}

      {/* Compact 4-KPI Strip */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">Total Projects</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {overview?.summary.totalProjects ?? projects.length}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {overview?.summary.activeProjects ?? 0} active
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FolderKanban className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">Active Tasks</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {overview?.summary.pendingTasks ?? overview?.myTasks.length ?? 0}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {overview?.myTasks.length ?? 0} assigned to you
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-info/10 text-info">
                <Layers className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">Completed This Week</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {overview?.summary.tasksCompletedThisWeek ?? 0}
                </p>
                <p className="mt-0.5 text-[11px] text-success font-medium">Steady velocity</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">Overdue Tasks</p>
                <p
                  className={cn(
                    'mt-1 text-2xl font-semibold tabular-nums',
                    (overview?.summary.overdueTasks ?? 0) > 0 ? 'text-destructive' : 'text-foreground'
                  )}
                >
                  {overview?.summary.overdueTasks ?? 0}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Needs immediate review</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <Clock className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left 2 Columns: Active Projects + Upcoming Deadlines */}
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>Active Projects</CardTitle>
                <CardDescription>Delivery progress, task counts, and direct project workspaces.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/projects">
                  All Projects <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {projects.length === 0 ? (
                <EmptyState
                  icon={FolderKanban}
                  title="No projects yet"
                  description="Create your first project to organize tasks, milestones, and team files."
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
                        className="group rounded-lg border border-border bg-background/70 p-3.5 transition-all hover:border-primary/40 hover:bg-card"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: p.color }}
                            />
                            <span className="truncate text-[13px] font-semibold group-hover:text-primary">
                              {p.name}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground">{p.key}</span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                          {p.description || 'No description provided'}
                        </p>
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className={cn('rounded px-1.5 py-0.5 font-medium', statusCfg.badgeClass)}>
                              {statusCfg.label}
                            </span>
                            <span className="text-muted-foreground tabular-nums">
                              {p.completedTaskCount}/{p.taskCount} · {p.progress}%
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

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>Upcoming Deadlines</CardTitle>
                <CardDescription>Tasks scheduled within the next two weeks.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/calendar">
                  Calendar <CalendarClock className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {(overview?.upcomingDeadlines ?? []).length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  No upcoming task deadlines in the next 14 days.
                </p>
              ) : (
                overview!.upcomingDeadlines.slice(0, 5).map((t) => {
                  const due = formatDueDate(t.dueDate);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTaskId(t.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg border border-border/80 px-3 py-2 text-left text-xs transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                          {t.identifier}
                        </span>
                        <span className="truncate font-medium text-foreground">{t.title}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant="outline" className="text-[10px]">
                          {PRIORITY_CONFIG[t.priority].label}
                        </Badge>
                        <Badge variant={due.isUrgent ? 'warning' : 'secondary'}>{due.label}</Badge>
                      </div>
                    </button>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: My Tasks, Recent Notifications, Teams */}
        <div className="space-y-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>My Tasks</CardTitle>
                <CardDescription>Assigned directly to you</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/my-tasks">View all</Link>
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
                      className="flex w-full items-center justify-between gap-2 rounded-lg border border-border/80 px-3 py-2 text-left text-xs transition-colors hover:bg-muted/50"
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
                        <p className="mt-0.5 truncate font-medium text-foreground">{t.title}</p>
                      </div>
                      {t.dueDate ? (
                        <span
                          className={cn(
                            'shrink-0 text-[11px]',
                            due.isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'
                          )}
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

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>Recent Notifications</CardTitle>
                <CardDescription>Mentions & assignments</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/notifications">Inbox</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {(notifData?.notifications ?? []).length === 0 ? (
                <div className="py-5 text-center text-xs text-muted-foreground">
                  <Bell className="mx-auto mb-1.5 h-4 w-4 opacity-50" />
                  All caught up.
                </div>
              ) : (
                notifData!.notifications.slice(0, 4).map((n) => (
                  <Link
                    key={n.id}
                    href={n.actionUrl || '/notifications'}
                    className={cn(
                      'block rounded-lg border border-border/70 px-3 py-2 text-xs hover:bg-muted/50',
                      !n.isRead && 'border-primary/30 bg-primary/[0.03]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium text-foreground">{n.title}</span>
                      {!n.isRead ? <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" /> : null}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                      {n.description}
                    </p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          {myRole !== 'guest' ? (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div>
                  <CardTitle>Teams</CardTitle>
                  <CardDescription>Active squads</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/teams">Directory</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {teams.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted-foreground">No teams created yet.</p>
                ) : (
                  teams.slice(0, 4).map((tm) => (
                    <Link
                      key={tm.id}
                      href={`/teams/${tm.id}`}
                      className="flex items-center justify-between rounded-lg border border-border/80 px-3 py-2 text-xs hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Users className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate font-medium">{tm.name}</span>
                      </div>
                      <span className="text-[11px] text-muted-foreground shrink-0">
                        {tm.memberCount}m · {tm.projectCount}p
                      </span>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>

      {/* Team Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Team Activity</CardTitle>
          <CardDescription>Recent workspace updates matching the selected timeframe.</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredActivity.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              No workspace activity recorded for this range.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {filteredActivity.slice(0, 8).map((log) => (
                <div key={log.id} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <span className="font-semibold text-foreground">{log.actor?.name ?? 'System'}</span>{' '}
                    <span className="text-muted-foreground">{log.actionType.replace('.', ' → ')}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground tabular-nums">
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
