'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  CreateInvitationInput,
  InvitationDto,
  ORG_ROLE_LABELS,
  ProjectDto,
  createInvitationSchema,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function InviteMemberDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrg = organizations.find((o) => o.id === activeOrgId);

  const form = useForm<CreateInvitationInput>({
    resolver: zodResolver(createInvitationSchema),
    defaultValues: {
      email: '',
      role: 'team_member',
      projectIds: [],
      expiresInDays: 7,
    },
  });

  const selectedRole = form.watch('role');
  const selectedProjects = form.watch('projectIds') ?? [];

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: open && Boolean(activeOrgId),
  });

  const mutation = useMutation({
    mutationFn: (values: CreateInvitationInput) =>
      api.post<InvitationDto>(`/api/organizations/${activeOrgId}/invitations`, values),
    onSuccess: ({ data }) => {
      void queryClient.invalidateQueries({ queryKey: ['invitations'] });
      toast.success(`Invitation sent to ${data.email}`);
      form.reset();
      onOpenChange(false);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const allowedRoles =
    activeOrg?.myRole === 'org_owner'
      ? (['org_admin', 'project_manager', 'team_member', 'guest'] as const)
      : activeOrg?.myRole === 'org_admin'
        ? (['project_manager', 'team_member', 'guest'] as const)
        : (['team_member', 'guest'] as const);

  const toggleProject = (pid: string) => {
    const next = selectedProjects.includes(pid)
      ? selectedProjects.filter((id) => id !== pid)
      : [...selectedProjects, pid];
    form.setValue('projectIds', next);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite Team Member</DialogTitle>
          <DialogDescription>
            Send a secure, expiring email invitation to join {activeOrg?.name}.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="invite-email">Email Address</Label>
            <Input
              id="invite-email"
              type="email"
              placeholder="colleague@company.com"
              {...form.register('email')}
            />
            {form.formState.errors.email ? (
              <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label>Role</Label>
            <Select
              value={selectedRole}
              onValueChange={(v) =>
                form.setValue('role', v as CreateInvitationInput['role'])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {allowedRoles.map((r) => (
                  <SelectItem key={r} value={r}>
                    {ORG_ROLE_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {projects.length > 0 ? (
            <div className="space-y-2">
              <Label>
                Grant Access to Specific Projects{' '}
                {selectedRole === 'guest' ? '(Required for Guests)' : '(Optional)'}
              </Label>
              <div className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2.5">
                {projects.map((p) => (
                  <label
                    key={p.id}
                    className="flex items-center gap-2 text-xs cursor-pointer py-0.5"
                  >
                    <Checkbox
                      checked={selectedProjects.includes(p.id)}
                      onCheckedChange={() => toggleProject(p.id)}
                    />
                    <span className="font-mono text-[11px] text-muted-foreground">{p.key}</span>
                    <span className="truncate">{p.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Sending...' : 'Send Invitation'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
