'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { NotificationDto } from '@strata/shared';
import { api } from '@/lib/api';
import { formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function NotificationsPage() {
  const queryClient = useQueryClient();
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const { data } = useQuery({
    queryKey: ['notifications', activeOrgId],
    queryFn: async () =>
      (
        await api.get<{
          notifications: NotificationDto[];
          unreadCount: number;
        }>('/api/notifications')
      ).data,
    enabled: Boolean(activeOrgId),
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/api/notifications/${id}/read`),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markAllMutation = useMutation({
    mutationFn: () => api.patch('/api/notifications/read-all'),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('All notifications marked as read');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/notifications/${id}`),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const list = (data?.notifications ?? []).filter((n) =>
    filter === 'unread' ? !n.isRead : true
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Real-time alerts for task assignments, mentions, status transitions, and deadlines."
        breadcrumbs={[{ label: 'Strata' }, { label: 'Notifications' }]}
        actions={
          (data?.unreadCount ?? 0) > 0 ? (
            <Button variant="outline" size="sm" onClick={() => markAllMutation.mutate()}>
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </Button>
          ) : null
        }
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as 'all' | 'unread')}>
        <TabsList>
          <TabsTrigger value="all">All ({data?.notifications.length ?? 0})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({data?.unreadCount ?? 0})</TabsTrigger>
        </TabsList>
      </Tabs>

      {list.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          description="You'll receive notifications here when teammates assign tasks or mention you."
        />
      ) : (
        <Card className="divide-y divide-border">
          {list.map((n) => (
            <div
              key={n.id}
              className={`flex items-start justify-between gap-4 p-4 text-xs ${
                !n.isRead ? 'bg-primary/[0.03]' : ''
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  {!n.isRead ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
                  <p className="font-semibold text-foreground">{n.title}</p>
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {n.type.replace(/_/g, ' ')}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{n.description}</p>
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
