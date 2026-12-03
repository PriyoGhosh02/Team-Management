'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  CreateTeamInput,
  OrganizationMemberDto,
  TeamDto,
  createTeamSchema,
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

export function CreateTeamDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);

  const form = useForm<CreateTeamInput>({
    resolver: zodResolver(createTeamSchema),
    defaultValues: { name: '', description: '', color: '#4f46e5' },
  });

  const { data: members = [] } = useQuery({
    queryKey: ['org-members', activeOrgId],
    queryFn: async () =>
      (await api.get<OrganizationMemberDto[]>(`/api/organizations/${activeOrgId}/members`)).data,
    enabled: open && Boolean(activeOrgId),
  });

  const mutation = useMutation({
    mutationFn: (values: CreateTeamInput) => api.post<TeamDto>('/api/teams', values),
    onSuccess: ({ data }) => {
      void queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success(`Team "${data.name}" created`);
      form.reset();
      onOpenChange(false);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Team</DialogTitle>
          <DialogDescription>
            Group organization members into squads with dedicated projects and activity.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="team-name">Team Name</Label>
            <Input
              id="team-name"
              placeholder="e.g. Frontend Experience"
              {...form.register('name')}
            />
            {form.formState.errors.name ? (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            ) : null}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="team-desc">Description</Label>
            <Textarea
              id="team-desc"
              placeholder="Team responsibilities and focus..."
              {...form.register('description')}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Team Leader</Label>
            <Select
              value={form.watch('leaderId') ?? 'none'}
              onValueChange={(v) => form.setValue('leaderId', v === 'none' ? null : v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Optional team leader" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No leader assigned</SelectItem>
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
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Creating...' : 'Create Team'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
