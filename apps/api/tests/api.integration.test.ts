import http from 'node:http';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { io as ioClient, Socket } from 'socket.io-client';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/config/database';
import * as firebaseConfig from '../src/config/firebase';
import { processUpcomingDeadlineReminders } from '../src/jobs/deadline-reminder.job';
import { emailService } from '../src/services/email.service';
import { initializeSocketServer } from '../src/sockets';

let replSet: MongoMemoryReplSet;
let httpServer: http.Server;
let baseUrl: string;
const app = createApp();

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
    const name = pair.slice(0, eqIdx).trim();
    const val = pair.slice(eqIdx + 1).trim();
    map[name] = val;
  }
  return map;
}

function extractTokenFromEmail(text: string): string {
  const match = text.match(/token=([a-f0-9]+)/i);
  if (!match?.[1]) throw new Error(`No token found in email text: ${text}`);
  return match[1];
}

describe('Strata Full-Stack API & Socket.IO Integration Suite', () => {
  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    replSet = await MongoMemoryReplSet.create({
      replSet: { count: 1, storageEngine: 'wiredTiger' },
    });
    await connectDatabase(replSet.getUri('strata_test'));

    httpServer = http.createServer(app);
    await initializeSocketServer(httpServer);
    await new Promise<void>((resolve) => {
      httpServer.listen(0, '127.0.0.1', () => {
        const addr = httpServer.address() as { port: number };
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => httpServer.close(() => resolve()));
    await disconnectDatabase();
    await replSet.stop();
  });

  beforeEach(async () => {
    emailService.clearTestEmails();
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key]?.deleteMany({});
    }
  });

  it('registers, verifies email, logs in, rotates refresh tokens, and revokes family on token reuse', async () => {
    const regRes = await request(app).post('/api/auth/register').send({
      name: 'Alice Owner',
      email: 'alice@agency.dev',
      password: 'Password123',
      organizationName: 'Acme Studio',
    });

    expect(regRes.status).toBe(201);
    expect(regRes.body.success).toBe(true);
    expect(regRes.body.data.accessToken).toBeTruthy();
    expect(regRes.body.data.organization?.name).toBe('Acme Studio');
    expect(regRes.body.data.user.isEmailVerified).toBe(false);

    const cookies1 = extractCookies(regRes.headers['set-cookie']);
    expect(cookies1.strata_refresh).toBeTruthy();
    expect(cookies1.strata_csrf).toBeTruthy();

    // Verify email using token sent via EmailService
    const emails = emailService.getTestEmails();
    expect(emails.length).toBe(1);
    const verifyToken = extractTokenFromEmail(emails[0]!.text);

    const verifyRes = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: verifyToken });
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.data.user.isEmailVerified).toBe(true);

    // Refresh requires CSRF header
    const noCsrfRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [`strata_refresh=${cookies1.strata_refresh}`, `strata_csrf=${cookies1.strata_csrf}`]);
    expect(noCsrfRes.status).toBe(403);

    // Valid refresh rotates token
    const refreshRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [`strata_refresh=${cookies1.strata_refresh}`, `strata_csrf=${cookies1.strata_csrf}`])
      .set('X-CSRF-Token', cookies1.strata_csrf!);
    expect(refreshRes.status).toBe(200);
    const cookies2 = extractCookies(refreshRes.headers['set-cookie']);
    expect(cookies2.strata_refresh).toBeTruthy();
    expect(cookies2.strata_refresh).not.toBe(cookies1.strata_refresh);

    // Replaying old refresh token (cookies1) triggers reuse detection & revokes family!
    const replayRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [`strata_refresh=${cookies1.strata_refresh}`, `strata_csrf=${cookies2.strata_csrf}`])
      .set('X-CSRF-Token', cookies2.strata_csrf!);
    expect(replayRes.status).toBe(401);
    expect(replayRes.body.error.code).toBe('REFRESH_REUSE_DETECTED');

    // Now even the newer rotated token (cookies2) is revoked!
    const afterRevokeRes = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', [`strata_refresh=${cookies2.strata_refresh}`, `strata_csrf=${cookies2.strata_csrf}`])
      .set('X-CSRF-Token', cookies2.strata_csrf!);
    expect(afterRevokeRes.status).toBe(401);

    // Forgot & reset password flow
    const forgotRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'alice@agency.dev' });
    expect(forgotRes.status).toBe(200);
    const resetEmail = emailService.getTestEmails().find((e) => e.subject.includes('Reset'));
    expect(resetEmail).toBeTruthy();
    const resetToken = extractTokenFromEmail(resetEmail!.text);

    const resetRes = await request(app)
      .post('/api/auth/reset-password')
      .send({ token: resetToken, password: 'NewPassword456' });
    expect(resetRes.status).toBe(200);

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'alice@agency.dev', password: 'NewPassword456' });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.accessToken).toBeTruthy();
  });

  it('authenticates new and existing users via Google ID token verification and rejects invalid tokens', async () => {
    const verifyIdTokenMock = vi.fn().mockResolvedValueOnce({
      uid: 'google-uid-1',
      email: 'google.user@agency.dev',
      email_verified: true,
      name: 'Grace Hopper',
      picture: 'https://lh3.googleusercontent.com/avatar.png',
    });

    const authSpy = vi.spyOn(firebaseConfig, 'getFirebaseAuth').mockReturnValue({
      verifyIdToken: verifyIdTokenMock,
    } as never);

    try {
      const firstRes = await request(app).post('/api/auth/google').send({
        idToken: 'mock-firebase-google-id-token-12345',
        organizationName: 'Compiler Labs',
      });
      expect(firstRes.status).toBe(201);
      expect(firstRes.body.data.isNewUser).toBe(true);
      expect(firstRes.body.data.user.email).toBe('google.user@agency.dev');
      expect(firstRes.body.data.user.isEmailVerified).toBe(true);
      expect(firstRes.body.data.accessToken).toBeTruthy();

      const meRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${firstRes.body.data.accessToken}`);
      expect(meRes.status).toBe(200);
      expect(meRes.body.data.organizations[0].name).toBe('Compiler Labs');

      // Second Google login signs into existing account cleanly
      verifyIdTokenMock.mockResolvedValueOnce({
        uid: 'google-uid-1',
        email: 'google.user@agency.dev',
        email_verified: true,
        name: 'Grace Hopper',
      });
      const secondRes = await request(app).post('/api/auth/google').send({
        idToken: 'mock-firebase-google-id-token-67890',
      });
      expect(secondRes.status).toBe(200);
      expect(secondRes.body.data.isNewUser).toBe(false);

      // Invalid token fails with 401
      verifyIdTokenMock.mockRejectedValueOnce(new Error('Token expired'));
      const badRes = await request(app).post('/api/auth/google').send({
        idToken: 'invalid-firebase-google-id-token-000',
      });
      expect(badRes.status).toBe(401);
      expect(badRes.body.error.code).toBe('INVALID_GOOGLE_TOKEN');
    } finally {
      authSpy.mockRestore();
    }
  });

  it('enforces multi-org isolation, RBAC, invitation lifecycle, and strict guest/client project isolation', async () => {
    const regA = await request(app).post('/api/auth/register').send({
      name: 'Org A Owner',
      email: 'owner-a@org.dev',
      password: 'Password123',
      organizationName: 'Alpha Agency',
    });
    const tokenA = regA.body.data.accessToken as string;

    const orgsARes = await request(app)
      .get('/api/organizations')
      .set('Authorization', `Bearer ${tokenA}`);
    const orgAId = orgsARes.body.data[0].id as string;

    const regB = await request(app).post('/api/auth/register').send({
      name: 'Org B Owner',
      email: 'owner-b@org.dev',
      password: 'Password123',
      organizationName: 'Beta Agency',
    });
    const tokenB = regB.body.data.accessToken as string;

    // Create two projects in Org A: one shared with guest, one private
    const projSharedRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${tokenA}`)
      .set('X-Organization-Id', orgAId)
      .send({
        name: 'Client Portal',
        key: 'PORT',
        status: 'in_progress',
        isPrivate: false,
      });
    expect(projSharedRes.status).toBe(201);
    const projSharedId = projSharedRes.body.data.id as string;

    const projSecretRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${tokenA}`)
      .set('X-Organization-Id', orgAId)
      .send({
        name: 'Internal Ops',
        key: 'OPS',
        status: 'in_progress',
        isPrivate: true,
      });
    expect(projSecretRes.status).toBe(201);
    const projSecretId = projSecretRes.body.data.id as string;

    // Cross-organization isolation: User B cannot read Org A
    const crossOrgRes = await request(app)
      .get(`/api/projects/${projSharedId}`)
      .set('Authorization', `Bearer ${tokenB}`)
      .set('X-Organization-Id', orgAId);
    expect(crossOrgRes.status).toBe(403);

    // Invite a Guest explicitly to projSharedId only
    const invRes = await request(app)
      .post(`/api/organizations/${orgAId}/invitations`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        email: 'client@external.com',
        role: 'guest',
        projectIds: [projSharedId],
      });
    expect(invRes.status).toBe(201);

    // Duplicate invitation blocked
    const dupInvRes = await request(app)
      .post(`/api/organizations/${orgAId}/invitations`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        email: 'client@external.com',
        role: 'guest',
      });
    expect(dupInvRes.status).toBe(409);

    const invEmail = emailService.getTestEmails().find((e) => e.to === 'client@external.com');
    const invToken = extractTokenFromEmail(invEmail!.text);

    // Accept invitation as new user
    const acceptRes = await request(app).post('/api/invitations/accept').send({
      token: invToken,
      name: 'External Client',
      password: 'ClientPass123',
    });
    expect(acceptRes.status).toBe(200);

    const guestLoginRes = await request(app).post('/api/auth/login').send({
      email: 'client@external.com',
      password: 'ClientPass123',
    });
    const guestToken = guestLoginRes.body.data.accessToken as string;

    // Guest sees ONLY shared project
    const guestProjectsRes = await request(app)
      .get('/api/projects')
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgAId);
    expect(guestProjectsRes.status).toBe(200);
    expect(guestProjectsRes.body.data).toHaveLength(1);
    expect(guestProjectsRes.body.data[0].id).toBe(projSharedId);

    // Guest blocked from unshared project
    const guestSecretRes = await request(app)
      .get(`/api/projects/${projSecretId}`)
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgAId);
    expect(guestSecretRes.status).toBe(403);

    // Guest cannot create projects or tasks
    const guestCreateTask = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgAId)
      .send({ projectId: projSharedId, title: 'Unauthorized task' });
    expect(guestCreateTask.status).toBe(403);

    // Owner creates task on shared project -> Guest CAN read and comment on it!
    const taskRes = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${tokenA}`)
      .set('X-Organization-Id', orgAId)
      .send({ projectId: projSharedId, title: 'Review homepage mockup', status: 'todo' });
    expect(taskRes.status).toBe(201);
    const taskId = taskRes.body.data.id as string;

    const guestCommentRes = await request(app)
      .post(`/api/tasks/${taskId}/comments`)
      .set('Authorization', `Bearer ${guestToken}`)
      .set('X-Organization-Id', orgAId)
      .send({ body: 'Approved from client side!' });
    expect(guestCommentRes.status).toBe(201);
  });

  it('executes full task lifecycle, Kanban drag reorder, files, analytics, notifications, and Socket.IO authorization', async () => {
    const regOwner = await request(app).post('/api/auth/register').send({
      name: 'Lead Owner',
      email: 'lead@studio.io',
      password: 'Password123',
      organizationName: 'Studio IO',
    });
    const ownerToken = regOwner.body.data.accessToken as string;
    const ownerOrgs = await request(app)
      .get('/api/organizations')
      .set('Authorization', `Bearer ${ownerToken}`);
    const orgId = ownerOrgs.body.data[0].id as string;

    // Invite & accept a team member
    await request(app)
      .post(`/api/organizations/${orgId}/invitations`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ email: 'dev@studio.io', role: 'team_member' });
    const invEmail = emailService.getTestEmails().find((e) => e.to === 'dev@studio.io');
    const invToken = extractTokenFromEmail(invEmail!.text);
    const acceptDev = await request(app).post('/api/invitations/accept').send({
      token: invToken,
      name: 'Dev Member',
      password: 'Password123',
    });
    const devUserId = acceptDev.body.data.user.id as string;
    const devLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'dev@studio.io', password: 'Password123' });
    const devToken = devLogin.body.data.accessToken as string;

    // Create team & project
    const teamRes = await request(app)
      .post('/api/teams')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({ name: 'Core Squad', memberIds: [devUserId] });
    expect(teamRes.status).toBe(201);
    const teamId = teamRes.body.data.id as string;

    const projRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        name: 'API Platform',
        key: 'API',
        status: 'in_progress',
        teamId,
      });
    expect(projRes.status).toBe(201);
    const projectId = projRes.body.data.id as string;

    // Connect Socket.IO client for Dev Member
    const socket: Socket = ioClient(baseUrl, {
      auth: { token: devToken },
      transports: ['websocket'],
    });
    await new Promise<void>((resolve, reject) => {
      socket.on('connect', () => resolve());
      socket.on('connect_error', reject);
    });

    const joinProjAck = await new Promise<{ ok: boolean }>((resolve) => {
      socket.emit('join:project', projectId, resolve);
    });
    expect(joinProjAck.ok).toBe(true);

    // Reject unshared fake project room join
    const badJoinAck = await new Promise<{ ok: boolean }>((resolve) => {
      socket.emit('join:project', new mongoose.Types.ObjectId().toHexString(), resolve);
    });
    expect(badJoinAck.ok).toBe(false);

    const statusChangedPromise = new Promise<{ newStatus: string }>((resolve) => {
      socket.on('task:statusChanged', (payload) => resolve(payload));
    });

    // Create task assigned to Dev due in 12 hours
    const dueIn12h = new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString();
    const taskRes = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        projectId,
        title: 'Ship real-time Kanban persistence',
        status: 'todo',
        priority: 'high',
        assigneeId: devUserId,
        dueDate: dueIn12h,
      });
    expect(taskRes.status).toBe(201);
    expect(taskRes.body.data.identifier).toBe('API-1');
    const taskId = taskRes.body.data.id as string;

    // Reorder task into 'done' column
    const reorderRes = await request(app)
      .patch(`/api/tasks/${taskId}/reorder`)
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId)
      .send({ status: 'done', targetIndex: 0 });
    expect(reorderRes.status).toBe(200);
    expect(reorderRes.body.data.status).toBe('done');
    expect(reorderRes.body.data.completedAt).toBeTruthy();

    const socketEvent = await statusChangedPromise;
    expect(socketEvent.newStatus).toBe('done');
    socket.disconnect();

    // Checklist CRUD
    const clRes = await request(app)
      .post(`/api/tasks/${taskId}/checklists`)
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId)
      .send({ title: 'QA', items: [{ text: 'Verify DB write', completed: false }] });
    expect(clRes.status).toBe(201);

    // Real file upload + signed download + reject bad extension
    const badFileRes = await request(app)
      .post('/api/files/upload')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId)
      .field('projectId', projectId)
      .attach('file', Buffer.from('binary'), 'malware.exe');
    expect(badFileRes.status).toBe(400);

    const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const uploadRes = await request(app)
      .post('/api/files/upload')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId)
      .field('projectId', projectId)
      .field('taskId', taskId)
      .attach('file', pngHeader, { filename: 'spec.png', contentType: 'image/png' });
    expect(uploadRes.status).toBe(201);
    const fileId = uploadRes.body.data.id as string;
    const signedUrl = new URL(uploadRes.body.data.downloadUrl as string);

    const dlRes = await request(app).get(`${signedUrl.pathname}${signedUrl.search}`);
    expect(dlRes.status).toBe(200);
    expect(dlRes.headers['content-type']).toContain('image/png');

    // Create an upcoming task to verify deadline reminder job
    await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId)
      .send({
        projectId,
        title: 'Finalize release notes',
        status: 'in_progress',
        assigneeId: devUserId,
        dueDate: dueIn12h,
      });

    const remindersSent = await processUpcomingDeadlineReminders();
    expect(remindersSent).toBe(1);
    // Idempotent second run
    expect(await processUpcomingDeadlineReminders()).toBe(0);

    // Dashboard metrics reflect real DB state
    const dashRes = await request(app)
      .get('/api/dashboard/overview')
      .set('Authorization', `Bearer ${ownerToken}`)
      .set('X-Organization-Id', orgId);
    expect(dashRes.status).toBe(200);
    expect(dashRes.body.data.summary.totalProjects).toBe(1);
    expect(dashRes.body.data.summary.totalTasks).toBe(2);
    expect(dashRes.body.data.summary.pendingTasks).toBe(1);
    expect(dashRes.body.data.summary.tasksCompletedThisWeek).toBe(1);

    // Notifications for Dev include task_assigned, project_assigned_to_team, deadline_approaching
    const notifRes = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId);
    expect(notifRes.status).toBe(200);
    expect(notifRes.body.data.unreadCount).toBeGreaterThanOrEqual(3);

    const markAllRes = await request(app)
      .patch('/api/notifications/read-all')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId);
    expect(markAllRes.status).toBe(200);

    // Global search & Calendar
    const searchRes = await request(app)
      .get('/api/search?q=release')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId);
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.tasks).toHaveLength(1);

    const calRes = await request(app)
      .get('/api/calendar/events')
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId);
    expect(calRes.status).toBe(200);
    expect(calRes.body.data.length).toBeGreaterThanOrEqual(2);

    // Clean up attachment
    const delFileRes = await request(app)
      .delete(`/api/files/${fileId}`)
      .set('Authorization', `Bearer ${devToken}`)
      .set('X-Organization-Id', orgId);
    expect(delFileRes.status).toBe(200);
  });
});
