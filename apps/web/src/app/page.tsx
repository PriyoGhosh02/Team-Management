'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FolderKanban,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Multi-Organization Isolation',
    description:
      'Switch seamlessly between agencies, client workspaces, and internal departments with strict backend tenant boundaries.',
  },
  {
    icon: FolderKanban,
    title: 'Real-Time Kanban & Sprints',
    description:
      'Drag-and-drop task orchestration powered by optimistic updates, rollback safety, and live Socket.IO synchronization.',
  },
  {
    icon: ShieldCheck,
    title: 'Granular Role Permissions',
    description:
      'Owner, Admin, Project Manager, Team Member, and Client/Guest permissions enforced across API, files, search, and rooms.',
  },
  {
    icon: BarChart3,
    title: 'Live Delivery Analytics',
    description:
      'Real-time task distributions, project completion progress, team workload, and upcoming milestone tracking.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const bootstrapped = useAuthStore((s) => s.bootstrapped);
  const accessToken = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    if (bootstrapped && accessToken) {
      router.replace('/dashboard');
    }
  }, [bootstrapped, accessToken, router]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
              S
            </div>
            <span className="text-base font-semibold tracking-tight">Strata</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-subtle">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Built for product teams, freelancers, and digital agencies
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Run every client project, sprint, and team in one focused workspace.
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Strata combines Linear-grade speed, Kanban clarity, client-safe sharing, and live delivery analytics in one multi-organization platform.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button size="lg" asChild>
              <Link href="/register">
                Create Free Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Sign in to Workspace</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Real-time Socket.IO updates
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Refresh-token rotation security
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Client & guest project isolation
            </span>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5 shadow-subtle space-y-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-semibold">{item.title}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
