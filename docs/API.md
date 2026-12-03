# Strata REST API & Socket.IO Reference

Base URL: `${API_URL}/api`

## Standard Response Envelopes

### Success
```json
{
  "success": true,
  "data": {},
  "meta": { "page": 1, "limit": 50, "total": 120, "totalPages": 3 }
}
```

### Error
```json
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "Insufficient permissions",
    "details": {}
  }
}
```

## Authentication Headers & Cookies
- **Protected Endpoints**: `Authorization: Bearer <accessToken>`
- **Organization-Scoped Endpoints**: `X-Organization-Id: <organizationId>` (or `:organizationId` URL param)
- **Cookie Endpoints (`/auth/refresh`, `/auth/logout`, `/auth/logout-all`)**: Require `strata_refresh` HttpOnly cookie + `strata_csrf` cookie matched against `X-CSRF-Token` request header.

---

## Endpoints

### Health
- `GET /api/health` — Service health probe

### Authentication (`/api/auth`)
- `GET /api/auth/csrf` — Issues `strata_csrf` cookie and returns `{ csrfToken }`
- `POST /api/auth/register` — Register user & create initial workspace
- `POST /api/auth/login` — Authenticate and issue access token + HttpOnly refresh cookie
- `POST /api/auth/google` — Verify Firebase Google ID token (`{ idToken, organizationName? }`), auto-provision user/workspace on first login, and issue Strata session tokens + cookies
- `POST /api/auth/refresh` — Rotate refresh token (detects reuse & revokes token family)
- `POST /api/auth/logout` — Revoke current session refresh token
- `POST /api/auth/logout-all` — Revoke all active sessions for current user
- `POST /api/auth/verify-email` — Verify email with token
- `POST /api/auth/resend-verification` — Resend verification email
- `POST /api/auth/forgot-password` — Request password reset link
- `POST /api/auth/reset-password` — Reset password and revoke all active sessions
- `GET /api/auth/me` — Fetch current user & organization memberships
- `PATCH /api/auth/me` — Update profile and notification preferences
- `POST /api/auth/change-password` — Change password and revoke other sessions
- `POST /api/auth/avatar` — Upload profile avatar (`multipart/form-data`, field `avatar`)
- `GET /api/auth/sessions` — List active refresh token sessions
- `DELETE /api/auth/sessions/:sessionId` — Revoke a specific session

### Organizations, Members & Invitations
- `GET /api/organizations` — List organizations the authenticated user belongs to
- `POST /api/organizations` — Create a new organization
- `GET /api/organizations/:organizationId` — Get organization details & settings
- `PATCH /api/organizations/:organizationId` — Update organization info, custom task statuses, or billing-ready settings
- `POST /api/organizations/:organizationId/logo` — Upload organization logo (`multipart/form-data`, field `logo`)
- `DELETE /api/organizations/:organizationId` — Soft-delete organization (Owner only)
- `GET /api/organizations/:organizationId/members` — List organization members
- `PATCH /api/organizations/:organizationId/members/:memberId` — Update member role or status
- `DELETE /api/organizations/:organizationId/members/:memberId` — Remove member
- `GET /api/organizations/:organizationId/invitations` — List invitations
- `POST /api/organizations/:organizationId/invitations` — Create & email invitation
- `POST /api/organizations/:organizationId/invitations/:invitationId/resend` — Resend invitation email
- `DELETE /api/organizations/:organizationId/invitations/:invitationId` — Revoke invitation
- `GET /api/organizations/:organizationId/audit-logs` — List organization audit & activity log
- `GET /api/invitations/preview?token=...` — Public preview of invitation metadata
- `POST /api/invitations/accept` — Accept invitation (existing user or new user onboarding)

### Teams (`/api/teams`)
- `GET /api/teams` — List teams in active organization
- `POST /api/teams` — Create team
- `GET /api/teams/:teamId` — Get team detail (members, assigned projects, activity)
- `PATCH /api/teams/:teamId` — Update team info or leader
- `DELETE /api/teams/:teamId` — Delete team
- `POST /api/teams/:teamId/members` — Add/update team member
- `DELETE /api/teams/:teamId/members/:userId` — Remove team member

### Projects & Labels (`/api/projects`, `/api/labels`)
- `GET /api/projects` — List accessible projects (supports `status`, `priority`, `teamId`, `search`)
- `POST /api/projects` — Create project
- `GET /api/projects/:projectId` — Get project details, members, and labels
- `PATCH /api/projects/:projectId` — Update project
- `POST /api/projects/:projectId/archive` — Archive project
- `POST /api/projects/:projectId/restore` — Restore archived project
- `DELETE /api/projects/:projectId` — Soft-delete project and its tasks
- `POST /api/projects/:projectId/members` — Add project member (including explicit `guest` sharing)
- `DELETE /api/projects/:projectId/members/:userId` — Remove project member
- `GET /api/projects/:projectId/activity` — Get project activity log
- `GET /api/labels` — List organization/project labels
- `POST /api/labels` — Create label
- `PATCH /api/labels/:labelId` — Update label
- `DELETE /api/labels/:labelId` — Delete label

### Tasks, Checklists & Comments (`/api/tasks`, `/api/comments`)
- `GET /api/tasks` — Query tasks (`projectId`, `assigneeId`, `status`, `priority`, `teamId`, `labelId`, `dueBefore`, `dueAfter`, `search`, `mine`, `sortBy`, `sortOrder`, `page`, `limit`)
- `POST /api/tasks` — Create task with atomic sequential identifier (`KEY-1`)
- `GET /api/tasks/:taskId` — Get task detail, checklists, and task activity history
- `PATCH /api/tasks/:taskId` — Update task fields
- `PATCH /api/tasks/:taskId/reorder` — Move task across Kanban columns or reorder within column
- `DELETE /api/tasks/:taskId` — Soft-delete task
- `POST /api/tasks/:taskId/checklists` — Create checklist
- `POST /api/tasks/:taskId/checklists/:checklistId/items` — Add checklist item
- `PATCH /api/tasks/:taskId/checklists/:checklistId/items/:itemId` — Toggle/edit checklist item
- `DELETE /api/tasks/:taskId/checklists/:checklistId/items/:itemId` — Delete checklist item
- `GET /api/tasks/:taskId/comments` — List task comments
- `POST /api/tasks/:taskId/comments` — Create comment (supports `parentId` and `mentions`)
- `PATCH /api/comments/:commentId` — Edit own comment
- `DELETE /api/comments/:commentId` — Delete comment

### Files (`/api/files`)
- `GET /api/files` — List attachments across accessible projects (`projectId`, `taskId`, `mimeGroup`, `search`)
- `POST /api/files/upload` — Upload attachment (`multipart/form-data`, field `file`, plus `projectId`, optional `taskId`/`commentId`)
- `GET /api/files/:fileId/download` — Download/preview attachment (via Bearer token or HMAC-signed URL)
- `DELETE /api/files/:fileId` — Soft-delete attachment and remove stored object

### Dashboard, Calendar, Search, Notifications & Admin
- `GET /api/dashboard/overview` — Full real-time metrics, charts, workload, activity, and deadlines
- `GET /api/dashboard/project-stats` — Project completion statistics
- `GET /api/dashboard/task-stats` — Task breakdown, velocity, and workload
- `GET /api/calendar/events` — Calendar events (`start`, `end`, `projectId`, `assigneeId`)
- `GET /api/search?q=...` — Permission-scoped global search
- `GET /api/notifications` — List notifications & unread count
- `PATCH /api/notifications/:notificationId/read` — Mark notification read
- `PATCH /api/notifications/read-all` — Mark all notifications read
- `DELETE /api/notifications/:notificationId` — Delete notification
- `GET /api/admin/overview` — Platform Super Admin summary (`platform_super_admin` only)

---

## Socket.IO Events

Connect with `auth: { token: accessToken }`.

### Client → Server
- `join:organization(organizationId, ack)` — Verifies active `OrganizationMember`
- `leave:organization(organizationId)`
- `join:project(projectId, ack)` — Verifies project access (including strict Guest check)
- `leave:project(projectId)`

### Server → Client
- `task:created`
- `task:updated`
- `task:deleted`
- `task:statusChanged`
- `comment:created`
- `notification:created`
- `project:updated`
- `member:joined`
