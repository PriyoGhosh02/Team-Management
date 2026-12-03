'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { OrganizationDto, UserDto } from '@strata/shared';
import { api } from '@/lib/api';
import { signInWithGooglePopup } from '@/lib/firebase';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';

interface GoogleAuthButtonProps {
  organizationName?: string;
  disabled?: boolean;
}

export function GoogleAuthButton({ organizationName, disabled }: GoogleAuthButtonProps) {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const setOrganizations = useAuthStore((s) => s.setOrganizations);
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const idToken = await signInWithGooglePopup();
      const trimmedOrg = organizationName?.trim();

      const { data } = await api.post<{
        accessToken: string;
        csrfToken: string;
        user: UserDto;
        isNewUser?: boolean;
      }>(
        '/api/auth/google',
        {
          idToken,
          ...(trimmedOrg && trimmedOrg.length >= 2 ? { organizationName: trimmedOrg } : {}),
        },
        { skipAuth: true, orgId: null }
      );

      setSession(data);
      const meRes = await api.get<{ user: UserDto; organizations: OrganizationDto[] }>(
        '/api/auth/me',
        { orgId: null }
      );
      setOrganizations(meRes.data.organizations);

      toast.success(
        data.isNewUser
          ? `Welcome to WorkSphere, ${data.user.name}! Workspace created.`
          : `Welcome back, ${data.user.name}`
      );
      router.replace('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 pt-1">
      <div className="relative flex items-center justify-center">
        <span className="h-px w-full bg-border" />
        <span className="bg-card px-2.5 text-[11px] uppercase tracking-wider text-muted-foreground shrink-0">
          or continue with
        </span>
        <span className="h-px w-full bg-border" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full gap-2.5 font-medium"
        disabled={disabled || loading}
        onClick={handleGoogleSignIn}
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        <span>{loading ? 'Connecting to Google...' : 'Continue with Google'}</span>
      </Button>
    </div>
  );
}
