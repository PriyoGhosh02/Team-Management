'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardOverviewDto } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/empty-state';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ReportsPage() {
  const activeOrgId = useAuthStore((s) => s.activeOrgId);

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard', activeOrgId],
    queryFn: async () => (await api.get<DashboardOverviewDto>('/api/dashboard/overview')).data,
    enabled: Boolean(activeOrgId),
  });

  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ['Project Key', 'Project Name', 'Total Tasks', 'Completed Tasks', 'Completion %'],
      ...data.projectCompletionRates.map((p) => [
        p.key,
        `"${p.name.replace(/"/g, '""')}"`,
        String(p.totalTasks),
        String(p.completedTasks),
        String(p.completionRate),
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `strata-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading || !data) {
    return <Skeleton className="h-96 w-full rounded-xl" />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Performance"
        description="Executive delivery health, project completion breakdown, and workload capacity."
        breadcrumbs={[{ label: 'Strata' }, { label: 'Reports' }]}
        actions={
          <Button variant="outline" size="sm" onClick={exportCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Weekly Throughput (Created vs. Completed)</CardTitle>
          <CardDescription>6-week organization velocity trend</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.weeklyCompletionTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="created" name="Created" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Project Completion Report</CardTitle>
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
              {data.projectCompletionRates.map((p) => (
                <TableRow key={p.projectId}>
                  <TableCell className="font-medium">
                    <span className="font-mono text-muted-foreground mr-2">{p.key}</span>
                    {p.name}
                  </TableCell>
                  <TableCell>
                    {p.completedTasks} / {p.totalTasks}
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.completionRate >= 75 ? 'success' : 'default'}>
                      {p.completionRate}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Capacity & SLA Report</CardTitle>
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
              {data.teamWorkload.map((w) => (
                <TableRow key={w.userId}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UserAvatar name={w.name} src={w.avatarUrl} size="xs" />
                      <span className="font-medium">{w.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{w.assignedCount}</TableCell>
                  <TableCell>{w.completedCount}</TableCell>
                  <TableCell>
                    {w.overdueCount > 0 ? (
                      <Badge variant="destructive">{w.overdueCount}</Badge>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
