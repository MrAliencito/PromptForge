# PromptForge

![Banner de PromptForge](./assets/github/repo-banner.svg)

[![CI](https://github.com/MrAliencito/PromptForge/actions/workflows/ci.yml/badge.svg)](https://github.com/MrAliencito/PromptForge/actions/workflows/ci.yml)
[![CodeQL](https://github.com/MrAliencito/PromptForge/actions/workflows/codeql.yml/badge.svg)](https://github.com/MrAliencito/PromptForge/actions/workflows/codeql.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-0ea5e9.svg)](./LICENSE)

**La forja open source para prompts que sí evolucionan.**

PromptForge es una plataforma local-first para developers, makers y equipos que trabajan con IA. Reúne versionado de prompts, playground side-by-side, evals con datasets, historial de corridas, snapshots públicos, moderación básica y una UI con identidad propia, lista para GitHub, demos técnicas y showcase open source.

Idioma principal: **Español**  
Idioma secundario: **Inglés**  
English README: [README.en.md](./README.en.md)

## Por qué vale una estrella

- Funciona en local sin depender de API keys reales gracias a SQLite y un provider mock funcional.
- Se siente como producto, no como tutorial: visual, consistente, rápido de instalar y fácil de mostrar.
- Está preparado para GitHub de punta a punta: docs, CI, CodeQL, templates, assets, checklist de publicación y setup de social preview.
- Tiene una base técnica real para crecer hacia proveedores productivos, PostgreSQL y despliegues más serios.

## Capturas del proyecto

### Panel principal

![Panel principal de PromptForge](./assets/github/dashboard-showcase.svg)

### Playground comparativo

![Playground side-by-side](./assets/github/playground-showcase.svg)

## Funcionalidades principales

- Autenticación con registro, login, logout, recuperación de contraseña y modo invitado.
- Dashboard con métricas, actividad reciente y mezcla de uso por modelo.
- Gestión completa de prompts: crear, editar, duplicar, eliminar, versionar, restaurar, marcar favoritos y comparar diffs.
- Playground para correr el mismo prompt contra múltiples providers/modelos y comparar outputs lado a lado.
- Datasets y evals con scoring manual, notas, exportación y runs persistidos.
- Gallery pública y snapshots compartibles con metadata social preparada.
- Panel admin con moderación de prompts públicos, reportes y controles básicos de rol.
- i18n serio con `es` por defecto y `en` como idioma secundario.
- Hardening real para publicación open source: rate limiting, cookies endurecidas, validación/sanitización, CSP y manejo seguro de errores.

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
- SQLite para desarrollo y demo
- Playwright + Vitest

## Inicio rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Preparar la base local

```bash
npm run db:push
npm run db:seed
```

### 3. Levantar la app

```bash
npm run dev
```

Abre `http://localhost:3000`.

### Credenciales demo

- `demo@promptforge.dev` / `PromptForge123!`
- `admin@promptforge.dev` / `PromptForge123!`
- También puedes entrar como invitado desde la landing para un recorrido read-only.

## Variables de entorno

Usa [.env.example](./.env.example) como referencia. En desarrollo local, el bootstrap puede generar un secreto de sesión seguro si falta `SESSION_SECRET`, pero en producción debes definirlo explícitamente.

| Variable | Descripción | Valor por defecto |
| --- | --- | --- |
| `APP_URL` | URL base para metadata, links públicos y resets | `http://localhost:3000` |
| `DATABASE_URL` | Datasource de Prisma | `file:./dev.db` |
| `SESSION_SECRET` | Secreto de sesión para cookies y tokens | requerido en producción |
| `OPENAI_BASE_URL` | Base URL para providers OpenAI-compatible | vacío |
| `OPENAI_API_KEY` | API key para providers OpenAI-compatible | vacío |
| `OLLAMA_BASE_URL` | URL de Ollama local | `http://127.0.0.1:11434` |
| `DEMO_MODE` | Activa affordances de demo | `true` |

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | levanta la app local |
| `npm run start` | corre la app compilada |
| `npm run build` | compila todos los paquetes y la app |
| `npm run lint` | ejecuta ESLint en el monorepo |
| `npm run format` | aplica autofixes de formato |
| `npm run typecheck` | ejecuta TypeScript en todos los workspaces |
| `npm test` | corre tests unitarios y de componentes |
| `npm run test:e2e` | corre Playwright E2E |
| `npm run audit` | ejecuta `npm audit` |
| `npm run db:push` | sincroniza Prisma con SQLite local |
| `npm run db:migrate` | crea migraciones locales |
| `npm run db:seed` | carga el dataset demo |

## Cómo usar PromptForge

1. Crea o abre un workspace.
2. Organiza prompts dentro de proyectos y colecciones.
3. Itera versiones y compáralas con diff.
4. Ejecuta el playground contra distintos modelos.
5. Guarda corridas, tokens y costo estimado.
6. Corre evals con datasets y comparte snapshots públicos cuando un prompt esté listo.

## Arquitectura del repo

```text
.
|- apps/
|  |- web/                 App principal Next.js, Prisma, route handlers y experiencia visual
|- packages/
|  |- core/                Schemas, adapters, utilidades de diff/costo/export
|  |- ui/                  Primitivas visuales compartidas
|  |- types/               Tipos de dominio compartidos
|  |- cli/                 CLI de export/import de prompts
|  |- config/              Configuración compartida de TypeScript y ESLint
|- assets/github/          Banner, social preview, branding y mockups del repo
|- .github/                Workflows, templates y gobierno del repositorio
```

### Capas internas

- UI: App Router, componentes client/server, navegación localizada y dark mode por defecto.
- Dominio: Zod, adapters de providers, helpers de exportación y utilidades de diff.
- Data: Prisma con SQLite local y diseño portable a PostgreSQL.
- Seguridad: autorización por workspace, rate limiting por IP, cookies estrictas y headers endurecidos.

## Seguridad y publicación

PromptForge fue auditado y reforzado antes de esta publicación pública.

- [SECURITY.md](./SECURITY.md)
- [SECURITY_AUDIT.md](./SECURITY_AUDIT.md)
- [PREPUBLISH_SECURITY_CHECKLIST.md](./PREPUBLISH_SECURITY_CHECKLIST.md)
- [GITHUB_PUBLISH_CHECKLIST.md](./GITHUB_PUBLISH_CHECKLIST.md)
- [GITHUB_PUBLISH_COMMANDS.md](./GITHUB_PUBLISH_COMMANDS.md)
- [GITHUB_REPO_SETTINGS.md](./GITHUB_REPO_SETTINGS.md)
- [SOCIAL_PREVIEW_SETUP.md](./SOCIAL_PREVIEW_SETUP.md)

## Roadmap

- perfil de PostgreSQL y receta de despliegue productivo
- adapters completos para Anthropic y Gemini
- import UI de prompts en Markdown y JSON
- invitaciones colaborativas a workspaces
- scoring plugins más ricos para evals
- sincronización CLI contra una instancia en ejecución

## Contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md), ejecuta el seed local y abre PRs enfocadas, verificables y con pruebas cuando cambie el comportamiento.

## Autor

Proyecto preparado para publicación por **MrAliencito**.

## Licencia

MIT. Ver [LICENSE](./LICENSE).
