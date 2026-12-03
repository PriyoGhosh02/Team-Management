'use client';

import { useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import { ClientToServerEvents, ServerToClientEvents } from '@strata/shared';
import { toast } from 'sonner';
import { API_BASE_URL } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';

let sharedSocket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export function getActiveSocket() {
  return sharedSocket;
}

export function useOrganizationSocket() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!accessToken) {
      if (sharedSocket) {
        sharedSocket.disconnect();
        sharedSocket = null;
      }
      return;
    }

    const socketUrl =
      process.env.NEXT_PUBLIC_SOCKET_URL?.replace(/\/$/, '') || API_BASE_URL;

    const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(socketUrl, {
      auth: { token: accessToken },
      transports: ['websocket', 'polling'],
      autoConnect: true,
    });

    sharedSocket = socket;

    const joinOrg = () => {
      if (activeOrgId) {
        socket.emit('join:organization', activeOrgId);
      }
    };

    socket.on('connect', joinOrg);

    socket.on('task:created', () => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
    });

    socket.on('task:updated', () => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['task-detail'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    });

    socket.on('task:deleted', () => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
    });

    socket.on('task:statusChanged', () => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
    });

    socket.on('comment:created', ({ taskId }) => {
      void queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] });
      void queryClient.invalidateQueries({ queryKey: ['tasks'] });
    });

    socket.on('project:updated', () => {
      void queryClient.invalidateQueries({ queryKey: ['projects'] });
      void queryClient.invalidateQueries({ queryKey: ['project-detail'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    });

    socket.on('member:joined', () => {
      void queryClient.invalidateQueries({ queryKey: ['org-members'] });
      void queryClient.invalidateQueries({ queryKey: ['invitations'] });
    });

    socket.on('notification:created', ({ notification }) => {
      void queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.info(notification.title, {
        description: notification.description,
      });
    });

    return () => {
      socket.disconnect();
      if (sharedSocket === socket) {
        sharedSocket = null;
      }
    };
  }, [accessToken, activeOrgId, queryClient]);
}

export function useProjectRoom(projectId: string | null | undefined) {
  useEffect(() => {
    const socket = sharedSocket;
    if (!socket || !projectId) return;

    socket.emit('join:project', projectId);
    return () => {
      socket.emit('leave:project', projectId);
    };
  }, [projectId]);
}
