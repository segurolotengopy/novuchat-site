# Acta de pase a producción — novuchat.site — v0.5.12 — 2026-12-23

Commit candidato: 12bbd76 (origin/main) | Run CI en main: 51363176617 (success) | Modo: A | Preparado por: Claude Code (skill pase-a-produccion) | Aprobó: Andres (2026-12-23, botones en el chat); etiqueta `v0.5.12` firmada sobre 4ccd2ee; desplegado, run 51369994065

## Cambios incluidos (desde v0.5.11)
- fix(deps): `astro` fijado en 7.4.7 exacto; 7.5.x rompe `astro check` (`client:idle`, `client:visible`) (#134; cierra #109 y #116).
- fix(deps): `domutils` forzado a 4.1.2 por GHSA-42h4-gpjh-8xhf y GHSA-67qx-9g9r-35qr (#133).
- chore(deps): `semver` 7.8.6 y `fast-xml-parser` 5.12.1 en functions (#128, #120): **cambia el código desplegado de las Functions**.
- chore(deps-dev) y CI: grupo de desarrollo (#129, incluye Playwright 1.65.2), acciones de CI y Snyk (#125, #104), `postcss-selector-parser` (#132).
- chore(seguridad): excepción CKV_GHA_7 hasta 2027-03-30 (#131). docs: acta v0.5.11 y relevo (#130).
- Sin cambios de contenido, de reglas de Firestore ni de índice del asistente.

## Checklist
| # | Control | Estado | Evidencia |
|---|---|---|---|
| 1 | main limpia y sincronizada | cumple | `origin/main` = 12bbd76; ninguna rama de trabajo pendiente de fusión |
| 2 | CI en main | cumple | run 51363176617: preparar, calidad, construir, seguridad-estática y compuerta en success; `desplegar-*` y `dast-y-humo` omitidos por no ser etiqueta |
| 3 | Staging | no aplica | el flujo usa canal de PR (`previsualizar`); los PR de hoy pasaron 20 controles |
| 4 | PR abiertos bloqueantes | cumple | 0 PR abiertos (`gh pr list`) |
| 5 | `./security-local.sh` | cumple | 2026-12-23 11:16: CRITICAL=0, HIGH=0, MEDIUM=26, exceptuados=1; informe `.security-reports/20261223-111614/resumen.md` |
| 6 | Excepciones | cumple | CVE-2026-41907 vence 2027-01-31; CKV_GHA_7 vence 2027-03-30 (ninguna vencida; la primera vence en 39 días) |
| 7 | Alertas Dependabot | cumple | abiertas: 9 de severidad media; 0 alta o crítica |
| 8 | Reglas de Firestore e IAM | cumple | sin cambios desde v0.5.11 (`git diff v0.5.11..main` no toca `firestore.rules`) |
| 9 | Modo A | cumple | repositorio público; rulesets `proteger-main` y `proteger-tags`; Environment `production` con revisor; `APROBADORES_PROD` definida |
| 10 | Pruebas locales de las dependencias | cumple | `pnpm verificar` (117 unitarias, 94 de humo) y Trivy en verde sobre #133 y #134 |
| 11 | Funciones y correo de leads | **no cumple** | prueba del 23/12: el lead se guarda, pero FormSubmit responde 522 y no sale el aviso; no depende de este pase, pero conviene saberlo antes de desplegar Functions |
| 12 | Lighthouse y celular real | no verificado | no se repitió |

## Riesgos aceptados (excepciones vigentes)
| id | herramienta | vence | justificación resumida |
|---|---|---|---|
| CVE-2026-41907 | Trivy | 2027-01-31 | `uuid@8.3.2` dentro de cloudevents y functions-framework, sin versión corregida |
| CKV_GHA_7 | Checkov | 2027-03-30 | inputs de `workflow_dispatch` validados; quitarlos obligaría a editar el workflow en cada despliegue |

## Plan de rollback
Producción actual: v0.5.11, release de Hosting del 2026-12-16 20:05. El pipeline copia `live` al canal `previa` antes de desplegar; volver atrás:
`firebase hosting:clone novuchat-site:previa novuchat-site:live --project novuchat-site`
Las Functions (semver, fast-xml-parser) no vuelven con ese comando: se redespliegan desde la etiqueta v0.5.11.

## Pendientes antes de aprobar
1. Decidir si se despliega con FormSubmit caído (el lead sigue guardándose en Firestore con `avisado=false`).
2. Etiqueta firmada `v0.5.12` y aprobación del Environment `production`, ambas por Andres.
3. Tras el despliegue: probar en vivo la portada, `/contacto` y una pregunta al asistente.

## Resultado del despliegue (2026-12-23)
- Run 51369994065: `desplegar-produccion` y `post-despliegue` en success. Hosting y las Functions `asistente` y `lead` actualizadas a las 15:37 UTC.
- En vivo: portada y `/contacto` responden 200; `tienda.novuchat.site` responde 301; el asistente respondió «¿Cuánto cuesta?» con los tres planes en dólares, coherentes con `/precios`.
- No verificado: Lighthouse y celular real. El correo de leads sigue sin aviso (FormSubmit 522): no se repitió la prueba tras el despliegue.
