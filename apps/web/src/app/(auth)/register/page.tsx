'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { OrganizationDto, RegisterInput, UserDto, registerSchema } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const setOrganizations = useAuthStore((s) => s.setOrganizations);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', organizationName: '' },
  });

  const onSubmit = async (values: RegisterInput) => {
    setSubmitting(true);
    try {
      const { data } = await api.post<{
        accessToken: string;
        csrfToken: string;
        user: UserDto;
      }>('/api/auth/register', values, { skipAuth: true, orgId: null });

      setSession(data);
      const meRes = await api.get<{ user: UserDto; organizations: OrganizationDto[] }>(
        '/api/auth/me',
        { orgId: null }
      );
      setOrganizations(meRes.data.organizations);
      toast.success('Account and workspace created! Check your email to verify.');
      router.replace('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-subtle">
              S
            </div>
            <span className="text-lg font-semibold tracking-tight">Strata</span>
          </Link>
          <p className="text-xs text-muted-foreground">
            Create your account and organization workspace
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Get Started</CardTitle>
            <CardDescription>
              Set up your team workspace in under a minute.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="reg-name">Full Name</Label>
                <Input id="reg-name" placeholder="Alex Rivera" {...form.register('name')} />
                {form.formState.errors.name ? (
                  <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-email">Work Email</Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="alex@studio.com"
                  {...form.register('email')}
                />
                {form.formState.errors.email ? (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-org">Organization Name (Optional)</Label>
                <Input
                  id="reg-org"
                  placeholder="e.g. Northstar Digital"
                  {...form.register('organizationName')}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-password">Password</Label>
                <Input
                  id="reg-password"
                  type="password"
                  placeholder="Min 8 chars, upper, lower & digit"
                  {...form.register('password')}
                />
                {form.formState.errors.password ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? 'Creating workspace...' : 'Create Account'}
              </Button>
            </form>

            <GoogleAuthButton
              organizationName={form.watch('organizationName')}
              disabled={submitting}
            />

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
