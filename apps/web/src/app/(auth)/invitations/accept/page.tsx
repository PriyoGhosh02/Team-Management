'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { InvitationDto, ORG_ROLE_LABELS } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function AcceptInvitationContent() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);
  const setActiveOrgId = useAuthStore((s) => s.setActiveOrgId);

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { data: preview, isLoading, error } = useQuery({
    queryKey: ['invitation-preview', token],
    queryFn: async () => {
      const res = await api.get<{ invitation: InvitationDto; accountExists: boolean }>(
        `/api/invitations/preview?token=${encodeURIComponent(token)}`,
        { skipAuth: true, orgId: null }
      );
      return res.data;
    },
    enabled: Boolean(token),
  });

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post<{ organization: { id: string } }>(
        '/api/invitations/accept',
        {
          token,
          ...(accessToken ? {} : { name, password }),
        },
        { orgId: null }
      );
      setActiveOrgId(res.data.organization.id);
      toast.success('Invitation accepted!');
      router.replace(accessToken ? '/dashboard' : '/login');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to accept invitation');
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-base">Invalid Invitation Link</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return <div className="text-xs text-muted-foreground">Loading invitation...</div>;
  }

  if (error || !preview) {
    return (
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-base">Invitation Unavailable</CardTitle>
          <CardDescription>
            {error instanceof Error ? error.message : 'This invitation may have expired or been revoked.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const { invitation, accountExists } = preview;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-base">
          Join {invitation.organizationName ?? 'Workspace'}
        </CardTitle>
        <CardDescription>
          {invitation.invitedBy?.name ?? 'A team admin'} invited{' '}
          <span className="font-medium text-foreground">{invitation.email}</span> as{' '}
          <Badge variant="default">{ORG_ROLE_LABELS[invitation.role]}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {accessToken ? (
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground">
              Signed in as <span className="font-medium text-foreground">{user?.email}</span>.
            </p>
            <Button onClick={handleAccept} className="w-full" disabled={submitting}>
              {submitting ? 'Joining...' : 'Accept Invitation'}
            </Button>
          </div>
        ) : accountExists ? (
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground">
              An account already exists for <strong>{invitation.email}</strong>. Sign in first, then return to this link to accept.
            </p>
            <Button asChild className="w-full">
              <Link href="/login">Sign In to Accept</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleAccept} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="inv-name">Your Name</Label>
              <Input
                id="inv-name"
                required
                placeholder="Jordan Vance"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="inv-pass">Create Password</Label>
              <Input
                id="inv-pass"
                type="password"
                required
                placeholder="Min 8 chars, upper, lower & digit"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Accept & Create Account'}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

export default function AcceptInvitationPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
        <AcceptInvitationContent />
      </Suspense>
    </div>
  );
}
