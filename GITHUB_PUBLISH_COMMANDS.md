# GitHub Publish Commands

Comandos exactos para publicar este repositorio en `https://github.com/MrAliencito/PromptForge.git`.

## 1. Validar estado local

```bash
git rev-parse --is-inside-work-tree
git branch --show-current
git status -sb
```

## 2. Asegurar remote correcto

```bash
git remote remove origin 2>nul
git remote add origin https://github.com/MrAliencito/PromptForge.git
git remote set-url --push origin git@github.com:MrAliencito/PromptForge.git
git remote -v
```

Si `origin` ya existe, puedes usar esta variante:

```bash
git remote set-url origin https://github.com/MrAliencito/PromptForge.git
git remote set-url --push origin git@github.com:MrAliencito/PromptForge.git
git remote -v
```

## 3. Ejecutar verificación técnica final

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

## 4. Preparar commit inicial limpio

```bash
git add .
git commit -m "chore: publish PromptForge OSS release"
```

## 5. Asegurar rama principal

```bash
git branch -M main
```

## 6. Push inicial

```bash
git push -u origin main
```

## 7. Tag y release inicial

```bash
git tag -a v0.1.0 -m "PromptForge v0.1.0"
git push origin v0.1.0
```

## 8. Si el repositorio aún no existe y usas GitHub CLI

```bash
gh repo create MrAliencito/PromptForge --public --source . --remote origin --push=false
```

Luego vuelve al paso 2.
