# Acta de pase a producción — novuchat.site — v0.5.10 — 2026-12-16

Commit: ee51991 (main) | Run CI: 49853703123 | Modo: A | Preparado por: Claude Code | Aprobó: Andres (2026-12-16, chat); desplegado, run 49854322120

## Cambios incluidos (desde v0.5.9)
- content(sitio): textos del asistente en positivo sobre la oferta vigente, índice regenerado (#126).
- docs: acta v0.5.9, ESTADO y sitio de redirección de tienda (#124).

## Controles
- CI de main y CodeQL en verde; `desplegar-produccion` y `post-despliegue` en success.
- `./security-local.sh`: 1 HIGH, CVE-2023-54404 en `zod@3.25.76` (desarrollo), el mismo aceptado en v0.5.9.
- En vivo: portada y preguntas frecuentes con el texto nuevo; el asistente respondió la pregunta sobre el pago atrasado.

## Rollback
`firebase hosting:clone novuchat-site:previa novuchat-site:live`; para el asistente, redesplegar v0.5.9.
