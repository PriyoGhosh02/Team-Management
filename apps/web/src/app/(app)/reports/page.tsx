'use client';

import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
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
import { Download } from 'lucide-react';
import { DashboardOverviewDto, PRIORITIES, PRIORITY_LABELS, TaskDto } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { UserAvatar } from '@/components/ui/avatar';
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

const PRIORITY_CHART_COLORS: Record<string, string> = {
  low: '#64748B',
  medium: '#2563EB',
  high: '#D97706',
  urgent: '#DC2626',
};

export default function ReportsPage() {
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const [range, setRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-overview', activeOrgId],
    queryFn: async () => (await api.get<DashboardOverviewDto>('/api/dashboard/overview')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks', activeOrgId, 'reports'],
    queryFn: async () => (await api.get<TaskDto[]>('/api/tasks?limit=100')).data,
    enabled: Boolean(activeOrgId),
  });

  const scopedTasks = useMemo(() => {
    if (range === 'all') return tasks;
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const cutoff = Date.now() - days * 86_400_000;
    return tasks.filter((t) => new Date(t.createdAt).getTime() >= cutoff);
  }, [tasks, range]);

  const priorityData = useMemo(() => {
    const counts: Record<string, number> = { low: 0, medium: 0, high: 0, urgent: 0 };
    for (const t of scopedTasks) {
      counts[t.priority] = (counts[t.priority] ?? 0) + 1;
    }
    return PRIORITIES.map((p) => ({
      priority: p,
      label: PRIORITY_LABELS[p],
      count: counts[p] ?? 0,
      color: PRIORITY_CHART_COLORS[p],
    }));
  }, [scopedTasks]);

  const completionRatePct = useMemo(() => {
    if (!data || data.summary.totalTasks === 0) return 0;
    return Math.round(((data.summary.totalTasks - data.summary.pendingTasks) / data.summary.totalTasks) * 100);
  }, [data]);

  const handleExportCsv = () => {
    if (!data) return;
    const rows = [
      ['Section', 'Metric / Key', 'Label / Name', 'Primary Value', 'Secondary Value'],
      ['Summary', 'total_projects', 'Total Projects', String(data.summary.totalProjects), ''],
      ['Summary', 'total_tasks', 'Total Tasks', String(data.summary.totalTasks), ''],
      ['Summary', 'completion_rate', 'Completion Rate %', `${completionRatePct}%`, ''],
      ['Summary', 'overdue_tasks', 'Overdue Tasks', String(data.summary.overdueTasks), ''],
      ...data.projectCompletionRates.map((p) => [
        'Project',
        p.key,
        p.name,
        `${p.completedTasks}/${p.totalTasks}`,
        `${p.completionRate}%`,
      ]),
      ...data.teamWorkload.map((w) => [
        'Workload',
        w.userId,
        w.name,
        `Assigned: ${w.assignedCount}`,
        `Completed: ${w.completedCount}, Overdue: ${w.overdueCount}`,
      ]),
    ];

    const csv = rows
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `worksphere-report-${range}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Reports & Analytics"
          description="Operational velocity, workload distribution, and project completion metrics."
          breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Reports' }]}
        />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Track completion rates, priority load, project throughput, and SLA metrics."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Reports' }]}
        actions={
          <div className="flex items-center gap-2">
            <Select value={range} onValueChange={(v) => setRange(v as '7d' | '30d' | '90d' | 'all')}>
              <SelectTrigger className="h-8 w-[140px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="all">All time</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" variant="outline" onClick={handleExportCsv}>
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
          </div>
        }
      />

      {/* Top Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Completion Rate</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
              {completionRatePct}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Tasks in Window</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
              {scopedTasks.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Completed This Week</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-success">
              {data.summary.tasksCompletedThisWeek}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-medium text-muted-foreground">Overdue Tasks</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-destructive">
              {data.summary.overdueTasks}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Throughput Over Time */}
      <Card>
        <CardHeader>
          <CardTitle>Task Completion Over Time</CardTitle>
          <CardDescription>Weekly created vs. completed throughput across the workspace</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.weeklyCompletionTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="created" name="Created" fill="#635BFF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#16A34A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Status + Priority Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tasks by Status</CardTitle>
            <CardDescription>Current backlog and workflow state breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            {data.summary.totalTasks === 0 ? (
              <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
                No tasks available for breakdown.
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
                        innerRadius={48}
                        outerRadius={76}
                        paddingAngle={3}
                      >
                        {data.taskStatusDistribution.map((s) => (
                          <Cell key={s.status} fill={s.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {data.taskStatusDistribution.map((s) => (
                    <div key={s.status} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        {s.label}
                      </span>
                      <span className="font-semibold tabular-nums">{s.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tasks by Priority</CardTitle>
            <CardDescription>Priority distribution across tasks in the selected range</CardDescription>
          </CardHeader>
          <CardContent>
            {scopedTasks.length === 0 ? (
              <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
                No tasks created within the selected timeframe.
              </div>
            ) : (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priorityData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" name="Tasks" radius={[4, 4, 0, 0]}>
                      {priorityData.map((p) => (
                        <Cell key={p.priority} fill={p.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Project Completion Report</CardTitle>
            <CardDescription>Completion status across tracked projects</CardDescription>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Completed</TableHead>
                <TableHead>Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.projectCompletionRates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-xs text-muted-foreground py-6">
                    No project data available.
                  </TableCell>
                </TableRow>
              ) : (
                data.projectCompletionRates.map((p) => (
                  <TableRow key={p.projectId}>
                    <TableCell className="font-medium">
                      <span className="font-mono text-muted-foreground mr-2">{p.key}</span>
                      {p.name}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {p.completedTasks} / {p.totalTasks}
                    </TableCell>
                    <TableCell>
                      <Badge variant={p.completionRate >= 75 ? 'success' : 'default'}>
                        {p.completionRate}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Workload & SLA Report</CardTitle>
            <CardDescription>Member throughput and overdue accountability</CardDescription>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead>Completed</TableHead>
                <TableHead>Overdue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.teamWorkload.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-xs text-muted-foreground py-6">
                    No workload metrics recorded yet.
                  </TableCell>
                </TableRow>
              ) : (
                data.teamWorkload.map((w) => (
                  <TableRow key={w.userId}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <UserAvatar name={w.name} src={w.avatarUrl} size="xs" />
                        <span className="font-medium">{w.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="tabular-nums">{w.assignedCount}</TableCell>
                    <TableCell className="tabular-nums">{w.completedCount}</TableCell>
                    <TableCell>
                      {w.overdueCount > 0 ? (
                        <Badge variant="destructive">{w.overdueCount}</Badge>
                      ) : (
                        <span className="text-muted-foreground">0</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
