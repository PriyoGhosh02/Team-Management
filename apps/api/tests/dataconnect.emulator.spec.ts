import http from 'node:http';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/config/database';
import * as firebaseConfig from '../src/config/firebase';
import { processUpcomingDeadlineReminders } from '../src/jobs/deadline-reminder.job';
import { seedDemoWorkspace } from '../src/scripts/seed';
import { emailService } from '../src/services/email.service';
import { initializeSocketServer } from '../src/sockets';

const app = createApp();
let httpServer: http.Server;

function extractCookies(setCookieHeaders: string[] | string | undefined): Record<string, string> {
  const list = Array.isArray(setCookieHeaders)
    ? setCookieHeaders
    : setCookieHeaders
      ? [setCookieHeaders]
      : [];
  const map: Record<string, string> = {};
  for (const cookie of list) {
    const [pair] = cookie.split(';');
    if (!pair) continue;
    const eqIdx = pair.indexOf('=');
    if (eqIdx === -1) continue;
    map[pair.slice(0, eqIdx).trim()] = pair.slice(eqIdx + 1).trim();
  }
  return map;
}

function extractTokenFromEmail(text: string): string {
  const match = text.match(/token=([a-f0-9]+)/i);
  if (!match?.[1]) throw new Error(`No token found in email text: ${text}`);
  return match[1];
}

describe('Strata Firebase SQL Connect (Data Connect) Integration Suite', () => {
  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    await connectDatabase();
    httpServer = http.createServer(app);
    await initializeSocketServer(httpServer);
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => httpServer.close(() => resolve()));
    await disconnectDatabase();
  });

  it('seeds demo workspace cleanly into PostgreSQL via SQL Connect and authenticates seeded accounts', async () => {
    await seedDemoWorkspace();

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'alex@northstar.studio',
      password: 'StrataDemo123!',
    });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.accessToken).toBeTruthy();

    const token = loginRes.body.data.accessToken as string;
    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.email).toBe('alex@northstar.studio');
    expect(meRes.body.data.organizations.length).toBeGreaterThanOrEqual(1);
  });

  it('registers, verifies email, rotates refresh tokens, revokes family on reuse, and runs full multi-org workflow on SQL Connect', async () => {
    emailService.clearTestEmails();

    const regRes = await request(app).post('/api/auth/register').send({
      name: 'Elena Founder',
      email: `elena.${Date.now()}@agency.dev`,
      password: 'Password123!',
      organizationName: 'Horizon SQL Studio',
    });
    expect(regRes.status).toBe(201);
    const ownerToken = regRes.body.data.accessToken as string;
    const cookies1 = extractCookies(regRes.headers['set-cookie']);
    expect(cookies1.strata_refresh).toBeTruthy();
    expect(cookies1.strata_csrf).toBeTruthy();

    const emails = emailService.getTestEmails();
    expect(emails.length).toBe(1);
    const verifyToken = extractTokenFromEmail(emails[0]!.text);

    const verifyRes = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: verifyToken });
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.data.user.isEmailVerified).toBe(true);

    // Refresh token rotation + reuse detection
    const refreshRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [
        `strata_refresh=${cookies1.strata_refresh}`,
        `strata_csrf=${cookies1.strata_csrf}`,
      ])
      .set('X-CSRF-Token', cookies1.strata_csrf!);
    expect(refreshRes.status).toBe(200);
    const rotatedAccess = refreshRes.body.data.accessToken as string;

    const reuseRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [
        `strata_refresh=${cookies1.strata_refresh}`,
        `strata_csrf=${cookies1.strata_csrf}`,
      ])
      .set('X-CSRF-Token', cookies1.strata_csrf!);
    expect(reuseRes.status).toBe(401);

    // Create additional organization
    const orgRes = await request(app)
      .post('/api/organizations')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'SQL Connect Workspace', description: 'Postgres-backed tenant' });
    expect(orgRes.status).toBe(201);
    const orgId = orgRes.body.data.id as string;

    // Create Team
    const teamRes = await request(app)
      .post('/api/teams')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ name: 'Core Platform', color: '#4f46e5' });
    expect(teamRes.status).toBe(201);
    const teamId = teamRes.body.data.id as string;

    // Create public & private Projects
    const sharedProjRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        name: 'Client Portal SQL',
        key: 'SQLC',
        status: 'in_progress',
        priority: 'high',
        teamId,
        isPrivate: false,
      });
    expect(sharedProjRes.status).toBe(201);
    const sharedProjId = sharedProjRes.body.data.id as string;

    const secretProjRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        name: 'Internal Ops Vault',
        key: 'VAULT',
        status: 'planning',
        priority: 'urgent',
        isPrivate: true,
      });
    expect(secretProjRes.status).toBe(201);
    const secretProjId = secretProjRes.body.data.id as string;

    // Create Label & Task with deadline inside 24h window + checklist + reorder
    const labelRes = await request(app)
      .post('/api/labels')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ name: 'Backend', color: '#8b5cf6' });
    expect(labelRes.status).toBe(201);
    const labelId = labelRes.body.data.id as string;

    const ownerMe = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${ownerToken}`);
    const ownerId = ownerMe.body.data.user.id as string;

    const dueSoon = new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString();
    const taskRes = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        projectId: sharedProjId,
        title: 'Wire SQL Connect Cloud SQL schema',
        status: 'todo',
        priority: 'high',
        assigneeId: ownerId,
        dueDate: dueSoon,
        labelIds: [labelId],
      });
    expect(taskRes.status).toBe(201);
    expect(taskRes.body.data.identifier).toBe('SQLC-1');
    const taskId = taskRes.body.data.id as string;

    // Create checklist and toggle item
    const clRes = await request(app)
      .post(`/api/tasks/${taskId}/checklists`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        title: 'Migration Checks',
        items: [{ text: 'Verify UUID indexes', completed: false }],
      });
    expect(clRes.status).toBe(201);
    const checklistId = clRes.body.data.id as string;
    const itemId = clRes.body.data.items[0].id as string;

    const itemUpdateRes = await request(app)
      .patch(`/api/tasks/${taskId}/checklists/${checklistId}/items/${itemId}`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ completed: true });
    expect(itemUpdateRes.status).toBe(200);
    expect(itemUpdateRes.body.data.items[0].completed).toBe(true);

    // Reorder task on Kanban board -> in_progress
    const reorderRes = await request(app)
      .patch(`/api/tasks/${taskId}/reorder`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ status: 'in_progress', targetIndex: 0 });
    expect(reorderRes.status).toBe(200);
    expect(reorderRes.body.data.status).toBe('in_progress');

    // Invite a guest scoped ONLY to sharedProjId and accept invitation
    emailService.clearTestEmails();
    const guestEmail = `guest.${Date.now()}@client.example`;
    const inviteRes = await request(app)
      .post(`/api/organizations/${orgId}/invitations`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        email: guestEmail,
        role: 'guest',
        projectIds: [sharedProjId],
      });
    expect(inviteRes.status).toBe(201);

    const inviteEmails = emailService.getTestEmails();
    const inviteToken = extractTokenFromEmail(inviteEmails[0]!.text);
    const acceptRes = await request(app)
      .post('/api/invitations/accept')
      .send({ token: inviteToken, name: 'Client Guest', password: 'GuestPassword123!' });
    expect(acceptRes.status).toBe(200);

    const guestLoginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: guestEmail, password: 'GuestPassword123!' });
    expect(guestLoginRes.status).toBe(200);
    const guestToken = guestLoginRes.body.data.accessToken as string;

    // Guest can only see sharedProjId, NEVER secretProjId
    const guestProjectsRes = await request(app)
      .get('/api/projects')
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgId);
    expect(guestProjectsRes.status).toBe(200);
    expect(guestProjectsRes.body.data.map((p: { id: string }) => p.id)).toEqual([sharedProjId]);

    const guestSecretRes = await request(app)
      .get(`/api/projects/${secretProjId}`)
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgId);
    expect(guestSecretRes.status).toBe(403);

    // Comment mentioning guest creates notification
    const guestMeRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${guestToken}`);
    const guestId = guestMeRes.body.data.user.id as string;

    const commentRes = await request(app)
      .post(`/api/tasks/${taskId}/comments`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ body: 'Ready for review @Client Guest', mentions: [guestId] });
    expect(commentRes.status).toBe(201);

    const notifRes = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgId);
    expect(notifRes.status).toBe(200);
    expect(notifRes.body.data.unreadCount).toBeGreaterThanOrEqual(1);

    // File upload attachment metadata stored in PostgreSQL SQL Connect
    const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const uploadRes = await request(app)
      .post('/api/files/upload')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .field('projectId', sharedProjId)
      .field('taskId', taskId)
      .attach('file', pngHeader, { filename: 'sql-spec.png', contentType: 'image/png' });
    expect(uploadRes.status).toBe(201);
    const dlUrl = new URL(uploadRes.body.data.downloadUrl as string);
    const dlRes = await request(app).get(`${dlUrl.pathname}${dlUrl.search}`);
    expect(dlRes.status).toBe(200);
    expect(dlRes.headers['content-type']).toContain('image/png');

    // Reminder job claims approaching-deadline task cleanly
    const sent = await processUpcomingDeadlineReminders();
    expect(sent).toBeGreaterThanOrEqual(1);

    // Dashboard, Calendar, and Global Search reflect persisted SQL Connect state
    const [dashRes, calRes, searchRes] = await Promise.all([
      request(app)
        .get('/api/dashboard/overview')
        .set('Authorization', `Bearer ${ownerToken}`)
        .set('X-Organization-Id', orgId),
      request(app)
        .get('/api/calendar/events')
        .set('Authorization', `Bearer ${ownerToken}`)
        .set('X-Organization-Id', orgId),
      request(app)
        .get('/api/search?q=SQL')
        .set('Authorization', `Bearer ${ownerToken}`)
        .set('X-Organization-Id', orgId),
    ]);

    expect(dashRes.status).toBe(200);
    expect(dashRes.body.data.summary.totalTasks).toBe(1);
    expect(calRes.status).toBe(200);
    expect(calRes.body.data.length).toBeGreaterThanOrEqual(1);
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.tasks.length).toBeGreaterThanOrEqual(1);

    expect(rotatedAccess).toBeTruthy();
  });

  it('authenticates Google Sign-In ID tokens via PostgreSQL SQL Connect and provisions workspace', async () => {
    const email = `google.sql.${Date.now()}@agency.dev`;
    const verifyIdTokenMock = vi
      .fn()
      .mockResolvedValueOnce({
        uid: 'google-sql-uid-1',
        email,
        email_verified: true,
        name: 'Ada Lovelace',
        picture: 'https://lh3.googleusercontent.com/ada.png',
      })
      .mockResolvedValueOnce({
        uid: 'google-sql-uid-1',
        email,
        email_verified: true,
        name: 'Ada Lovelace',
      });

    const spy = vi.spyOn(firebaseConfig, 'getFirebaseAuth').mockReturnValue({
      verifyIdToken: verifyIdTokenMock,
    } as never);

    try {
      const firstRes = await request(app).post('/api/auth/google').send({
        idToken: 'mock-sql-google-id-token-abcdef',
        organizationName: 'Analytical Engine Org',
      });
      expect(firstRes.status).toBe(201);
      expect(firstRes.body.data.isNewUser).toBe(true);
      expect(firstRes.body.data.user.email).toBe(email);
      expect(firstRes.body.data.user.isEmailVerified).toBe(true);

      const secondRes = await request(app).post('/api/auth/google').send({
        idToken: 'mock-sql-google-id-token-ghijkl',
      });
      expect(secondRes.status).toBe(200);
      expect(secondRes.body.data.isNewUser).toBe(false);
    } finally {
      spy.mockRestore();
    }
  });
});
