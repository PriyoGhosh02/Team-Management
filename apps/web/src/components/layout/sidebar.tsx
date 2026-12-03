'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  BarChart3,
  Building2,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  FolderKanban,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  Layers,
  Paperclip,
  Plus,
  Settings,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { NotificationDto, ProjectDto } from '@strata/shared';
import { api } from '@/lib/api';
import { cn, getInitials } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { UserAvatar } from '@/components/ui/avatar';
import { WorkSphereMark } from '@/components/ui/brand-logo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const MAIN_NAV_ITEMS = [
  { href: '/overview', label: 'Overview', icon: Layers },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/my-tasks', label: 'My Tasks', icon: CheckSquare },
  { href: '/notifications', label: 'Inbox', icon: Inbox, showUnread: true },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/teams', label: 'Teams', icon: Users },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
];

export function Sidebar({
  onOpenCreateOrg,
  onOpenHelp,
  onNavigate,
}: {
  onOpenCreateOrg: () => void;
  onOpenHelp?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const setActiveOrgId = useAuthStore((s) => s.setActiveOrgId);
  const collapsed = useAuthStore((s) => s.sidebarCollapsed);
  const setCollapsed = useAuthStore((s) => s.setSidebarCollapsed);
  const [projectsExpanded, setProjectsExpanded] = useState(true);

  const activeOrg = organizations.find((o) => o.id === activeOrgId) ?? organizations[0];
  const myRole = activeOrg?.myRole;

  const { data: notifData } = useQuery({
    queryKey: ['notifications', activeOrgId],
    queryFn: async () => {
      const res = await api.get<{
        notifications: NotificationDto[];
        unreadCount: number;
      }>('/api/notifications');
      return res.data;
    },
    enabled: Boolean(activeOrgId),
  });

  const { data: activeProjects = [] } = useQuery({
    queryKey: ['projects', 'sidebar', activeOrgId],
    queryFn: async () => {
      const res = await api.get<ProjectDto[]>('/api/projects');
      return Array.isArray(res.data) ? res.data.slice(0, 5) : [];
    },
    enabled: Boolean(activeOrgId),
  });

  const unreadCount = notifData?.unreadCount ?? 0;

  const handleSwitchOrg = (orgId: string) => {
    setActiveOrgId(orgId);
    void queryClient.invalidateQueries();
  };

  const renderNavLink = (item: {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    showUnread?: boolean;
  }) => {
    const Icon = item.icon;
    const active =
      pathname === item.href ||
      (item.href !== '/dashboard' && item.href !== '/overview' && pathname.startsWith(`${item.href}/`));

    const linkNode = (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        className={cn(
          'group relative flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors',
          active
            ? 'bg-primary/10 text-primary font-semibold'
            : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
          collapsed && 'justify-center px-0'
        )}
      >
        {active ? (
          <span
            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-primary"
            aria-hidden="true"
          />
        ) : null}
        <Icon
          className={cn(
            'h-4 w-4 shrink-0 transition-colors',
            active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
          )}
        />
        {!collapsed ? (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {item.showUnread && unreadCount > 0 ? (
              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground tabular-nums">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            ) : null}
          </>
        ) : null}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip key={item.href}>
          <TooltipTrigger asChild>{linkNode}</TooltipTrigger>
          <TooltipContent side="right">
            <span>{item.label}</span>
          </TooltipContent>
        </Tooltip>
      );
    }

    return linkNode;
  };

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-sidebar transition-all duration-200',
        collapsed ? 'w-[68px]' : 'w-[248px]'
      )}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between border-b border-border px-3">
        <Link
          href="/overview"
          onClick={onNavigate}
          className={cn(
            'flex items-center gap-2.5 font-semibold tracking-tight text-foreground',
            collapsed && 'mx-auto'
          )}
        >
          <WorkSphereMark size="sm" />
          {!collapsed ? <span className="text-[15px] font-semibold">WorkSphere</span> : null}
        </Link>

        {!collapsed ? (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCollapsed(true)}
            className="hidden lg:inline-flex text-muted-foreground"
            title="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        ) : null}
      </div>

      {collapsed ? (
        <div className="hidden lg:flex justify-center pt-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCollapsed(false)}
            className="text-muted-foreground"
            title="Expand sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      ) : null}

      {/* Workspace Switcher */}
      <div className="px-2.5 pt-2.5 pb-1.5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                'flex w-full items-center gap-2.5 rounded-md border border-border bg-background/60 px-2.5 py-2 text-left text-xs transition-colors hover:bg-muted/70',
                collapsed && 'justify-center px-0'
              )}
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/12 text-[10px] font-bold text-primary">
                {activeOrg?.logoUrl ? (
                  <img
                    src={activeOrg.logoUrl}
                    alt={activeOrg.name}
                    className="h-6 w-6 rounded-md object-cover"
                  />
                ) : (
                  getInitials(activeOrg?.name ?? 'WS')
                )}
              </div>
              {!collapsed ? (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-foreground">
                      {activeOrg?.name ?? 'Select Workspace'}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground capitalize">
                      {activeOrg?.myRole?.replace('_', ' ') ?? 'workspace'}
                    </p>
                  </div>
                  <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </>
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-60">
            <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
            {organizations.map((org) => (
              <DropdownMenuItem
                key={org.id}
                onClick={() => handleSwitchOrg(org.id)}
                className="justify-between"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="truncate">{org.name}</span>
                </div>
                {org.id === activeOrg?.id ? <Check className="h-3.5 w-3.5 text-primary" /> : null}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onOpenCreateOrg}>
              <Plus className="h-3.5 w-3.5 text-primary" />
              <span>Create workspace</span>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/onboarding" onClick={onNavigate}>
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Setup wizard</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Main + Workspace Navigation */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 py-2">
        <div className="space-y-0.5">
          {!collapsed ? (
            <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              Main
            </p>
          ) : null}
          {MAIN_NAV_ITEMS.map(renderNavLink)}
        </div>

        {/* Workspace Section */}
        <div className="space-y-0.5">
          {!collapsed ? (
            <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              Workspace
            </p>
          ) : (
            <div className="mx-2 my-1 h-px bg-border" />
          )}

          {!collapsed ? (
            <div>
              <button
                type="button"
                onClick={() => setProjectsExpanded((v) => !v)}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                <span className="flex items-center gap-2.5">
                  <FolderKanban className="h-4 w-4 shrink-0" />
                  <span>Active projects</span>
                </span>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform',
                    !projectsExpanded && '-rotate-90'
                  )}
                />
              </button>

              {projectsExpanded && activeProjects.length > 0 ? (
                <div className="mt-0.5 space-y-0.5 pl-4">
                  {activeProjects.map((proj) => {
                    const href = `/projects/${proj.id}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={proj.id}
                        href={href}
                        onClick={onNavigate}
                        className={cn(
                          'flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors',
                          active
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                        )}
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: proj.color }}
                        />
                        <span className="flex-1 truncate">{proj.name}</span>
                        <span className="font-mono text-[10px] opacity-70">{proj.key}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}

          {myRole !== 'guest'
            ? renderNavLink({
                href: '/settings?tab=members',
                label: 'Team members',
                icon: UserCheck,
              })
            : null}

          {renderNavLink({
            href: '/files',
            label: 'Shared resources',
            icon: Paperclip,
          })}
        </div>
      </nav>

      {/* Bottom Utilities & Profile */}
      <div className="border-t border-border p-2.5 space-y-0.5">
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onOpenHelp}
                className="flex w-full items-center justify-center rounded-md py-2 text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Help Center</TooltipContent>
          </Tooltip>
        ) : (
          <button
            type="button"
            onClick={onOpenHelp}
            className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
          >
            <HelpCircle className="h-4 w-4 shrink-0" />
            <span>Help Center</span>
          </button>
        )}

        {renderNavLink({ href: '/settings', label: 'Settings', icon: Settings })}

        {user ? (
          <Link
            href="/profile"
            onClick={onNavigate}
            title={collapsed ? user.name : undefined}
            className={cn(
              'mt-1 flex items-center gap-2.5 rounded-md border border-transparent px-2 py-2 transition-colors hover:border-border hover:bg-muted/50',
              pathname === '/profile' && 'border-border bg-muted/60',
              collapsed && 'justify-center px-0'
            )}
          >
            <UserAvatar name={user.name} src={user.avatarUrl} size="sm" />
            {!collapsed ? (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground">{user.name}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {user.jobTitle || user.email}
                </p>
              </div>
            ) : null}
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
