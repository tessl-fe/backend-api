# forge/backend-api

REST API for the Forge developer platform. Handles authentication, project management, and API key lifecycle.

## Stack

- **Runtime:** Node 20+
- **Framework:** Fastify 4
- **Language:** TypeScript 5
- **Database:** Prisma 5 (SQLite for dev/test, PostgreSQL for production)
- **Auth:** JWT access tokens (15m) + refresh tokens (30d)

## Setup

```bash
npm install
cp .env.example .env
npm run db:push       # creates dev.db and applies schema
npm run dev           # starts on http://localhost:3001
```

## API

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /auth/register | — | Create account |
| POST | /auth/login | — | Get tokens |
| POST | /auth/refresh | — | Refresh access token |
| GET | /projects | ✓ | List projects |
| POST | /projects | ✓ | Create project |
| GET | /projects/:id | ✓ | Get project + API keys |
| PATCH | /projects/:id | ✓ | Rename project |
| DELETE | /projects/:id | ✓ | Delete project |
| POST | /projects/:id/apikeys | ✓ | Create API key |
| DELETE | /apikeys/:id | ✓ | Revoke API key |
| GET | /health | — | Health check |

## Tests

```bash
npm test
```

Tests use an isolated SQLite database (`test.db`) that is created and destroyed per run.

## Skills

- **db-ops** — Covers Prisma migration safety, deploy procedure, and rollback. Use when reviewing schema-touching PRs.
