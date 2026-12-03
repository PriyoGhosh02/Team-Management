import { connectDatabase, disconnectDatabase } from '../config/database';
import { logger } from '../config/logger';
import { getStore } from '../repositories';
import { hashPassword } from '../utils/crypto';

export async function seedDemoWorkspace(): Promise<void> {
  const store = getStore();
  const existingUser = await store.users.findByEmail('alex@northstar.studio');
  if (existingUser) {
    logger.info('Demo workspace already seeded');
    return;
  }

  const passwordHash = await hashPassword('StrataDemo123!');

  const alex = await store.users.create({
    name: 'Alex Rivera',
    email: 'alex@northstar.studio',
    passwordHash,
    platformRole: 'platform_super_admin',
    isEmailVerified: true,
  });
  await store.users.updateById(alex.id, {
    jobTitle: 'Founder & Managing Partner',
    bio: 'Overseeing product architecture, agency operations, and client delivery.',
  });

  const maya = await store.users.create({
    name: 'Maya Chen',
    email: 'maya@northstar.studio',
    passwordHash,
    isEmailVerified: true,
  });
  await store.users.updateById(maya.id, {
    jobTitle: 'Lead Product Engineer',
    bio: 'Full-stack TypeScript, distributed systems, and design engineering.',
  });

  const liam = await store.users.create({
    name: 'Liam O’Connor',
    email: 'liam@northstar.studio',
    passwordHash,
    isEmailVerified: true,
  });
  await store.users.updateById(liam.id, {
    jobTitle: 'Technical Project Manager',
    bio: 'Sprint planning, client milestones, and QA coordination.',
  });

  const chloe = await store.users.create({
    name: 'Chloe Brooks',
    email: 'chloe@northstar.studio',
    passwordHash,
    isEmailVerified: true,
  });
  await store.users.updateById(chloe.id, {
    jobTitle: 'Senior UI/UX Designer',
    bio: 'Design systems, prototyping, and accessibility.',
  });

  const clientUser = await store.users.create({
    name: 'Jordan Vance',
    email: 'client@acme-retail.com',
    passwordHash,
    isEmailVerified: true,
  });
  await store.users.updateById(clientUser.id, {
    jobTitle: 'VP of Digital, Acme Retail',
    bio: 'External client stakeholder.',
  });

  const { organization: org } = await store.organizations.createWithOwner({
    name: 'Northstar Digital Studio',
    slug: 'northstar-digital',
    description: 'Full-service product engineering & design agency delivering web platforms.',
    ownerId: alex.id,
  });

  await Promise.all([
    store.organizationMembers.create({
      organizationId: org.id,
      userId: maya.id,
      role: 'org_admin',
      status: 'active',
    }),
    store.organizationMembers.create({
      organizationId: org.id,
      userId: liam.id,
      role: 'project_manager',
      status: 'active',
    }),
    store.organizationMembers.create({
      organizationId: org.id,
      userId: chloe.id,
      role: 'team_member',
      status: 'active',
    }),
    store.organizationMembers.create({
      organizationId: org.id,
      userId: clientUser.id,
      role: 'guest',
      status: 'active',
    }),
  ]);

  const [engTeam, designTeam] = await Promise.all([
    store.teams.create({
      organizationId: org.id,
      name: 'Platform Engineering',
      description: 'Core web, API, and cloud infrastructure squad.',
      color: '#4f46e5',
      leaderId: maya.id,
    }),
    store.teams.create({
      organizationId: org.id,
      name: 'Brand & Product Design',
      description: 'Design system, UX research, and interface craft.',
      color: '#0ea5e9',
      leaderId: chloe.id,
    }),
  ]);

  await Promise.all([
    store.teamMembers.upsert({
      organizationId: org.id,
      teamId: engTeam.id,
      userId: alex.id,
      role: 'member',
    }),
    store.teamMembers.upsert({
      organizationId: org.id,
      teamId: engTeam.id,
      userId: maya.id,
      role: 'leader',
    }),
    store.teamMembers.upsert({
      organizationId: org.id,
      teamId: engTeam.id,
      userId: liam.id,
      role: 'member',
    }),
    store.teamMembers.upsert({
      organizationId: org.id,
      teamId: designTeam.id,
      userId: chloe.id,
      role: 'leader',
    }),
    store.teamMembers.upsert({
      organizationId: org.id,
      teamId: designTeam.id,
      userId: maya.id,
      role: 'member',
    }),
  ]);

  const now = Date.now();
  const day = 86400000;

  const [projAcme, projCore, projMobile] = await Promise.all([
    store.projects.create({
      organizationId: org.id,
      name: 'Acme Commerce Replatform',
      key: 'ACME',
      description: 'Next-gen headless storefront, checkout optimization, and ERP sync.',
      status: 'in_progress',
      priority: 'high',
      startDate: new Date(now - 14 * day),
      deadline: new Date(now + 21 * day),
      managerId: liam.id,
      teamId: engTeam.id,
      color: '#4f46e5',
      isPrivate: false,
    }),
    store.projects.create({
      organizationId: org.id,
      name: 'Strata Design System v2',
      key: 'SDS',
      description: 'Unified design tokens, dark mode surfaces, and accessible components.',
      status: 'in_progress',
      priority: 'medium',
      startDate: new Date(now - 10 * day),
      deadline: new Date(now + 12 * day),
      managerId: chloe.id,
      teamId: designTeam.id,
      color: '#0ea5e9',
      isPrivate: false,
    }),
    store.projects.create({
      organizationId: org.id,
      name: 'Internal Security Audit',
      key: 'SEC',
      description: 'Private SOC2 readiness, refresh token rotation hardening, and RBAC review.',
      status: 'planning',
      priority: 'urgent',
      startDate: new Date(now - 3 * day),
      deadline: new Date(now + 7 * day),
      managerId: maya.id,
      teamId: engTeam.id,
      color: '#f59e0b',
      isPrivate: true,
    }),
  ]);

  await Promise.all([
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projAcme.id,
      userId: liam.id,
      role: 'manager',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projAcme.id,
      userId: maya.id,
      role: 'member',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projAcme.id,
      userId: chloe.id,
      role: 'member',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projAcme.id,
      userId: clientUser.id,
      role: 'guest',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projCore.id,
      userId: chloe.id,
      role: 'manager',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projCore.id,
      userId: maya.id,
      role: 'member',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projMobile.id,
      userId: maya.id,
      role: 'manager',
    }),
    store.projectMembers.upsert({
      organizationId: org.id,
      projectId: projMobile.id,
      userId: alex.id,
      role: 'member',
    }),
  ]);

  const [lblFrontend, lblBackend, lblDesign, lblUrgent] = await Promise.all([
    store.labels.create({
      organizationId: org.id,
      projectId: null,
      name: 'Frontend',
      color: '#3b82f6',
    }),
    store.labels.create({
      organizationId: org.id,
      projectId: null,
      name: 'API & Data',
      color: '#8b5cf6',
    }),
    store.labels.create({
      organizationId: org.id,
      projectId: null,
      name: 'UI/UX',
      color: '#06b6d4',
    }),
    store.labels.create({
      organizationId: org.id,
      projectId: null,
      name: 'Client Review',
      color: '#f59e0b',
    }),
  ]);

  async function nextTaskId(projId: string, key: string) {
    const p = await store.projects.incrementTaskCounter(projId, org.id);
    return `${key}-${p ? p.taskCounter : 1}`;
  }

  const acme1 = await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'Implement Stripe payment intent webhook & retry queue',
    description: 'Verify idempotency keys and emit fulfillment events cleanly.',
    status: 'done',
    priority: 'urgent',
    order: 1000,
    assigneeId: maya.id,
    reporterId: liam.id,
    dueDate: new Date(now - 2 * day),
    completedAt: new Date(now - 2 * day),
    estimatedHours: 8,
    labelIds: [lblBackend.id],
  });

  const acme2 = await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'Design responsive checkout stepper & order summary',
    description: 'Include mobile bottom drawer summary and inline coupon validation.',
    status: 'in_review',
    priority: 'high',
    order: 1000,
    assigneeId: chloe.id,
    reporterId: liam.id,
    dueDate: new Date(now + 1 * day),
    estimatedHours: 6,
    labelIds: [lblDesign.id, lblUrgent.id],
  });

  const acme3 = await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'Build inventory sync worker with Cloud SQL & change feeds',
    description: 'Keep warehouse stock levels synchronized under burst traffic.',
    status: 'in_progress',
    priority: 'high',
    order: 1000,
    assigneeId: maya.id,
    reporterId: alex.id,
    dueDate: new Date(now + 3 * day),
    estimatedHours: 12,
    labelIds: [lblBackend.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'Set up storefront Algolia search facets',
    status: 'todo',
    priority: 'medium',
    order: 1000,
    assigneeId: alex.id,
    reporterId: liam.id,
    dueDate: new Date(now + 5 * day),
    estimatedHours: 5,
    labelIds: [lblFrontend.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'UAT walkthrough & client sign-off session',
    status: 'backlog',
    priority: 'medium',
    order: 1000,
    assigneeId: liam.id,
    reporterId: alex.id,
    dueDate: new Date(now + 10 * day),
    estimatedHours: 2,
    labelIds: [lblUrgent.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projAcme.id,
    identifier: await nextTaskId(projAcme.id, 'ACME'),
    title: 'Migrate legacy customer address book entries',
    status: 'todo',
    priority: 'low',
    order: 2000,
    assigneeId: maya.id,
    reporterId: liam.id,
    dueDate: new Date(now - 1 * day),
    estimatedHours: 4,
    labelIds: [lblBackend.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projCore.id,
    identifier: await nextTaskId(projCore.id, 'SDS'),
    title: 'Audit WCAG AA contrast across dark mode tokens',
    status: 'done',
    priority: 'high',
    order: 1000,
    assigneeId: chloe.id,
    reporterId: chloe.id,
    dueDate: new Date(now - 1 * day),
    completedAt: new Date(now - 1 * day),
    estimatedHours: 4,
    labelIds: [lblDesign.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projCore.id,
    identifier: await nextTaskId(projCore.id, 'SDS'),
    title: 'Ship accessible Kanban card keyboard navigation',
    status: 'in_progress',
    priority: 'medium',
    order: 1000,
    assigneeId: maya.id,
    reporterId: chloe.id,
    dueDate: new Date(now + 4 * day),
    estimatedHours: 6,
    labelIds: [lblFrontend.id, lblDesign.id],
  });

  await store.tasks.create({
    organizationId: org.id,
    projectId: projMobile.id,
    identifier: await nextTaskId(projMobile.id, 'SEC'),
    title: 'Penetration test multi-tenant guest isolation rules',
    status: 'in_progress',
    priority: 'urgent',
    order: 1000,
    assigneeId: maya.id,
    reporterId: alex.id,
    dueDate: new Date(now + 2 * day),
    estimatedHours: 8,
    labelIds: [lblBackend.id],
  });

  await store.checklists.create({
    organizationId: org.id,
    projectId: projAcme.id,
    taskId: acme3.id,
    title: 'Launch Readiness Checklist',
    items: [
      {
        text: 'Define dead-letter retry policy',
        completed: true,
        completedAt: new Date(),
        completedBy: maya.id,
        order: 0,
      },
      {
        text: 'Add Prometheus queue lag counter',
        completed: false,
        completedAt: null,
        completedBy: null,
        order: 1,
      },
      {
        text: 'Load test with 500 concurrent SKU updates',
        completed: false,
        completedAt: null,
        completedBy: null,
        order: 2,
      },
    ],
  });

  await store.comments.create({
    organizationId: org.id,
    projectId: projAcme.id,
    taskId: acme2.id,
    authorId: liam.id,
    parentId: null,
    body: 'Shared the Figma prototype with @Jordan Vance for final review before Friday.',
    mentions: [clientUser.id],
  });

  await store.comments.create({
    organizationId: org.id,
    projectId: projAcme.id,
    taskId: acme2.id,
    authorId: clientUser.id,
    parentId: null,
    body: 'Looks super crisp! Approved the mobile summary drawer layout.',
    mentions: [],
  });

  await Promise.all([
    store.activityLogs.create({
      organizationId: org.id,
      projectId: projAcme.id,
      taskId: null,
      teamId: null,
      actorId: liam.id,
      actionType: 'project.created',
      entityType: 'project',
      entityId: projAcme.id,
      previousValue: null,
      newValue: { name: projAcme.name, key: projAcme.key },
      metadata: null,
    }),
    store.activityLogs.create({
      organizationId: org.id,
      projectId: projAcme.id,
      taskId: acme1.id,
      teamId: null,
      actorId: maya.id,
      actionType: 'task.status_changed',
      entityType: 'task',
      entityId: acme1.id,
      previousValue: { status: 'in_review' },
      newValue: { status: 'done' },
      metadata: null,
    }),
    store.notifications.create({
      organizationId: org.id,
      recipientId: alex.id,
      actorId: maya.id,
      type: 'task_status_changed',
      title: 'ACME-1 moved to done',
      description: 'Maya Chen completed "Implement Stripe payment intent webhook & retry queue".',
      entityType: 'task',
      entityId: acme1.id,
      actionUrl: `/projects/${projAcme.id}?task=${acme1.id}`,
    }),
    store.notifications.create({
      organizationId: org.id,
      recipientId: clientUser.id,
      actorId: liam.id,
      type: 'comment_mentioned',
      title: 'Liam O’Connor mentioned you in ACME-2',
      description: 'Shared the Figma prototype for final review before Friday.',
      entityType: 'task',
      entityId: acme2.id,
      actionUrl: `/projects/${projAcme.id}?task=${acme2.id}`,
    }),
  ]);

  logger.info('Seeded demo workspace "Northstar Digital Studio"');
}

if (require.main === module) {
  (async () => {
    try {
      await connectDatabase();
      await seedDemoWorkspace();
      await disconnectDatabase();
      process.exit(0);
    } catch (err) {
      console.error('Seed failed:', err);
      process.exit(1);
    }
  })();
}
