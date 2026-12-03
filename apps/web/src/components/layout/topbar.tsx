'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Bell,
  Building2,
  CheckCheck,
  FolderPlus,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  UserPlus,
  Users,
} from 'lucide-react';
import { NotificationDto, hasOrgPermission } from '@strata/shared';
import { api } from '@/lib/api';
import { formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { UserAvatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface SearchResults {
  projects: Array<{ id: string; name: string; key: string; status: string; color: string }>;
  tasks: Array<{
    id: string;
    projectId: string;
    identifier: string;
    title: string;
    status: string;
  }>;
  teams: Array<{ id: string; name: string; color: string }>;
  members: Array<{ id: string; name: string; email: string; avatarUrl: string | null }>;
  comments: Array<{ id: string; taskId: string; projectId: string; body: string }>;
}

export function Topbar({
  onOpenMobileSidebar,
  onOpenCreateProject,
  onOpenCreateTask,
  onOpenCreateTeam,
  onOpenInviteMember,
}: {
  onOpenMobileSidebar: () => void;
  onOpenCreateProject: () => void;
  onOpenCreateTask: () => void;
  onOpenCreateTeam: () => void;
  onOpenInviteMember: () => void;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { theme, setTheme } = useTheme();
  const user = useAuthStore((s) => s.user);
  const organizations = useAuthStore((s) => s.organizations);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const setActiveOrgId = useAuthStore((s) => s.setActiveOrgId);
  const clearSession = useAuthStore((s) => s.clearSession);

  const activeOrg = organizations.find((o) => o.id === activeOrgId) ?? organizations[0];
  const myRole = activeOrg?.myRole;

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 220);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const { data: searchResults, isFetching: isSearching } = useQuery({
    queryKey: ['global-search', activeOrgId, debouncedQuery],
    queryFn: async () => {
      const res = await api.get<SearchResults>(
        `/api/search?q=${encodeURIComponent(debouncedQuery)}`
      );
      return res.data;
    },
    enabled: searchOpen && Boolean(activeOrgId) && debouncedQuery.length > 0,
  });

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

  const markReadMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/api/notifications/${id}/read`),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => api.patch('/api/notifications/read-all'),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const navigateFromSearch = (url: string) => {
    if (debouncedQuery) {
      setRecentSearches((prev) => [
        debouncedQuery,
        ...prev.filter((s) => s !== debouncedQuery),
      ].slice(0, 5));
    }
    setSearchOpen(false);
    setSearchQuery('');
    router.push(url);
  };

  const handleLogout = async () => {
    await api.post('/api/auth/logout').catch(() => undefined);
    clearSession();
    queryClient.clear();
    router.replace('/login');
  };

  const notifications = notifData?.notifications ?? [];
  const unreadCount = notifData?.unreadCount ?? 0;

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex items-center gap-2.5 min-w-0">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onOpenMobileSidebar}
          className="lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </Button>

        {/* Workspace quick selector pill */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 text-xs">
              <Building2 className="h-3.5 w-3.5 text-primary" />
              <span className="max-w-[140px] truncate">{activeOrg?.name ?? 'Workspace'}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Switch Workspace</DropdownMenuLabel>
            {organizations.map((org) => (
              <DropdownMenuItem
                key={org.id}
                onClick={() => {
                  setActiveOrgId(org.id);
                  void queryClient.invalidateQueries();
                }}
              >
                {org.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Global Search Trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex h-9 w-full max-w-xs items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:w-64 md:w-80"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Search tasks, projects, teams...</span>
          </span>
          <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Create New Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Create</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Quick Create</DropdownMenuLabel>
            {hasOrgPermission(myRole, 'task:create') ? (
              <DropdownMenuItem onClick={onOpenCreateTask}>
                <Plus className="h-3.5 w-3.5 text-primary" />
                New Task
              </DropdownMenuItem>
            ) : null}
            {hasOrgPermission(myRole, 'project:create') ? (
              <DropdownMenuItem onClick={onOpenCreateProject}>
                <FolderPlus className="h-3.5 w-3.5 text-primary" />
                New Project
              </DropdownMenuItem>
            ) : null}
            {hasOrgPermission(myRole, 'team:create') ? (
              <DropdownMenuItem onClick={onOpenCreateTeam}>
                <Users className="h-3.5 w-3.5 text-primary" />
                New Team
              </DropdownMenuItem>
            ) : null}
            {hasOrgPermission(myRole, 'member:invite') ? (
              <DropdownMenuItem onClick={onOpenInviteMember}>
                <UserPlus className="h-3.5 w-3.5 text-primary" />
                Invite Member
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Switcher */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle theme"
          title="Switch light/dark theme"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        {/* Notification Center */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 ? (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
              ) : null}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 sm:w-96 p-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <p className="text-xs font-semibold">Notifications</p>
                <p className="text-[11px] text-muted-foreground">
                  {unreadCount} unread updates
                </p>
              </div>
              {unreadCount > 0 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-[11px]"
                  onClick={() => markAllReadMutation.mutate()}
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </Button>
              ) : null}
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-border">
              {notifications.length === 0 ? (
                <p className="p-6 text-center text-xs text-muted-foreground">
                  All caught up! No notifications yet.
                </p>
              ) : (
                notifications.slice(0, 8).map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 text-xs transition-colors hover:bg-muted/50 ${
                      !n.isRead ? 'bg-primary/[0.04]' : ''
                    }`}
                  >
                    <div
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        n.isRead ? 'bg-transparent' : 'bg-primary'
                      }`}
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="font-medium text-foreground">{n.title}</p>
                      <p className="line-clamp-2 text-[11px] text-muted-foreground">
                        {n.description}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[10px] text-muted-foreground">
                        <span>{formatRelativeTime(n.createdAt)}</span>
                        <div className="flex items-center gap-2">
                          {n.actionUrl ? (
                            <Link
                              href={n.actionUrl}
                              className="font-medium text-primary hover:underline"
                              onClick={() => {
                                if (!n.isRead) markReadMutation.mutate(n.id);
                              }}
                            >
                              View
                            </Link>
                          ) : null}
                          {!n.isRead ? (
                            <button
                              type="button"
                              onClick={() => markReadMutation.mutate(n.id)}
                              className="hover:text-foreground"
                            >
                              Mark read
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-border p-2 text-center">
              <Link
                href="/notifications"
                className="block rounded-md py-1.5 text-xs font-medium text-primary hover:bg-muted/60"
              >
                Open Notification Center
              </Link>
            </div>
          </PopoverContent>
        </Popover>

        {/* User Profile Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full p-0.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <UserAvatar
                name={user?.name ?? 'User'}
                src={user?.avatarUrl}
                size="md"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="text-xs font-semibold text-foreground">{user?.name}</p>
              <p className="truncate text-[11px] font-normal text-muted-foreground">
                {user?.email}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/settings')}>
              <Settings className="h-3.5 w-3.5" />
              Account & Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Global Search Command Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>Global Search</DialogTitle>
          </DialogHeader>
          <div className="flex items-center border-b border-border px-4 py-3">
            <Search className="mr-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, tasks (e.g. ACME-1), teams, people, comments..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-96 overflow-y-auto p-3 space-y-4">
            {!debouncedQuery ? (
              <div className="space-y-3 py-2">
                {recentSearches.length > 0 ? (
                  <div>
                    <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Recent Searches
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 px-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs hover:bg-muted"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
                <p className="px-2 text-xs text-muted-foreground">
                  Type to search across accessible projects, tasks, teams, members, and comments.
                </p>
              </div>
            ) : isSearching ? (
              <p className="py-6 text-center text-xs text-muted-foreground">Searching...</p>
            ) : searchResults ? (
              <>
                {searchResults.projects.length === 0 &&
                searchResults.tasks.length === 0 &&
                searchResults.teams.length === 0 &&
                searchResults.members.length === 0 &&
                searchResults.comments.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No matching results found for &ldquo;{debouncedQuery}&rdquo;.
                  </p>
                ) : null}

                {searchResults.projects.length > 0 ? (
                  <div>
                    <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Projects
                    </p>
                    {searchResults.projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => navigateFromSearch(`/projects/${p.id}`)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: p.color }}
                          />
                          <span>{p.name}</span>
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">{p.key}</span>
                      </button>
                    ))}
                  </div>
                ) : null}

                {searchResults.tasks.length > 0 ? (
                  <div>
                    <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Tasks
                    </p>
                    {searchResults.tasks.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => navigateFromSearch(`/projects/${t.projectId}?task=${t.id}`)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {t.identifier}
                          </span>
                          <span className="truncate font-medium">{t.title}</span>
                        </span>
                        <span className="ml-2 shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] capitalize">
                          {t.status.replace('_', ' ')}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}

                {searchResults.teams.length > 0 ? (
                  <div>
                    <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Teams
                    </p>
                    {searchResults.teams.map((tm) => (
                      <button
                        key={tm.id}
                        type="button"
                        onClick={() => navigateFromSearch(`/teams/${tm.id}`)}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: tm.color }}
                        />
                        <span className="font-medium">{tm.name}</span>
                      </button>
                    ))}
                  </div>
                ) : null}

                {searchResults.members.length > 0 ? (
                  <div>
                    <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Members
                    </p>
                    {searchResults.members.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => navigateFromSearch(`/settings?tab=members`)}
                        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                      >
                        <UserAvatar name={m.name} src={m.avatarUrl} size="sm" />
                        <div>
                          <p className="font-medium">{m.name}</p>
                          <p className="text-[11px] text-muted-foreground">{m.email}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : null}

                {searchResults.comments.length > 0 ? (
                  <div>
                    <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Comments
                    </p>
                    {searchResults.comments.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          navigateFromSearch(`/projects/${c.projectId}?task=${c.taskId}`)
                        }
                        className="block w-full rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                      >
                        <p className="line-clamp-1 text-muted-foreground">{c.body}</p>
                      </button>
                    ))}
                  </div>
                ) : null}
              </>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
