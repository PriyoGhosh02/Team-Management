'use client';

import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import {
  Calendar as CalendarIcon,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Columns3,
  List,
  Plus,
  Search,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  DEFAULT_TASK_STATUSES,
  PRIORITIES,
  Priority,
  ProjectDto,
  TaskDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, cn, formatDueDate } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { TaskDetailDialog } from '@/components/tasks/task-detail-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';

type ViewMode = 'list' | 'kanban' | 'calendar';
type DueFilter = 'all' | 'overdue' | 'today' | 'week' | 'upcoming' | 'none';

const PAGE_SIZE = 15;

export default function MyTasksPage() {
  const queryClient = useQueryClient();
  const { activeOrgId, organizations } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;
  const statuses = activeOrg?.settings?.customTaskStatuses ?? DEFAULT_TASK_STATUSES;
  const canCreate = hasOrgPermission(myRole, 'task:create');
  const canEdit = hasOrgPermission(myRole, 'task:update');

  const [view, setView] = useState<ViewMode>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [dueFilter, setDueFilter] = useState<DueFilter>('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [page, setPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [createDefaultStatus, setCreateDefaultStatus] = useState('todo');
  const [cursorMonth, setCursorMonth] = useState(new Date());

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks', 'mine', activeOrgId, statusFilter, priorityFilter, projectFilter, search, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams({ mine: 'true', limit: '200', sortBy });
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (projectFilter !== 'all') params.set('projectId', projectFilter);
      if (search.trim()) params.set('search', search.trim());
      return (await api.get<TaskDto[]>(`/api/tasks?${params.toString()}`)).data;
    },
    enabled: Boolean(activeOrgId),
  });

  const filteredTasks = useMemo(() => {
    const today = startOfDay(new Date());
    const weekEnd = addDays(today, 7);
    return tasks.filter((t) => {
      if (dueFilter === 'none') return !t.dueDate;
      if (dueFilter === 'all') return true;
      if (!t.dueDate) return false;
      const d = startOfDay(new Date(t.dueDate));
      if (dueFilter === 'overdue') return isBefore(d, today) && !t.completedAt;
      if (dueFilter === 'today') return isSameDay(d, today);
      if (dueFilter === 'week') return d >= today && d <= weekEnd;
      if (dueFilter === 'upcoming') return d >= today;
      return true;
    });
  }, [tasks, dueFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedTasks = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTasks.slice(start, start + PAGE_SIZE);
  }, [filteredTasks, safePage]);

  const bulkStatusMutation = useMutation({
    mutationFn: async ({ ids, status }: { ids: string[]; status: string }) => {
      await Promise.all(ids.map((id) => api.patch(`/api/tasks/${id}`, { status })));
    },
    onSuccess: (_, vars) => {
      setSelectedIds([]);
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] });
      toast.success(`Updated ${vars.ids.length} task${vars.ids.length > 1 ? 's' : ''}`);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const bulkPriorityMutation = useMutation({
    mutationFn: async ({ ids, priority }: { ids: string[]; priority: Priority }) => {
      await Promise.all(ids.map((id) => api.patch(`/api/tasks/${id}`, { priority })));
    },
    onSuccess: (_, vars) => {
      setSelectedIds([]);
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success(`Updated priority on ${vars.ids.length} task${vars.ids.length > 1 ? 's' : ''}`);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const toggleSelectAllPage = (checked: boolean) => {
    if (checked) {
      setSelectedIds(paginatedTasks.map((t) => t.id));
    } else {
      setSelectedIds([]);
    }
  };

  const toggleRow = (id: string, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursorMonth));
    const end = endOfWeek(endOfMonth(cursorMonth));
    const days: Date[] = [];
    let d = new Date(start);
    while (d <= end && days.length < 42) {
      days.push(new Date(d));
      d = addDays(d, 1);
    }
    return days;
  }, [cursorMonth]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="My Tasks"
        description={`${filteredTasks.length} assigned deliverable${filteredTasks.length === 1 ? '' : 's'} across workspace projects.`}
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'My Tasks' }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
              <button
                type="button"
                onClick={() => setView('list')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  view === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
              <button
                type="button"
                onClick={() => setView('kanban')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  view === 'kanban' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Columns3 className="h-3.5 w-3.5" />
                Kanban
              </button>
              <button
                type="button"
                onClick={() => setView('calendar')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  view === 'calendar' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <CalendarIcon className="h-3.5 w-3.5" />
                Calendar
              </button>
            </div>
            {canCreate ? (
              <Button
                size="sm"
                onClick={() => {
                  setCreateDefaultStatus('todo');
                  setCreateOpen(true);
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                New Task
              </Button>
            ) : null}
          </div>
        }
      />

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by title or ID..."
            className="pl-9 h-9 text-xs"
          />
        </div>

        <Select
          value={projectFilter}
          onValueChange={(v) => {
            setProjectFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-40 text-xs">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.key} — {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-36 text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statuses.map((s) => (
              <SelectItem key={s.key} value={s.key}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={priorityFilter}
          onValueChange={(v) => {
            setPriorityFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-32 text-xs">
            <SelectValue placeholder="Priority" />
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

        <Select
          value={dueFilter}
          onValueChange={(v) => {
            setDueFilter(v as DueFilter);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-36 text-xs">
            <SelectValue placeholder="Due Date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Due Date</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
            <SelectItem value="today">Due Today</SelectItem>
            <SelectItem value="week">Due This Week</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="none">No Due Date</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="h-9 w-40 text-xs">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dueDate">Sort: Due Date</SelectItem>
            <SelectItem value="priority">Sort: Priority</SelectItem>
            <SelectItem value="updatedAt">Sort: Recently Updated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bulk Actions Toolbar */}
      {selectedIds.length > 0 && canEdit && view === 'list' ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-xs">
          <span className="font-medium text-foreground">
            {selectedIds.length} task{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              onValueChange={(status) => bulkStatusMutation.mutate({ ids: selectedIds, status })}
            >
              <SelectTrigger className="h-8 w-36 bg-card text-xs">
                <SelectValue placeholder="Set status..." />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s.key} value={s.key}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              onValueChange={(p) =>
                bulkPriorityMutation.mutate({ ids: selectedIds, priority: p as Priority })
              }
            >
              <SelectTrigger className="h-8 w-36 bg-card text-xs">
                <SelectValue placeholder="Set priority..." />
              </SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p} className="capitalize">
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button size="sm" variant="ghost" onClick={() => setSelectedIds([])}>
              Clear
            </Button>
          </div>
        </div>
      ) : null}

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-lg" />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No matching tasks"
          description="Try broadening your filters or create a new task to get started."
          action={
            canCreate ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Create Task
              </Button>
            ) : undefined
          }
        />
      ) : view === 'list' ? (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                {canEdit ? (
                  <TableHead className="w-10">
                    <Checkbox
                      checked={
                        paginatedTasks.length > 0 &&
                        paginatedTasks.every((t) => selectedIds.includes(t.id))
                      }
                      onCheckedChange={(v) => toggleSelectAllPage(Boolean(v))}
                      aria-label="Select all tasks on page"
                    />
                  </TableHead>
                ) : null}
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedTasks.map((t) => {
                const due = formatDueDate(t.dueDate);
                const statusDef = statuses.find((s) => s.key === t.status);
                const checked = selectedIds.includes(t.id);
                return (
                  <TableRow
                    key={t.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedTaskId(t.id)}
                  >
                    {canEdit ? (
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(v) => toggleRow(t.id, Boolean(v))}
                          aria-label={`Select ${t.identifier}`}
                        />
                      </TableCell>
                    ) : null}
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {t.identifier}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{t.title}</TableCell>
                    <TableCell>
                      {t.project ? (
                        <Badge variant="outline">{t.project.name}</Badge>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        {statusDef ? (
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: statusDef.color }}
                          />
                        ) : null}
                        {statusDef?.label ?? t.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={PRIORITY_CONFIG[t.priority].badgeClass}>
                        {PRIORITY_CONFIG[t.priority].label}
                      </Badge>
                    </TableCell>
                    <TableCell className={due.isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                      {due.label}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {totalPages > 1 ? (
            <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              <span>
                Showing {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredTasks.length)} of {filteredTasks.length} tasks
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </Button>
                <span className="px-2 tabular-nums">
                  Page {safePage} of {totalPages}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ) : null}
        </Card>
      ) : view === 'kanban' ? (
        <KanbanBoard
          statuses={statuses}
          tasks={filteredTasks}
          canEdit={canEdit}
          onTasksChange={(updated) => {
            queryClient.setQueryData(
              ['tasks', 'mine', activeOrgId, statusFilter, priorityFilter, projectFilter, search, sortBy],
              updated
            );
          }}
          onSelectTask={(tid) => setSelectedTaskId(tid)}
          onAddTask={
            canCreate
              ? (statusKey) => {
                  setCreateDefaultStatus(statusKey);
                  setCreateOpen(true);
                }
              : undefined
          }
          onReorderPersisted={() => {
            void queryClient.invalidateQueries({ queryKey: ['tasks'] });
            void queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] });
          }}
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <span className="text-xs font-semibold text-foreground">
              {format(cursorMonth, 'MMMM yyyy')}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  setCursorMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
                }
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCursorMonth(new Date())}>
                Today
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  setCursorMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
                }
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-7 border-b border-border bg-muted/50 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-border">
            {calendarDays.map((day) => {
              const dayTasks = filteredTasks.filter(
                (t) => t.dueDate && isSameDay(new Date(t.dueDate), day)
              );
              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    'min-h-[104px] p-2 space-y-1',
                    !isSameMonth(day, cursorMonth) && 'bg-muted/25 text-muted-foreground'
                  )}
                >
                  <div className="text-xs font-medium tabular-nums">{format(day, 'd')}</div>
                  {dayTasks.slice(0, 3).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTaskId(t.id)}
                      className="block w-full truncate rounded bg-primary/10 px-1.5 py-0.5 text-left text-[11px] font-medium text-primary hover:bg-primary/20"
                    >
                      {t.identifier} · {t.title}
                    </button>
                  ))}
                  {dayTasks.length > 3 ? (
                    <p className="text-[10px] text-muted-foreground">
                      +{dayTasks.length - 3} more
                    </p>
                  ) : null}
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
        defaultStatus={createDefaultStatus}
      />
    </div>
  );
}
