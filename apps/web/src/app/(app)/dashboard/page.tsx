'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Layers,
  ListTodo,
  TrendingUp,
} from 'lucide-react';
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
import { DashboardOverviewDto } from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, PROJECT_STATUS_CONFIG, formatDueDate, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/empty-state';

export default function DashboardPage() {
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard', activeOrgId],
    queryFn: async () => (await api.get<DashboardOverviewDto>('/api/dashboard/overview')).data,
    enabled: Boolean(activeOrgId),
  });

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <PageHeader title="Analytics Dashboard" breadcrumbs={[{ label: 'Dashboard' }]} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Projects', value: data.summary.totalProjects, icon: FolderKanban },
    { label: 'Active Projects', value: data.summary.activeProjects, icon: Layers },
    { label: 'Completed Projects', value: data.summary.completedProjects, icon: CheckCircle2 },
    { label: 'Total Tasks', value: data.summary.totalTasks, icon: ListTodo },
    { label: 'Pending Tasks', value: data.summary.pendingTasks, icon: CalendarClock },
    {
      label: 'Overdue Tasks',
      value: data.summary.overdueTasks,
      icon: AlertTriangle,
      danger: data.summary.overdueTasks > 0,
    },
    {
      label: 'Completed This Week',
      value: data.summary.tasksCompletedThisWeek,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard & Analytics"
        description="Real-time metrics computed directly from organization projects, tasks, and team activity."
        breadcrumbs={[{ label: 'Strata' }, { label: 'Dashboard' }]}
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link href="/reports">Open Detailed Reports</Link>
          </Button>
        }
      />

      {/* 7 Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
        {statCards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[11px] font-medium truncate">{c.label}</span>
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${c.danger ? 'text-destructive' : 'text-primary'}`}
                  />
                </div>
                <p
                  className={`mt-2 text-2xl font-bold tracking-tight ${
                    c.danger ? 'text-destructive' : 'text-foreground'
                  }`}
                >
                  {c.value}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Task Status Distribution</CardTitle>
            <CardDescription>Breakdown across current workflow stages</CardDescription>
          </CardHeader>
          <CardContent>
            {data.summary.totalTasks === 0 ? (
              <div className="flex h-60 items-center justify-center text-xs text-muted-foreground">
                Create tasks to visualize workflow distribution.
              </div>
            ) : (
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.taskStatusDistribution}
                        dataKey="count"
                        nameKey="label"
                        innerRadius={52}
                        outerRadius={82}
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
                        <span>{s.label}</span>
                      </div>
                      <span className="font-semibold">{s.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Task Velocity</CardTitle>
            <CardDescription>Tasks created vs. completed over the past 6 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.weeklyCompletionTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="created"
                    name="Created"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.16}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    name="Completed"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.22}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Project Completion Rates</CardTitle>
            <CardDescription>Completion percentage per active project</CardDescription>
          </CardHeader>
          <CardContent>
            {data.projectCompletionRates.length === 0 ? (
              <div className="flex h-56 items-center justify-center text-xs text-muted-foreground">
                No active projects to display.
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.projectCompletionRates} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <YAxis dataKey="key" type="category" width={54} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar
                      dataKey="completionRate"
                      name="Completion %"
                      fill="#4f46e5"
                      radius={[0, 6, 6, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Workload</CardTitle>
            <CardDescription>Assigned vs. completed tasks per team member</CardDescription>
          </CardHeader>
          <CardContent>
            {data.teamWorkload.length === 0 ? (
              <div className="flex h-56 items-center justify-center text-xs text-muted-foreground">
                No team workload data available.
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.teamWorkload}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="assignedCount" name="Assigned" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completedCount" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Widgets Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>Due within the next 14 days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.upcomingDeadlines.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">No upcoming deadlines.</p>
            ) : (
              data.upcomingDeadlines.map((t) => {
                const due = formatDueDate(t.dueDate);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTaskId(t.id)}
                    className="flex w-full items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-left text-xs hover:bg-muted/50"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {t.identifier}
                      </span>
                      <p className="truncate font-medium">{t.title}</p>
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

        {/* Recently Updated Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recently Updated Projects</CardTitle>
            <CardDescription>Latest delivery progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {data.recentProjects.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">No projects found.</p>
            ) : (
              data.recentProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block rounded-lg border border-border/70 px-3 py-2 text-xs hover:bg-muted/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{p.name}</span>
                    <span className={PROJECT_STATUS_CONFIG[p.status].badgeClass + ' rounded px-1.5 py-0.5 text-[10px]'}>
                      {PROJECT_STATUS_CONFIG[p.status].label}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{p.progress}% complete</span>
                    <span>{formatRelativeTime(p.updatedAt)}</span>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        {/* Team Performance / My Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Task throughput by member</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {data.teamWorkload.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No team members assigned to tasks yet.
              </p>
            ) : (
              data.teamWorkload.map((member) => (
                <div
                  key={member.userId}
                  className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <UserAvatar name={member.name} src={member.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{member.name}</p>
                      <p className="text-[11px] text-muted-foreground">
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
      </div>

      <TaskDetailDialog
        taskId={selectedTaskId}
        open={Boolean(selectedTaskId)}
        onOpenChange={(o) => !o && setSelectedTaskId(null)}
      />
    </div>
  );
}
