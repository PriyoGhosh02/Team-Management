'use client';

import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { OrganizationDto, UserDto } from '@strata/shared';
import { api, refreshAccessToken } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { TooltipProvider } from '@/components/ui/tooltip';

function AuthBootstrapper({ children }: { children: React.ReactNode }) {
  const setBootstrapped = useAuthStore((s) => s.setBootstrapped);
  const setOrganizations = useAuthStore((s) => s.setOrganizations);
  const setUser = useAuthStore((s) => s.setUser);
  const accessToken = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const token = useAuthStore.getState().accessToken ?? (await refreshAccessToken());
        if (token && active) {
          const { data } = await api.get<{
            user: UserDto;
            organizations: OrganizationDto[];
          }>('/api/auth/me', { orgId: null });
          if (active) {
            setUser(data.user);
            setOrganizations(data.organizations);
          }
        }
      } catch {
        // Unauthenticated visitor
      } finally {
        if (active) {
          setBootstrapped(true);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [setBootstrapped, setOrganizations, setUser]);

  // Keep organizations synced whenever a fresh token arrives (e.g. after login/register)
  useEffect(() => {
    if (!accessToken) return;
    api
      .get<{ user: UserDto; organizations: OrganizationDto[] }>('/api/auth/me', {
        orgId: null,
      })
      .then(({ data }) => {
        setUser(data.user);
        setOrganizations(data.organizations);
      })
      .catch(() => undefined);
  }, [accessToken, setOrganizations, setUser]);

  return <>{children}</>;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 20 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider delayDuration={250}>
          <AuthBootstrapper>{children}</AuthBootstrapper>
          <Toaster richColors position="bottom-right" closeButton />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
