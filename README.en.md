# PromptForge

![PromptForge banner](./assets/github/repo-banner.svg)

[![CI](https://github.com/MrAliencito/PromptForge/actions/workflows/ci.yml/badge.svg)](https://github.com/MrAliencito/PromptForge/actions/workflows/ci.yml)
[![CodeQL](https://github.com/MrAliencito/PromptForge/actions/workflows/codeql.yml/badge.svg)](https://github.com/MrAliencito/PromptForge/actions/workflows/codeql.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-0ea5e9.svg)](./LICENSE)

**The open source forge for prompts that actually evolve.**

PromptForge is a local-first platform for developers, makers and AI teams. It brings together prompt versioning, side-by-side model comparison, dataset-driven evals, run history, public snapshots, lightweight moderation and a distinctive product-grade UI built to shine on GitHub and technical demos.

Primary language: **Spanish**  
Secondary language: **English**  
README principal en español: [README.md](./README.md)

## Why it is worth starring

- It works locally without paid APIs thanks to SQLite and a functional mock provider.
- It feels like a real product instead of a tutorial repo.
- It ships with full GitHub-ready packaging: docs, CI, CodeQL, templates, visuals, publishing commands and social preview guidance.
- It has a practical technical base for growing toward production providers, PostgreSQL and hosted deployments.

## Project screenshots

### Dashboard

![PromptForge dashboard](./assets/github/dashboard-showcase.svg)

### Playground

![PromptForge playground](./assets/github/playground-showcase.svg)

## Core features

- Authentication with register, login, logout, password reset and guest mode.
- Dashboard with metrics, recent activity and model usage mix.
- Full prompt management: create, edit, duplicate, delete, favorite, version, restore and diff.
- Playground for running the same prompt across multiple providers and models side by side.
- Datasets and evals with manual scoring, notes, exports and persisted runs.
- Public gallery and share snapshots with social-ready metadata.
- Admin panel for public prompt moderation, reports and basic role control.
- Serious i18n with `es` as the default locale and `en` as the secondary locale.
- Real open-source hardening: rate limiting, stricter cookies, validation, sanitization, CSP and safer error handling.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form
- Zod
- TanStack Query
- Prisma ORM
- SQLite for local and demo mode
- Playwright + Vitest

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Prepare the local database

```bash
npm run db:push
npm run db:seed
```

### 3. Start the app

```bash
npm run dev
```

Open `http://localhost:3000`.

### Demo credentials

- `demo@promptforge.dev` / `PromptForge123!`
- `admin@promptforge.dev` / `PromptForge123!`
- Or use guest mode from the landing page for a read-only walkthrough.

## Environment variables

Use [.env.example](./.env.example) as the source of truth. In local development the bootstrap can generate a secure session secret if `SESSION_SECRET` is missing, but production must define it explicitly.

| Variable | Description | Default |
| --- | --- | --- |
| `APP_URL` | Base URL for metadata, public links and reset flows | `http://localhost:3000` |
| `DATABASE_URL` | Prisma datasource | `file:./dev.db` |
| `SESSION_SECRET` | Session secret for cookies and tokens | required in production |
| `OPENAI_BASE_URL` | Base URL for OpenAI-compatible providers | empty |
| `OPENAI_API_KEY` | API key for OpenAI-compatible providers | empty |
| `OLLAMA_BASE_URL` | Local Ollama endpoint | `http://127.0.0.1:11434` |
| `DEMO_MODE` | Enables demo affordances | `true` |

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | start the local app |
| `npm run start` | run the built app |
| `npm run build` | build all packages and the web app |
| `npm run lint` | run ESLint across the monorepo |
| `npm run format` | apply formatting autofixes |
| `npm run typecheck` | run TypeScript across all workspaces |
| `npm test` | run unit and component tests |
| `npm run test:e2e` | run Playwright E2E |
| `npm run audit` | run `npm audit` |
| `npm run db:push` | sync Prisma with local SQLite |
| `npm run db:migrate` | create local migrations |
| `npm run db:seed` | load the demo dataset |

## How to use PromptForge

1. Create or open a workspace.
2. Organize prompts inside projects and collections.
3. Iterate versions and compare them with diff tooling.
4. Run the playground across multiple models.
5. Persist runs, tokens and estimated cost.
6. Use datasets for evals and publish public snapshots when a prompt is ready to share.

## Repository architecture

```text
.
|- apps/
|  |- web/                 Main Next.js app, Prisma, route handlers and UI
|- packages/
|  |- core/                Schemas, adapters, diff/cost/export utilities
|  |- ui/                  Shared visual primitives
|  |- types/               Shared domain types
|  |- cli/                 Prompt export/import CLI
|  |- config/              Shared TypeScript and ESLint config
|- assets/github/          Repository banner, social preview, branding and showcase assets
|- .github/                Workflows, templates and repository governance
```

### Internal layers

- UI: App Router, client/server components, locale-aware navigation and default dark mode.
- Domain: Zod schemas, provider adapters, export helpers and diff utilities.
- Data: Prisma with local SQLite and a schema that can move toward PostgreSQL.
- Security: workspace-scoped authorization, IP-based rate limiting, strict cookies and hardened headers.

## Security and publishing

PromptForge was audited and hardened before this public release.

- [SECURITY.md](./SECURITY.md)
- [SECURITY_AUDIT.md](./SECURITY_AUDIT.md)
- [PREPUBLISH_SECURITY_CHECKLIST.md](./PREPUBLISH_SECURITY_CHECKLIST.md)
- [GITHUB_PUBLISH_CHECKLIST.md](./GITHUB_PUBLISH_CHECKLIST.md)
- [GITHUB_PUBLISH_COMMANDS.md](./GITHUB_PUBLISH_COMMANDS.md)
- [GITHUB_REPO_SETTINGS.md](./GITHUB_REPO_SETTINGS.md)
- [SOCIAL_PREVIEW_SETUP.md](./SOCIAL_PREVIEW_SETUP.md)

## Roadmap

- PostgreSQL production profile and deployment recipe
- full Anthropic and Gemini adapters
- Markdown and JSON prompt import UI
- collaborative workspace invitations
- richer eval scoring plugins
- CLI sync against a running instance

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md), run the seeded app locally and open focused, verifiable pull requests with tests when behavior changes.

## Author

Prepared for release by **MrAliencito**.

## License

MIT. See [LICENSE](./LICENSE).
