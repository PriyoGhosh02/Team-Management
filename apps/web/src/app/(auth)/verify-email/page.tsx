'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, XCircle } from 'lucide-react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function VerifyEmailContent() {
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    token ? 'loading' : 'error'
  );
  const [message, setMessage] = useState(
    token ? 'Verifying your email address...' : 'Missing verification token.'
  );

  useEffect(() => {
    if (!token) return;
    api
      .post('/api/auth/verify-email', { token }, { skipAuth: true, orgId: null })
      .then(() => {
        setStatus('success');
        setMessage('Your email address has been verified successfully.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Invalid or expired link.');
      });
  }, [token]);

  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <CardTitle className="text-base">Email Verification</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {status === 'success' ? (
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
        ) : status === 'error' ? (
          <XCircle className="mx-auto h-10 w-10 text-destructive" />
        ) : null}
        <p className="text-xs text-muted-foreground">{message}</p>
        <Button asChild className="w-full">
          <Link href="/dashboard">Continue to Workspace</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}
