'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import { OrganizationDto, RegisterInput, UserDto, registerSchema } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthShell } from '@/components/auth/auth-shell';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const setOrganizations = useAuthStore((s) => s.setOrganizations);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      organizationName: '',
    },
  });

  const passwordValue = form.watch('password') || '';

  const onSubmit = async (values: RegisterInput) => {
    setSubmitting(true);
    try {
      const payload = {
        ...values,
        organizationName: values.organizationName?.trim() || undefined,
      };
      const { data } = await api.post<{
        accessToken: string;
        csrfToken: string;
        user: UserDto;
        organization?: OrganizationDto;
      }>('/api/auth/register', payload, { skipAuth: true, orgId: null });

      setSession({
        accessToken: data.accessToken,
        csrfToken: data.csrfToken,
        user: data.user,
      });
      if (data.organization) {
        setOrganizations([data.organization]);
      } else {
        const meRes = await api.get<{ user: UserDto; organizations: OrganizationDto[] }>(
          '/api/auth/me',
          { orgId: null }
        );
        setOrganizations(meRes.data.organizations);
      }
      toast.success('Workspace created! Welcome to WorkSphere.');
      router.replace('/onboarding');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to register');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your WorkSphere workspace"
      description="Start managing projects, sprints, and team workflows in minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="reg-name">Full Name</Label>
          <Input id="reg-name" placeholder="Alex Morgan" {...form.register('name')} />
          {form.formState.errors.name && (
            <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-email">Work Email</Label>
          <Input
            id="reg-email"
            type="email"
            placeholder="alex@acmedigital.studio"
            {...form.register('email')}
          />
          {form.formState.errors.email && (
            <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-org">Organization Name (Optional)</Label>
          <Input
            id="reg-org"
            placeholder="Acme Digital Studio"
            {...form.register('organizationName')}
          />
          {form.formState.errors.organizationName && (
            <p className="text-xs text-destructive">
              {form.formState.errors.organizationName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-password">Password</Label>
          <div className="relative">
            <Input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Min 8 chars, upper, lower & digit"
              className="pr-9"
              {...form.register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide secret characters' : 'Reveal secret characters'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {passwordValue.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-0.5 text-[11px] text-muted-foreground">
              <span className={passwordValue.length >= 8 ? 'text-emerald-600 dark:text-emerald-400' : ''}>
                8+ chars
              </span>
              <span className={/[A-Z]/.test(passwordValue) ? 'text-emerald-600 dark:text-emerald-400' : ''}>
                1 uppercase
              </span>
              <span className={/[a-z]/.test(passwordValue) ? 'text-emerald-600 dark:text-emerald-400' : ''}>
                1 lowercase
              </span>
              <span className={/\d/.test(passwordValue) ? 'text-emerald-600 dark:text-emerald-400' : ''}>
                1 digit
              </span>
            </div>
          )}
          {form.formState.errors.password && (
            <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating workspace...' : 'Create Account'}
        </Button>
      </form>

      <div className="mt-4">
        <GoogleAuthButton
          organizationName={form.watch('organizationName')}
          disabled={submitting}
        />
      </div>
    </AuthShell>
  );
}
