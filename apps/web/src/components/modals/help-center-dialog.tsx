'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Compass,
  FolderKanban,
  Keyboard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const SHORTCUTS = [
  { keys: ['Ctrl / ⌘', 'K'], label: 'Open global search across tasks, projects, teams, and files' },
  { keys: ['Drag'], label: 'Reorder Kanban cards or move between workflow statuses' },
  { keys: ['Click'], label: 'Open task inspector for checklists, comments, and attachments' },
];

export function HelpCenterDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            WorkSphere Help Center
          </DialogTitle>
          <DialogDescription>
            Quick shortcuts, workspace guides, and administration links.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-1">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Keyboard className="h-3.5 w-3.5 text-primary" />
              Workspace Shortcuts
            </div>
            <div className="divide-y divide-border rounded-lg border border-border bg-background/60">
              {SHORTCUTS.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs">
                  <span className="text-muted-foreground">{s.label}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    {s.keys.map((k) => (
                      <kbd
                        key={k}
                        className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground shadow-subtle"
                      >
                        {k}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              href="/onboarding"
              onClick={() => onOpenChange(false)}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
            >
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">Setup Wizard</p>
                <p className="text-[11px] text-muted-foreground">
                  Configure org type, members, and initial project.
                </p>
              </div>
            </Link>

            <Link
              href="/settings?tab=roles"
              onClick={() => onOpenChange(false)}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">Roles & Access</p>
                <p className="text-[11px] text-muted-foreground">
                  Review Owner, Admin, Manager, Member, and Guest boundaries.
                </p>
              </div>
            </Link>

            <Link
              href="/projects"
              onClick={() => onOpenChange(false)}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
            >
              <FolderKanban className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">Project Workflows</p>
                <p className="text-[11px] text-muted-foreground">
                  Manage Kanban stages, lists, schedules, and files.
                </p>
              </div>
            </Link>

            <Link
              href="/profile"
              onClick={() => onOpenChange(false)}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
            >
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">Account & Sessions</p>
                <p className="text-[11px] text-muted-foreground">
                  Manage profile, notification rules, and active tokens.
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Badge variant="outline">WorkSphere Enterprise</Badge>
              <span>Real-time multi-tenant SaaS</span>
            </div>
            <Button size="sm" variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

