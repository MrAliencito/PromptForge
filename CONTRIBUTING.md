# Contribuir a PromptForge

Gracias por interesarte en contribuir.

## Flujo de desarrollo

1. Instala dependencias:

```bash
npm install
```

1. Prepara la base local y carga el seed:

```bash
npm run db:push
npm run db:seed
```

1. Levanta la app:

```bash
npm run dev
```

## Criterio de calidad

- Mantén los cambios enfocados y fáciles de revisar.
- Si cambias comportamiento, actualiza o agrega pruebas.
- No mezcles refactors no relacionados con la feature o fix principal.
- Si tocas UI visible, incluye screenshots o un GIF corto.

## Validación obligatoria antes de abrir PR

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Estructura del repo

- `apps/web`: app principal, Prisma, rutas API y experiencia visual.
- `packages/core`: schemas, adapters y lógica de dominio.
- `packages/ui`: componentes visuales compartidos.
- `packages/types`: tipos compartidos.
- `packages/cli`: utilidades CLI.
- `packages/config`: configuración compartida del monorepo.

## Pull requests

- Explica claramente el resultado visible para la persona usuaria o contributor.
- Aclara si hubo cambios en base de datos, env vars o seed.
- Marca los riesgos o tradeoffs cuando existan.
- Mantén el PR lo más pequeño posible sin dejar trabajo a medias.

## Estilo de commits

No hay convención estricta obligatoria, pero se recomienda algo descriptivo:

- `feat: añadir exportación markdown al workbench`
- `fix: endurecer sesiones y rate limits`
- `test: cubrir diff de versiones`

## Issues y seguridad

- Usa los templates de GitHub para bugs y features.
- Para vulnerabilidades, sigue [SECURITY.md](./SECURITY.md) y evita issues públicos.
