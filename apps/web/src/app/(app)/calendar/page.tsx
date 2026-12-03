'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addDays,
  addMonths,
  addWeeks,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from 'date-fns';
import { toast } from 'sonner';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { OrganizationMemberDto, ProjectDto, hasOrgPermission } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { cn } from '@/lib/utils';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';

interface CalendarEvent {
  id: string;
  kind: 'task_deadline' | 'project_start' | 'project_deadline';
  title: string;
  date: string;
  projectId: string;
  projectKey: string;
  projectColor: string;
  taskId?: string;
  status?: string;
  priority?: string;
}

export default function CalendarPage() {
  const queryClient = useQueryClient();
  const { activeOrgId, organizations } = useAuthStore();
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole ?? 'team_member';
  const canEditTasks = hasOrgPermission(myRole, 'task:update');
  const canCreateTasks = hasOrgPermission(myRole, 'task:create');

  const [cursorDate, setCursorDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [projectFilter, setProjectFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [createDueDate, setCreateDueDate] = useState<string | undefined>(undefined);

  const range = useMemo(() => {
    if (view === 'day') {
      const s = new Date(cursorDate);
      s.setHours(0, 0, 0, 0);
      const e = new Date(cursorDate);
      e.setHours(23, 59, 59, 999);
      return { start: s, end: e };
    }
    if (view === 'week') {
      return {
        start: startOfWeek(cursorDate),
        end: endOfWeek(cursorDate),
      };
    }
    return {
      start: startOfWeek(startOfMonth(cursorDate)),
      end: endOfWeek(endOfMonth(cursorDate)),
    };
  }, [cursorDate, view]);

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: members = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  const { data: events = [] } = useQuery({
    queryKey: [
      'calendar-events',
      activeOrgId,
      range.start.toISOString(),
      range.end.toISOString(),
      projectFilter,
      assigneeFilter,
    ],
    queryFn: async () => {
      const params = new URLSearchParams({
        start: range.start.toISOString(),
        end: range.end.toISOString(),
      });
      if (projectFilter !== 'all') params.set('projectId', projectFilter);
      if (assigneeFilter !== 'all') params.set('assigneeId', assigneeFilter);
      return (await api.get<CalendarEvent[]>(`/api/calendar/events?${params.toString()}`)).data;
    },
    enabled: Boolean(activeOrgId),
  });

  const updateDeadlineMutation = useMutation({
    mutationFn: ({ taskId, dueDate }: { taskId: string; dueDate: string }) =>
      api.patch(`/api/tasks/${taskId}`, { dueDate }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task deadline updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const daysList = useMemo(() => {
    const result: Date[] = [];
    let d = new Date(range.start);
    const limit = view === 'day' ? 1 : view === 'week' ? 7 : 42;
    for (let i = 0; i < limit; i += 1) {
      result.push(new Date(d));
      d = addDays(d, 1);
      if (view === 'month' && d > range.end && result.length % 7 === 0) break;
    }
    return result;
  }, [range, view]);

  const navigate = (dir: -1 | 1) => {
    if (view === 'month') {
      setCursorDate((d) => (dir === 1 ? addMonths(d, 1) : subMonths(d, 1)));
    } else if (view === 'week') {
      setCursorDate((d) => (dir === 1 ? addWeeks(d, 1) : subWeeks(d, 1)));
    } else {
      setCursorDate((d) => (dir === 1 ? addDays(d, 1) : subDays(d, 1)));
    }
  };

  const openScheduleForDay = (day: Date) => {
    setCreateDueDate(format(day, 'yyyy-MM-dd'));
    setCreateOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Calendar & Deadlines"
        description="Track project kickoffs, milestones, and task deadlines across Month, Week, and Day schedules."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Calendar' }]}
        actions={
          canCreateTasks ? (
            <Button size="sm" onClick={() => openScheduleForDay(cursorDate)}>
              <Plus className="h-3.5 w-3.5" />
              Schedule Task
            </Button>
          ) : undefined
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCursorDate(new Date())}>
            Today
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => navigate(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <span className="ml-2 text-sm font-semibold text-foreground">
            {view === 'day'
              ? format(cursorDate, 'EEEE, MMM d, yyyy')
              : format(cursorDate, 'MMMM yyyy')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger className="h-8 w-40 text-xs">
              <SelectValue placeholder="All Projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {members.length > 0 ? (
            <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
              <SelectTrigger className="h-8 w-40 text-xs">
                <SelectValue placeholder="All Assignees" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Assignees</SelectItem>
                {members
                  .filter((m) => m.role !== 'guest')
                  .map((m) => (
                    <SelectItem key={m.user.id} value={m.user.id}>
                      {m.user.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          ) : null}

          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
            {(['month', 'week', 'day'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors',
                  view === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === 'day' ? (
        <Card>
          <CardContent className="p-5 space-y-3">
            {events.filter((e) => isSameDay(new Date(e.date), cursorDate)).length === 0 ? (
              <div className="py-12 text-center text-xs text-muted-foreground space-y-3">
                <CalendarIcon className="mx-auto h-6 w-6 opacity-50" />
                <p>No deadlines or milestones scheduled for this date.</p>
                {canCreateTasks ? (
                  <Button size="sm" variant="outline" onClick={() => openScheduleForDay(cursorDate)}>
                    <Plus className="h-3.5 w-3.5" />
                    Add Deadline for {format(cursorDate, 'MMM d')}
                  </Button>
                ) : null}
              </div>
            ) : (
              events
                .filter((e) => isSameDay(new Date(e.date), cursorDate))
                .map((ev) => (
                  <div
                    key={ev.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: ev.projectColor }}
                      />
                      <div>
                        <p className="font-semibold text-foreground">{ev.title}</p>
                        <p className="text-[11px] text-muted-foreground capitalize">
                          {ev.kind.replace('_', ' ')} · {ev.projectKey}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {ev.taskId && canEditTasks ? (
                        <Input
                          type="date"
                          className="h-8 w-36 text-xs"
                          defaultValue={ev.date.slice(0, 10)}
                          onChange={(e) => {
                            if (e.target.value && ev.taskId) {
                              updateDeadlineMutation.mutate({
                                taskId: ev.taskId,
                                dueDate: e.target.value,
                              });
                            }
                          }}
                        />
                      ) : null}
                      {ev.taskId ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedTaskId(ev.taskId!)}
                        >
                          Open Task
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/projects/${ev.projectId}`}>Open Project</Link>
                        </Button>
                      )}
                    </div>
                  </div>
                ))
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="grid grid-cols-7 border-b border-border bg-muted/50 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-border">
            {daysList.map((day) => {
              const dayEvents = events.filter((ev) => isSameDay(new Date(ev.date), day));
              const isToday = isSameDay(day, new Date());
              const inMonth = view === 'week' || isSameMonth(day, cursorDate);
              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    'group min-h-[112px] p-2 space-y-1.5',
                    !inMonth && 'bg-muted/25 text-muted-foreground'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium tabular-nums',
                        isToday && 'bg-primary text-primary-foreground font-semibold'
                      )}
                    >
                      {format(day, 'd')}
                    </span>
                    <div className="flex items-center gap-1">
                      {canCreateTasks ? (
                        <button
                          type="button"
                          onClick={() => openScheduleForDay(day)}
                          title={`Add deadline on ${format(day, 'MMM d')}`}
                          className="opacity-0 group-hover:opacity-100 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-opacity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      ) : null}
                      {dayEvents.length > 0 ? (
                        <Badge variant="outline" className="text-[10px] px-1 py-0 tabular-nums">
                          {dayEvents.length}
                        </Badge>
                      ) : null}
                    </div>
                  </div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => {
                          if (ev.taskId) setSelectedTaskId(ev.taskId);
                        }}
                        className="flex w-full items-center gap-1.5 rounded px-1.5 py-0.5 text-left text-[11px] font-medium transition-opacity hover:opacity-80"
                        style={{
                          backgroundColor: `${ev.projectColor}18`,
                          color: ev.projectColor,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: ev.projectColor }}
                        />
                        <span className="truncate">{ev.title}</span>
                      </button>
                    ))}
                    {dayEvents.length > 3 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setCursorDate(day);
                          setView('day');
                        }}
                        className="text-[10px] text-primary hover:underline px-1"
                      >
                        +{dayEvents.length - 3} more
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <TaskDetailDialog
        taskId={selectedTaskId}
        open={Boolean(selectedTaskId)}
        onOpenChange={(o) => !o && setSelectedTaskId(null)}
      />
      <CreateTaskDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultDueDate={createDueDate}
      />
    </div>
  );
}
