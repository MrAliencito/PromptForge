# Prepublish Security Checklist

Fecha de revisión: 2026-03-13

## Qué se revisó

- búsqueda de secretos y patrones de credenciales en archivos versionables
- revisión de `.env.example` y exclusión de `.env` privados
- revisión de `.gitignore` para build artifacts, logs, bases locales y archivos temporales
- revisión de workflows de GitHub Actions y permisos mínimos
- revisión de dependencias con `npm run audit`
- revisión de sesiones, rate limiting, headers y validación del lado servidor
- verificación de que el seed demo no contenga secretos reales

## Qué se corrigió

- se reforzó `.gitignore` para excluir logs temporales adicionales y caches locales
- se alinearon URLs públicas y metadata del repo al destino correcto `MrAliencito/PromptForge`
- se mantuvieron CI y CodeQL con permisos mínimos razonables
- se verificó que no hubiera secretos reales detectables por patrones comunes en el árbol versionable

## Qué quedó verificado técnicamente

- `npm run db:push`
- `npm run db:seed`
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run audit`
- `npm run test:e2e`

## Pendientes manuales antes o después del primer push

- activar `Private vulnerability reporting`
- activar `Secret scanning` si está disponible en tu plan
- activar `Dependabot alerts` y `Dependabot security updates`
- proteger la rama `main`
- subir una social preview final en PNG desde `assets/github/social-preview.svg`

## Si alguna vez hubo un secreto comprometido

Rota inmediatamente:

- `OPENAI_API_KEY` y cualquier API key de proveedores LLM
- `SESSION_SECRET`
- credenciales de base de datos productiva
- tokens de GitHub, PATs o deploy keys

Además:

- invalida sesiones activas si hubo exposición del secreto de sesión
- revisa el historial git con `git log --stat` y `git grep`
- usa `git filter-repo` o BFG si necesitas purgar secretos del historial antes de publicar

## Nota sobre credenciales demo

Las credenciales `demo@promptforge.dev` y `admin@promptforge.dev` pertenecen al seed local y no deben reutilizarse en una instancia pública real.
