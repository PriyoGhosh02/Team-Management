# Strata — Multi-Organization Project & Team Management SaaS

Strata is a full-stack, multi-tenant Project & Team Management SaaS platform inspired by Linear, ClickUp, and Trello, built for software teams, freelancers, and digital agencies.

---

## Architecture Overview

This repository is structured as an **npm workspaces monorepo**:

- **`packages/shared` (`@strata/shared`)**: Shared TypeScript DTOs, RBAC permission matrix (`hasOrgPermission`, `canManageTargetRole`), Zod validation schemas, and status/MIME constants.
- **`apps/api` (`@strata/api`)**: Express.js + TypeScript REST API supporting **Firebase SQL Connect** (`DB_PROVIDER=dataconnect` via PostgreSQL / `@strata/dataconnect-admin`) and **MongoDB** (`DB_PROVIDER=mongodb` via Mongoose), Firebase Admin Auth token verification (`firebase-admin/auth`), Socket.IO real-time collaboration server, optional Redis adapter/rate-limiter, Nodemailer SMTP email service, and pluggable file storage (`local`, `firebase`, `s3`, `cloudinary`).
- **`apps/web` (`@strata/web`)**: Next.js 15 (App Router) + React + TypeScript + Tailwind CSS + Radix/shadcn-style UI + TanStack Query + Zustand + dnd-kit + Recharts + Socket.IO Client + Firebase Client SDK (`firebase/auth`, `@strata/dataconnect-web`, `firebase/storage`).
- **`dataconnect/`**: Firebase SQL Connect PostgreSQL GraphQL schema (`schema/schema.gql`), generated connectors (`connector/queries.gql`, `connector/mutations.gql`), and seed operations (`seed_data.gql`).

---

## Key Features Implemented

- **Authentication & Security**:
  - Registration, email verification, email/password login, **Google Sign-In** (`Firebase Auth` -> `POST /api/auth/google`), forgot/reset password, change password, profile & avatar upload.
  - Short-lived JWT access tokens kept **strictly in client memory** (never `localStorage`).
  - Opaque `HttpOnly` refresh token rotation with **reuse detection & session family revocation**.
  - Double-submit CSRF protection (`strata_csrf` cookie + `X-CSRF-Token`) and origin checks.
  - Rate limiting on auth and API routes, Helmet headers, strict CORS, and recursive operator sanitization.
- **Multi-Organization & RBAC**:
  - Organization switcher, organization creation, branding logo upload, billing-ready settings, custom Kanban workflow statuses.
  - 6 roles enforced on the backend: `platform_super_admin`, `org_owner`, `org_admin`, `project_manager`, `team_member`, `guest`.
  - Strict Guest/Client project isolation across REST APIs, search, analytics, files, and Socket.IO rooms.
- **Teams & Invitations**:
  - Expiring email invitations with resend/revoke, project-scoped guest invitations, and role management.
  - Teams with leaders, members, dedicated detail pages, assigned projects, and activity streams.
- **Projects, Tasks & Real-Time Kanban**:
  - Project CRUD, archive/restore, private projects, sequential task keys (`ACME-1`, `ACME-2`).
  - `dnd-kit` Kanban board with cross-column moves, within-column ordering, optimistic UI + rollback on API errors, and live Socket.IO synchronization.
  - Checklists, labels, threaded comments with `@mentions`, activity history, and real file attachments with HMAC-signed URLs / Firebase Cloud Storage / S3 presigned URLs / Cloudinary.
- **Dashboard, Calendar, Global Search & Notifications**:
  - Real PostgreSQL (SQL Connect) or MongoDB analytics (Recharts visualizations, CSV export on `/reports`).
  - Monthly/Weekly/Daily calendar with deadline rescheduling.
  - Global search across projects, tasks, teams, members, and comments.
  - In-app Notification Center + automatic 24-hour approaching-deadline reminder job.

---

## Development Setup

### Prerequisites
- **Node.js** `>= 20` (tested on `v24.13.1`)
- **npm** `>= 10`
- **Database** (choose one):
  - **Firebase SQL Connect (`DB_PROVIDER=dataconnect`)**: Uses the local Firebase SQL Connect Emulator (`127.0.0.1:9399` + embedded PostgreSQL `127.0.0.1:5432`) in dev — no separate Postgres or Java install required when using `STORAGE_PROVIDER=local`. *(Java JDK is only needed if you also run the local Firebase Storage emulator.)*
  - **MongoDB (`DB_PROVIDER=mongodb`)**: Local `mongod`, Docker, or MongoDB Atlas. *For zero-setup local dev without MongoDB installed, use `USE_IN_MEMORY_DB=true` or `node scripts/dev.mjs --memory`.*
- **Redis** *(optional in development; recommended in production for multi-instance Socket.IO & rate limiting)*

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` at the repository root (for API config) and configure `apps/web/.env.local` (gitignored, for Next.js `NEXT_PUBLIC_*` & Firebase Web SDK keys):
```bash
cp .env.example .env
```
Update `JWT_ACCESS_SECRET`, `FILE_SIGNING_SECRET`, `DB_PROVIDER` (`dataconnect` or `mongodb`), and optional SMTP / Storage credentials.

> Note: Keeping root `.env` absent (or with `DB_PROVIDER=mongodb`) allows `npm test` to run the MongoDB integration suite cleanly with zero extra flags. Use `npm run dev:dataconnect` to launch the API directly against Firebase SQL Connect Emulator.

### 3. Firebase SQL Connect, Authentication & Storage Setup
Compile SQL Connect GraphQL schemas and regenerate typed Admin + Web SDKs after editing `dataconnect/`:
```bash
npx -y firebase-tools@latest dataconnect:compile
```

To register a Firebase Web App and deploy Authentication providers (`emailPassword` and `googleSignIn` configured in `firebase.json`):
```bash
npx -y firebase-tools@latest apps:create web strata-web --project team-management-5c1d7
npx -y firebase-tools@latest apps:sdkconfig WEB <APP_ID> --project team-management-5c1d7
npx -y firebase-tools@latest deploy --only auth --project team-management-5c1d7
```
Copy the `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, and `appId` values into `apps/web/.env.local`.

### 4. Start Development Servers

#### Option A: Firebase SQL Connect Emulator *(Recommended with Firebase)*
Terminal 1 — start the local SQL Connect + Postgres emulator:
```bash
npx -y firebase-tools@latest emulators:start --only dataconnect
```
*(Add `--only dataconnect,storage` if Java is installed and `STORAGE_PROVIDER=firebase` is enabled.)*

Terminal 2 — start the API (with automatic demo seeding) and Next.js frontend:
```bash
npm run dev:dataconnect
```

#### Option B: Standard `.env` Mode (`mongodb` or `dataconnect`)
```bash
npm run seed
npm run dev
```

#### Option C: Quick-Start In-Memory MongoDB (no external DB needed)
```bash
node scripts/dev.mjs --memory
```

Access URLs:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:4000`
- **Health Check**: `http://localhost:4000/api/health`

---

## Demo Seeded Accounts

Running `npm run dev:dataconnect`, `node scripts/dev.mjs --memory`, `npm run seed`, or `npm run seed:dataconnect --workspace=@strata/api` seeds **Northstar Digital Studio** (password for all accounts: `StrataDemo123!`):

- `alex@northstar.studio` — Platform Super Admin & Organization Owner
- `maya@northstar.studio` — Organization Admin
- `liam@northstar.studio` — Project Manager
- `chloe@northstar.studio` — Team Member
- `client@acme-retail.com` — Guest / Client (isolated to shared project `ACME` only)

---

## Viewing Stored Database Data

While the local **Firebase SQL Connect Emulator** is running:
- **PostgreSQL GUI / VS Code Extension** (DBeaver, pgAdmin, TablePlus, VS Code PostgreSQL): connect to `postgres://127.0.0.1:5432/<database>?sslmode=disable` (default database in `dataconnect/dataconnect.yaml` is `team-management`).
- **Platform Admin API**: authenticate as `alex@northstar.studio` and query `GET http://localhost:4000/api/admin/overview`.
- **Firebase Console**:
  - **Authentication -> Users**: displays Google / Firebase Auth users.
  - **SQL Connect**: displays remote Cloud SQL data once a Cloud SQL Postgres instance is provisioned (Blaze plan) and deployed via `npx -y firebase-tools@latest deploy --only dataconnect`.

---

## Testing & Verification

```bash
# Run TypeScript checks across shared, api, and web
npm run typecheck

# Run backend MongoDB integration tests (Vitest + Supertest + MongoMemoryReplSet + Socket.IO)
npm run test:api

# Run frontend unit & component tests (Vitest + React Testing Library)
npm run test:web

# Run standard API + Web test suites together
npm test

# Run Firebase SQL Connect integration tests against the local Postgres emulator
npx -y firebase-tools@latest emulators:exec --only dataconnect "npm run test:dataconnect --workspace=@strata/api"

# Build all packages and apps for production
npm run build
```

---

## Production Deployment Guide

### Recommended Topology
- **Frontend (`apps/web`)**: Vercel (Root directory: `apps/web`, Build command: `cd ../.. && npm run build:shared && npm run build:web`).
- **Backend (`apps/api`)**: Render, Railway, or Fly.io (Build command: `npm run build:shared && npm run build:api`, Start command: `npm run start:api`).
- **Database**:
  - **Firebase SQL Connect (`DB_PROVIDER=dataconnect`)**: Cloud SQL PostgreSQL service `team-management-5c1d7-service` in `us-east4` (verify `cloudSql.instanceId` and `database` in `dataconnect/dataconnect.yaml` match your provisioned Cloud SQL instance, then run `npx -y firebase-tools@latest deploy --only dataconnect,storage,auth`).
  - **MongoDB Atlas (`DB_PROVIDER=mongodb`)**: Replica set required for ACID multi-document transactions (works on free M0 tier alongside Firebase Google Auth).
- **Cache / Realtime Backplane**: Managed Redis (Upstash, Redis Cloud, or Render Redis) via `REDIS_URL`.
- **Object Storage**: Firebase Cloud Storage (`STORAGE_PROVIDER=firebase`), AWS S3 / Cloudflare R2 (`STORAGE_PROVIDER=s3`), or Cloudinary (`STORAGE_PROVIDER=cloudinary`).
- **Email**: SMTP / Postmark / Resend SMTP / SendGrid SMTP via `SMTP_*` environment variables.

### Production Environment Checklist
1. Set `NODE_ENV=production`, `USE_IN_MEMORY_DB=false`, and `FIREBASE_USE_EMULATOR=false`.
2. Generate 64-character random secrets for `JWT_ACCESS_SECRET` and `FILE_SIGNING_SECRET`.
3. Set `CORS_ORIGINS` and `APP_URL` to your exact frontend HTTPS domain.
4. Set `API_URL`, `NEXT_PUBLIC_API_URL`, and `NEXT_PUBLIC_SOCKET_URL` to your backend HTTPS domain.
5. Set `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=none` if frontend and backend live on different subdomains/domains over HTTPS (or `lax` if sharing a root domain with `COOKIE_DOMAIN`).
6. Configure `STORAGE_PROVIDER=firebase`, `s3`, or `cloudinary` (do not rely on ephemeral container local disks in production).

---

## API Documentation

See [docs/API.md](./docs/API.md) for the complete REST API and Socket.IO contract reference.
