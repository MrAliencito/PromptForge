# I18N Audit

Fecha: 2026-03-13

## Resumen

Se implementó una capa de internacionalización escalable con **español como locale por defecto** y **inglés como locale secundaria**. La app ya resuelve locale por cookie/ruta, ofrece selector visible de idioma y mantiene el flujo principal en español sin depender de cambios cosméticos aislados.

## Qué se cambió

- Middleware de locale con `es` por defecto y soporte para rutas `/en/...`.
- Cookie persistente de idioma y resolución de locale tanto para páginas como para requests.
- Provider de i18n para componentes React.
- Diccionarios centralizados en:
  - `apps/web/lib/i18n/messages/es.ts`
  - `apps/web/lib/i18n/messages/en.ts`
- Utilidades de path localization y metadata localization.
- Selector de idioma integrado en layouts públicos y de autenticación.
- Localización de navegación, landing, auth, dashboard, settings, gallery, admin, playground, datasets, runs y páginas share.
- Localización del feedback visible del servidor:
  - mensajes de éxito
  - errores conocidos
  - mensajes de seguridad como rate limits y trusted origin
- Traducción de mensajes visibles de validación en formularios de autenticación.
- Corrección de navegación localizada para evitar saltos accidentales al locale por defecto.

## Módulos localizados

- Marketing / landing
- Autenticación
- Dashboard
- Sidebar y shell principal
- Command palette
- Projects / prompts / playground / datasets / runs
- Settings
- Admin
- Gallery y share pages
- Metadata general y not found
- Toasters y feedback de copia / ejecuciones

## Qué quedó preparado para futuras traducciones

- Estructura de diccionarios centralizados.
- Helpers para resolver locale desde request, ruta y cookie.
- Capa de feedback traducible para server actions y route handlers.
- Mapeo de mensajes de validación reutilizable.

## Limitaciones o próximos pasos

- El seed demo ya fue localizado al español y se verificó nuevamente con `npm run db:seed`; si en el futuro cambias textos del seed, vuelve a correr ese script para refrescar la base local.
- Los nombres de algunos providers/modelos se mantienen como nombres de producto o convenciones técnicas y no se fuerzan a traducirse.
