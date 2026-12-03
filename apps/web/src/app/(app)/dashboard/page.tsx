'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  Plus,
} from 'lucide-react';
import {
  DashboardOverviewDto,
  NotificationDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { UserAvatar } from '@/components/ui/avatar';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';
import {
  PRIORITY_CONFIG,
  PROJECT_STATUS_CONFIG,
  cn,
  formatDueDate,
  formatRelativeTime,
} from '@/lib/utils';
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

export default function DashboardPage() {
  const { user, activeOrgId, organizations } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole ?? 'team_member';

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createProjOpen, setCreateProjOpen] = useState(false);
  const [dateRange, setDateRange] = useState<'4w' | '6w' | 'all'>('6w');

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-overview', activeOrgId],
    queryFn: async () => (await api.get<DashboardOverviewDto>('/api/dashboard/overview')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: notifData } = useQuery({
    queryKey: ['notifications', activeOrgId, 'dashboard-preview'],
    queryFn: async () =>
      (await api.get<{ notifications: NotificationDto[]; unreadCount: number }>('/api/notifications?limit=4')).data,
    enabled: Boolean(activeOrgId),
  });

  const trendData = useMemo(() => {
    const raw = data?.weeklyCompletionTrend ?? [];
    if (dateRange === '4w') return raw.slice(-4);
    return raw;
  }, [data?.weeklyCompletionTrend, dateRange]);

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Executive Dashboard"
          description="Organization-wide performance and team metrics."
          breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Dashboard' }]}
        />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-72 rounded-lg" />
          <Skeleton className="h-72 rounded-lg" />
        </div>
      </div>
    );
  }

  const completedTasks = Math.max(data.summary.totalTasks - data.summary.pendingTasks, 0);

  const kpis = [
    {
      label: 'Total Projects',
      value: data.summary.totalProjects,
      meta: `${data.summary.activeProjects} active · ${data.summary.completedProjects} done`,
      icon: FolderKanban,
      accentClass: 'bg-primary/10 text-primary',
      danger: false,
    },
    {
      label: 'Active Tasks',
      value: data.summary.pendingTasks,
      meta: `${data.summary.totalTasks} total across workspace`,
      icon: ListTodo,
      accentClass: 'bg-info/10 text-info',
      danger: false,
    },
    {
      label: 'Completed Tasks',
      value: completedTasks,
      meta: `${data.summary.tasksCompletedThisWeek} finished this week`,
      icon: CheckCircle2,
      accentClass: 'bg-success/10 text-success',
      danger: false,
    },
    {
      label: 'Overdue Tasks',
      value: data.summary.overdueTasks,
      meta: data.summary.overdueTasks > 0 ? 'Requires prioritization' : 'All deadlines on schedule',
      icon: AlertTriangle,
      accentClass: 'bg-destructive/10 text-destructive',
      danger: data.summary.overdueTasks > 0,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${getGreetingPrefix()}, ${user?.name?.split(' ')[0] ?? 'Team'}`}
        description={`Real-time operational overview for ${activeOrg?.name ?? 'your workspace'}.`}
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Dashboard' }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {activeOrg ? (
              <Badge variant="secondary" className="hidden sm:inline-flex">
                {activeOrg.name}
              </Badge>
            ) : null}
            <Select value={dateRange} onValueChange={(v) => setDateRange(v as '4w' | '6w' | 'all')}>
              <SelectTrigger className="h-8 w-[140px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4w">Last 4 weeks</SelectItem>
                <SelectItem value="6w">Last 6 weeks</SelectItem>
                <SelectItem value="all">Full range</SelectItem>
              </SelectContent>
            </Select>
            {hasOrgPermission(myRole, 'project:create') ? (
              <Button size="sm" onClick={() => setCreateProjOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Create Project
              </Button>
            ) : null}
          </div>
        }
      />

      {/* Focused 4-Card KPI Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground">{item.label}</p>
                  <p
                    className={cn(
                      'mt-1 text-2xl font-semibold tracking-tight tabular-nums',
                      item.danger ? 'text-destructive' : 'text-foreground'
                    )}
                  >
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{item.meta}</p>
                </div>
                <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg shrink-0', item.accentClass)}>
                  <Icon className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Tasks by Workflow Status</CardTitle>
            <CardDescription>Distribution across workflow columns</CardDescription>
          </CardHeader>
          <CardContent>
            {data.summary.totalTasks === 0 ? (
              <div className="flex h-56 items-center justify-center text-xs text-muted-foreground">
                Create tasks to visualize workflow distribution.
              </div>
            ) : (
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.taskStatusDistribution}
                        dataKey="count"
                        nameKey="label"
                        innerRadius={50}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {data.taskStatusDistribution.map((entry) => (
                          <Cell key={entry.status} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {data.taskStatusDistribution.map((s) => (
                    <div key={s.status} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="text-foreground">{s.label}</span>
                      </div>
                      <span className="font-semibold tabular-nums">{s.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Weekly Task Velocity</CardTitle>
            <CardDescription>Tasks created vs. completed ({dateRange === '4w' ? '4' : '6'} weeks)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="created"
                    name="Created"
                    stroke="#635BFF"
                    fill="#635BFF"
                    fillOpacity={0.14}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    name="Completed"
                    stroke="#16A34A"
                    fill="#16A34A"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Project Progress</CardTitle>
            <CardDescription>Completion rate across active initiatives</CardDescription>
          </CardHeader>
          <CardContent>
            {data.projectCompletionRates.length === 0 ? (
              <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
                No active projects to display.
              </div>
            ) : (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.projectCompletionRates} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <YAxis dataKey="key" type="category" width={54} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar
                      dataKey="completionRate"
                      name="Completion %"
                      fill="#635BFF"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Team Workload</CardTitle>
            <CardDescription>Assigned vs. completed items per team member</CardDescription>
          </CardHeader>
          <CardContent>
            {data.teamWorkload.length === 0 ? (
              <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
                No team workload data available.
              </div>
            ) : (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.teamWorkload}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="assignedCount" name="Assigned" fill="#635BFF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completedCount" name="Completed" fill="#16A34A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Widgets Row 1: My Tasks, Recent Projects, Upcoming Deadlines */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle>My Tasks</CardTitle>
              <CardDescription>Open deliverables assigned to you</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/my-tasks">All</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.myTasks.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No open tasks assigned to you right now.
              </p>
            ) : (
              data.myTasks.slice(0, 5).map((t) => {
                const due = formatDueDate(t.dueDate);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTaskId(t.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-border/80 px-3 py-2 text-left text-xs hover:bg-muted/50"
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
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>Latest delivery status</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/projects">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {data.recentProjects.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">No projects found.</p>
            ) : (
              data.recentProjects.slice(0, 5).map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block rounded-lg border border-border/80 px-3 py-2 text-xs hover:bg-muted/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-foreground">{p.name}</span>
                    <span
                      className={cn(
                        PROJECT_STATUS_CONFIG[p.status].badgeClass,
                        'rounded px-1.5 py-0.5 text-[10px] shrink-0'
                      )}
                    >
                      {PROJECT_STATUS_CONFIG[p.status].label}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="tabular-nums">{p.progress}% complete</span>
                    <span>{formatRelativeTime(p.updatedAt)}</span>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>Due within 14 days</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/calendar">Calendar</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.upcomingDeadlines.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">No upcoming deadlines.</p>
            ) : (
              data.upcomingDeadlines.slice(0, 5).map((t) => {
                const due = formatDueDate(t.dueDate);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTaskId(t.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-border/80 px-3 py-2 text-left text-xs hover:bg-muted/50"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {t.identifier}
                      </span>
                      <p className="truncate font-medium text-foreground">{t.title}</p>
                    </div>
                    <Badge variant={due.isUrgent ? 'warning' : 'outline'} className="shrink-0">
                      {due.label}
                    </Badge>
                  </button>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Widgets Row 2: Team Performance, Team Activity, Recent Notifications */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Completion throughput by member</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.teamWorkload.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No team members assigned to tasks yet.
              </p>
            ) : (
              data.teamWorkload.slice(0, 5).map((member) => (
                <div
                  key={member.userId}
                  className="flex items-center justify-between rounded-lg border border-border/80 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <UserAvatar name={member.name} src={member.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">{member.name}</p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {member.completedCount} done · {member.assignedCount} total
                      </p>
                    </div>
                  </div>
                  {member.overdueCount > 0 ? (
                    <Badge variant="destructive">{member.overdueCount} overdue</Badge>
                  ) : (
                    <Badge variant="success">On track</Badge>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Team Activity</CardTitle>
            <CardDescription>Recent workspace events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.recentActivity.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No recent workspace activity recorded.
              </p>
            ) : (
              data.recentActivity.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border/80 px-3 py-2 text-xs"
                >
                  <div className="min-w-0 truncate">
                    <span className="font-medium text-foreground">{log.actor?.name ?? 'System'}</span>{' '}
                    <span className="text-muted-foreground">{log.actionType.replace('.', ' → ')}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground shrink-0 tabular-nums">
                    {formatRelativeTime(log.createdAt)}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle>Recent Notifications</CardTitle>
              <CardDescription>Inbox updates</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/notifications">Inbox</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {(notifData?.notifications ?? []).length === 0 ? (
              <div className="py-6 text-center text-xs text-muted-foreground">
                <Bell className="mx-auto mb-1.5 h-4 w-4 opacity-50" />
                No unread alerts right now.
              </div>
            ) : (
              notifData!.notifications.slice(0, 4).map((n) => (
                <Link
                  key={n.id}
                  href={n.actionUrl || '/notifications'}
                  className={cn(
                    'block rounded-lg border border-border/80 px-3 py-2 text-xs hover:bg-muted/50',
                    !n.isRead && 'border-primary/30 bg-primary/[0.03]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-foreground">{n.title}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">
                      {formatRelativeTime(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                    {n.description}
                  </p>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <TaskDetailDialog
        taskId={selectedTaskId}
        open={Boolean(selectedTaskId)}
        onOpenChange={(o) => !o && setSelectedTaskId(null)}
      />
      <CreateProjectDialog open={createProjOpen} onOpenChange={setCreateProjOpen} />
    </div>
  );
}
