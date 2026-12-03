'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, Check, CheckCheck, SlidersHorizontal, Trash2 } from 'lucide-react';
import { NotificationDto } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { cn, formatRelativeTime } from '@/lib/utils';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';

type InboxCategory = 'all' | 'unread' | 'assignments' | 'mentions' | 'updates' | 'deadlines' | 'invitations';

const CATEGORY_TABS: Array<{ id: InboxCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'mentions', label: 'Mentions' },
  { id: 'updates', label: 'Project Updates' },
  { id: 'deadlines', label: 'Deadlines' },
  { id: 'invitations', label: 'Invitations' },
];

export default function NotificationsPage() {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const [category, setCategory] = useState<InboxCategory>('all');

  const { data } = useQuery({
    queryKey: ['notifications', activeOrgId],
    queryFn: async () =>
      (await api.get<{ notifications: NotificationDto[]; unreadCount: number }>('/api/notifications')).data,
    enabled: Boolean(activeOrgId),
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/api/notifications/${id}/read`),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markAllMutation = useMutation({
    mutationFn: () => api.patch('/api/notifications/read-all'),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/notifications/${id}`),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const allNotifications = data?.notifications ?? [];

  const filteredList = useMemo(() => {
    switch (category) {
      case 'unread':
        return allNotifications.filter((n) => !n.isRead);
      case 'assignments':
        return allNotifications.filter(
          (n) => n.type === 'task_assigned' || n.type === 'project_assigned_to_team'
        );
      case 'mentions':
        return allNotifications.filter((n) => n.type === 'comment_mentioned');
      case 'updates':
        return allNotifications.filter(
          (n) => n.type === 'task_status_changed' || n.type === 'deadline_changed'
        );
      case 'deadlines':
        return allNotifications.filter((n) => n.type === 'deadline_approaching');
      case 'invitations':
        return allNotifications.filter((n) => n.type === 'project_invitation');
      default:
        return allNotifications;
    }
  }, [allNotifications, category]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inbox & Notifications"
        description={`${data?.unreadCount ?? 0} unread alerts across assignments, mentions, deadlines, and workspace invitations.`}
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Inbox' }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/settings">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Preferences
              </Link>
            </Button>
            {(data?.unreadCount ?? 0) > 0 ? (
              <Button size="sm" onClick={() => markAllMutation.mutate()}>
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all as read
              </Button>
            ) : null}
          </div>
        }
      />

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_TABS.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={cn(
                'rounded-md border px-2.5 py-1 text-xs font-medium transition-colors',
                active
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
              {tab.id === 'unread' && (data?.unreadCount ?? 0) > 0 ? (
                <span className="ml-1.5 rounded-full bg-primary px-1.5 py-0 text-[10px] text-primary-foreground">
                  {data!.unreadCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {filteredList.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={category === 'unread' ? 'No unread notifications' : 'Nothing in this inbox view'}
          description="You will see updates here when teammates assign tasks, mention you, update project status, or send workspace invitations."
        />
      ) : (
        <Card className="divide-y divide-border">
          {filteredList.map((n) => (
            <div
              key={n.id}
              className={cn(
                'flex items-start justify-between gap-4 p-4 text-xs transition-colors',
                !n.isRead ? 'bg-primary/[0.03]' : 'hover:bg-muted/30'
              )}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {!n.isRead ? <span className="h-2 w-2 rounded-full bg-primary shrink-0" /> : null}
                  <p className="font-semibold text-foreground">{n.title}</p>
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {n.type.replace(/_/g, ' ')}
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">{n.description}</p>
                <div className="flex items-center gap-3 pt-1 text-[11px] text-muted-foreground">
                  <span>{formatRelativeTime(n.createdAt)}</span>
                  {n.actionUrl ? (
                    <Link
                      href={n.actionUrl}
                      className="font-medium text-primary hover:underline"
                      onClick={() => !n.isRead && markReadMutation.mutate(n.id)}
                    >
                      Open item →
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {!n.isRead ? (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    title="Mark as read"
                    onClick={() => markReadMutation.mutate(n.id)}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                ) : null}
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive"
                  title="Delete"
                  onClick={() => deleteMutation.mutate(n.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
