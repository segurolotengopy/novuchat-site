# Acta de pase a producción — novuchat.site — v0.5.11 — 2026-12-16

Commit: 0476388 (main) | Modo: A | Preparado por: Claude Code | Aprobó: Andres (2026-12-16, botones en el chat); desplegado, run 49937099888

## Cambios incluidos (desde v0.5.10)
- content(sitio): segunda tanda de textos en positivo, índice regenerado (huella b5e466c9…); se conserva «comprobante no fiscal» (#127).
- fix(deps): `vite` 8.4.4 (CVE-2026-140097), solo lockfile (#127).

## Controles
- CI de main y CodeQL en verde; `desplegar-produccion` y `post-despliegue` en success.
- En vivo: `/plataforma` y `/novutienda` con los textos nuevos. El asistente no se volvió a probar en vivo en este pase.
- El job de Semgrep falló una vez en el PR por una descarga de Docker y pasó al reintentar.

## Rollback
`firebase hosting:clone novuchat-site:previa novuchat-site:live`; para el asistente, redesplegar v0.5.10.
