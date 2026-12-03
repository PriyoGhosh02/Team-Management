import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DEFAULT_TASK_STATUSES, TaskDto } from '@strata/shared';
import LoginPage from '@/app/(auth)/login/page';
import RegisterPage from '@/app/(auth)/register/page';
import { AppShell } from '@/components/layout/app-shell';
import { CreateProjectDialog } from '@/components/modals/create-project-dialog';
import { CreateTaskDialog } from '@/components/modals/create-task-dialog';
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { useAuthStore } from '@/stores/auth.store';
import { api } from '@/lib/api';
import * as firebaseLib from '@/lib/firebase';
import { mockReplace } from './setup';

vi.mock('@/hooks/use-socket', () => ({
  useOrganizationSocket: vi.fn(),
  useProjectRoom: vi.fn(),
}));

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Strata Frontend Components & Flows', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockReplace.mockReset();
    useAuthStore.setState({
      accessToken: null,
      csrfToken: null,
      user: null,
      organizations: [],
      activeOrgId: null,
      bootstrapped: true,
      sidebarCollapsed: false,
    });
  });

  it('validates and submits LoginPage form', async () => {
    const user = userEvent.setup();
    const postSpy = vi.spyOn(api, 'post').mockResolvedValueOnce({
      data: {
        accessToken: 'jwt-token',
        csrfToken: 'csrf-token',
        user: {
          id: 'u1',
          name: 'Alex Rivera',
          email: 'alex@studio.io',
          avatarUrl: null,
          platformRole: 'user',
          bio: null,
          isEmailVerified: true,
          notificationPreferences: {
            taskAssigned: true,
            deadlineChanged: true,
            mentioned: true,
            invitation: true,
            statusChanged: true,
            projectAssigned: true,
            deadlineApproaching: true,
            emailDigest: false,
          },
          lastLoginAt: null,
          createdAt: new Date().toISOString(),
        },
      },
    });
    vi.spyOn(api, 'get').mockResolvedValueOnce({
      data: {
        user: useAuthStore.getState().user,
        organizations: [{ id: 'org1', name: 'Studio' }],
      },
    });

    renderWithQuery(<LoginPage />);

    // Submit empty form -> displays Zod validation error
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByText(/invalid email address/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/email/i), 'alex@studio.io');
    await user.type(screen.getByLabelText(/password/i), 'Password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/api/auth/login',
        { email: 'alex@studio.io', password: 'Password123' },
        { skipAuth: true, orgId: null }
      );
      expect(mockReplace).toHaveBeenCalledWith('/dashboard');
    });
  });

  it('triggers Google sign-in flow from LoginPage and exchanges ID token with backend', async () => {
    const user = userEvent.setup();
    vi.spyOn(firebaseLib, 'signInWithGooglePopup').mockResolvedValueOnce(
      'firebase-google-id-token-abcdef123456'
    );
    const postSpy = vi.spyOn(api, 'post').mockResolvedValueOnce({
      data: {
        accessToken: 'jwt-google-token',
        csrfToken: 'csrf-token',
        user: {
          id: 'u2',
          name: 'Grace Hopper',
          email: 'grace@agency.dev',
          avatarUrl: null,
          platformRole: 'user',
          bio: null,
          isEmailVerified: true,
          notificationPreferences: {
            taskAssigned: true,
            deadlineChanged: true,
            mentioned: true,
            invitation: true,
            statusChanged: true,
            projectAssigned: true,
            deadlineApproaching: true,
            emailDigest: false,
          },
          lastLoginAt: null,
          createdAt: new Date().toISOString(),
        },
        isNewUser: true,
      },
    });
    vi.spyOn(api, 'get').mockResolvedValueOnce({
      data: {
        user: useAuthStore.getState().user,
        organizations: [{ id: 'org1', name: 'Grace Workspace' }],
      },
    });

    renderWithQuery(<LoginPage />);

    await user.click(screen.getByRole('button', { name: /continue with google/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/api/auth/google',
        { idToken: 'firebase-google-id-token-abcdef123456' },
        { skipAuth: true, orgId: null }
      );
      expect(mockReplace).toHaveBeenCalledWith('/dashboard');
    });
  });

  it('validates password complexity on RegisterPage', async () => {
    const user = userEvent.setup();
    renderWithQuery(<RegisterPage />);

    await user.type(screen.getByLabelText(/full name/i), 'Maya Chen');
    await user.type(screen.getByLabelText(/work email/i), 'maya@studio.io');
    await user.type(screen.getByLabelText(/password/i), 'weak');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(
      await screen.findByText(/password must be at least 8 characters/i)
    ).toBeInTheDocument();
  });

  it('redirects unauthenticated users from protected AppShell and renders when authenticated', async () => {
    renderWithQuery(
      <AppShell>
        <div>Protected Dashboard Content</div>
      </AppShell>
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/login');
    });
    expect(screen.queryByText('Protected Dashboard Content')).not.toBeInTheDocument();

    cleanup();

    // Now simulate authenticated user
    useAuthStore.setState({
      accessToken: 'valid-jwt',
      user: {
        id: 'u1',
        name: 'Alex Rivera',
        email: 'alex@studio.io',
        avatarUrl: null,
        platformRole: 'user',
        bio: null,
        isEmailVerified: true,
        notificationPreferences: {
          taskAssigned: true,
          deadlineChanged: true,
          mentioned: true,
          invitation: true,
          statusChanged: true,
          projectAssigned: true,
          deadlineApproaching: true,
          emailDigest: false,
        },
        lastLoginAt: null,
        createdAt: new Date().toISOString(),
      },
      organizations: [
        {
          id: 'org1',
          name: 'Studio',
          slug: 'studio',
          description: null,
          logoUrl: null,
          ownerId: 'u1',
          myRole: 'org_owner',
          settings: {
            customTaskStatuses: DEFAULT_TASK_STATUSES,
            allowProjectManagerInvites: true,
            timezone: 'UTC',
            billingEmail: null,
            planTier: 'pro',
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      activeOrgId: 'org1',
    });

    vi.spyOn(api, 'get').mockResolvedValue({ data: { notifications: [], unreadCount: 0 } });

    renderWithQuery(
      <AppShell>
        <div>Protected Dashboard Content</div>
      </AppShell>
    );

    expect(await screen.findByText('Protected Dashboard Content')).toBeInTheDocument();
  });

  it('validates and submits CreateProjectDialog', async () => {
    const user = userEvent.setup();
    useAuthStore.setState({ activeOrgId: 'org1' });
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] });
    const postSpy = vi.spyOn(api, 'post').mockResolvedValueOnce({
      data: { id: 'p1', name: 'Client Portal', key: 'CP' },
    });

    const onOpenChange = vi.fn();
    renderWithQuery(<CreateProjectDialog open={true} onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole('button', { name: /create project/i }));
    expect(
      await screen.findByText(/project name must be at least 2 characters/i)
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/project name/i), 'Client Portal');
    await user.click(screen.getByRole('button', { name: /create project/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/api/projects',
        expect.objectContaining({ name: 'Client Portal', key: 'CP' })
      );
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  it('validates and submits CreateTaskDialog', async () => {
    const user = userEvent.setup();
    useAuthStore.setState({ activeOrgId: 'org1' });
    vi.spyOn(api, 'get').mockImplementation(async (url) => {
      if (url === '/api/projects') {
        return { data: [{ id: 'p1', name: 'Client Portal', key: 'CP' }] };
      }
      return { data: [] };
    });
    const postSpy = vi.spyOn(api, 'post').mockResolvedValueOnce({
      data: { id: 't1', identifier: 'CP-1', title: 'Implement Kanban' },
    });

    const onOpenChange = vi.fn();
    renderWithQuery(
      <CreateTaskDialog open={true} onOpenChange={onOpenChange} defaultProjectId="p1" />
    );

    await user.click(screen.getByRole('button', { name: /create task/i }));
    expect(
      await screen.findByText(/task title must be at least 2 characters/i)
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/title/i), 'Implement Kanban');
    await user.click(screen.getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/api/tasks',
        expect.objectContaining({ projectId: 'p1', title: 'Implement Kanban' })
      );
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  it('renders KanbanBoard columns, cards, and triggers task selection and quick add', async () => {
    const user = userEvent.setup();
    const tasks: TaskDto[] = [
      {
        id: 't1',
        organizationId: 'org1',
        projectId: 'p1',
        identifier: 'ACME-1',
        title: 'Build dark mode design tokens',
        description: null,
        status: 'in_progress',
        priority: 'high',
        order: 1000,
        assignee: { id: 'u1', name: 'Maya Chen', email: 'maya@studio.io', avatarUrl: null },
        reporter: { id: 'u1', name: 'Maya Chen', email: 'maya@studio.io', avatarUrl: null },
        startDate: null,
        dueDate: null,
        estimatedHours: 4,
        labels: [{ id: 'l1', organizationId: 'org1', projectId: 'p1', name: 'UI/UX', color: '#0ea5e9' }],
        checklistTotal: 3,
        checklistCompleted: 2,
        commentCount: 4,
        attachmentCount: 1,
        completedAt: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    const onSelectTask = vi.fn();
    const onAddTask = vi.fn();

    render(
      <KanbanBoard
        statuses={DEFAULT_TASK_STATUSES}
        tasks={tasks}
        onTasksChange={vi.fn()}
        onSelectTask={onSelectTask}
        onAddTask={onAddTask}
        canEdit={true}
      />
    );

    expect(screen.getByText('Backlog')).toBeInTheDocument();
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();

    expect(screen.getByText('ACME-1')).toBeInTheDocument();
    expect(screen.getByText('Build dark mode design tokens')).toBeInTheDocument();
    expect(screen.getByText('UI/UX')).toBeInTheDocument();
    expect(screen.getByText('2/3')).toBeInTheDocument();

    await user.click(screen.getByText('Build dark mode design tokens'));
    expect(onSelectTask).toHaveBeenCalledWith('t1');

    await user.click(screen.getByTitle('Add task to To Do'));
    expect(onAddTask).toHaveBeenCalledWith('todo');
  });
});
