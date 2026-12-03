'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Eye, EyeOff, KeyRound, Laptop, Mail, Moon, Sun, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { UserDto } from '@strata/shared';
import { api } from '@/lib/api';
import { cn, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function ProfilePage() {
  const queryClient = useQueryClient();
  const { theme, setTheme } = useTheme();
  const { user, setUser } = useAuthStore();

  const [profileForm, setProfileForm] = useState({
    name: user?.name ?? '',
    jobTitle: user?.jobTitle ?? '',
    bio: user?.bio ?? '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name,
        jobTitle: user.jobTitle ?? '',
        bio: user.bio ?? '',
      });
    }
  }, [user]);

  const { data: sessions = [] } = useQuery({
    queryKey: ['auth-sessions'],
    queryFn: async () =>
      (
        await api.get<
          Array<{
            id: string;
            userAgent: string;
            ipAddress: string;
            createdAt: string;
            isCurrent: boolean;
          }>
        >('/api/auth/sessions', { orgId: null })
      ).data,
  });

  const updateProfileMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      api.patch<UserDto>('/api/auth/me', payload, { orgId: null }),
    onSuccess: ({ data }) => {
      setUser(data);
      toast.success('Profile updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const uploadAvatarMutation = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('avatar', file);
      return api.upload<UserDto>('/api/auth/avatar', fd, { orgId: null });
    },
    onSuccess: ({ data }) => {
      setUser(data);
      toast.success('Avatar updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const changePasswordMutation = useMutation({
    mutationFn: () => api.post('/api/auth/change-password', pwForm, { orgId: null }),
    onSuccess: () => {
      setPwForm({ currentPassword: '', newPassword: '' });
      void queryClient.invalidateQueries({ queryKey: ['auth-sessions'] });
      toast.success('Password updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const revokeSessionMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/auth/sessions/${id}`, { orgId: null }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['auth-sessions'] });
      toast.success('Session revoked');
    },
  });

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        title="My Profile"
        description="Manage personal identity, avatar, notification preferences, password security, and active devices."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Profile' }]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile Details */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
            <CardDescription>Displayed on tasks, comments, and workspace member directories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <UserAvatar name={user?.name ?? 'User'} src={user?.avatarUrl} size="lg" />
              <div>
                <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-muted">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadAvatarMutation.isPending ? 'Uploading...' : 'Upload Avatar'}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadAvatarMutation.mutate(f);
                      e.target.value = '';
                    }}
                  />
                </label>
                <p className="mt-1 text-[11px] text-muted-foreground">PNG, JPG, or WebP up to 2 MB.</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prof-name">Full Name</Label>
              <Input
                id="prof-name"
                value={profileForm.name}
                onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prof-email">Account Email</Label>
              <div className="flex items-center gap-2">
                <Input id="prof-email" value={user?.email ?? ''} disabled />
                {user?.isEmailVerified ? (
                  <Badge variant="success">Verified</Badge>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      api
                        .post('/api/auth/resend-verification', {}, { orgId: null })
                        .then(() => toast.success('Verification email sent'))
                    }
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Verify
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prof-title">Role / Job Title</Label>
              <Input
                id="prof-title"
                placeholder="e.g. Senior Frontend Developer"
                value={profileForm.jobTitle}
                onChange={(e) => setProfileForm((p) => ({ ...p, jobTitle: e.target.value }))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prof-bio">Bio</Label>
              <Textarea
                id="prof-bio"
                placeholder="Tell your team what you focus on..."
                value={profileForm.bio}
                onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
              />
            </div>

            <Button
              disabled={updateProfileMutation.isPending}
              onClick={() =>
                updateProfileMutation.mutate({
                  name: profileForm.name,
                  jobTitle: profileForm.jobTitle || null,
                  bio: profileForm.bio || null,
                })
              }
            >
              {updateProfileMutation.isPending ? 'Saving...' : 'Save Profile'}
            </Button>
          </CardContent>
        </Card>

        {/* Right Column: Theme + Password */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance & Account Preferences</CardTitle>
              <CardDescription>Choose your preferred interface theme across WorkSphere</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
                { id: 'system', label: 'System', icon: Laptop },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    className={cn(
                      'flex flex-col items-center gap-1.5 rounded-lg border py-3 text-xs font-medium transition-colors',
                      active
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:bg-muted/40'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Password Management</CardTitle>
              <CardDescription>Rotate your password and invalidate other sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label>Current Password</Label>
                <div className="relative">
                  <Input
                    type={showCurrentPw ? 'text' : 'password'}
                    className="pr-9"
                    value={pwForm.currentPassword}
                    onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showCurrentPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>New Password</Label>
                <div className="relative">
                  <Input
                    type={showNewPw ? 'text' : 'password'}
                    className="pr-9"
                    value={pwForm.newPassword}
                    onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showNewPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button
                disabled={changePasswordMutation.isPending}
                onClick={() => changePasswordMutation.mutate()}
              >
                <KeyRound className="h-3.5 w-3.5" />
                Update Password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Row: Notifications & Active Sessions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card id="notifications">
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Fine-tune inbox alerts for your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {user ? (
              (
                [
                  ['taskAssigned', 'Task assigned to you'],
                  ['deadlineChanged', 'Task deadline updated'],
                  ['mentioned', 'Mentioned in a comment'],
                  ['statusChanged', 'Task status changes'],
                  ['projectAssigned', 'Project assigned to your team'],
                  ['deadlineApproaching', 'Approaching deadline reminders (24h)'],
                  ['invitation', 'Workspace invitations'],
                  ['emailDigest', 'Email notifications digest'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span>{label}</span>
                  <Switch
                    checked={user.notificationPreferences[key]}
                    onCheckedChange={(val) =>
                      updateProfileMutation.mutate({
                        notificationPreferences: { [key]: val },
                      })
                    }
                  />
                </div>
              ))
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Sessions ({sessions.length})</CardTitle>
            <CardDescription>Devices currently signed in with refresh-token security</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 text-xs"
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium">{s.userAgent}</span>
                    {s.isCurrent ? <Badge variant="success">Current</Badge> : null}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    IP: {s.ipAddress} · Started {formatRelativeTime(s.createdAt)}
                  </p>
                </div>
                {!s.isCurrent ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => revokeSessionMutation.mutate(s.id)}
                  >
                    Revoke
                  </Button>
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

