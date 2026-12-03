'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { AuthShell } from '@/components/auth/auth-shell';

function VerifyEmailContent() {
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const { accessToken } = useAuthStore();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(token ? 'loading' : 'error');
  const [message, setMessage] = useState(
    token ? 'Verifying your email address...' : 'Missing verification token in URL.'
  );
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!token) return;
    api
      .post('/api/auth/verify-email', { token }, { skipAuth: true, orgId: null })
      .then(() => {
        setStatus('success');
        setMessage('Your email has been verified. You have full access to your WorkSphere workspace.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Invalid or expired verification token.');
      });
  }, [token]);

  const handleResend = async () => {
    setResending(true);
    try {
      await api.post('/api/auth/resend-verification', {}, { orgId: null });
      toast.success('Verification email resent.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to resend verification email');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center space-y-4 py-2">
      {status === 'loading' && <Loader2 className="h-9 w-9 animate-spin text-primary" />}
      {status === 'success' && <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />}
      {status === 'error' && <XCircle className="h-10 w-10 text-destructive" />}

      <p className="text-xs leading-relaxed text-muted-foreground">{message}</p>

      <div className="flex w-full flex-col gap-2 pt-1">
        <Button asChild className="w-full">
          <Link href={status === 'success' && accessToken ? '/dashboard' : '/login'}>
            {status === 'success' && accessToken ? 'Go to Workspace' : 'Continue to Sign In'}
          </Link>
        </Button>
        {status === 'error' && accessToken && (
          <Button variant="outline" onClick={handleResend} disabled={resending}>
            {resending ? 'Sending...' : 'Resend Verification Email'}
          </Button>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Email verification"
      description="Confirming your WorkSphere account email address."
    >
      <Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
        <VerifyEmailContent />
      </Suspense>
    </AuthShell>
  );
}
