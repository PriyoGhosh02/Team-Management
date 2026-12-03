'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Layers,
  ShieldCheck,
  Users2,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import { WorkSphereMark } from '@/components/ui/brand-logo';

const CAPABILITIES = [
  {
    icon: FolderKanban,
    title: 'Unified Task & Project Workspaces',
    description:
      'Switch seamlessly between structured tables, drag-and-drop Kanban boards, and delivery timelines without losing context.',
  },
  {
    icon: Users2,
    title: 'Role-Based Teams & Permissions',
    description:
      'Organize engineering, design, and client collaborators with fine-grained Owner, Admin, Manager, and Member permissions.',
  },
  {
    icon: CalendarClock,
    title: 'Interactive Deadlines & Milestones',
    description:
      'Inspect upcoming due dates across Month, Week, and Day schedules with instant task creation and status updates.',
  },
  {
    icon: BarChart3,
    title: 'Operational Velocity & Reports',
    description:
      'Monitor completion throughput, overdue items, workload distribution, and export audit-ready CSV reports.',
  },
];

const SAMPLE_TASKS = [
  { key: 'WEB-104', title: 'Finalize responsive design system tokens', owner: 'Sarah Wilson', priority: 'High', status: 'In Review' },
  { key: 'PORT-42', title: 'Configure OAuth workspace role sync', owner: 'Michael Chen', priority: 'Urgent', status: 'In Progress' },
  { key: 'MOB-19', title: 'QA offline queue retry state machine', owner: 'Emma Brown', priority: 'Medium', status: 'To Do' },
  { key: 'ECOM-88', title: 'Deploy checkout webhook instrumentation', owner: 'David Lee', priority: 'High', status: 'Completed' },
];

export default function HomePage() {
  const router = useRouter();
  const { accessToken, bootstrapped } = useAuthStore();

  useEffect(() => {
    if (bootstrapped && accessToken) {
      router.replace('/dashboard');
    }
  }, [bootstrapped, accessToken, router]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center">
            <WorkSphereMark />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-muted-foreground">
            <a href="#workspace" className="hover:text-foreground transition-colors">
              Workspace
            </a>
            <a href="#capabilities" className="hover:text-foreground transition-colors">
              Capabilities
            </a>
            <Link href="/login" className="hover:text-foreground transition-colors">
              Sign In
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 space-y-20">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-subtle">
            <Layers className="h-3.5 w-3.5 text-primary" />
            WorkSphere · Project & Team Management SaaS
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl text-foreground leading-[1.12]">
            Plan projects, coordinate teams, and ship on schedule.
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Built for software teams, digital agencies, and growing startups. WorkSphere brings
            projects, multi-view task boards, team permissions, file collaboration, and operational
            reporting into one quiet, fast interface.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/register">
                Create Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Sign In to Existing Team</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              List, Kanban & Calendar views
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Google Sign-In & session security
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Scoped RBAC per organization
            </span>
          </div>
        </section>

        {/* Product Preview Snapshot */}
        <section id="workspace" className="rounded-xl border border-border bg-card shadow-elevated overflow-hidden">
          <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="ml-2 text-muted-foreground">Acme Digital Studio — Active Delivery Queue</span>
            </div>
            <span className="text-[11px] font-medium text-primary">Live Workspace Preview</span>
          </div>

          <div className="grid lg:grid-cols-[220px_1fr]">
            <div className="hidden lg:block border-r border-border bg-sidebar p-4 space-y-4">
              <div className="space-y-1">
                <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Workspace
                </p>
                {['Overview', 'My Tasks', 'Inbox', 'Projects', 'Teams', 'Calendar', 'Reports'].map(
                  (item, index) => (
                    <div
                      key={item}
                      className={
                        index === 1
                          ? 'rounded-md bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-primary'
                          : 'rounded-md px-2.5 py-1.5 text-xs text-muted-foreground'
                      }
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Active Projects
                </p>
                {['Website Redesign', 'Customer Portal', 'Mobile Application', 'E-commerce Platform'].map(
                  (proj) => (
                    <div key={proj} className="truncate px-2.5 py-1 text-xs text-muted-foreground">
                      {proj}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">Current Sprint Tasks</h2>
                  <p className="text-xs text-muted-foreground">
                    4 active deliverables across Website Redesign, Customer Portal, and Mobile App
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 font-medium text-foreground">
                    List
                  </span>
                  <span className="rounded-md px-2.5 py-1 text-muted-foreground">Board</span>
                  <span className="rounded-md px-2.5 py-1 text-muted-foreground">Calendar</span>
                </div>
              </div>

              <div className="divide-y divide-border rounded-lg border border-border bg-background">
                {SAMPLE_TASKS.map((task) => (
                  <div
                    key={task.key}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                        {task.key}
                      </span>
                      <span className="font-medium text-foreground truncate">{task.title}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-muted-foreground hidden sm:inline">{task.owner}</span>
                      <span className="rounded border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-foreground">
                        {task.priority}
                      </span>
                      <span className="rounded bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section id="capabilities" className="space-y-6">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Everything required to run modern teams
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Designed with consistent typography, keyboard-friendly shortcuts, and strict data isolation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-border bg-card p-5 shadow-subtle space-y-2.5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          <span>WorkSphere · Project & Team Management</span>
          <div className="flex items-center gap-5">
            <Link href="/login" className="hover:text-foreground">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-foreground">
              Create Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
