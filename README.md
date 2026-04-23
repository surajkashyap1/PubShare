# PubShare

PubShare is a monorepo for a UK-focused research opportunity marketplace. The initial MVP includes:

- A `Next.js` web app for marketing pages and authenticated dashboards
- A `NestJS` API for auth, profiles, listings, applications, notifications, and admin workflows
- Shared `Zod` contracts and reusable UI components
- Docker-based local development with PostgreSQL

## Workspace layout

- `apps/web`: Next.js App Router frontend
- `apps/api`: NestJS API with Prisma schema
- `packages/contracts`: Shared enums, DTO schemas, and types
- `packages/ui`: Shared UI primitives
- `packages/config`: Shared TypeScript, ESLint, and Tailwind config

## Getting started

1. Install `pnpm`.
2. Run `pnpm install`.
3. Copy `.env.example` to `.env` and adjust values if needed.
4. Run `pnpm db:generate`.
5. Run `pnpm db:migrate`.
6. Run the SQL in `apps/api/prisma/search-indexes.sql` after the first migration if you want the trigram and full-text indexes immediately.
7. Start the workspace with `pnpm dev`.

For a fully containerized setup, use `docker compose up --build`.
