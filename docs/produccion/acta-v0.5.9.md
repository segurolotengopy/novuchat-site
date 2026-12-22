# Acta de pase a producción — novuchat.site — v0.5.9 — 2026-12-10

Commit: 8cbad53 (main) | Run CI: 48620516768 | Modo: A (repositorio público) | Preparado por: Claude Code | Aprobó: Andres (2026-12-10, chat); desplegado, run 48623750723

## Cambios incluidos (desde v0.5.8)
- feat(sitio): páginas `/novutienda` y `/en/novutienda`, sección miniCRM y bloque NovuTienda en la portada, enlace en el pie y en `/plataforma`, corpus del asistente reindexado (#123).
- fix(deps): `cross-spawn`, `websocket-driver` y `ws` a versiones sin avisos CRITICAL/HIGH; solo lockfiles (#123).
- docs: acta v0.5.8 (#115).

## Checklist
| # | Control | Estado | Evidencia |
|---|---|---|---|
| 1 | main al día; commit candidato = origin/main | cumple | 8cbad53 |
| 2 | CI de main en verde | cumple | run 48620516768 y CodeQL 48620516609, success |
| 3 | Sin cambios de CSP, reglas ni IAM | cumple | `firebase.json` sin cambios |
| 4 | Corpus del asistente reindexado | cumple | `functions/src/rag/indice.json`, 59 fragmentos |
| 5 | `pnpm verificar` | cumple | 90 pruebas de humo, local, con las dependencias nuevas |
| 6 | Sin datos de clientes reales | cumple | «Salón Aurora», «Parrilla El Fogón», teléfonos 5917000000x |
| 7 | `./security-local.sh` sin CRITICAL/HIGH | no cumple | 1 HIGH: CVE-2023-54404 en `zod@3.25.76`, dependencia de desarrollo (lighthouse); no se publica ni entra en la auditoría de producción del CI |
| 8 | Excepciones vigentes | cumple | CVE-2026-41907 hasta 2027-01-31; workflows hasta 2026-12-30 |
| 9 | Smoke manual | no verificado | sin staging; se verifica en vivo tras el pase |

## Plan de rollback
`firebase hosting:clone novuchat-site:previa novuchat-site:live`. El índice del asistente viaja con la Function: para volver, redesplegar v0.5.8.

## Resultado del pase
- Etiqueta `v0.5.9` firmada; fila 7 aceptada por Andres en el chat («Etiquetar y anotar»).
- Run 48623750723: `desplegar-produccion` y `post-despliegue` en success.
- En vivo: `/novutienda`, `/en/novutienda` y sus 6 imágenes responden 200; la portada tiene `#minicrm`.
- El asistente respondió sobre NovuTienda (precio: se consulta) y miniCRM (incluido en todos los planes).
