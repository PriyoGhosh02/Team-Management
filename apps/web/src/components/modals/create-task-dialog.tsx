'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  CreateTaskInput,
  DEFAULT_TASK_STATUSES,
  OrganizationMemberDto,
  PRIORITIES,
  ProjectDto,
  TaskDto,
  createTaskSchema,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function CreateTaskDialog({
  open,
  onOpenChange,
  defaultProjectId,
  defaultStatus = 'todo',
  defaultDueDate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultProjectId?: string;
  defaultStatus?: string;
  defaultDueDate?: string;
}) {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrg = organizations.find((o) => o.id === activeOrgId);
  const statuses = activeOrg?.settings?.customTaskStatuses ?? DEFAULT_TASK_STATUSES;

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: open && Boolean(activeOrgId),
  });

  const { data: members = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: open && Boolean(activeOrgId),
  });

  const form = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      projectId: defaultProjectId ?? '',
      title: '',
      description: '',
      status: defaultStatus,
      priority: 'medium',
    },
  });

  useEffect(() => {
    if (open) {
      form.setValue('status', defaultStatus);
      if (defaultDueDate) {
        form.setValue('dueDate', defaultDueDate);
      }
      if (defaultProjectId) {
        form.setValue('projectId', defaultProjectId);
      } else if (!form.getValues('projectId') && projects[0]) {
        form.setValue('projectId', projects[0].id);
      }
    }
  }, [open, defaultProjectId, defaultStatus, defaultDueDate, projects, form]);

  const mutation = useMutation({
    mutationFn: (values: CreateTaskInput) =>
      api.post<TaskDto>('/api/tasks', {
        ...values,
        assigneeId: values.assigneeId || null,
        dueDate: values.dueDate || null,
        estimatedHours:
          values.estimatedHours !== undefined && !Number.isNaN(values.estimatedHours)
            ? Number(values.estimatedHours)
            : null,
      }),
    onSuccess: ({ data }) => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success(`Created ${data.identifier}`);
      form.reset({
        projectId: defaultProjectId ?? projects[0]?.id ?? '',
        title: '',
        description: '',
        status: defaultStatus,
        priority: 'medium',
      });
      onOpenChange(false);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Task</DialogTitle>
          <DialogDescription>
            Add a task with assignment, priority, and due date tracking.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Project</Label>
            <Select
              value={form.watch('projectId')}
              onValueChange={(v) => form.setValue('projectId', v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.key} — {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.projectId ? (
              <p className="text-xs text-destructive">{form.formState.errors.projectId.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              placeholder="e.g. Implement webhook signature check"
              {...form.register('title')}
            />
            {form.formState.errors.title ? (
              <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-desc">Description</Label>
            <Textarea
              id="task-desc"
              placeholder="Acceptance criteria, links, or technical notes..."
              {...form.register('description')}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={form.watch('status')}
                onValueChange={(v) => form.setValue('status', v)}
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
                value={form.watch('priority')}
                onValueChange={(v) => form.setValue('priority', v as CreateTaskInput['priority'])}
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
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Assignee</Label>
              <Select
                value={form.watch('assigneeId') ?? 'unassigned'}
                onValueChange={(v) => form.setValue('assigneeId', v === 'unassigned' ? null : v)}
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
              <Label htmlFor="task-due">Due Date</Label>
              <Input id="task-due" type="date" {...form.register('dueDate')} />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Creating...' : 'Create Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
