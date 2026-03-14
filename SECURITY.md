# Política de Seguridad

## Versiones soportadas

PromptForge considera soportada la rama `main` y la última release etiquetada.

## Cómo reportar una vulnerabilidad

1. No abras un issue público.
2. Usa GitHub Security Advisories cuando el repositorio ya esté publicado.
3. Si aún no está publicado o no puedes usar advisory privado, contacta al maintainer por un canal privado.
4. Incluye pasos de reproducción, impacto estimado, alcance y cualquier mitigación tentativa.

## Expectativas de respuesta

- Acuse inicial: dentro de 72 horas.
- Triage: tan pronto como el reporte sea reproducible.
- Fix y disclosure coordinada: después de validar el parche.

## Alcance

Áreas especialmente sensibles en PromptForge:

- autenticación, sesiones y recuperación de contraseña
- páginas públicas de share y galería
- providers y manejo de credenciales
- route handlers de ejecuciones y evals
- panel admin y moderación

## Recomendaciones para despliegue productivo

- Configura `SESSION_SECRET` fuerte y único.
- Usa HTTPS y marca cookies seguras.
- No expongas `OPENAI_API_KEY` ni otros secretos al cliente.
- Si la app escala horizontalmente, mueve el rate limit a un backend distribuido.
- Revisa periódicamente `npm run audit`, CodeQL y Dependabot.
