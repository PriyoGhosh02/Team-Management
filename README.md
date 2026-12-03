# Strata — Multi-Organization Project & Team Management SaaS

Strata is a full-stack, multi-tenant Project & Team Management SaaS platform built for software teams, freelancers, and digital agencies.

---

## Architecture Overview

This repository is structured as an **npm workspaces monorepo**:

- **`packages/shared` (`@strata/shared`)**: Shared TypeScript DTOs, RBAC permission matrix (`hasOrgPermission`, `canManageTargetRole`), Zod validation schemas, and status/MIME constants.
- **`apps/api` (`@strata/api`)**: Express.js + TypeScript REST API supporting **Firebase SQL Connect** (`DB_PROVIDER=dataconnect` via PostgreSQL / `@strata/dataconnect-admin`) and **MongoDB** (`DB_PROVIDER=mongodb` via Mongoose), Socket.IO real-time collaboration server, optional Redis adapter/rate-limiter, Nodemailer SMTP email service, and pluggable file storage (`local`, `firebase`, `s3`, `cloudinary`).
- **`apps/web` (`@strata/web`)**: Next.js (App Router) + React + TypeScript + Tailwind CSS + Radix/shadcn-style UI + TanStack Query + Zustand + dnd-kit + Recharts + Socket.IO Client + Firebase Client SDK (`@strata/dataconnect-web`, Storage).
- **`dataconnect/`**: Firebase SQL Connect PostgreSQL GraphQL schema (`schema/schema.gql`), generated connectors (`connector/queries.gql`, `connector/mutations.gql`), and emulator seed data (`seed_data.gql`).

---

## Key Features Implemented

- **Authentication & Security**:
  - Registration, email verification, login, Google Sign-In (`Firebase Auth` -> `POST /api/auth/google`), forgot/reset password, change password, profile & avatar upload.
  - Short-lived JWT access tokens kept **strictly in client memory** (never `localStorage`).
  - Opaque `HttpOnly` refresh token rotation with **reuse detection & session family revocation**.
  - Double-submit CSRF protection (`strata_csrf` cookie + `X-CSRF-Token`) and origin checks.
  - Rate limiting on auth and API routes, Helmet headers, strict CORS, and recursive NoSQL operator sanitization.
- **Multi-Organization & RBAC**:
  - Organization switcher, organization creation, branding logo upload, billing-ready settings, custom Kanban workflow statuses.
  - 6 roles enforced on the backend: `platform_super_admin`, `org_owner`, `org_admin`, `project_manager`, `team_member`, `guest`.
  - Strict Guest/Client project isolation across REST APIs, search, analytics, files, and Socket.IO rooms.
- **Teams & Invitations**:
  - Expiring email invitations with resend/revoke, project-scoped guest invitations, and role management.
  - Teams with leaders, members, dedicated detail pages, assigned projects, and activity streams.
- **Projects, Tasks, & Real-Time Kanban**:
  - Project CRUD, archive/restore, private projects, sequential task keys (`ACME-1`, `ACME-2`).
  - `dnd-kit` Kanban board with cross-column moves, within-column ordering, optimistic UI + rollback on API errors, and live Socket.IO synchronization.
  - Checklists, labels, threaded comments with `@mentions`, activity history, and real file attachments with HMAC-signed URLs / S3 presigned URLs / Cloudinary.
- **Dashboard, Calendar, Global Search & Notifications**:
  - Real MongoDB analytics (Recharts visualizations, CSV export on `/reports`).
  - Monthly/Weekly/Daily calendar with deadline rescheduling.
  - Global `⌘K` search across projects, tasks, teams, members, and comments.
  - In-app Notification Center + automatic 24-hour approaching-deadline reminder job.

---

## Development Setup

### Prerequisites
- **Node.js** `>= 20` (tested on `v24.13.1`)
- **npm** `>= 10`
- **Database** (choose one):
  - **Firebase SQL Connect (`DB_PROVIDER=dataconnect`)**: Configured for Firebase project `team-management-5c1d7` (`us-east4` / service `team-management-5c1d7-service` / database `team-management`). Use `npx -y firebase-tools@latest emulators:start --only dataconnect,storage` for local PostgreSQL + Cloud Storage emulation.
  - **MongoDB (`DB_PROVIDER=mongodb`)**: Local `mongod`, Docker, or MongoDB Atlas. *Optional: for local development without MongoDB installed, set `USE_IN_MEMORY_DB=true`.*
- **Redis** *(optional in development; recommended in production for multi-instance Socket.IO & rate limiting)*

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` at the repository root (or inside `apps/api/.env` and `apps/web/.env.local`):
```bash
cp .env.example .env
```
Update `DB_PROVIDER` (`dataconnect` or `mongodb`), `JWT_ACCESS_SECRET`, `FILE_SIGNING_SECRET`, and storage/Firebase/SMTP credentials.

### 3. Firebase SQL Connect & Storage Setup
Compile SQL Connect GraphQL schemas and regenerate typed Admin + Web SDKs after schema edits:
```bash
npx -y firebase-tools@latest dataconnect:compile
```
Run against the local Firebase SQL Connect + Storage Emulators:
```bash
npx -y firebase-tools@latest emulators:start --only dataconnect,storage
```
With `DB_PROVIDER=dataconnect` and `FIREBASE_USE_EMULATOR=true` (and optionally `STORAGE_PROVIDER=firebase` + `FIREBASE_STORAGE_EMULATOR_HOST=127.0.0.1:9199`), seed and start the workspace:
```bash
npm run seed
npm run dev
```
To deploy SQL Connect schema/connectors and Cloud Storage rules to your remote Firebase project (`team-management-5c1d7` — requires Cloud SQL Postgres provisioned & Blaze billing enabled):
```bash
npx -y firebase-tools@latest deploy --only dataconnect,storage
```

### 4. MongoDB Setup & Seed Data (when `DB_PROVIDER=mongodb`)
With MongoDB running and `MONGODB_URI` configured in `.env`, seed a realistic agency demo workspace (`Northstar Digital Studio`):
```bash
npm run seed
```
Demo seeded accounts (password for all: `StrataDemo123!`):
- `alex@northstar.studio` (Platform Super Admin & Organization Owner)
- `maya@northstar.studio` (Organization Admin)
- `liam@northstar.studio` (Project Manager)
- `chloe@northstar.studio` (Team Member)
- `client@acme-retail.com` (Guest / Client — isolated to shared project `ACME` only)

### 5. Start Development Servers
```bash
# Standard mode (uses DB_PROVIDER in .env)
npm run dev

# Quick-start mode without local database installed (starts in-memory MongoDB replica set + seeds demo data)
node scripts/dev.mjs --memory
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000`
- Health Check: `http://localhost:4000/api/health`

---

## Testing & Verification

```bash
# Run TypeScript checks across shared, api, and web
npm run typecheck

# Run backend integration tests (Vitest + Supertest + MongoMemoryReplSet + Socket.IO)
npm run test:api

# Run frontend unit & component tests (Vitest + React Testing Library)
npm run test:web

# Run all tests
npm test

# Build all packages and apps for production
npm run build
```

---

## Production Deployment Guide

### Recommended Topology
- **Frontend (`apps/web`)**: Vercel (Root directory: `apps/web`, Build command: `cd ../.. && npm run build:shared && npm run build:web`).
- **Backend (`apps/api`)**: Render, Railway, or Fly.io (Build command: `npm run build:shared && npm run build:api`, Start command: `npm run start:api`).
- **Database**:
  - **Firebase SQL Connect (`DB_PROVIDER=dataconnect`)**: Cloud SQL PostgreSQL service `team-management-5c1d7-service` (`team-management` database in `us-east4`).
  - **MongoDB Atlas (`DB_PROVIDER=mongodb`)**: Replica set required for ACID multi-document transactions.
- **Cache / Realtime Backplane**: Managed Redis (Upstash, Redis Cloud, or Render Redis) via `REDIS_URL`.
- **Object Storage**: Firebase Cloud Storage (`STORAGE_PROVIDER=firebase`), AWS S3 / Cloudflare R2 (`STORAGE_PROVIDER=s3`), or Cloudinary (`STORAGE_PROVIDER=cloudinary`).
- **Email**: SMTP / Postmark / Resend SMTP / SendGrid SMTP via `SMTP_*` environment variables.

### Production Environment Checklist
1. Set `NODE_ENV=production` and `USE_IN_MEMORY_DB=false` (`FIREBASE_USE_EMULATOR=false` when using cloud Firebase SQL Connect).
2. Generate 64-character random secrets for `JWT_ACCESS_SECRET` and `FILE_SIGNING_SECRET`.
3. Set `CORS_ORIGINS` and `APP_URL` to your exact frontend HTTPS domain.
4. Set `API_URL`, `NEXT_PUBLIC_API_URL`, and `NEXT_PUBLIC_SOCKET_URL` to your backend HTTPS domain.
5. Set `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=none` if frontend and backend live on different subdomains/domains over HTTPS (or `lax` if sharing a root domain with `COOKIE_DOMAIN`).
6. Configure `STORAGE_PROVIDER=firebase`, `s3`, or `cloudinary` (do not rely on ephemeral container local disks in production).

---

## API Documentation

See [docs/API.md](./docs/API.md) for the complete REST API and Socket.IO contract reference.
