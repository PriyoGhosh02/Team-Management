'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  Calendar as CalendarIcon,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  LayoutGrid,
  List,
  Paperclip,
  Plus,
  Settings,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ActivityLogDto,
  AttachmentDto,
  DEFAULT_TASK_STATUSES,
  LabelDto,
  OrganizationMemberDto,
  PRIORITIES,
  PROJECT_MEMBER_ROLES,
  PROJECT_STATUSES,
  Priority,
  ProjectDto,
  ProjectMemberDto,
  ProjectMemberRole,
  ProjectStatus,
  TaskDto,
  TeamDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useProjectRoom } from '@/hooks/use-socket';
import {
  PRIORITY_CONFIG,
  PROJECT_STATUS_CONFIG,
  cn,
  formatBytes,
  formatDueDate,
  formatRelativeTime,
} from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

function ProjectWorkspaceContent() {
  const { projectId } = useParams<{ projectId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const { user, activeOrgId, organizations } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;
  const statuses = activeOrg?.settings?.customTaskStatuses ?? DEFAULT_TASK_STATUSES;
  const canEditTasks = hasOrgPermission(myRole, 'task:update');

  useProjectRoom(projectId);

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(searchParams.get('task'));
  const [createTaskOpen, setCreateTaskOpen] = useState(false);
  const [createTaskStatus, setCreateTaskStatus] = useState('todo');
  const [quickTaskTitle, setQuickTaskTitle] = useState('');
  const [boardTasks, setBoardTasks] = useState<TaskDto[]>([]);
  const [taskSearch, setTaskSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');

  const [newMemberId, setNewMemberId] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<ProjectMemberRole>('member');
  const [newLabelName, setNewLabelName] = useState('');
  const [newLabelColor, setNewLabelColor] = useState('#635BFF');

  const [settingsForm, setSettingsForm] = useState({
    name: '',
    description: '',
    status: 'in_progress' as ProjectStatus,
    priority: 'medium' as Priority,
    startDate: '',
    deadline: '',
    teamId: '',
  });

  useEffect(() => {
    const t = searchParams.get('task');
    if (t) setSelectedTaskId(t);
  }, [searchParams]);

  const { data: detail, isLoading } = useQuery({
    queryKey: ['project-detail', activeOrgId, projectId],
    queryFn: async () =>
      (
        await api.get<{
          project: ProjectDto;
          members: ProjectMemberDto[];
          labels: LabelDto[];
        }>(`/api/projects/${projectId}`)
      ).data,
    enabled: Boolean(activeOrgId && projectId),
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks', 'project', activeOrgId, projectId],
    queryFn: async () =>
      (await api.get<TaskDto[]>(`/api/tasks?projectId=${projectId}&limit=200`)).data,
    enabled: Boolean(activeOrgId && projectId),
  });

  const { data: projectFiles = [] } = useQuery({
    queryKey: ['files', 'project', activeOrgId, projectId],
    queryFn: async () =>
      (await api.get<AttachmentDto[]>(`/api/files?projectId=${projectId}`)).data,
    enabled: Boolean(activeOrgId && projectId),
  });

  const { data: activity = [] } = useQuery({
    queryKey: ['project-activity', activeOrgId, projectId],
    queryFn: async () =>
      (await api.get<ActivityLogDto[]>(`/api/projects/${projectId}/activity`)).data,
    enabled: Boolean(activeOrgId && projectId),
  });

  const { data: orgMembers = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  const { data: teams = [] } = useQuery({
    queryKey: ['teams', activeOrgId],
    queryFn: async () => (await api.get<TeamDto[]>('/api/teams')).data,
    enabled: Boolean(activeOrgId) && myRole !== 'guest',
  });

  useEffect(() => {
    setBoardTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    if (detail?.project) {
      setSettingsForm({
        name: detail.project.name,
        description: detail.project.description ?? '',
        status: detail.project.status,
        priority: detail.project.priority,
        startDate: detail.project.startDate ? detail.project.startDate.slice(0, 10) : '',
        deadline: detail.project.deadline ? detail.project.deadline.slice(0, 10) : '',
        teamId: detail.project.team?.id ?? '',
      });
    }
  }, [detail?.project]);

  const filteredTasks = boardTasks.filter((t) => {
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    if (assigneeFilter !== 'all') {
      if (assigneeFilter === 'unassigned' && t.assignee) return false;
      if (assigneeFilter !== 'unassigned' && t.assignee?.id !== assigneeFilter) return false;
    }
    if (taskSearch.trim()) {
      const q = taskSearch.toLowerCase();
      return t.title.toLowerCase().includes(q) || t.identifier.toLowerCase().includes(q);
    }
    return true;
  });

  const quickTaskMutation = useMutation({
    mutationFn: (title: string) =>
      api.post<TaskDto>('/api/tasks', {
        projectId,
        title,
        status: 'todo',
        priority: 'medium',
      }),
    onSuccess: ({ data }) => {
      setQuickTaskTitle('');
      void queryClient.invalidateQueries({ queryKey: ['tasks', 'project', activeOrgId, projectId] });
      void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
      toast.success(`Added ${data.identifier}`);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const updateProjectMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      api.patch<ProjectDto>(`/api/projects/${projectId}`, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project settings saved');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteProjectMutation = useMutation({
    mutationFn: () => api.delete(`/api/projects/${projectId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project deleted');
      router.replace('/projects');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const addMemberMutation = useMutation({
    mutationFn: () =>
      api.post(`/api/projects/${projectId}/members`, {
        userId: newMemberId,
        role: newMemberRole,
      }),
    onSuccess: () => {
      setNewMemberId('');
      void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
      toast.success('Member added to project');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const removeMemberMutation = useMutation({
    mutationFn: (uid: string) => api.delete(`/api/projects/${projectId}/members/${uid}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
      toast.success('Member removed');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const createLabelMutation = useMutation({
    mutationFn: () =>
      api.post('/api/labels', {
        name: newLabelName.trim(),
        color: newLabelColor,
        projectId,
      }),
    onSuccess: () => {
      setNewLabelName('');
      void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
      toast.success('Label created');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const uploadFileMutation = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('projectId', projectId);
      fd.append('file', file);
      return api.upload<AttachmentDto>('/api/files/upload', fd);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['files', 'project', activeOrgId, projectId] });
      void queryClient.invalidateQueries({ queryKey: ['files', activeOrgId] });
      toast.success('File uploaded to project');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteFileMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/files/${id}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['files', 'project', activeOrgId, projectId] });
      void queryClient.invalidateQueries({ queryKey: ['files', activeOrgId] });
      toast.success('File deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (isLoading || !detail) {
    return <Skeleton className="h-96 w-full rounded-lg" />;
  }

  const { project, members, labels } = detail;
  const tasksWithDates = tasks.filter((t) => Boolean(t.dueDate));

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${project.key} — ${project.name}`}
        description={project.description || 'Project workspace across tasks, boards, files, and timeline'}
        breadcrumbs={[
          { label: 'WorkSphere', href: '/overview' },
          { label: 'Projects', href: '/projects' },
          { label: project.key },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={PROJECT_STATUS_CONFIG[project.status].badgeClass}>
              {PROJECT_STATUS_CONFIG[project.status].label}
            </Badge>
            <Badge className={PRIORITY_CONFIG[project.priority].badgeClass}>
              {PRIORITY_CONFIG[project.priority].label}
            </Badge>
            {project.manager ? (
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 text-xs text-muted-foreground">
                <UserAvatar name={project.manager.name} src={project.manager.avatarUrl} size="xs" />
                {project.manager.name}
              </span>
            ) : null}
            {hasOrgPermission(myRole, 'task:create') ? (
              <Button
                size="sm"
                onClick={() => {
                  setCreateTaskStatus('todo');
                  setCreateTaskOpen(true);
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                New Task
              </Button>
            ) : null}
          </div>
        }
      />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="overview" className="gap-1.5">
            <FolderOpen className="h-3.5 w-3.5" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="tasks" className="gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Tasks ({tasks.length})
          </TabsTrigger>
          <TabsTrigger value="board" className="gap-1.5">
            <LayoutGrid className="h-3.5 w-3.5" />
            Board
          </TabsTrigger>
          <TabsTrigger value="list" className="gap-1.5">
            <List className="h-3.5 w-3.5" />
            List
          </TabsTrigger>
          <TabsTrigger value="calendar" className="gap-1.5">
            <CalendarIcon className="h-3.5 w-3.5" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="files" className="gap-1.5">
            <Paperclip className="h-3.5 w-3.5" />
            Files ({projectFiles.length})
          </TabsTrigger>
          <TabsTrigger value="activity" className="gap-1.5">
            <Activity className="h-3.5 w-3.5" />
            Activity
          </TabsTrigger>
          {hasOrgPermission(myRole, 'project:update') ? (
            <TabsTrigger value="settings" className="gap-1.5">
              <Settings className="h-3.5 w-3.5" />
              Settings
            </TabsTrigger>
          ) : null}
        </TabsList>

        {/* Shared Filter Toolbar on Tasks/Board/List */}
        {tasks.length > 0 || taskSearch ? (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Input
              value={taskSearch}
              onChange={(e) => setTaskSearch(e.target.value)}
              placeholder="Filter tasks..."
              className="h-8 w-56 text-xs"
            />
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="h-8 w-36 text-xs">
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
            <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
              <SelectTrigger className="h-8 w-40 text-xs">
                <SelectValue placeholder="Assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Assignees</SelectItem>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                {members.map((m) => (
                  <SelectItem key={m.user.id} value={m.user.id}>
                    {m.user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        {/* 1. Overview Tab */}
        <TabsContent value="overview" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Project Summary & Timeline</CardTitle>
                <CardDescription>Completion metrics, schedule milestones, and labels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 text-xs">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-muted-foreground">Status</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {PROJECT_STATUS_CONFIG[project.status].label}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-muted-foreground">Progress</p>
                    <p className="mt-1 font-semibold tabular-nums text-foreground">{project.progress}%</p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-muted-foreground">Tasks Done</p>
                    <p className="mt-1 font-semibold tabular-nums text-foreground">
                      {project.completedTaskCount} / {project.taskCount}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-muted-foreground">Deadline</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {project.deadline ? formatDueDate(project.deadline).label : 'Not set'}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Start: {project.startDate ? new Date(project.startDate).toLocaleDateString() : 'Not set'}</span>
                    <span>Completion: {project.progress}%</span>
                    <span>Target: {project.deadline ? new Date(project.deadline).toLocaleDateString() : 'Not set'}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <p className="font-semibold mb-2 text-foreground">Project Labels</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {labels.length === 0 ? (
                      <span className="text-muted-foreground">No labels configured yet.</span>
                    ) : (
                      labels.map((l) => (
                        <Badge
                          key={l.id}
                          variant="outline"
                          style={{ borderColor: `${l.color}66`, color: l.color }}
                        >
                          {l.name}
                        </Badge>
                      ))
                    )}
                  </div>
                  {hasOrgPermission(myRole, 'task:create') ? (
                    <div className="flex flex-wrap gap-2">
                      <Input
                        value={newLabelName}
                        onChange={(e) => setNewLabelName(e.target.value)}
                        placeholder="New label name"
                        className="h-8 w-44 text-xs"
                      />
                      <input
                        type="color"
                        value={newLabelColor}
                        onChange={(e) => setNewLabelColor(e.target.value)}
                        className="h-8 w-10 rounded border border-input bg-background p-0.5"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={!newLabelName.trim()}
                        onClick={() => createLabelMutation.mutate()}
                      >
                        Add Label
                      </Button>
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Upcoming Deadlines</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  {tasksWithDates.length === 0 ? (
                    <p className="py-4 text-center text-muted-foreground">No task due dates set.</p>
                  ) : (
                    tasksWithDates
                      .slice()
                      .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
                      .slice(0, 4)
                      .map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTaskId(t.id)}
                          className="flex w-full items-center justify-between rounded-md border border-border/80 px-2.5 py-2 text-left hover:bg-muted/50"
                        >
                          <span className="truncate font-medium pr-2">{t.title}</span>
                          <Badge variant={formatDueDate(t.dueDate).isOverdue ? 'destructive' : 'outline'}>
                            {formatDueDate(t.dueDate).label}
                          </Badge>
                        </button>
                      ))
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  {activity.length === 0 ? (
                    <p className="py-4 text-center text-muted-foreground">No project activity yet.</p>
                  ) : (
                    activity.slice(0, 4).map((a) => (
                      <div key={a.id} className="flex items-center justify-between gap-2 border-b border-border/60 pb-2 last:border-0">
                        <span className="truncate">
                          <strong>{a.actor?.name ?? 'System'}</strong>{' '}
                          <span className="text-muted-foreground">{a.actionType.replace('.', ' → ')}</span>
                        </span>
                        <span className="text-[11px] text-muted-foreground shrink-0">
                          {formatRelativeTime(a.createdAt)}
                        </span>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Project Members ({members.length})</CardTitle>
              <CardDescription>Team collaborators and guest access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {hasOrgPermission(myRole, 'project:manage_members') ? (
                <div className="space-y-2 rounded-lg border border-border p-3 bg-muted/30">
                  <Select value={newMemberId} onValueChange={setNewMemberId}>
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue placeholder="Select org member..." />
                    </SelectTrigger>
                    <SelectContent>
                      {orgMembers
                        .filter((om) => !members.some((pm) => pm.user.id === om.user.id))
                        .map((om) => (
                          <SelectItem key={om.user.id} value={om.user.id}>
                            {om.user.name} ({om.role.replace('_', ' ')})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Select
                      value={newMemberRole}
                      onValueChange={(v) => setNewMemberRole(v as ProjectMemberRole)}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_MEMBER_ROLES.map((r) => (
                          <SelectItem key={r} value={r} className="capitalize">
                            {r}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      size="sm"
                      disabled={!newMemberId}
                      onClick={() => addMemberMutation.mutate()}
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Add
                    </Button>
                  </div>
                </div>
              ) : null}

              <div className="space-y-2">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-lg border border-border/80 px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <UserAvatar name={m.user.name} src={m.user.avatarUrl} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">{m.user.name}</p>
                        <p className="text-[11px] text-muted-foreground capitalize">{m.role}</p>
                      </div>
                    </div>
                    {hasOrgPermission(myRole, 'project:manage_members') ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-destructive"
                        onClick={() => removeMemberMutation.mutate(m.user.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    ) : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. Tasks Overview / Quick-Add Tab */}
        <TabsContent value="tasks" className="space-y-4">
          {hasOrgPermission(myRole, 'task:create') ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickTaskTitle.trim().length >= 2) {
                  quickTaskMutation.mutate(quickTaskTitle.trim());
                }
              }}
              className="flex gap-2"
            >
              <Input
                value={quickTaskTitle}
                onChange={(e) => setQuickTaskTitle(e.target.value)}
                placeholder={`Quick add task to ${project.key}...`}
                className="max-w-md text-xs"
              />
              <Button type="submit" size="sm" disabled={quickTaskMutation.isPending || quickTaskTitle.trim().length < 2}>
                <Plus className="h-3.5 w-3.5" />
                Add Task
              </Button>
            </form>
          ) : null}

          <div className="space-y-4">
            {statuses.map((st) => {
              const items = filteredTasks.filter((t) => t.status === st.key);
              if (items.length === 0) return null;
              return (
                <Card key={st.key}>
                  <CardHeader className="py-3 px-4 border-b border-border flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: st.color }} />
                      <CardTitle className="text-xs font-semibold">{st.label}</CardTitle>
                      <Badge variant="secondary">{items.length}</Badge>
                    </div>
                  </CardHeader>
                  <div className="divide-y divide-border">
                    {items.map((t) => {
                      const due = formatDueDate(t.dueDate);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTaskId(t.id)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs hover:bg-muted/40"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                              {t.identifier}
                            </span>
                            <span className="truncate font-medium text-foreground">{t.title}</span>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <Badge className={PRIORITY_CONFIG[t.priority].badgeClass}>
                              {PRIORITY_CONFIG[t.priority].label}
                            </Badge>
                            {t.assignee ? (
                              <UserAvatar name={t.assignee.name} src={t.assignee.avatarUrl} size="xs" />
                            ) : null}
                            <span className={cn('text-[11px]', due.isOverdue ? 'text-destructive' : 'text-muted-foreground')}>
                              {due.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>
              );
            })}
            {filteredTasks.length === 0 ? (
              <EmptyState
                icon={CheckCircle2}
                title="No tasks yet"
                description="Use the quick add bar above or click New Task to begin planning."
              />
            ) : null}
          </div>
        </TabsContent>

        {/* 3. Kanban Board Tab */}
        <TabsContent value="board">
          <KanbanBoard
            statuses={statuses}
            tasks={filteredTasks}
            onTasksChange={setBoardTasks}
            onSelectTask={(tid) => setSelectedTaskId(tid)}
            canEdit={canEditTasks}
            onAddTask={(statusKey) => {
              setCreateTaskStatus(statusKey);
              setCreateTaskOpen(true);
            }}
            onReorderPersisted={() => {
              void queryClient.invalidateQueries({ queryKey: ['tasks', 'project', activeOrgId, projectId] });
              void queryClient.invalidateQueries({ queryKey: ['project-detail', activeOrgId, projectId] });
              void queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] });
            }}
          />
        </TabsContent>

        {/* 4. List View Tab */}
        <TabsContent value="list">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Due Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.map((t) => {
                  const due = formatDueDate(t.dueDate);
                  return (
                    <TableRow
                      key={t.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedTaskId(t.id)}
                    >
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {t.identifier}
                      </TableCell>
                      <TableCell className="font-medium">{t.title}</TableCell>
                      <TableCell className="capitalize">
                        {statuses.find((s) => s.key === t.status)?.label ?? t.status}
                      </TableCell>
                      <TableCell>
                        <Badge className={PRIORITY_CONFIG[t.priority].badgeClass}>
                          {PRIORITY_CONFIG[t.priority].label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {t.assignee ? (
                          <div className="flex items-center gap-2">
                            <UserAvatar
                              name={t.assignee.name}
                              src={t.assignee.avatarUrl}
                              size="xs"
                            />
                            <span>{t.assignee.name}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Unassigned</span>
                        )}
                      </TableCell>
                      <TableCell className={due.isOverdue ? 'text-destructive font-medium' : ''}>
                        {due.label}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* 5. Calendar Tab */}
        <TabsContent value="calendar">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Project Schedule & Deadlines</CardTitle>
                <CardDescription>Tasks ordered chronologically by target due date</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/calendar">Full Calendar View</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {tasksWithDates.length === 0 ? (
                <p className="py-8 text-center text-xs text-muted-foreground">
                  No tasks have due dates set in this project.
                </p>
              ) : (
                tasksWithDates
                  .slice()
                  .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
                  .map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTaskId(t.id)}
                      className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2.5 text-left text-xs hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-muted-foreground">{t.identifier}</span>
                        <span className="font-medium">{t.title}</span>
                      </div>
                      <Badge variant={formatDueDate(t.dueDate).isOverdue ? 'destructive' : 'outline'}>
                        {new Date(t.dueDate!).toLocaleDateString()}
                      </Badge>
                    </button>
                  ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 6. Files Tab */}
        <TabsContent value="files">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Project Files ({projectFiles.length})</CardTitle>
                <CardDescription>Specs, design assets, and task deliverables attached to {project.key}</CardDescription>
              </div>
              {hasOrgPermission(myRole, 'file:upload') ? (
                <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground shadow-subtle hover:bg-primary/90">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadFileMutation.isPending ? 'Uploading...' : 'Upload File'}
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadFileMutation.mutate(f);
                      e.target.value = '';
                    }}
                  />
                </label>
              ) : null}
            </CardHeader>
            {projectFiles.length === 0 ? (
              <CardContent>
                <EmptyState
                  icon={Paperclip}
                  title="No files uploaded to this project"
                  description="Upload designs, PDF specs, or documents directly to share with your project team."
                />
              </CardContent>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File</TableHead>
                    <TableHead>Uploaded By</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectFiles.map((f) => (
                    <TableRow key={f.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded bg-muted">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">{f.originalName}</p>
                            <p className="text-[11px] text-muted-foreground">{f.mimeType}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{f.uploadedBy.name}</TableCell>
                      <TableCell>{formatBytes(f.sizeBytes)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatRelativeTime(f.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex gap-1">
                          <Button variant="ghost" size="icon-sm" asChild>
                            <a href={f.downloadUrl} target="_blank" rel="noreferrer">
                              <Download className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                          {(f.uploadedBy.id === user?.id ||
                            hasOrgPermission(myRole, 'file:delete_any')) ? (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="text-destructive"
                              onClick={() => deleteFileMutation.mutate(f.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          ) : null}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        </TabsContent>

        {/* 7. Activity Tab */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Project Activity History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {activity.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">No activity yet.</p>
              ) : (
                activity.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between border-b border-border/60 py-2.5 text-xs last:border-0"
                  >
                    <div>
                      <span className="font-semibold">{a.actor?.name ?? 'System'}</span>{' '}
                      <span className="text-muted-foreground">
                        {a.actionType.replace('.', ' → ')}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      {formatRelativeTime(a.createdAt)}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 8. Settings Tab */}
        {hasOrgPermission(myRole, 'project:update') ? (
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Project Settings</CardTitle>
                <CardDescription>Update project metadata, schedule, or lifecycle state.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-2xl">
                <div className="space-y-1.5">
                  <Label>Project Name</Label>
                  <Input
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Description</Label>
                  <Textarea
                    value={settingsForm.description}
                    onChange={(e) =>
                      setSettingsForm((s) => ({ ...s, description: e.target.value }))
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="space-y-1.5">
                    <Label>Status</Label>
                    <Select
                      value={settingsForm.status}
                      onValueChange={(v) =>
                        setSettingsForm((s) => ({ ...s, status: v as ProjectStatus }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_STATUSES.map((st) => (
                          <SelectItem key={st} value={st}>
                            {PROJECT_STATUS_CONFIG[st].label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Priority</Label>
                    <Select
                      value={settingsForm.priority}
                      onValueChange={(v) =>
                        setSettingsForm((s) => ({ ...s, priority: v as Priority }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRIORITIES.map((p) => (
                          <SelectItem key={p} value={p} className="capitalize">
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Start Date</Label>
                    <Input
                      type="date"
                      value={settingsForm.startDate}
                      onChange={(e) =>
                        setSettingsForm((s) => ({ ...s, startDate: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Deadline</Label>
                    <Input
                      type="date"
                      value={settingsForm.deadline}
                      onChange={(e) =>
                        setSettingsForm((s) => ({ ...s, deadline: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Assigned Team</Label>
                  <Select
                    value={settingsForm.teamId || 'none'}
                    onValueChange={(v) =>
                      setSettingsForm((s) => ({ ...s, teamId: v === 'none' ? '' : v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No team assigned</SelectItem>
                      {teams.map((t) => (
                        <SelectItem key={t.id} value={t.id}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  {hasOrgPermission(myRole, 'project:delete') ? (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteProjectMutation.mutate()}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete Project
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button
                    onClick={() =>
                      updateProjectMutation.mutate({
                        name: settingsForm.name,
                        description: settingsForm.description || null,
                        status: settingsForm.status,
                        priority: settingsForm.priority,
                        startDate: settingsForm.startDate || null,
                        deadline: settingsForm.deadline || null,
                        teamId: settingsForm.teamId || null,
                      })
                    }
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>

      <TaskDetailDialog
        taskId={selectedTaskId}
        open={Boolean(selectedTaskId)}
        onOpenChange={(o) => !o && setSelectedTaskId(null)}
      />
      <CreateTaskDialog
        open={createTaskOpen}
        onOpenChange={setCreateTaskOpen}
        defaultProjectId={projectId}
        defaultStatus={createTaskStatus}
      />
    </div>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-lg" />}>
      <ProjectWorkspaceContent />
    </Suspense>
  );
}
