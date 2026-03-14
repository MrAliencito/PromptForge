# GitHub Publish Checklist

Objetivo asumido: publicar este repositorio como `MrAliencito/PromptForge`.

## 1. Validar el estado local

```bash
git rev-parse --is-inside-work-tree
git branch --show-current
git remote -v
git status -sb
```

Debes confirmar:

- rama actual: `main`
- remote `origin` apuntando a `https://github.com/MrAliencito/PromptForge.git`
- working tree sin archivos inesperados fuera de `.gitignore`

## 2. Ejecutar la batería técnica completa

```bash
npm install
npm run db:push
npm run db:seed
npm run lint
npm run typecheck
npm test
npm run build
npm run audit
npm run test:e2e
```

## 3. Revisar seguridad y publicación

Verifica estos archivos antes del primer push:

- [PREPUBLISH_SECURITY_CHECKLIST.md](./PREPUBLISH_SECURITY_CHECKLIST.md)
- [SECURITY.md](./SECURITY.md)
- [SECURITY_AUDIT.md](./SECURITY_AUDIT.md)
- [GITHUB_REPO_SETTINGS.md](./GITHUB_REPO_SETTINGS.md)
- [SOCIAL_PREVIEW_SETUP.md](./SOCIAL_PREVIEW_SETUP.md)

## 4. Ejecutar los comandos de publicación

Usa la secuencia exacta de [GITHUB_PUBLISH_COMMANDS.md](./GITHUB_PUBLISH_COMMANDS.md).

## 5. Activar configuraciones recomendadas en GitHub

- Activar `Dependabot alerts`.
- Activar `Dependabot security updates`.
- Activar `Code scanning / CodeQL`.
- Activar `Secret scanning` si tu plan lo permite.
- Activar `Private vulnerability reporting`.
- Configurar protección de rama para `main`:
  - Require a pull request before merging.
  - Require status checks to pass.
  - Require branches to be up to date.
  - Include administrators.

## 6. Completar el panel "About"

Usa los valores sugeridos en [GITHUB_REPO_SETTINGS.md](./GITHUB_REPO_SETTINGS.md).

## 7. Crear la social preview del repositorio

Sigue [SOCIAL_PREVIEW_SETUP.md](./SOCIAL_PREVIEW_SETUP.md) para exportar y subir la imagen social correcta.

## 8. Verificación post-publicación

- Confirmar que `README.md` renderiza correctamente.
- Confirmar que `README.en.md` se abre sin rutas rotas.
- Confirmar que badges, screenshots y banner cargan bien.
- Confirmar que Actions corren en `main`.
- Confirmar que las plantillas de issues y PR aparecen.
- Confirmar que la pestaña Security muestra CodeQL y advisories activos.
