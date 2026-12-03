'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  FolderKanban,
  Laptop,
  Moon,
  Plus,
  Rocket,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  ORG_ROLE_LABELS,
  OrgRole,
  OrganizationDto,
  PRIORITIES,
  Priority,
  ProjectDto,
} from '@strata/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 1, label: 'Welcome', icon: Sparkles },
  { id: 2, label: 'Organization', icon: Building2 },
  { id: 3, label: 'Team Type', icon: Laptop },
  { id: 4, label: 'Invite Team', icon: UserPlus },
  { id: 5, label: 'First Project', icon: FolderKanban },
  { id: 6, label: 'Preferences', icon: Sliders },
  { id: 7, label: 'Ready', icon: Rocket },
] as const;

const ORG_TYPES = [
  {
    id: 'software_development',
    title: 'Software Development Team',
    description: 'Sprint cycles, issue tracking, architecture reviews, and release boards.',
  },
  {
    id: 'digital_agency',
    title: 'Digital Agency',
    description: 'Multi-client deliverables, design QA, shared client spaces, and milestones.',
  },
  {
    id: 'startup_team',
    title: 'Startup Team',
    description: 'Fast cross-functional execution across product, growth, and engineering.',
  },
  {
    id: 'freelancer_studio',
    title: 'Freelancer / Independent Studio',
    description: 'Lightweight client project tracking, deliverables, and deadline focus.',
  },
  {
    id: 'remote_organization',
    title: 'Remote Organization',
    description: 'Async notifications, clear ownership, timezone schedules, and handoffs.',
  },
] as const;

interface PendingInvite {
  email: string;
  role: Exclude<OrgRole, 'org_owner'>;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { user, organizations, activeOrgId, setOrganizations, setActiveOrgId } = useAuthStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId) ?? organizations[0] ?? null;

  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);

  // Step 2: Organization state
  const [orgMode, setOrgMode] = useState<'current' | 'new'>(activeOrg ? 'current' : 'new');
  const [orgName, setOrgName] = useState(activeOrg ? activeOrg.name : 'Acme Digital Studio');
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgDesc, setNewOrgDesc] = useState('');

  // Step 3: Organization Type
  const [orgType, setOrgType] = useState<string>('software_development');

  // Step 4: Team invitations
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Exclude<OrgRole, 'org_owner'>>('team_member');
  const [inviteQueue, setInviteQueue] = useState<PendingInvite[]>([]);
  const [sentInviteCount, setSentInviteCount] = useState(0);

  // Step 5: First Project
  const [projectName, setProjectName] = useState('Website Redesign');
  const [projectKey, setProjectKey] = useState('WEB');
  const [projectDesc, setProjectDesc] = useState(
    'Redesign marketing pages, responsive components, and design system tokens.'
  );
  const [projectPriority, setProjectPriority] = useState<Priority>('high');
  const [createdProject, setCreatedProject] = useState<ProjectDto | null>(null);

  // Step 6: Preferences
  const [defaultLanding, setDefaultLanding] = useState<'overview' | 'dashboard' | 'my-tasks'>('overview');
  const [weekStart, setWeekStart] = useState<'monday' | 'sunday'>('monday');
  const [compactDensity, setCompactDensity] = useState(false);

  const progressPct = useMemo(() => Math.round((step / STEPS.length) * 100), [step]);

  const handleSaveOrgStep = async () => {
    if (orgMode === 'new') {
      const trimmed = newOrgName.trim();
      if (trimmed.length < 2) {
        toast.error('Please enter an organization name of at least 2 characters.');
        return;
      }
      setBusy(true);
      try {
        const res = await api.post<OrganizationDto>(
          '/api/organizations',
          { name: trimmed, description: newOrgDesc.trim() || undefined },
          { orgId: null }
        );
        const me = await api.get<{ organizations: OrganizationDto[] }>('/api/auth/me', {
          orgId: null,
        });
        setOrganizations(me.data.organizations);
        setActiveOrgId(res.data.id);
        toast.success(`Created workspace "${res.data.name}"`);
        setStep(3);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Could not create organization');
      } finally {
        setBusy(false);
      }
      return;
    }

    if (activeOrg && orgName.trim() && orgName.trim() !== activeOrg.name) {
      setBusy(true);
      try {
        const res = await api.patch<OrganizationDto>(
          `/api/organizations/${activeOrg.id}`,
          { name: orgName.trim() },
          { orgId: activeOrg.id }
        );
        setOrganizations(organizations.map((o) => (o.id === res.data.id ? res.data : o)));
        toast.success('Workspace name updated');
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Unable to update organization name');
        setBusy(false);
        return;
      } finally {
        setBusy(false);
      }
    }
    setStep(3);
  };

  const handleSaveOrgType = async () => {
    const selected = ORG_TYPES.find((t) => t.id === orgType);
    if (activeOrg && selected && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(`worksphere_org_type_${activeOrg.id}`, selected.title);
      } catch {
        // Ignore storage error
      }
    }
    setStep(4);
  };

  const handleQueueInvite = () => {
    const cleaned = inviteEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes('@')) {
      toast.error('Enter a valid email address');
      return;
    }
    if (inviteQueue.some((i) => i.email === cleaned)) {
      toast.error('That email is already queued');
      return;
    }
    setInviteQueue((prev) => [...prev, { email: cleaned, role: inviteRole }]);
    setInviteEmail('');
  };

  const handleSendInvites = async () => {
    if (!activeOrg || inviteQueue.length === 0) {
      setStep(5);
      return;
    }
    setBusy(true);
    let sent = 0;
    try {
      for (const item of inviteQueue) {
        await api.post(`/api/organizations/${activeOrg.id}/invitations`, {
          email: item.email,
          role: item.role,
        });
        sent += 1;
      }
      setSentInviteCount((prev) => prev + sent);
      setInviteQueue([]);
      toast.success(`Sent ${sent} workspace invitation${sent > 1 ? 's' : ''}`);
      setStep(5);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Some invitations could not be sent');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateFirstProject = async () => {
    if (createdProject) {
      setStep(6);
      return;
    }
    const cleanName = projectName.trim();
    const cleanKey = projectKey.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
    if (cleanName.length < 2 || cleanKey.length < 2) {
      toast.error('Project name and 2-10 character key are required.');
      return;
    }
    setBusy(true);
    try {
      const res = await api.post<ProjectDto>('/api/projects', {
        name: cleanName,
        key: cleanKey,
        description: projectDesc.trim() || undefined,
        status: 'in_progress',
        priority: projectPriority,
        color: '#635BFF',
      });
      setCreatedProject(res.data);
      toast.success(`Project "${res.data.name}" created`);
      setStep(6);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to create project');
    } finally {
      setBusy(false);
    }
  };

  const handleSavePreferences = () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(
          'worksphere_preferences',
          JSON.stringify({ defaultLanding, weekStart, compactDensity })
        );
      } catch {
        // Ignore storage errors
      }
    }
    toast.success('Workspace preferences saved');
    setStep(7);
  };

  const handleFinish = () => {
    router.push(`/${defaultLanding}`);
  };

  return (
    <div className="mx-auto max-w-3xl py-4 space-y-6">
      {/* Header & Step Progress */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Workspace Onboarding · Step {step} of {STEPS.length}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Configure your WorkSphere environment
            </h1>
          </div>
          <Button variant="ghost" size="sm" onClick={() => router.push('/overview')}>
            Skip setup
          </Button>
        </div>

        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="grid grid-cols-7 gap-1">
            {STEPS.map((item) => {
              const Icon = item.icon;
              const isDone = item.id < step;
              const isCurrent = item.id === step;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => item.id <= step && setStep(item.id)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors',
                    isCurrent
                      ? 'bg-primary/10 text-primary'
                      : isDone
                        ? 'text-foreground hover:bg-muted'
                        : 'text-muted-foreground cursor-default'
                  )}
                >
                  {isDone ? (
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <Icon className="h-3 w-3 shrink-0" />
                  )}
                  <span className="hidden sm:inline truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step Content Card */}
      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Step 1: Welcome */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge variant="default">Step 1 · Welcome</Badge>
                <h2 className="text-xl font-semibold text-foreground">
                  Welcome to WorkSphere{user?.name ? `, ${user.name.split(' ')[0]}` : ''}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Let&apos;s tailor your workspace in under two minutes. We will confirm your
                  organization, invite core teammates, create your first project, and save your
                  personal view preferences.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { title: 'Organization & Roles', desc: 'Configure workspace identity & RBAC' },
                  { title: 'Team & Projects', desc: 'Invite collaborators & launch your first board' },
                  { title: 'Personal Preferences', desc: 'Choose theme, start view & week start' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-border bg-muted/30 p-3.5 space-y-1"
                  >
                    <p className="text-xs font-semibold text-foreground">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setStep(2)} className="gap-1.5">
                  Start Setup
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Organization */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Badge variant="default">Step 2 · Organization</Badge>
                <h2 className="text-lg font-semibold text-foreground">Set up your organization</h2>
                <p className="text-xs text-muted-foreground">
                  Confirm your current workspace name or spin up a fresh organization.
                </p>
              </div>

              {activeOrg && (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={orgMode === 'current' ? 'default' : 'outline'}
                    onClick={() => setOrgMode('current')}
                  >
                    Configure Current ({activeOrg.name})
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={orgMode === 'new' ? 'default' : 'outline'}
                    onClick={() => setOrgMode('new')}
                  >
                    Create New Organization
                  </Button>
                </div>
              )}

              {orgMode === 'current' && activeOrg ? (
                <div className="space-y-2">
                  <Label htmlFor="onb-org-name">Organization Name</Label>
                  <Input
                    id="onb-org-name"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Acme Digital Studio"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="onb-new-org">New Organization Name</Label>
                    <Input
                      id="onb-new-org"
                      value={newOrgName}
                      onChange={(e) => setNewOrgName(e.target.value)}
                      placeholder="Acme Digital Studio"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="onb-new-org-desc">Description (Optional)</Label>
                    <Textarea
                      id="onb-new-org-desc"
                      value={newOrgDesc}
                      onChange={(e) => setNewOrgDesc(e.target.value)}
                      placeholder="Product engineering & digital design agency"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(1)} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleSaveOrgStep} disabled={busy} className="gap-1.5">
                  {busy ? 'Saving...' : 'Continue'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Organization Type */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Badge variant="default">Step 3 · Organization Type</Badge>
                <h2 className="text-lg font-semibold text-foreground">
                  How does your team primarily work?
                </h2>
                <p className="text-xs text-muted-foreground">
                  Select the workflow profile that best matches your organization.
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {ORG_TYPES.map((item) => {
                  const selected = orgType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOrgType(item.id)}
                      className={cn(
                        'rounded-lg border p-3.5 text-left transition-all',
                        selected
                          ? 'border-primary bg-primary/5 ring-1 ring-primary'
                          : 'border-border bg-card hover:bg-muted/40'
                      )}
                    >
                      <p className="text-xs font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(2)} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleSaveOrgType} className="gap-1.5">
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Invite Team Members */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Badge variant="default">Step 4 · Team Collaboration</Badge>
                <h2 className="text-lg font-semibold text-foreground">Invite your teammates</h2>
                <p className="text-xs text-muted-foreground">
                  Add colleagues to <strong className="text-foreground">{activeOrg?.name ?? 'your workspace'}</strong>.
                  You can always invite more later from Teams or Settings.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Input
                  type="email"
                  placeholder="sarah@acmedigital.studio"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="flex-1 min-w-[200px]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleQueueInvite();
                    }
                  }}
                />
                <Select
                  value={inviteRole}
                  onValueChange={(v) => setInviteRole(v as Exclude<OrgRole, 'org_owner'>)}
                >
                  <SelectTrigger className="w-[175px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="org_admin">{ORG_ROLE_LABELS.org_admin}</SelectItem>
                    <SelectItem value="project_manager">{ORG_ROLE_LABELS.project_manager}</SelectItem>
                    <SelectItem value="team_member">{ORG_ROLE_LABELS.team_member}</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="button" variant="outline" onClick={handleQueueInvite} className="gap-1.5">
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </Button>
              </div>

              {inviteQueue.length > 0 ? (
                <div className="divide-y divide-border rounded-lg border border-border">
                  {inviteQueue.map((item) => (
                    <div
                      key={item.email}
                      className="flex items-center justify-between px-3.5 py-2 text-xs"
                    >
                      <div>
                        <span className="font-medium text-foreground">{item.email}</span>
                        <Badge variant="secondary" className="ml-2">
                          {ORG_ROLE_LABELS[item.role]}
                        </Badge>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setInviteQueue((prev) => prev.filter((x) => x.email !== item.email))
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-border px-4 py-5 text-center text-xs text-muted-foreground">
                  No pending invitations queued yet. Add teammates above or skip this step.
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(3)} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(5)}>
                    Skip for now
                  </Button>
                  <Button onClick={handleSendInvites} disabled={busy} className="gap-1.5">
                    {busy
                      ? 'Sending...'
                      : inviteQueue.length > 0
                        ? `Send ${inviteQueue.length} Invite${inviteQueue.length > 1 ? 's' : ''}`
                        : 'Continue'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: First Project */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Badge variant="default">Step 5 · First Project</Badge>
                <h2 className="text-lg font-semibold text-foreground">Create your first project</h2>
                <p className="text-xs text-muted-foreground">
                  Projects organize tasks, boards, files, and timelines for your team.
                </p>
              </div>

              {createdProject ? (
                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-semibold text-foreground">
                      {createdProject.name} ({createdProject.key}) created
                    </p>
                    <p className="text-muted-foreground">
                      Ready with Overview, Board, List, Calendar, Files, and Activity views.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
                    <div className="space-y-1.5">
                      <Label htmlFor="onb-proj-name">Project Name</Label>
                      <Input
                        id="onb-proj-name"
                        value={projectName}
                        onChange={(e) => {
                          setProjectName(e.target.value);
                          const letters = e.target.value
                            .replace(/[^a-zA-Z0-9\s]/g, '')
                            .trim()
                            .split(/\s+/)
                            .map((w) => w[0])
                            .join('')
                            .toUpperCase()
                            .slice(0, 5);
                          if (letters.length >= 2) setProjectKey(letters);
                        }}
                        placeholder="Website Redesign"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="onb-proj-key">Key</Label>
                      <Input
                        id="onb-proj-key"
                        value={projectKey}
                        onChange={(e) => setProjectKey(e.target.value.toUpperCase())}
                        placeholder="WEB"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="onb-proj-priority">Priority</Label>
                    <Select
                      value={projectPriority}
                      onValueChange={(v) => setProjectPriority(v as Priority)}
                    >
                      <SelectTrigger id="onb-proj-priority">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRIORITIES.map((p) => (
                          <SelectItem key={p} value={p} className="capitalize">
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="onb-proj-desc">Description</Label>
                    <Textarea
                      id="onb-proj-desc"
                      value={projectDesc}
                      onChange={(e) => setProjectDesc(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(4)} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <div className="flex gap-2">
                  {!createdProject && (
                    <Button variant="outline" onClick={() => setStep(6)}>
                      Skip
                    </Button>
                  )}
                  <Button onClick={handleCreateFirstProject} disabled={busy} className="gap-1.5">
                    {busy ? 'Creating...' : createdProject ? 'Continue' : 'Create Project'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Preferences */}
          {step === 6 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <Badge variant="default">Step 6 · Workspace Preferences</Badge>
                <h2 className="text-lg font-semibold text-foreground">Personalize your workspace</h2>
                <p className="text-xs text-muted-foreground">
                  Choose your default theme, starting view, and calendar schedule preferences.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Interface Theme</Label>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium',
                        theme === 'light'
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:bg-muted/40'
                      )}
                    >
                      <Sun className="h-4 w-4" />
                      Light Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium',
                        theme === 'dark'
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:bg-muted/40'
                      )}
                    >
                      <Moon className="h-4 w-4" />
                      Dark Theme
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Default Home View</Label>
                    <Select
                      value={defaultLanding}
                      onValueChange={(v) => setDefaultLanding(v as 'overview' | 'dashboard' | 'my-tasks')}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="overview">Workspace Overview</SelectItem>
                        <SelectItem value="dashboard">Executive Dashboard</SelectItem>
                        <SelectItem value="my-tasks">My Tasks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Calendar Week Starts On</Label>
                    <Select
                      value={weekStart}
                      onValueChange={(v) => setWeekStart(v as 'monday' | 'sunday')}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monday">Monday</SelectItem>
                        <SelectItem value="sunday">Sunday</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <label className="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5 text-xs cursor-pointer">
                  <span>
                    <span className="font-medium text-foreground block">Compact Table Density</span>
                    <span className="text-muted-foreground">
                      Show tighter row padding across task lists and tables
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={compactDensity}
                    onChange={(e) => setCompactDensity(e.target.checked)}
                    className="h-4 w-4 accent-primary"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(5)} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleSavePreferences} className="gap-1.5">
                  Save & Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 7: Complete */}
          {step === 7 && (
            <div className="space-y-6 text-center py-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <Badge variant="success">Step 7 · Complete</Badge>
                <h2 className="text-xl font-semibold text-foreground">
                  Your WorkSphere workspace is ready
                </h2>
                <p className="mx-auto max-w-md text-xs text-muted-foreground leading-relaxed">
                  Everything is configured for{' '}
                  <strong className="text-foreground">{activeOrg?.name ?? orgName}</strong>. Jump in
                  to assign tasks, inspect timelines, and collaborate with your team.
                </p>
              </div>

              <div className="mx-auto max-w-md divide-y divide-border rounded-lg border border-border text-left text-xs">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-muted-foreground">Organization</span>
                  <span className="font-medium text-foreground">{activeOrg?.name ?? orgName}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-muted-foreground">Teammates Invited</span>
                  <span className="font-medium text-foreground">{sentInviteCount}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-muted-foreground">Initial Project</span>
                  <span className="font-medium text-foreground">
                    {createdProject ? `${createdProject.name} (${createdProject.key})` : 'Skipped'}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                {createdProject && (
                  <Button
                    variant="outline"
                    onClick={() => router.push(`/projects/${createdProject.id}`)}
                  >
                    Open {createdProject.name}
                  </Button>
                )}
                <Button onClick={handleFinish} className="gap-1.5">
                  Launch WorkSphere
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
