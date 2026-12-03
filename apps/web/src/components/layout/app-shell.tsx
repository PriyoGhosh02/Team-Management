'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useOrganizationSocket } from '@/hooks/use-socket';
import { useAuthStore } from '@/stores/auth.store';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';
import { Skeleton } from '@/components/ui/skeleton';
import { CreateOrgDialog } from '@/components/modals/create-org-dialog';
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';
import { CreateTeamDialog } from '@/components/modals/create-team-dialog';
import { HelpCenterDialog } from '@/components/modals/help-center-dialog';
import { InviteMemberDialog } from '@/components/modals/invite-member-dialog';

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const bootstrapped = useAuthStore((s) => s.bootstrapped);
  const accessToken = useAuthStore((s) => s.accessToken);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [createOrgOpen, setCreateOrgOpen] = useState(false);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);
  const [createTeamOpen, setCreateTeamOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  useOrganizationSocket();

  useEffect(() => {
    if (bootstrapped && !accessToken) {
      router.replace('/login');
    }
  }, [bootstrapped, accessToken, router]);

  if (!bootstrapped || !accessToken) {
    return (
      <div className="flex h-screen items-center justify-center bg-background p-6">
        <div className="w-full max-w-md space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-lg" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-full shrink-0">
        <Sidebar
          onOpenCreateOrg={() => setCreateOrgOpen(true)}
          onOpenHelp={() => setHelpOpen(true)}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileSidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 h-full">
            <Sidebar
              onOpenCreateOrg={() => {
                setMobileSidebarOpen(false);
                setCreateOrgOpen(true);
              }}
              onOpenHelp={() => {
                setMobileSidebarOpen(false);
                setHelpOpen(true);
              }}
              onNavigate={() => setMobileSidebarOpen(false)}
            />
          </div>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Topbar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenHelp={() => setHelpOpen(true)}
          onOpenCreateProject={() => setCreateProjectOpen(true)}
          onOpenCreateTask={() => setCreateTaskOpen(true)}
          onOpenCreateTeam={() => setCreateTeamOpen(true)}
          onOpenInviteMember={() => setInviteOpen(true)}
        />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      {/* Global Action Modals */}
      <HelpCenterDialog open={helpOpen} onOpenChange={setHelpOpen} />
      <CreateOrgDialog open={createOrgOpen} onOpenChange={setCreateOrgOpen} />
      <CreateProjectDialog open={createProjectOpen} onOpenChange={setCreateProjectOpen} />
      <CreateTaskDialog open={createTaskOpen} onOpenChange={setCreateTaskOpen} />
      <CreateTeamDialog open={createTeamOpen} onOpenChange={setCreateTeamOpen} />
      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}
