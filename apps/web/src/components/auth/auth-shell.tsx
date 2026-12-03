'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, FolderKanban, ShieldCheck, Sparkles, Users2 } from 'lucide-react';
import { WorkSphereMark } from '@/components/ui/brand-logo';

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const PREVIEW_PROJECTS = [
  { name: 'Website Redesign', owner: 'Alex Morgan', status: 'In Progress', progress: 74, tasks: '18 / 24' },
  { name: 'Customer Portal', owner: 'Sarah Wilson', status: 'In Review', progress: 58, tasks: '11 / 19' },
  { name: 'Mobile Application', owner: 'David Lee', status: 'Planned', progress: 32, tasks: '6 / 19' },
];

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-[1.02fr_1fr] bg-background">
      {/* Left Brand & Workspace Preview Panel */}
      <aside className="hidden lg:flex flex-col justify-between border-r border-border bg-card p-10 xl:p-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <WorkSphereMark />
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Enterprise Ready
          </span>
        </div>

        <div className="my-auto max-w-lg space-y-6 py-8">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              WorkSphere Workspace
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground leading-snug">
              Structured execution for modern product & engineering teams.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Coordinate sprints, track deadlines across calendars and Kanban boards, manage files,
              and keep stakeholders aligned inside one fast, focused workspace.
            </p>
          </div>

          {/* Realistic Compact SaaS Preview Card */}
          <div className="rounded-lg border border-border bg-background p-4 shadow-subtle space-y-3.5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary">
                  AD
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Acme Digital Studio</p>
                  <p className="text-[11px] text-muted-foreground">3 active projects · 12 members</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Sync
              </span>
            </div>

            <div className="space-y-2.5">
              {PREVIEW_PROJECTS.map((project) => (
                <div
                  key={project.name}
                  className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <FolderKanban className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate text-xs font-medium text-foreground">
                        {project.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Owner: {project.owner} · {project.tasks} tasks
                    </p>
                  </div>
                  <div className="w-24 shrink-0 space-y-1 text-right">
                    <span className="text-[11px] font-medium tabular-nums text-foreground">
                      {project.progress}%
                    </span>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Users2 className="h-3.5 w-3.5 text-muted-foreground" />
                Alex Morgan, Sarah Wilson, David Lee +9
              </span>
              <span className="inline-flex items-center gap-1 text-foreground font-medium">
                <Sparkles className="h-3 w-3 text-primary" />
                Q4 Delivery On Track
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Multi-view tasks & Kanban</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Role-based workspace security</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          WorkSphere · Project & Team Operations Platform
        </p>
      </aside>

      {/* Right Form Panel */}
      <main className="flex flex-col items-center justify-center px-4 py-8 sm:px-8">
        <div className="mb-6 flex w-full max-w-[420px] items-center justify-between lg:hidden">
          <Link href="/" className="inline-flex items-center">
            <WorkSphereMark />
          </Link>
        </div>

        <div className="w-full max-w-[420px] rounded-lg border border-border bg-card p-6 sm:p-8 shadow-subtle">
          <div className="mb-6 space-y-1">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-6 border-t border-border pt-4 text-center text-xs text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

