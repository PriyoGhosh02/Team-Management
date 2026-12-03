'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { ORG_ROLE_LABELS, OrganizationDto, OrgRole, UserDto } from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { AuthShell } from '@/components/auth/auth-shell';

interface InvitationPreview {
  email: string;
  role: OrgRole;
  organizationName: string | null;
  invitedBy: { name: string; email: string } | null;
  expiresAt: string;
}

function AcceptInvitationContent() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const { accessToken, user, setSession, setOrganizations, setActiveOrgId } = useAuthStore();

  const [loading, setLoading] = useState(true);
  const [invitation, setInvitation] = useState<InvitationPreview | null>(null);
  const [accountExists, setAccountExists] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token) {
      setError('Invitation token is missing.');
      setLoading(false);
      return;
    }

    api
      .get<{ invitation: InvitationPreview; accountExists: boolean }>(
        `/api/invitations/preview?token=${encodeURIComponent(token)}`,
        { skipAuth: true, orgId: null }
      )
      .then((res) => {
        setInvitation(res.data.invitation);
        setAccountExists(res.data.accountExists);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Invitation is invalid or expired.');
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = accessToken
        ? { token }
        : { token, name: name.trim(), password };
      const { data } = await api.post<{
        organizationId: string;
        accessToken?: string;
        csrfToken?: string;
        user: UserDto;
      }>('/api/invitations/accept', payload, {
        skipAuth: !accessToken,
        orgId: null,
      });

      if (data.accessToken && data.csrfToken) {
        setSession({ accessToken: data.accessToken, csrfToken: data.csrfToken, user: data.user });
      }
      const meRes = await api.get<{ user: UserDto; organizations: OrganizationDto[] }>(
        '/api/auth/me',
        { orgId: null }
      );
      setOrganizations(meRes.data.organizations);
      setActiveOrgId(data.organizationId);
      toast.success(`Joined ${invitation?.organizationName ?? 'workspace'}!`);
      router.replace('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to accept invitation');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-xs text-muted-foreground">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
        <span>Loading invitation details...</span>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3.5 text-xs text-destructive">
          {error ?? 'Invitation not found.'}
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link href="/login">Go to Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-border bg-muted/40 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-foreground">
            {invitation.organizationName ?? 'Workspace'}
          </span>
          <Badge variant="default">{ORG_ROLE_LABELS[invitation.role]}</Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {invitation.invitedBy?.name ?? 'A workspace admin'} invited{' '}
          <span className="font-medium text-foreground">{invitation.email}</span> to collaborate on
          WorkSphere.
        </p>
      </div>

      {accessToken ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
            <span>
              Signed in as <strong className="text-foreground">{user?.email}</strong>
            </span>
          </div>
          <Button onClick={handleAccept} className="w-full" disabled={submitting}>
            {submitting ? 'Joining...' : 'Accept Invitation'}
          </Button>
        </div>
      ) : accountExists ? (
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            An account already exists for <strong className="text-foreground">{invitation.email}</strong>. Sign
            in first, then return to this invitation link to join the workspace.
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
              placeholder="Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="inv-pass">Create Password</Label>
            <div className="relative">
              <Input
                id="inv-pass"
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Min 8 chars, upper, lower & digit"
                className="pr-9"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Accept & Create Account'}
          </Button>
        </form>
      )}
    </div>
  );
}

export default function AcceptInvitationPage() {
  return (
    <AuthShell
      title="Workspace invitation"
      description="Join your organization in WorkSphere to start collaborating."
    >
      <Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
        <AcceptInvitationContent />
      </Suspense>
    </AuthShell>
  );
}
