'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  FolderKanban,
  LayoutDashboard,
  Layers,
  Paperclip,
  Plus,
  Settings,
  Users,
} from 'lucide-react';
import { NotificationDto } from '@strata/shared';
import { api } from '@/lib/api';
import { cn, getInitials } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const NAV_ITEMS = [
  { href: '/overview', label: 'Workspace', icon: Layers },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/my-tasks', label: 'My Tasks', icon: CheckSquare },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/teams', label: 'Teams', icon: Users },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/files', label: 'Files', icon: Paperclip },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/notifications', label: 'Notifications', icon: Bell, showUnread: true },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  onOpenCreateOrg,
  onNavigate,
}: {
  onOpenCreateOrg: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const setActiveOrgId = useAuthStore((s) => s.setActiveOrgId);
  const collapsed = useAuthStore((s) => s.sidebarCollapsed);
  const setCollapsed = useAuthStore((s) => s.setSidebarCollapsed);

  const activeOrg = organizations.find((o) => o.id === activeOrgId) ?? organizations[0];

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

  const unreadCount = notifData?.unreadCount ?? 0;

  const handleSwitchOrg = (orgId: string) => {
    setActiveOrgId(orgId);
    void queryClient.invalidateQueries();
  };

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-card transition-all duration-200',
        collapsed ? 'w-[68px]' : 'w-64'
      )}
    >
      {/* Brand + Org Switcher */}
      <div className="flex h-14 items-center justify-between border-b border-border px-3">
        {!collapsed ? (
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold shadow-subtle">
              S
            </div>
            <span className="text-sm font-semibold">Strata</span>
          </Link>
        ) : (
          <Link
            href="/dashboard"
            className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold"
          >
            S
          </Link>
        )}

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:inline-flex text-muted-foreground"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Organization Switcher */}
      <div className="p-2.5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                'flex w-full items-center gap-2.5 rounded-lg border border-border bg-background/70 px-2.5 py-2 text-left text-xs transition-colors hover:bg-muted/70',
                collapsed && 'justify-center px-0'
              )}
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/15 text-[10px] font-bold text-primary">
                {activeOrg?.logoUrl ? (
                  <img
                    src={activeOrg.logoUrl}
                    alt={activeOrg.name}
                    className="h-6 w-6 rounded-md object-cover"
                  />
                ) : (
                  getInitials(activeOrg?.name ?? 'Org')
                )}
              </div>
              {!collapsed ? (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-foreground">
                      {activeOrg?.name ?? 'Select Workspace'}
                    </p>
                    <p className="truncate text-[10px] text-muted-foreground capitalize">
                      {activeOrg?.myRole?.replace('_', ' ') ?? 'workspace'}
                    </p>
                  </div>
                  <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </>
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-60">
            <DropdownMenuLabel>Organizations</DropdownMenuLabel>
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
              <span>Create new organization</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 py-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              className={cn(
                'group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors',
                active
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                collapsed && 'justify-center px-0'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0',
                  active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                )}
              />
              {!collapsed ? (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.showUnread && unreadCount > 0 ? (
                    <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  ) : null}
                </>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Footer role hint */}
      {!collapsed && activeOrg ? (
        <div className="border-t border-border p-3">
          <div className="rounded-lg bg-muted/60 px-2.5 py-2 text-[11px] text-muted-foreground">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Plan</span>
              <span className="uppercase tracking-wider text-[10px] font-semibold text-primary">
                {activeOrg.settings.planTier}
              </span>
            </div>
            <p className="mt-0.5 truncate">
              {activeOrg.memberCount ?? 1} members · {activeOrg.projectCount ?? 0} projects
            </p>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
