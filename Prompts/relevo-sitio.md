# Relevo — sitio comercial novuchat.site (2026-12-20)

> Instancia: la sesión «Sitio comercial novuchat.site» entrega su frente a una sesión nueva. Sin secretos ni valores: solo dónde viven.

Eres la sesión nueva del sitio de NovuChat (`segurolotengopy/novuchat-site`, Astro 7 + Preact + Firebase Hosting, proyecto Firebase `novuchat-site`, región us-east1). Lee primero `CLAUDE.md` entero y `ESTADO.md` (sección 0: novedades desde v0.5.5), después `docs/produccion/acta-v0.5.9.md`, `acta-v0.5.10.md` y `acta-v0.5.11.md`.

## 1. Estado real
**Publicado y verificado en vivo** (curl y navegador, 2026-12-16): versión v0.5.11 (commit `0476388`, run de despliegue 49937099888). Incluye `/novutienda` y `/en/novutienda`, sección miniCRM y bloque NovuTienda en la portada, `/plataforma`, capturas en `/consola`, y los textos del asistente y del sitio en positivo. `tienda.novuchat.site` redirige por HTTPS a `novuchat.site/novutienda` (sitio de Hosting `novuchat-tienda`, config en `redirecciones/tienda/`, publicado a mano; DNS CNAME en Namecheap puesto por Andres).
**Asistente:** índice con 59 fragmentos, huella `b5e466c9…` (v0.5.11). Probado en vivo con preguntas en v0.5.9 y v0.5.10; en v0.5.11 no se repitió la prueba del asistente.
**No verificado:** Lighthouse y celular real de las páginas nuevas; que NovuChat haya recopiado la huella en su captación.
**Fusionado vs publicado:** todo lo fusionado está publicado, salvo el acta v0.5.11 (ver 4).

## 2. Pendientes
| Qué | Dueño | Fecha |
|---|---|---|
| Subir acta v0.5.11 y este relevo (PR) | sesión nueva, con botón de Andres | al arrancar |
| `constienda.novuchat.site` (NovuTienda): no tocar hasta que Andres lo revise; si lo aprueba, coordinar con la sesión de NovuTienda, que agrega el dominio en su proyecto y devuelve el DNS | Andres decide | sin fecha |
| Título grande de la portada «nunca duerme»: sigue; Andres no decidió cambiarlo | Andres | sin fecha |
| Páginas en inglés y textos legales no pasaron a positivo | Andres | sin fecha |
| Fila de Tablero `ns-educacion`: P11 (`leadWhatsapp` y conocimiento) espera decisión de Andres | Andres | sin fecha |
| Dependencias abiertas: Dependabot #104, #109, #116, #120, #125, #128, #129 | sesión nueva, un PR por OK | cuando convenga |
| Aviso alto `zod@3.25.76` (CVE-2023-54404, solo desarrollo vía lighthouse): aceptado en actas v0.5.9 y v0.5.10; se arregla al subir lighthouse | sesión nueva | próximo pase |
| Excepciones de seguridad: CVE-2026-41907 vence 2027-01-31; CKV_GHA_7 vence 2026-12-30 (renovar o cerrar con botón) | sesión nueva | antes del 2026-12-30 |
| Pendientes del Tablero de otros frentes: topes 200/500/1.000 en la plataforma (NovuChat), MX/SPF y renovación del dominio (Andres) | otros | — |

## 3. Decisiones de Andres (sus palabras o botones)
- Página comercial de NovuTienda en `tienda.novuchat.site` y referenciada desde la portada; sección miniCRM en la portada: «Quiero que hagas una página comercial indicando todas las funcionalidades elaboradas en Novutienda, para que pueda venderse a otros clientes. Esa página quiero que esté en ese link, también referenciada pos la página principal. Por otra parte, añade una sección del miniCRM con ejemplos y funcionalidades a la pagina principal».
- miniCRM: «Incluido en todos los planes». NovuTienda: «A consultar» (sin precios ni topes). `tienda.novuchat.site`: «Redirigir a la página».
- `constienda.novuchat.site`: «yo reviso, espera».
- Textos en positivo (a pedido de NovuChat): «Sí, adaptar» sobre la oferta vigente, no la redacción literal de la lista; segunda tanda: «Cambiar, salvo «no fiscal»». Quedan como están las prohibiciones duras («nunca se hace pasar por una persona», canal oficial).
- Cada merge, etiqueta, producción, reindexado, DNS y escritura en el Tablero van con su botón (`AskUserQuestion`); fusiona con `GH_CONFIG_DIR=$HOME/.config/gh-pro` (aprobar y `gh pr merge --squash`), solo con CI requerido en verde.
- Despliegue: etiqueta firmada `vX.Y.Z` + aprobar el Environment `production` (id `21133605584`) con `gh api -X POST …/actions/runs/<run>/pending_deployments`.

## 4. PR abiertos y trabajo sin subir
- Ningún PR propio abierto. Dependabot: #104, #109, #116, #120, #125, #128, #129.
- Rama local `docs/acta-v0.5.11` (commit `8ee3d50`, acta v0.5.11) sin subir, más este archivo: se suben en un PR de documentos con botón de Andres.
- Ramas locales antiguas (`chore/estandar-devsecops-*`, `ci/*`, etc.) tienen commits que no figuran en ningún remoto; casi seguro se fusionaron por squash con otro SHA. No las revisé una por una; no borrar sin mirar.
- Worktree: `.claude/worktrees/heuristic-edison-d32e50`, sin archivos importantes sin versionar. Los entregables de Andres están en `~/CLAUDE_DESCARGAS/` (`NOVUCHAT-SITIO_textos-en-positivo*_2026-12-16.md`, capturas de la consola).

## 5. Mensajes de otras sesiones sin responder
- Ninguno pendiente de mi parte. Enviados sin confirmación de lectura: a NovuChat Sesión Principal (`local_7b4c4de6-…`) la huella `b5e466c9…` para recopiar en la captación; a Casa Bermejo (`local_b01303c2-…`) el «hecho» de la primera tanda. Sesión de NovuTienda Principal (`local_9358cc20-…`): solo se usa si Andres aprueba `constienda`.

## 6. Monitoreos, reintentos y tareas programadas
- Ninguno activo: no hay tareas programadas, bucles ni monitores. Auto-fix de PR no se pudo encender (la app no reconoce la cuenta de la sesión como autora): sin PR abierto no importa.
- Las esperas de CI se hicieron con comandos en segundo plano ya terminados.
- Costo: GitHub Actions se cortó en una de las cuentas (aviso de FinOps): probar en local antes de subir, un solo push por PR, documentación junta en un PR y sin lanzar flujos a mano.

## 7. Reclamos de Andres que tocan al sitio
- `bitacora-reclamos-de-andres.md`, 16/12/2026 16:12 «DAME BOTONES, es un reclamo»: ABIERTO. Toda decisión con `AskUserQuestion`, nunca solo con `wrap_up` ni en prosa; Andres no ve la caja del `wrap_up` por Control Remoto. Se cierra cuando él confirme.

## Cómo trabajar
Worktree y rama propios; un PR por tema; sin `git add -A` a ciegas; nada en producción, GitHub o servicios externos sin su botón. `pnpm verificar` necesita `PUBLIC_URL_CONSOLA=https://consola.novuchat.site PUBLIC_GA4_MEASUREMENT_ID=G-TEST000000 PUBLIC_META_PIXEL_ID=1234567890`. Si cambia el contenido de `src/contenido/`, hay que reindexar (`pnpm rag:indexar`, con OK de Andres) y avisar la huella a la Principal de NovuChat.
