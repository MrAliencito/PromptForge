# Security Audit

Fecha: 2026-03-13

## Resumen ejecutivo

Se ejecutó una auditoría real sobre autenticación, sesiones, validación, control de acceso, rate limiting, manejo de errores, configuración del repo y workflows de GitHub. El proyecto quedó significativamente más endurecido para publicación open source y despliegues iniciales.

## Hallazgos corregidos

### Alta severidad

- Fallback inseguro de secreto de sesión.
  - Estado anterior: existía un valor estático/fácilmente predecible para sesiones en desarrollo.
  - Remediación: se eliminó el hardcode inseguro y el bootstrap local genera un secreto de desarrollo seguro en `.env.local` cuando falta. Producción exige `SESSION_SECRET` real.

- Riesgo de acceso indebido entre workspaces.
  - Estado anterior: algunas búsquedas/acciones podían confiar demasiado en IDs sin acotar siempre por workspace.
  - Remediación: se reforzaron consultas y acciones críticas para exigir contexto de workspace y restringir recursos por pertenencia.

### Media severidad

- Endpoints mutables sin validación fuerte de origen.
  - Remediación: se añadió verificación de `Origin` para requests mutables.

- Protección de abuso insuficiente en auth y endpoints costosos.
  - Remediación: se añadió/mejoró rate limiting por IP + scope en login, registro, recuperación, ejecuciones, evals y acciones repetibles.

- Reset de contraseña sin invalidación amplia de sesiones.
  - Remediación: al restablecer contraseña se invalidan tokens previos y sesiones existentes.

- Errores del servidor potencialmente demasiado verbosos.
  - Remediación: se introdujo una capa de mensajes seguros/localizados para acciones y APIs; también se redujo la exposición directa de errores internos.

### Baja severidad

- Headers web incompletos.
  - Remediación: se añadieron headers de seguridad y una CSP razonable en Next.js.

- Logging con riesgo de metadatos sensibles.
  - Remediación: se aplicó redacción básica en logger.

## Cambios aplicados

- Cookies de sesión con `httpOnly`, `sameSite=strict`, `priority=high` y `secure` en producción.
- Rate limiting por IP/alcance.
- Trusted origin checks para endpoints mutables.
- Validación y sanitización del lado servidor con Zod + helpers de sanitización.
- Controles de acceso por workspace y por rol.
- Invalidación de sesiones en reset de contraseña.
- Hardening de headers web y CSP.
- `.env.example` limpiado y sin secretos reales.
- `.gitignore` reforzado para evitar publicar secretos, artefactos, logs o bases locales.
- CI con permisos mínimos.
- CodeQL y Dependabot añadidos.

## Dependencias

### Resultado de `npm audit`

- `npm audit --audit-level=moderate`: **0 vulnerabilidades**.

### Dependencias con upgrades mayores disponibles

Se detectaron upgrades mayores disponibles para herramientas como Next.js 16, Prisma 7, ESLint 10, Tailwind 4 y Zod 4.  
No se aplicaron automáticamente en esta auditoría porque implican riesgo real de refactor y rotura. Quedan documentados como trabajo futuro deliberado, no como deuda oculta.

## Cambios recomendados pendientes

- Mover el rate limit a un backend distribuido si la app se despliega en múltiples instancias.
- Revisar CSP si se incorporan scripts externos, analytics o uploads futuros.
- Añadir secret scanning y private vulnerability reporting en GitHub una vez publicado el repo.
- Evaluar PostgreSQL + backups + observabilidad real si se usa en producción.

## Acciones manuales que debes hacer en GitHub

- Activar Dependabot alerts.
- Activar Dependabot security updates.
- Activar Code scanning / CodeQL.
- Activar Secret scanning si tu plan lo permite.
- Activar private vulnerability reporting.
- Configurar branch protection en `main`.

## Acciones manuales que debes hacer en producción

- Definir `SESSION_SECRET` fuerte y único.
- Usar HTTPS.
- Configurar una base de datos de producción distinta de SQLite si la app deja de ser solo demo/local.
- Gestionar secretos por variables de entorno o secret manager, nunca en el repo.
- Rotar credenciales si sospechas que alguna estuvo expuesta antes de esta auditoría.

## Checklist final antes de publicar

- [x] `.env.example` sin secretos reales
- [x] `.gitignore` endurecido
- [x] rate limiting en auth y endpoints costosos
- [x] cookies de sesión endurecidas
- [x] acceso por workspace reforzado
- [x] headers y CSP añadidos
- [x] GitHub Actions con permisos mínimos razonables
- [x] `npm audit` sin vulnerabilidades reportadas
- [x] documentación de seguridad lista
