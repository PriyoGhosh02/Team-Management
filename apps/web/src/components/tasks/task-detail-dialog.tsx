'use client';

import React, { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  CheckSquare,
  Download,
  FileText,
  MessageSquare,
  Paperclip,
  Pencil,
  Plus,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ActivityLogDto,
  AttachmentDto,
  DEFAULT_TASK_STATUSES,
  LabelDto,
  OrganizationMemberDto,
  PRIORITIES,
  Priority,
  TaskChecklistDto,
  TaskCommentDto,
  TaskDto,
  hasOrgPermission,
} from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, formatBytes, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function TaskDetailDialog({
  taskId,
  open,
  onOpenChange,
}: {
  taskId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const myRole = activeOrg?.myRole;
  const statuses = activeOrg?.settings?.customTaskStatuses ?? DEFAULT_TASK_STATUSES;
  const canEditTask = hasOrgPermission(myRole, 'task:update');

  const [titleDraft, setTitleDraft] = useState('');
  const [descDraft, setDescDraft] = useState('');
  const [newChecklistTitle, setNewChecklistTitle] = useState('');
  const [newItemText, setNewItemText] = useState<Record<string, string>>({});
  const [commentBody, setCommentBody] = useState('');
  const [mentionIds, setMentionIds] = useState<string[]>([]);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingCommentBody, setEditingCommentBody] = useState('');

  const { data: detail, isLoading } = useQuery({
    queryKey: ['task-detail', activeOrgId, taskId],
    queryFn: async () => {
      const res = await api.get<{
        task: TaskDto;
        checklists: TaskChecklistDto[];
        activity: ActivityLogDto[];
      }>(`/api/tasks/${taskId}`);
      return res.data;
    },
    enabled: open && Boolean(taskId) && Boolean(activeOrgId),
  });

  const { data: comments = [] } = useQuery({
    queryKey: ['task-comments', taskId],
    queryFn: async () => (await api.get<TaskCommentDto[]>(`/api/tasks/${taskId}/comments`)).data,
    enabled: open && Boolean(taskId) && Boolean(activeOrgId),
  });

  const { data: attachments = [] } = useQuery({
    queryKey: ['task-files', taskId],
    queryFn: async () =>
      (await api.get<AttachmentDto[]>(`/api/files?taskId=${taskId}`)).data,
    enabled: open && Boolean(taskId) && Boolean(activeOrgId),
  });

  const { data: members = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: open && Boolean(activeOrgId) && myRole !== 'guest',
  });

  const { data: labels = [] } = useQuery({
    queryKey: ['labels', activeOrgId, detail?.task.projectId],
    queryFn: async () =>
      (
        await api.get<LabelDto[]>(
          `/api/labels${detail?.task.projectId ? `?projectId=${detail.task.projectId}` : ''}`
        )
      ).data,
    enabled: open && Boolean(activeOrgId) && Boolean(detail?.task.projectId),
  });

  useEffect(() => {
    if (detail?.task) {
      setTitleDraft(detail.task.title);
      setDescDraft(detail.task.description ?? '');
    }
  }, [detail?.task]);

  const invalidateTaskQueries = () => {
    void queryClient.invalidateQueries({ queryKey: ['task-detail', activeOrgId, taskId] });
    void queryClient.invalidateQueries({ queryKey: ['tasks'] });
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    void queryClient.invalidateQueries({ queryKey: ['projects'] });
  };

  const updateTaskMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      api.patch<TaskDto>(`/api/tasks/${taskId}`, payload),
    onSuccess: () => {
      invalidateTaskQueries();
      toast.success('Task updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteTaskMutation = useMutation({
    mutationFn: () => api.delete(`/api/tasks/${taskId}`),
    onSuccess: () => {
      invalidateTaskQueries();
      toast.success('Task deleted');
      onOpenChange(false);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const createChecklistMutation = useMutation({
    mutationFn: (title: string) =>
      api.post(`/api/tasks/${taskId}/checklists`, { title }),
    onSuccess: () => {
      setNewChecklistTitle('');
      invalidateTaskQueries();
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const addItemMutation = useMutation({
    mutationFn: ({ checklistId, text }: { checklistId: string; text: string }) =>
      api.post(`/api/tasks/${taskId}/checklists/${checklistId}/items`, { text }),
    onSuccess: (_res, vars) => {
      setNewItemText((prev) => ({ ...prev, [vars.checklistId]: '' }));
      invalidateTaskQueries();
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const toggleItemMutation = useMutation({
    mutationFn: ({
      checklistId,
      itemId,
      completed,
    }: {
      checklistId: string;
      itemId: string;
      completed: boolean;
    }) =>
      api.patch(`/api/tasks/${taskId}/checklists/${checklistId}/items/${itemId}`, {
        completed,
      }),
    onSuccess: invalidateTaskQueries,
    onError: (err: Error) => toast.error(err.message),
  });

  const createCommentMutation = useMutation({
    mutationFn: () =>
      api.post<TaskCommentDto>(`/api/tasks/${taskId}/comments`, {
        body: commentBody,
        mentions: mentionIds,
      }),
    onSuccess: () => {
      setCommentBody('');
      setMentionIds([]);
      void queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] });
      invalidateTaskQueries();
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const updateCommentMutation = useMutation({
    mutationFn: ({ commentId, body }: { commentId: string; body: string }) =>
      api.patch(`/api/comments/${commentId}`, { body }),
    onSuccess: () => {
      setEditingCommentId(null);
      void queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteCommentMutation = useMutation({
    mutationFn: (commentId: string) => api.delete(`/api/comments/${commentId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] });
      invalidateTaskQueries();
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const uploadFileMutation = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('projectId', detail!.task.projectId);
      fd.append('taskId', taskId!);
      fd.append('file', file);
      return api.upload<AttachmentDto>('/api/files/upload', fd);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['task-files', taskId] });
      invalidateTaskQueries();
      toast.success('File attached');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteFileMutation = useMutation({
    mutationFn: (fileId: string) => api.delete(`/api/files/${fileId}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['task-files', taskId] });
      invalidateTaskQueries();
      toast.success('Attachment deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const task = detail?.task;

  const toggleLabel = (labelId: string) => {
    if (!task || !canEditTask) return;
    const current = task.labels.map((l) => l.id);
    const next = current.includes(labelId)
      ? current.filter((id) => id !== labelId)
      : [...current, labelId];
    updateTaskMutation.mutate({ labelIds: next });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{task ? `${task.identifier}: ${task.title}` : 'Task Details'}</DialogTitle>
        </DialogHeader>

        {isLoading || !task ? (
          <div className="p-8 text-center text-xs text-muted-foreground">Loading task details...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 max-h-[85vh]">
            {/* Left main content */}
            <div className="md:col-span-2 flex flex-col overflow-y-auto border-b md:border-b-0 md:border-r border-border p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pr-6">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-semibold text-foreground">
                    {task.identifier}
                  </span>
                  {task.project ? (
                    <span className="text-xs text-muted-foreground">{task.project.name}</span>
                  ) : null}
                </div>
                {hasOrgPermission(myRole, 'task:delete') ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-destructive hover:text-destructive"
                    onClick={() => deleteTaskMutation.mutate()}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </Button>
                ) : null}
              </div>

              {/* Editable Title & Description */}
              <div className="space-y-3">
                <Input
                  value={titleDraft}
                  disabled={!canEditTask}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  onBlur={() => {
                    if (canEditTask && titleDraft.trim() && titleDraft !== task.title) {
                      updateTaskMutation.mutate({ title: titleDraft.trim() });
                    }
                  }}
                  className="text-base font-semibold border-transparent px-1 hover:border-border focus-visible:border-input"
                />
                <Textarea
                  value={descDraft}
                  disabled={!canEditTask}
                  placeholder="Add acceptance criteria or technical context..."
                  onChange={(e) => setDescDraft(e.target.value)}
                  onBlur={() => {
                    if (canEditTask && descDraft !== (task.description ?? '')) {
                      updateTaskMutation.mutate({ description: descDraft || null });
                    }
                  }}
                  className="min-h-[96px] text-xs"
                />
              </div>

              {/* Tabs: Checklists, Comments, Attachments, Activity */}
              <Tabs defaultValue="comments" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="comments">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Comments ({comments.length})
                  </TabsTrigger>
                  <TabsTrigger value="checklists">
                    <CheckSquare className="h-3.5 w-3.5" />
                    Checklists ({task.checklistCompleted}/{task.checklistTotal})
                  </TabsTrigger>
                  <TabsTrigger value="files">
                    <Paperclip className="h-3.5 w-3.5" />
                    Files ({attachments.length})
                  </TabsTrigger>
                  <TabsTrigger value="activity">
                    <Activity className="h-3.5 w-3.5" />
                    Activity
                  </TabsTrigger>
                </TabsList>

                {/* Comments */}
                <TabsContent value="comments" className="space-y-4">
                  <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
                    <Textarea
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                      placeholder="Write a comment or update..."
                      className="min-h-[72px] bg-background text-xs"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {members.length > 0 ? (
                        <Select
                          value="add_mention"
                          onValueChange={(uid) => {
                            if (uid === 'add_mention') return;
                            const m = members.find((x) => x.user.id === uid);
                            if (m) {
                              setCommentBody((b) => `${b ? `${b} ` : ''}@${m.user.name} `);
                              setMentionIds((prev) =>
                                prev.includes(uid) ? prev : [...prev, uid]
                              );
                            }
                          }}
                        >
                          <SelectTrigger className="h-7 w-44 text-[11px]">
                            <SelectValue placeholder="@ Mention teammate" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="add_mention">@ Mention teammate</SelectItem>
                            {members.map((m) => (
                              <SelectItem key={m.user.id} value={m.user.id}>
                                {m.user.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <span />
                      )}
                      <Button
                        size="sm"
                        disabled={!commentBody.trim() || createCommentMutation.isPending}
                        onClick={() => createCommentMutation.mutate()}
                      >
                        <Send className="h-3.5 w-3.5" />
                        Comment
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {comments.map((c) => {
                      const isOwn = c.author.id === user?.id;
                      const canDel = isOwn || hasOrgPermission(myRole, 'comment:moderate');
                      return (
                        <div
                          key={c.id}
                          className="rounded-lg border border-border/80 bg-card p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <UserAvatar
                                name={c.author.name}
                                src={c.author.avatarUrl}
                                size="sm"
                              />
                              <span className="text-xs font-semibold">{c.author.name}</span>
                              <span className="text-[11px] text-muted-foreground">
                                {formatRelativeTime(c.createdAt)}
                                {c.editedAt ? ' (edited)' : ''}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {isOwn ? (
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  onClick={() => {
                                    setEditingCommentId(c.id);
                                    setEditingCommentBody(c.body);
                                  }}
                                >
                                  <Pencil className="h-3 w-3" />
                                </Button>
                              ) : null}
                              {canDel ? (
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  className="text-destructive"
                                  onClick={() => deleteCommentMutation.mutate(c.id)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              ) : null}
                            </div>
                          </div>

                          {editingCommentId === c.id ? (
                            <div className="space-y-2">
                              <Textarea
                                value={editingCommentBody}
                                onChange={(e) => setEditingCommentBody(e.target.value)}
                                className="min-h-[60px] text-xs"
                              />
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setEditingCommentId(null)}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    updateCommentMutation.mutate({
                                      commentId: c.id,
                                      body: editingCommentBody,
                                    })
                                  }
                                >
                                  Save
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <p className="whitespace-pre-wrap text-xs text-foreground/90">
                              {c.body}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </TabsContent>

                {/* Checklists */}
                <TabsContent value="checklists" className="space-y-4">
                  {canEditTask ? (
                    <div className="flex gap-2">
                      <Input
                        value={newChecklistTitle}
                        onChange={(e) => setNewChecklistTitle(e.target.value)}
                        placeholder="New checklist title (e.g. QA Sign-off)..."
                        className="h-8 text-xs"
                      />
                      <Button
                        size="sm"
                        disabled={!newChecklistTitle.trim()}
                        onClick={() => createChecklistMutation.mutate(newChecklistTitle.trim())}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </Button>
                    </div>
                  ) : null}

                  {detail.checklists.map((cl) => (
                    <div key={cl.id} className="rounded-lg border border-border p-3 space-y-2.5">
                      <p className="text-xs font-semibold">{cl.title}</p>
                      <div className="space-y-1.5">
                        {cl.items.map((item) => (
                          <label
                            key={item.id}
                            className="flex items-center gap-2 text-xs cursor-pointer"
                          >
                            <Checkbox
                              checked={item.completed}
                              disabled={!canEditTask}
                              onCheckedChange={(checked) =>
                                toggleItemMutation.mutate({
                                  checklistId: cl.id,
                                  itemId: item.id,
                                  completed: Boolean(checked),
                                })
                              }
                            />
                            <span
                              className={
                                item.completed ? 'line-through text-muted-foreground' : ''
                              }
                            >
                              {item.text}
                            </span>
                          </label>
                        ))}
                      </div>
                      {canEditTask ? (
                        <div className="flex gap-2 pt-1">
                          <Input
                            value={newItemText[cl.id] ?? ''}
                            onChange={(e) =>
                              setNewItemText((p) => ({ ...p, [cl.id]: e.target.value }))
                            }
                            placeholder="Add checklist item..."
                            className="h-7 text-xs"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7"
                            disabled={!(newItemText[cl.id] ?? '').trim()}
                            onClick={() =>
                              addItemMutation.mutate({
                                checklistId: cl.id,
                                text: (newItemText[cl.id] ?? '').trim(),
                              })
                            }
                          >
                            Add
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </TabsContent>

                {/* Files */}
                <TabsContent value="files" className="space-y-4">
                  {hasOrgPermission(myRole, 'file:upload') ? (
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-4 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground">
                      <Upload className="h-4 w-4 text-primary" />
                      <span>
                        {uploadFileMutation.isPending
                          ? 'Uploading...'
                          : 'Click to upload attachment (PDF, PNG, JPG, WebP, DOCX, XLSX, ZIP)'}
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) uploadFileMutation.mutate(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  ) : null}

                  <div className="space-y-2">
                    {attachments.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between rounded-lg border border-border p-2.5 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {file.mimeType.startsWith('image/') ? (
                            <img
                              src={file.downloadUrl}
                              alt={file.originalName}
                              className="h-9 w-9 rounded object-cover border border-border"
                            />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded bg-muted">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-medium">{file.originalName}</p>
                            <p className="text-[11px] text-muted-foreground">
                              {formatBytes(file.sizeBytes)} · {file.uploadedBy.name}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon-sm" asChild>
                            <a href={file.downloadUrl} target="_blank" rel="noreferrer">
                              <Download className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                          {(file.uploadedBy.id === user?.id ||
                            hasOrgPermission(myRole, 'file:delete_any')) ? (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="text-destructive"
                              onClick={() => deleteFileMutation.mutate(file.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* Activity */}
                <TabsContent value="activity" className="space-y-2.5">
                  {detail.activity.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-border/70 px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-medium">{log.actor?.name ?? 'System'}</span>{' '}
                        <span className="text-muted-foreground">
                          {log.actionType.replace('.', ' ')}
                        </span>
                      </div>
                      <span className="text-[11px] text-muted-foreground shrink-0">
                        {formatRelativeTime(log.createdAt)}
                      </span>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            {/* Right metadata panel */}
            <div className="bg-muted/25 p-5 space-y-4 overflow-y-auto">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={task.status}
                  disabled={!canEditTask}
                  onValueChange={(status) => updateTaskMutation.mutate({ status })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((s) => (
                      <SelectItem key={s.key} value={s.key}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Priority</Label>
                <Select
                  value={task.priority}
                  disabled={!canEditTask}
                  onValueChange={(priority) =>
                    updateTaskMutation.mutate({ priority: priority as Priority })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {PRIORITY_CONFIG[p].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Assignee</Label>
                <Select
                  value={task.assignee?.id ?? 'unassigned'}
                  disabled={!canEditTask}
                  onValueChange={(v) =>
                    updateTaskMutation.mutate({ assigneeId: v === 'unassigned' ? null : v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Unassigned" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {members
                      .filter((m) => m.role !== 'guest')
                      .map((m) => (
                        <SelectItem key={m.user.id} value={m.user.id}>
                          {m.user.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="detail-due">Due Date</Label>
                <Input
                  id="detail-due"
                  type="date"
                  disabled={!canEditTask}
                  value={task.dueDate ? task.dueDate.slice(0, 10) : ''}
                  onChange={(e) =>
                    updateTaskMutation.mutate({ dueDate: e.target.value || null })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="detail-hours">Estimated Effort (hours)</Label>
                <Input
                  id="detail-hours"
                  type="number"
                  min={0}
                  step={0.5}
                  disabled={!canEditTask}
                  defaultValue={task.estimatedHours ?? ''}
                  onBlur={(e) => {
                    const num = e.target.value ? Number(e.target.value) : null;
                    if (num !== task.estimatedHours) {
                      updateTaskMutation.mutate({ estimatedHours: num });
                    }
                  }}
                />
              </div>

              {labels.length > 0 ? (
                <div className="space-y-1.5">
                  <Label>Labels</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {labels.map((lbl) => {
                      const active = task.labels.some((l) => l.id === lbl.id);
                      return (
                        <button
                          key={lbl.id}
                          type="button"
                          disabled={!canEditTask}
                          onClick={() => toggleLabel(lbl.id)}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-all ${
                            active
                              ? 'border-primary bg-primary/10 text-foreground'
                              : 'border-border bg-card text-muted-foreground opacity-70 hover:opacity-100'
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: lbl.color }}
                          />
                          {lbl.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div className="border-t border-border pt-3 text-[11px] text-muted-foreground space-y-1">
                <p>Reporter: {task.reporter?.name ?? 'Unknown'}</p>
                <p>Created: {formatRelativeTime(task.createdAt)}</p>
                <p>Updated: {formatRelativeTime(task.updatedAt)}</p>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
