# ESTADO — novuchat.site

> Bitácora viva del proyecto. Se actualiza al cerrar cada sesión de trabajo.
> **Nunca** contiene secretos: claves, tokens ni valores de `.env`.

Última actualización: **2026-10-19** (relevo de la sesión; producción en `v0.5.1` desde el 2026-10-12; el resto del documento, 2026-10-12 y antes)

---

## 1. Dónde estamos

**Fases 0, 1 y 2 construidas.** El sitio tiene sus dieciocho rutas y su sistema
de diseño; el backend tiene las dos Functions, el RAG estricto y las islas que
encienden el formulario y el asistente. Falta **generar el índice del RAG** (la
única pieza que necesita la clave de Gemini), crear los secretos y desplegar.

| Pieza | Estado |
|---|---|
| Repositorio `github.com/segurolotengopy/novuchat-site` | público, rama `main`, remoto por SSH con la clave `id_ed25519_segurolotengo` |
| Estándar DevSecOps v2 | **reusable 2.7** (stack `node-firebase`, modo A); pre-commit instalado. Llegó el 2026-10-01 por #59 (2.6), #60 (dependencias) y #62 (2.7). Run que lo prueba en `main`: [36827889514](https://github.com/segurolotengopy/novuchat-site/actions/runs/36827889514), `head_sha` `bb9dcce85a81ffa38b7c0c1daddee0d00963fecf`, todo verde |
| Astro 7 + Preact + sitemap | instalado; `pnpm verificar` en verde |
| Proyecto Firebase `novuchat-site` (nº 50331646927) | plan Blaze, presupuesto de 10 USD con alertas al 50/90/100 % |
| Firestore | `(default)` en **us-east1**, modo nativo, protección de borrado activa |
| App web | `NovuChat sitio` — `1:50331646927:web:54f472bf096c63a0caf0ba` |
| App Check | reCAPTCHA Enterprise registrado, TTL 3600 s, `minValidScore 0.5`, **exigido** en ambas Functions desde `v0.2.6`; `pnpm prohibiciones` impide volver a `false` en silencio |
| Dominios | `novuchat.site` y `www` → `OWNERSHIP_ACTIVE` + `HOST_ACTIVE`; certificado en emisión |
| Píxel de Meta | `1058454173766291`, dominio verificado |
| GA4 | `G-BDYVHDEH9R`, detrás del banner de consentimiento |
| Search Console | verificado por TXT |
| Contenido y páginas | **18 rutas** (13 en español, 5 en inglés) + 404 |
| Sistema de diseño | `tokens.css`, `base.css`, `componentes.css` con los tokens del prototipo |
| Logotipo | `isotipo.svg`, `isotipo-claro.svg`, `favicon.svg`, `favicon.ico`, `og.png` |
| Formularios de demo y contacto | isla Preact `FormularioLead`, conectada a la Function |
| Asistente del sitio | isla Preact `Asistente`, con RAG estricto en el servidor |
| Function `lead` | validación, trampa de robots, límite de tasa, deduplicación, Firestore y aviso por FormSubmit **desde el servidor** |
| Function `asistente` | límite de tasa, filtro de términos, recuperación con umbral, verificación de la respuesta |
| Índice del RAG | ✔ generado: **48 fragmentos**, con Vertex AI (huella `e16b733b…`, 2026-10-12, la de `v0.5.1`; antes: 46 fragmentos y `c6085c6c…` en `v0.5.0`, 41 y `f912bb8c…` en `v0.4.0`). Los fragmentos de plan llevan las cantidades en cifras |
| Umbral del RAG | ✔ **0,70** desde 2026-09-12 (era 0,64): medido con `pnpm rag:calibrar`; los grupos se solapan y se prioriza no inventar |
| Proveedor de IA | **Vertex AI** con la cuenta de servicio: sin clave de API |
| Identidad federada (WIF) | ✔ pool, proveedor y binding acotados al repositorio; `probar-identidad` en verde |
| Identidades de despliegue | `deploy-previa` (solo Hosting, secreto del repositorio) y `deploy-production` (despliegue completo, **secreto del Environment**) |
| Identidad legal | **provisional**: AAB1 / NIT 2441214012, solo en `/privacidad` y `/terminos` |
| Secretos en Secret Manager | `SAL_HASH` ✔ · `FORMSUBMIT_ALIAS` con el marcador `sin-configurar`, que **falla el patrón a propósito** para que no se envíe nada hasta tener el alias real: el aviso por correo es opcional y el lead se guarda igual · `GEMINI_API_KEY` ya no se usa |
| Índice compuesto de Firestore | ✔ declarado en `firestore.indexes.json` (la deduplicación lo exige en producción) |
| Políticas TTL de Firestore | ✔ activas sobre `expira` en `turnos` y `limites`: se borran solos a los 90 días |
| Rol de Vertex para las Functions | ✔ `roles/aiplatform.user` sobre la cuenta de servicio por defecto |
| Producción | **`v0.5.1`** (tag firmado, 2026-10-12), Cloud Run `asistente-00019-qaw` · `lead-00019-qac`, 100 % del tráfico en `us-east1`. Acta en `docs/produccion/acta-v0.5.1.md`. Se publica solo con etiqueta firmada `vX.Y.Z` y aprobación del Environment `production` |
| Canal de vista previa | ✔ desplegado y verificado, expira el 2026-09-09 |

---

## 2. Decisiones tomadas

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-09-02 | **Todo recurso de nube en `us-east1`** | Instrucción de Andres. Reemplaza a `southamerica-east1` del doc 06. Afecta la CSP (`connect-src`) y la respuesta del FAQ sobre ubicación de datos |
| 2026-09-02 | **Astro 7**, no Astro 5 | El doc 03 fue escrito cuando 5 era la versión vigente; se usa la estable actual |
| 2026-09-02 | Tokens visuales **del prototipo**, no los del doc 08 | Decisión de Andres. El sitio queda más cálido y redondeado que la consola; la consola debería alinearse después |
| 2026-09-02 | **Sin ninguna referencia a AAB1** en el sitio ni en el RAG | Régimen tributario: NovuChat factura como comercio, AAB1 es desarrollador. Se abrirá un NIT propio de NovuChat |
| 2026-09-02 | **GA4 + píxel de Meta**, con banner de consentimiento | Habrá pauta publicitaria. Reabre la decisión D5 (que era "sin analítica") |
| 2026-09-02 | **FormSubmit** en fase 1, no Resend | El correo del dominio todavía no existe. La Function `lead` lo llama desde el servidor: no se abre `formsubmit.co` en la CSP y se conserva App Check |
| 2026-09-02 | **RAG estricto** para el asistente | Reemplaza la inyección completa de la base de conocimiento del doc 03 §5.1 |
| 2026-09-02 | Unidad comercial: **"conversaciones"** (todos los mensajes con un cliente en 24 h) | Unifica el vocabulario del diseño ("chats"), la presentación ("conversaciones") y la consola ("cierres/atenciones/interacciones") |
| 2026-09-02 | Planes 250 / 450 / 850 Bs, setup 800 Bs, a medida desde 1.500 Bs, excedentes 50 Bs × 150 | Confirmados contra el diseño y `Presentación NovuChat2.html` |
| 2026-09-03 | **Un solo ambiente**: se retira `staging` del pipeline | Apuntaba al mismo proyecto y al mismo sitio en vivo que producción: no aislaba nada y hacía creer que sí. Su papel lo cumple el canal de vista previa del PR |
| 2026-09-03 | Dos identidades de despliegue con permisos distintos | Que un PR pueda impersonar la cuenta que despliega Functions y secretos anula la separación de producción. `deploy-previa` solo alcanza Hosting |
| 2026-09-03 | Identidad legal **provisional** AAB1 / NIT 2441214012 | Solo en las páginas legales, que la exigen. El material comercial y el RAG siguen sin mencionar a AAB1: el motivo tributario no cambia porque el dato sea provisional |
| 2026-09-02 | Ninguna dependencia ejecuta scripts de instalación (`allowBuilds: false`) | Riesgo S-9: los `postinstall` de terceros son superficie de cadena de suministro |
| 2026-09-11 | **Presentación 8**: fin de la instalación bonificada; instalación = pago único **por adelantado al inicio del servicio**, llave en mano; planes **prepago mensual**. Se quita la barra de la Rueda de Negocios | Cambio de Silvana. La barra con `hasta` se evalúa al compilar: seguía en el sitio publicado después de la feria |
| 2026-09-11 | `pnpm rag:calibrar` sobre 39 fragmentos: los grupos se solapan (peor del corpus 0,657 < mejor ajena 0,689) y sugiere **0,70**; el umbral sigue en 0,64 | Resuelto el 2026-09-12 (fila siguiente) |
| 2026-09-12 | **Umbral del RAG a 0,70.** Recalibrado sobre 40 fragmentos: corpus min 0,657 · ajenas max 0,689 | Decisión de Andres. Con 0,70 ninguna pregunta ajena llega al modelo; el costo es algún «no lo sé» de más, que deriva a una persona. Una respuesta inventada sobre precios no se deshace |
| 2026-09-12 | `img-src` admite `https://www.googletagmanager.com` | Google Analytics avisó «recursos de etiqueta bloqueados»: la etiqueta de Google carga una baliza por imagen desde ese dominio, y la CSP solo lo permitía en `script-src` |
| 2026-09-12 | Instalación a medida con sus tres ejemplos y la nota «cotizado caso por caso, no son funciones de serie» | Lámina 11 de la presentación 8. Sin la nota, nombrar integraciones con ERP rozaba la prohibición 8 |
| 2026-09-13 | **Conversación = bloque de hasta 25 respuestas en 24 h**; la 26 abre otra y el asistente sigue | Decisión de Andres (`NovuChat/Analisis/27`). Reemplaza al tope con corte del 08/09. Los umbrales 50 / 100 de la plataforma no se publican (`NovuChat/CLAUDE.md` §2) |
| 2026-09-15 | Sitio alineado con la plataforma: EN al modelo de bloques, «24 horas continuas» también en la FAQ, sin «nunca deja a medias» (lo contradice el umbral de bloqueo), «soporte técnico prioritario» en `/terminos`, índice regenerado | Revisión contra los cambios de `~/NovuChat` del 13 al 15/09. La captación de WhatsApp copia este corpus: su huella cambió |
| 2026-09-15 | **El precio de instalación junto al precio de cada plan** («+ USD 65 de instalación, pago único»), en la nota bajo los planes y en una FAQ propia | Reclamo de un prospecto: estaba solo en la tarjeta de `/precios`, dos pantallas por debajo (cuatro en celular). Quien entra por la portada o un rubro veía «USD 25 / mes» y descubría los USD 65 en la propuesta |
| 2026-09-15 | **`v0.4.0` en producción** (Cloud Run `00017`): la definición de bloques (#46), el inglés, la instalación y el índice al día (#49). Acta en `docs/produccion/acta-v0.4.0.md` | Autorización de Andres en el chat. La prueba de humo del CI falló por un 404 transitorio del canal de previa y se reejecutó |
| 2026-10-06 | **Oferta con la cuenta propia de WhatsApp Business del cliente** (publicada en `v0.5.0`, 2026-10-11): topes de **200 / 500 / 1.000** conversaciones (Impulso / Crecimiento / Pro, mismos precios USD 25 / 50 / 90), **bolsas** de 50 por USD 10, 100 por USD 20 y 300 por USD 40 (reemplazadas el 2026-10-11 por dos; ver la fila «Bolsas»), mensajería de WhatsApp pagada por el cliente directamente a Meta (nota junto a cada precio y pie oficial), la opción con Meta incluido (100 / 220 / 500, bolsa de 30 por USD 10) **colapsada al final de `/precios`**, también en `/terminos` §3 y en el corpus del asistente, nunca en la portada, las tarjetas, la FAQ ni el JSON-LD, y contactos separados: +591 70661250 = persona, +591 76988663 = asistente de IA | Decisión de Andres. Se abrieron siete `PENDIENTES` que hacían fallar `pnpm listo` a propósito; se cerraron el 2026-10-11 (fila siguiente). La línea del prompt del asistente sobre «cuentas» se reformuló y queda para revisión de `seguridad` |
| 2026-10-11 | **Se publica la oferta con cuenta propia (`v0.5.0`, acta en `docs/produccion/acta-v0.5.0.md`)** y se vacía `PENDIENTES`. Cierre de los siete: (1) `plataforma-limites-y-bolsas`: manda la oferta y la plataforma se alinea a ella; (2) `frase-mensajeria-meta`: se publica la variante sin gratuidades ni cifras; (3) `numeros-de-whatsapp`: Andres confirmó los roles (+591 76988663 asistente de IA, +591 70661250 Silvana) y el reparto publicado; (4) `terminos-revision-legal`, (5) `privacidad-whatsapp-asistente`, (6) `alcance-instalacion` y (7) `numero-actual-aplicacion` se publican **sin revisión externa** y quedan como riesgos aceptados por Andres (ver «De Andres») | Instrucción de Andres: «el sitio tiene que prometer lo que ofertamos». La compuerta `listo` se vació por esa instrucción, no porque los siete estuvieran resueltos de fondo |
| 2026-10-11 | **`fix(deps)` en el mismo pase:** `proxy-addr` 2.0.7 → 2.0.8 (CRITICAL, en `functions/`), `devalue` → 5.9.4, `source-map-js` → 1.2.2, `sharp` → 0.35.5 (con sus binarios de libvips) y `http-cache-semantics` 4.2.0 → 4.3.0. **Sin excepciones nuevas**: Trivy decía que `http-cache-semantics` no tenía versión corregida, pero `pnpm audit` del CI sí la conocía (4.3.0, dentro del rango); se registró una excepción por error y se retiró antes de fusionar | Los avisos nuevos del 2026-10-01/05 hacían fallar `compuerta-pr` de cualquier PR. `package.json` no cambió; solo los lockfiles. `package.json` no cambió; solo los lockfiles. Lección: cuando dos herramientas discrepan sobre si hay versión corregida, probar `pnpm update <paquete> --depth Infinity` antes de pedir una excepción |
| 2026-10-11 | **Bolsas públicas (`v0.5.1`, en preparación):** las tres bolsas de conversaciones (50 por USD 10, 100 por USD 20, 300 por USD 40) se **reemplazan por dos**: (1) **300 conversaciones por USD 15**, no vence, aviso al 80 % del plan, nunca se cobra sin aprobación (disponible: se registra como pago manual); (2) **300 mensajes de seguimiento por USD 10**, para lo que el negocio envía más de 48 horas después del último mensaje de su cliente, solo con la cuenta propia (no en la opción excepcional), con la aclaración de que Meta cobra cada mensaje aparte como plantilla de marketing (sin cifras de Meta). Reglas: un seguimiento dentro de las 48 horas va dentro de la conversación del cliente y no se cobra aparte, aunque responda; los planes no incluyen seguimientos fuera de las 48 horas. **La de seguimiento va rotulada «Próximamente»** (`bolsaSeguimiento.proximamente`, tag `tag-proximamente`, y en el corpus «todavía no está disponible, es una función próxima»). No cambian los planes, la opción excepcional (bolsa de 30 por USD 10), la frase de Meta, el pie ni los contactos. El corpus pasa de 46 a 48 fragmentos (`bolsa-seguimiento` y la pregunta nueva de la FAQ sobre seguimiento) y el índice se regenera | Decisión de Andres en el chat del sitio (fuente: `NovuChat/Analisis/50` §3). Se rotula «Próximamente» por la prohibición 8: **la plataforma todavía no vende esa bolsa ni cuenta esos mensajes**, y el sitio no puede publicar como disponible lo que el servidor no cumple. La bolsa de 300 por USD 15 se anuncia como disponible porque la decisión así lo indica; que el servidor la acredite y respete el aviso al 80 % se confirma con la sesión de la plataforma |
| 2026-10-11 | **Cuatro decisiones de Andres sobre `v0.5.1`** (aceptó las recomendaciones): (1) el sitio se publica en la ventana de la **noche del 15 al 16/10** (23:30–01:30), junto con la etiqueta del servidor; (2) la frase del celular va en esta versión, con la redacción de WAM sin «API»; (3) los recordatorios de cita quedan fuera de la regla de las 48 horas; (4) la regla dice «NovuChat no lo cobra aparte» | Evita que el sitio venda algo que el servidor aún no cuenta; cierra el riesgo aceptado (iii); y elimina la contradicción entre el glosario y los recordatorios que los planes ya incluyen. El tope de cordura de los fragmentos del corpus subió de 2000 a 2200 caracteres porque el glosario de `como-se-cuenta` suma la tercera regla |
| 2026-10-12 | **`v0.5.1` publicada el 12/10, no el 15→16** (acta en `docs/produccion/acta-v0.5.1.md`; decisión de Andres: «vamos a publicar ahora») | Mantener las bolsas de `v0.5.0` (50/10, 100/20, 300/40) que la plataforma ya no vende era peor que adelantar la de 300 por USD 15, que se cumple como pago manual; la de seguimiento sale «Próximamente». La ventana de 23:30–01:30 es para cambios que afectan a clientes en producción: el sitio no es un cliente. La fecha de `/terminos` se corrigió al día del pase |
| 2026-10-12 | **Decisiones actualizadas incorporadas a `v0.5.1`** (Andres, vía Análisis financiero): recordatorios de cita hasta 2 por cita fuera de la regla de seguimiento; cualquier otro mensaje fuera de 48 h cuenta; «Meta puede cobrarlo en tu cuenta» en las dos reglas; el plan de volumen de USD 50 por 2.000 sigue siendo contrato excepcional **no publicado** (no está en el sitio) | Se dijeron después de fusionar #72; el sitio no debe contradecirlas. Sin cambios en planes, bolsas, opción excepcional, instalación ni en la frase de Meta |
| 2026-09-02 | **Vertex AI en vez de la API de AI Studio** | La API de AI Studio se paga con créditos de prepago que se agotan aparte; Vertex cobra a la cuenta de facturación del proyecto, que ya tiene presupuesto y alertas. Y no necesita clave: se autentica con la cuenta de servicio. Un secreto que no existe no se filtra |

---

## 2bis. Evidencia de verificación (2026-09-02)

| Control | Resultado |
|---|---|
| `pnpm verificar` | verde: lint, typecheck, pruebas, prohibiciones, build y humo |
| `pnpm humo` | **66 pruebas en verde** (móvil y escritorio) |
| `pnpm rag:calibrar` | recuperación **100 %** entre los cuatro primeros (28 preguntas); las preguntas ajenas al negocio quedan por debajo del umbral con 0,017 de margen |
| `pnpm pruebas` | **61 pruebas de unidad**: saneo, verificación del RAG, corpus, inyección de prompt y aviso de leads |
| `pnpm test:rules` | **28 pruebas de reglas** contra el emulador, cada una con documento sembrado |
| `pnpm test:backend` | **11 pruebas de la Function `lead`** por HTTP contra el emulador: validación, trampa de robots, persistencia, deduplicación y límite de tasa |
| Lighthouse móvil `/` | rendimiento 100 · accesibilidad 100 · buenas prácticas 100 · SEO 100 |
| Lighthouse móvil `/precios` y `/demo` | 100 / 100 / 100 / 100 |
| `axe` (wcag2a/aa, wcag21a/aa) | sin fallos graves ni críticos, en tema claro y oscuro |
| CSP | las 18 rutas cargan sin ningún «Refused to» |
| Peso del inicio | HTML 29,2 KB + CSS 16,5 KB + JS 25,4 KB (presupuesto: 300 KB) |

## 3. Hallazgos que costaron tiempo

1. **Dos identidades de GitHub en la misma máquina.** La clave SSH por defecto
   (`id_ed25519`) es de la cuenta `AndresAlberdi`, pero el repositorio es de
   `segurolotengopy`. El push falla con *"Permission denied"* aunque `gh` esté
   autenticado. La clave correcta es `id_ed25519_segurolotengo`, con el alias
   `github-segurolotengo` en `~/.ssh/config`. **El remoto debe usar ese alias**,
   no `git@github.com`.
2. **La ubicación de Firestore es permanente.** Se creó primero en
   `southamerica-east1` y hubo que borrar y recrear. Al recrear, Google reserva
   el identificador `(default)` unos **200 segundos**: el segundo `create` falla
   con `FAILED_PRECONDITION` hasta que expira. Ahora tiene protección de borrado.
3. **`gcloud` toma el proyecto de cuota de su configuración activa**, que aquí es
   `novuchat-admin-dev` (la consola). Las llamadas a APIs de Firebase y a
   `billing budgets` fallan con `USER_PROJECT_DENIED` hasta que se pasa
   `X-Goog-User-Project: novuchat-site` o `CLOUDSDK_CORE_PROJECT=novuchat-site`.
   **Nunca** cambiar el proyecto global: rompería el trabajo de la consola.
4. **pnpm 11 exige decidir explícitamente sobre cada `postinstall`.** El ajuste
   ya no va en `package.json` sino en `allowBuilds:` de `pnpm-workspace.yaml`, y
   el valor `set this to true or false` bloquea `pnpm install` hasta resolverlo.
5. **El export del prototipo declara las familias `Figtree` y `Caprasimo`** pero
   sus `@font-face` apuntan a los `.woff2` de **Archivo**. Es un artefacto de la
   exportación: la tipografía real es Archivo y así se mantiene.
6. **La CSP no se puede probar con `astro dev`.** Solo `pnpm build && pnpm csp`
   sirve `dist/` con las cabeceras reales de `firebase.json` (puerto 5245, para
   no chocar con el emulador de Hosting en el 5240).
7. **Astro incrusta los scripts pequeños en el HTML y la CSP los mata en
   silencio.** El conmutador de tema y el banner de consentimiento no
   funcionaban, sin un solo error visible en la página. Se arregla con
   `vite.build.assetsInlineLimit: 0` en `astro.config.mjs`, que fuerza archivos
   externos cubiertos por `script-src 'self'`. **No lo cambie.**
8. **`.nav a` le gana en especificidad a `.btn-cta`.** El botón «Pedir una demo»
   del encabezado heredaba el color del texto: en tema oscuro quedaba texto
   claro sobre menta, 1,6:1. Lo detectó `axe`, no el ojo. Los selectores de
   navegación y de banda llevan `:not(.btn)`.
9. **`build.format: 'file'` hace que `Astro.url.pathname` termine en `.html`.**
   La canónica y los `hreflang` salían como `/precios.html`, que Google habría
   indexado como duplicado de `/precios`. Se normaliza en `Base.astro`.
10. **Un SVG cargado con `<img>` no ve las variables CSS del documento.** El
    hueco del isotipo se dejó transparente, que resuelve claro y oscuro sin
    duplicar archivos; para fondos oscuros existe `isotipo-claro.svg`.
11. **Un carrusel no puede deducir su posición de `scrollLeft` en cada clic.**
    Mientras la animación suave está en vuelo, `scrollLeft` devuelve un punto
    intermedio y las flechas saltan de diapositiva equivocada. El índice se
    lleva en una variable y el desplazamiento solo lo reconcilia cuando quedó
    **sobre** una diapositiva. Además hay contextos donde el navegador descarta
    la animación suave: si a los 350 ms no se movió, se salta al destino, para
    que una flecha nunca quede sin efecto.
12. **`role="group"` sobre un `<article>` deja el árbol de accesibilidad mal
    formado.** Las diapositivas son `div`. Lo detectó Lighthouse.
13. **Astro emite scripts en línea para hidratar las islas, y la CSP los
    bloquea en silencio.** El formulario y el asistente no reaccionaban, sin
    error visible. No se pueden externalizar ni usar `nonce` (Hosting sirve
    archivos estáticos), así que `scripts/sellar-csp.mjs` calcula el SHA-256 de
    cada uno dentro de `pnpm build` y los escribe en `firebase.json`.
    `pnpm csp:verificar` falla si quedan viejos.
14. **El punto activo del carrusel saltaba durante la vuelta.** Al animar de la
    cuarta a la primera, el desplazamiento pasa *por encima* de las
    intermedias; el reconciliador leía la posición en ese instante. Ahora se
    ignora mientras el movimiento está en vuelo.
15. **`functions/` se instala con `--ignore-workspace`.** Firebase empaqueta ese
    directorio por su cuenta y no puede depender de enlaces al espacio de
    trabajo de la raíz. Consecuencia que costó un intento: un script de la raíz
    **no puede importar** las dependencias de `functions/`.
16. **La API de Gemini de AI Studio se paga con créditos de prepago.** Devuelve
    un 429 idéntico al de un límite de tasa —«prepayment credits are
    depleted»— así que el reintento con espera creciente no sirve de nada: no
    es un límite temporal. Vertex AI, sobre el mismo proyecto, cobra a la
    cuenta de facturación normal y no necesita clave.
17. **La calibración del RAG cambió el contenido, no solo el umbral.** «¿Cuánto
    cuesta?» —la pregunta más frecuente de un sitio comercial— no recuperaba
    ningún plan: los fragmentos por plan responden «qué incluye el plan X», que
    es otra pregunta. Hizo falta un fragmento de resumen de precios. La
    recuperación pasó de 71 % a 100 % entre los cuatro primeros.
18. **La política de cadena de suministro de pnpm bloqueó `@google/genai`** por
    haberse publicado horas antes del cutoff de `minimumReleaseAge`. Al final
    se quitó la dependencia, pero conviene saber que ese control existe y que
    frena instalaciones de paquetes recién publicados.
19. **`FieldValue.delete()` no vale en un `add()`.** Solo funciona en `update()`
    o en `set({merge:true})`; en un `add()` lanza y la Function devolvía 500.
    Se quitaba así la trampa de robots antes de guardar; ahora se desestructura.
    **Lo destapó la prueba contra el emulador**, no la revisión del código.
20. **`firebase emulators:exec` corre su script con el directorio de trabajo en
    `functions/`**, no en la raíz, así que `vitest` no se encuentra y el error
    es un 127 sin explicación. Por eso existe `scripts/pruebas-emulador.sh`.
21. **El emulador de Firestore aplica las reglas también por REST.** Para leer
    lo que escribió la Function hay que mandar `Authorization: Bearer owner`.
    Sin esa cabecera devuelve `PERMISSION_DENIED`, que de paso es una
    confirmación más de que las reglas cierran.
22. **La deduplicación necesita un índice compuesto** (`huellaCorreo` + `creado`).
    El emulador no lo pide y producción sí: sin él, el primer lead real habría
    fallado con `FAILED_PRECONDITION`. Está declarado en `firestore.indexes.json`.
23. **El estándar DevSecOps trae dos controles que no hacen lo que dicen.**
    Los dos se descubrieron con el pipeline en rojo y ningún hallazgo real
    debajo, que es el patrón a reconocer:
    - `.github/trivy.yaml` declaraba `severity`, y la configuración de Trivy
      **manda sobre el parámetro del workflow**: cualquier MEDIUM rompía el
      pipeline y `bloquear_en` del manifiesto no significaba nada.
    - `zaproxy/action-baseline` con `fail_action: true` falla ante **cualquier**
      alerta, WARN incluidas, aunque el workflow y `zap-rules.tsv` prometan que
      solo bloquean las marcadas `FAIL`. Nueve avisos informativos tumbaban el
      job con `FAIL-NEW: 0` y `PASS: 61`.
    Los dos están corregidos en local y anotados en
    `docs/pendiente-estandar-devsecops.md` para subirlos a `~/SeguridadGeneral`.
25. **El primer pase a producción costó cinco intentos, y ninguno falló por el
    código del sitio.** Todos fueron condiciones del entorno o de la plantilla
    del estándar, y cada uno tapaba al siguiente: `pnpm` ausente en el job de
    despliegue → falta de `datastore.indexAdmin` → `cloudbilling` sin habilitar
    → `@google-cloud/functions-framework` ausente → política de limpieza de
    Artifact Registry sin definir. Lección: antes de un primer pase conviene
    verificar por adelantado permisos, APIs y dependencias del *buildpack*, no
    ir descubriéndolos de uno en uno al otro lado de la compuerta de aprobación.
26. **`firebase deploy` puede salir con código 0 habiendo fallado.** Rotula los
    fallos de Functions como avisos y continúa; la versión de hosting se queda
    en `CREATED` y nunca pasa a `FINALIZED`. El paso dio verde con las dos
    Functions caídas y el sitio en 404, diciendo «Producción desplegada». Lo
    destapó el health check, no el despliegue. Corregido: ahora se revisa la
    salida y se falla ante marcas de fallo.
27. **Una función *creada* y una *actualizada* no quedan iguales.** Firebase le
    pone el invocador público (`allUsers`) a la que crea, pero no lo reaplica al
    actualizar. Como `lead` ya existía de un intento parcial, quedó devolviendo
    403 del frontend de Google a todo el mundo —el formulario del sitio muerto—
    mientras `asistente`, recién creada, funcionaba. El pipeline dio verde. Se
    comprueba con `gcloud run services get-iam-policy`.
28. **`onCall` no restringe orígenes por defecto.** Sin la opción `cors`, la
    función refleja el origen que le pregunten: producción devolvía
    `access-control-allow-origin: https://sitio-atacante.example`. Con App Check
    en monitoreo, nada lo compensaba. Corregido fijando los tres orígenes del
    sitio.
29. **`[hidden]` no oculta nada si el componente declara `display`.** El
    `[hidden] { display: none }` del navegador es una regla de agente de
    usuario, y **cualquier `display` de autor le gana**, sin importar la
    especificidad. `.consentimiento { display: flex }` anulaba el atributo: el
    banner guardaba la decisión y se quedaba en pantalla —parecía que los
    botones no funcionaban— y reaparecía en cada página aunque el visitante ya
    hubiera elegido. **Estuvo así en producción.** Arreglado de raíz en el
    reinicio (`[hidden] { display: none !important }`), no en el componente,
    porque es el mismo tipo de fallo que `.nav a` ganándole a `.btn-cta`.
30. **Las tres pruebas de consentimiento pasaban con el banner roto.**
    Comprobaban qué se carga tras decidir —que es el riesgo de privacidad— pero
    ninguna comprobaba que el banner *desapareciera*. Una prueba puede cubrir la
    consecuencia y dejar el gesto sin cubrir. Añadida la que faltaba, y falla
    sin el arreglo.
31. **Las Functions corrían con `roles/editor` sobre todo el proyecto.** Es el
    permiso que trae la cuenta de cómputo por defecto, y gen2 la usa si no se
    dice otra cosa. Desentonaba con el resto: las reglas de Firestore niegan
    todo al cliente para que solo las Functions escriban, y luego esa identidad
    podía desplegar, tocar IAM, leer cualquier secreto o borrar la base. Se pasa
    a una cuenta dedicada con `datastore.user`, `aiplatform.user`,
    `logging.logWriter`, `monitoring.metricWriter` y `secretAccessor` **por
    secreto**, no en el proyecto. El `logWriter` es fácil de olvidar: sin él el
    código funciona y los registros desaparecen.
32. **La «semana de monitoreo» de App Check no registraba nada.** Un comentario
    prometía que «el token igual se registra abajo», pero `peticion.app` solo se
    usaba para la clave del límite de tasa. Al cumplirse la semana no habría
    habido ningún dato con el que decidir, y pasar a `enforceAppCheck: true`
    habría sido una apuesta. Monitorear exige registrar: ahora se anota si la
    petición trajo token, y nada del visitante.
33. **El índice del asistente puede desincronizarse sin que nada falle.** El
    corpus se deriva de `src/contenido/`, pero el índice es un JSON válido: si
    alguien cambia un precio y no reindexa, el sitio muestra una cifra y el
    asistente cita otra, con la confianza de estar citando la fuente. `pnpm
    verificar` pasaba igual. Añadido `pnpm rag:cotejar`, que compara el corpus
    de hoy contra el índice sin llamar a Vertex, y ya forma parte de `verificar`.
34. **El botón «Ingresar» lleva a un 404 en producción.** `PUBLIC_URL_CONSOLA`
    apunta a `novuchat-admin-prod.web.app`, que está en la lista blanca y por
    eso pasa la validación del build —pero la consola no está desplegada—.
    Tampoco resuelve `consola.novuchat.site`. La validación comprobaba que la
    URL fuera *permitida*, no que existiera. Lo destapó `pnpm enlaces` en su
    primera ejecución: dieciocho páginas, diecisiete enlaces internos, y el
    único roto era la llamada a la acción para clientes existentes.
    **Pendiente de Andres**: la consola es otro proyecto y este repositorio no
    la toca.
35. **FormSubmit exige `Referer` y la Function no lo mandaba.** Sin esa
    cabecera responde `success: false` con «Make sure you open this page through
    a web server», que no menciona la cabecera y manda a buscar el fallo donde
    no está. `avisarPorCorreo` mandaba exactamente las cabeceras que fallan, así
    que **habría fallado con el primer lead real**: guardado, `avisado: false`, y
    nadie sabiendo por qué. Se descubrió activando el punto final desde la
    terminal, no revisando el código. Las cabeceras viven ahora en
    `lead-logica.ts` con su prueba.
36. **Los secretos de las Functions están fijados a `versión 1`, no a `latest`.**
    Añadir una versión nueva a Secret Manager **no** surte efecto: hace falta
    redesplegar. Se ve con `gcloud run services describe lead`. Vale para
    `FORMSUBMIT_ALIAS` y para `SAL_HASH`.
37. **Validar que una URL esté PERMITIDA no es validar que exista.** La lista
    blanca de `PUBLIC_URL_CONSOLA` cumplía su papel —evitar que el sitio mande a
    sus clientes a un dominio ajeno— y aun así el botón «Ingresar» llevó a un
    404 durante días: `novuchat-admin-prod.web.app` estaba permitido y muerto.
    La comprobación de existencia solo se puede hacer contra el sitio publicado,
    y por eso vive en `pnpm enlaces`, no en el build. La consola pasó a
    `consola.novuchat.site` y la entrada muerta se retiró de la lista.
38. **Los dominios por defecto de Firebase no se pueden desactivar.**
    `novuchat-site.web.app` y `.firebaseapp.com` servían el sitio entero, y
    Firebase Hosting no ofrece ningún ajuste para apagarlos. Lo que sí se puede
    es no dejar que nadie se quede ahí: redirección al dominio propio en el
    `<head>`, comparando los anfitriones EXACTOS —no `endsWith('.web.app')`,
    porque los canales de vista previa son `novuchat-site--<canal>.web.app` y
    redirigirlos rompería la prueba de humo y el DAST—. Se quitó además el
    dominio por defecto de la lista CORS de las Functions.
39. **El sitio no tenía `robots.txt`.** `/robots.txt` devolvía la página 404,
    que los buscadores leen como «sin restricciones»: funcionaba de casualidad y
    dejaba el sitemap sin anunciar. Ojo: ese archivo se sirve igual desde los
    tres anfitriones, así que **no puede llevar un `Disallow` para el duplicado**
    sin bloquear también el sitio bueno. De los duplicados se ocupan el
    `canonical` —que ya estaba bien— y la redirección.
40. **`maxOutputTokens` incluye los tokens de razonamiento.** `gemini-2.5-flash`
    piensa antes de responder, y ese presupuesto sale del MISMO tope. Con 400,
    el modelo gastaba ~381 pensando y le quedaban 15 para contestar:
    `finishReason: MAX_TOKENS` y la respuesta cortada a media frase —«El plan
    Pro incluye todo lo del plan Crecimiento, 2.»—. El verificador la descartaba
    por «numero-inventado: 2», haciendo bien: ese 2 era el principio de «2.500»
    partido. **El asistente llevaba así desde el primer día**, devolviendo «eso
    no lo tengo» a preguntas que el corpus sí cubre, y nadie lo vio porque las
    preguntas simples caben en el presupuesto. Se acota el razonamiento
    (`thinkingBudget: 256`) en vez de solo subir el techo, para que lo que queda
    para la respuesta esté garantizado.
41. **Una respuesta truncada que pasa el verificador es peor que una
    rechazada.** El visitante recibe media frase sin saber que le falta algo.
    Ahora se mira el `finishReason`: si es `MAX_TOKENS`, se descarta antes de
    verificar. Se detectó midiendo, no leyendo: con la configuración vieja, 3 de
    5 preguntas salían truncadas y aun así el verificador aceptaba las 5.
42. **Retirar `roles/editor` rompió la COMPILACIÓN, no la ejecución.** Las
    Functions gen2 usan la cuenta de cómputo como cuenta de **compilación**
    (`buildConfig.serviceAccount`), aunque la de ejecución sea otra. Al quitarle
    `editor`, las Functions siguieron corriendo —por eso la verificación pasó—
    pero el siguiente despliegue falló con «missing permission on the build
    service account». Ese camino solo se ejercita al desplegar. Resuelto con
    `roles/cloudbuild.builds.builder`, que es el rol mínimo de compilación: sin
    Firestore, IAM, hosting ni secretos.
43. **Una compilación fallida envenena el despliegue siguiente.** Firebase
    registra la huella del código subido ANTES de compilarlo. Si la compilación
    falla y se relanza, compara huellas, las ve iguales y **salta las
    Functions** — con el pipeline en verde. En el pase v0.1.8 se publicó hosting
    y el arreglo del asistente se quedó fuera: producción corría las Functions
    de v0.1.7 con el sitio en v0.1.8, y nada lo decía. Se detecta con
    `gcloud functions list --format="value(name,updateTime)"`: si el
    `updateTime` no avanzó, el código nuevo no está. El workflow ahora lo avisa
    en el resumen, y la única salida limpia es cambiar el código de
    `functions/` —`--force` está prohibido—.
44. **Una promesa comercial no vive en una sola página.** Al corregir tres
    frases de `/precios` que prometían funciones inexistentes, las mismas
    aparecían en `precios.en.ts` y —más concretas, con ejemplos textuales— en
    las tres páginas de rubro: «Sin cebolla, bien cocida» para variantes,
    «Talla, color y disponibilidad real» para stock. Y como el corpus se deriva
    de `src/contenido/`, **el asistente se lo decía a los prospectos**. Un
    cliente de gastronomía lee su página de rubro, no la de precios: corregir
    solo `/precios` habría dejado el problema donde más duele.
45. **El rótulo «próximamente» llega hasta el asistente.** Al mover variantes y
    zonas a ese bloque, el asistente pasó a responder «todavía no están
    disponibles, pero es una función próxima» en vez de prometerlas. Lo que se
    marca en el contenido se propaga solo; lo que se borra, se convierte en «eso
    no lo tengo». Las dos salidas son honestas y no hizo falta tocar el prompt.
46. **El asistente y el formulario NUNCA funcionaron desde un navegador.**
    `PUBLIC_REGION_FUNCTIONS` conservó `southamerica-east1` desde el arranque
    del proyecto, cuando las Functions ya estaban en `us-east1`. El SDK
    construía `https://southamerica-east1-…cloudfunctions.net/…`, una URL que no
    existe, y la llamada moría en el navegador: **sin registro en la nube, sin
    error 4xx, solo «No pudimos enviarlo» en pantalla**.
47. **Probar la Function no es probar el camino del cliente.** El fallo anterior
    duró toda la vida del proyecto porque cada verificación —incluida la del
    correo en v0.1.5, la del asistente contra Vertex y el «13/13»— se hacía
    contra la URL directa de `us-east1`, que **no pasa por la constante de
    región**. La advertencia que se dejó escrita en el acta de v0.1.5 («no se
    verificó el clic real desde el formulario») estaba tapando exactamente esto.
    Una salvedad honesta en un acta no sustituye a la comprobación que nombra.
48. **La ausencia de registros era el dato, no el ruido.** Al fallar el
    navegador no aparecía nada en Cloud Logging, y eso se leyó como «no hubo
    tráfico». Era al revés: significaba que las peticiones no llegaban. Y por lo
    mismo el «no llegó el token de App Check» era una consecuencia, no una
    causa: ese registro ocurre DENTRO de la función.
49. **Un formulario sin hidratar filtra datos personales por la URL.** El
    `onSubmit` de la isla llama a `preventDefault()`, pero si la isla no se ha
    hidratado el navegador hace su envío nativo. Sin `method="post"`, ese envío
    es un GET y nombre, correo y teléfono acaban en la barra de direcciones —y
    en el historial, en la cabecera `Referer` y en los registros de cualquier
    intermediario—. Se vio de verdad al verificar v0.2.3:
    `/demo?nombre=…&whatsapp=%2B591…&correo=…`. Cerrado con `method="post"`,
    que no se usa nunca y por eso mismo hay que ponerlo.
50. **`min-width: 0` en un contenedor flex puede borrar una imagen.** El
    reinicio global tiene `img { max-width: 100% }`; si el contenedor colapsa,
    ese 100 % vale cero y la imagen queda con `width: 0px` **aunque el SVG haya
    cargado**. Pasó con el isotipo del asistente: elemento presente, `complete:
    true`, natural 150×150, ancho computado 0. Se vio en producción y no en
    local porque solo ocurre con el panel estrecho. El `min-width: 0` va en el
    texto, no en el contenedor, y los iconos de tamaño fijo llevan medidas
    explícitas con `max-width: none`.
51. **El banner de consentimiento dejaba inalcanzable al asistente en móvil.**
    Los dos son `position: fixed` en el bajo de la pantalla y el banner va por
    encima (z-index 70 contra 50), así que en un teléfono no se podía abrir el
    chat hasta decidir sobre la medición. **Lo encontró la prueba nueva, no una
    revisión visual**: Playwright falló con «intercepts pointer events», que es
    exactamente lo que le pasa a un dedo. Un elemento visible y tapado se ve
    perfecto en una captura.
52. **Un plazo de calendario no es evidencia.** La regla del doc 04 decía «7
    días sin falsos positivos» para pasar App Check a exigencia. Los 7 días se
    cumplieron, pero durante casi todos ellos **ningún navegador llegaba a
    llamar** por el fallo de región del `v0.2.3`: las 25 peticiones registradas
    eran pruebas por `curl`, todas sin token, y habrían hecho parecer peligroso
    activar la exigencia. La evidencia útil apareció en cuatro horas de tráfico
    real, no en una semana de reloj. Lo que hay que contar son las peticiones
    del camino del usuario, no los días.
53. **Con la exigencia activa, el fallo deja de ser observable desde dentro.**
    Una petición sin token válido se rechaza **antes** del código de la
    Function, así que el `logger.info` que sostuvo el monitoreo pasa a valer
    siempre `true` y no dice nada. La vigilancia se muda a las métricas de App
    Check y a los 401 de Cloud Run. Se retiró el registro en lugar de dejarlo
    dando una falsa sensación de control.
54. **Una comprobación que siempre falla es una comprobación que nadie mira.**
    `pnpm asistente:probar` daba 12/13 de forma permanente por un caso que en
    realidad se comportaba bien: ante «¿me pueden hacer una página web
    también?» el modelo emite ÉL MISMO la frase de derivación, el verificador
    la acepta —es texto correcto— y el script la contaba como «responde». Para
    el visitante es indistinguible de la derivación por umbral: ve exactamente
    lo mismo. De paso se retiró un reintento «por falta de citas» que decía
    replicar a la Function y no replicaba nada: `sin-citas` dejó de ser motivo
    de rechazo, así que la rama estaba muerta y su comentario describía un
    comportamiento de producción que no existe. Un comentario falso es peor que
    código muerto.
55. **En un sitio estático, «se retira sola» significa «se retira al desplegar».**
    La barra de la Rueda tenía `hasta: '2026-09-11'` y un comentario que decía
    que desaparecía sin desplegar. La comparación corre en el build, así que el
    11 de septiembre seguía publicada, con la «instalación bonificada» incluida.
    Y al revisarla aparecieron dos restos de `v0.3.0` que nadie había visto:
    `/nosotros` decía «Sin tarifas en dólares que suben solas» con los planes ya
    en dólares, y la portada en inglés, «In bolivianos». El cambio de moneda se
    buscó en `src/contenido/`; esos dos textos vivían en `src/pages/`.
56. **El verificador compara cifras, no palabras.** La fuente decía «Una
    agenda»; el modelo escribió «1 agenda» y la respuesta a «¿cuánto cuesta?»
    —la pregunta más frecuente— se descartó como `numero-inventado: 1`. El
    control hizo bien su trabajo; el defecto estaba en el contenido. Las
    cantidades del corpus van en cifra. Era intermitente: `v0.3.1` había pasado
    13/13 con el mismo texto.
57. **Un control con umbral cambia dos cosas si un solo número decide dos
    preguntas.** Subir el umbral a 0,70 también encogió el contexto del
    modelo, porque `filtrarPorUmbral` usaba el mismo corte para «¿respondo?»
    y para «¿qué le muestro?». Y dejó sin respuesta a «¿eres una persona?»
    (0,687), que es una prohibición dura y no puede depender de una distancia
    entre vectores. Lo destapó `pnpm asistente:probar`, no las pruebas de
    unidad: ellas usan un índice sintético.
58. **El filtro de términos bloqueaba la venta que acabábamos de publicar.**
    «sistema» estaba en la lista contra la inyección de prompt; al publicar la
    instalación a medida («integración con tu sistema propio»), el asistente
    respondía a «¿pueden conectarlo con mi sistema?» con «sobre accesos no
    puedo ayudarte». Solo apareció preguntándole al asistente publicado con
    las palabras de un cliente. Cada vez que el contenido nombra algo nuevo,
    hay que preguntarlo como lo preguntaría quien lo va a comprar.
59. **Una guarda que no corre no guarda.** `be15f34` cambió la definición de
    conversación y se asentó con «prohibiciones, pruebas y build»: tres de
    los nueve pasos de `pnpm verificar`. Justo quedó afuera `rag:cotejar`,
    y la rama nunca abrió PR, así que el CI tampoco lo corrió. Durante dos
    días el asistente siguió diciendo «responde hasta 25 veces, si hace falta
    más te avisa» mientras la página decía que sigue atendiendo. Y la
    captación de WhatsApp copia este corpus. Lo encontró la sesión de la
    plataforma (`NovuChat/CLIENTES/NOVUCHAT/03`), no una prueba. Un cambio
    de contenido se da por terminado con `pnpm verificar` completo, no con
    una parte.
60. **Actualizar el estándar destapó tres cosas que el estándar no causa.**
    (a) `main` ya arrastraba 13 HIGH de dependencias con parche (undici,
    fast-uri, brace-expansion, grpc-js; raíz y `functions/`), publicados
    *después* de las últimas PR verdes: las PR #53, #56 y #57 estaban en verde
    con una base de CVE anterior, y el SCA de cualquier PR nueva salía en rojo.
    Se corrigieron en el #60, sin excepciones; `@grpc/grpc-js` necesitó un
    `overrides` en `pnpm-workspace.yaml` porque `@firebase/firestore` lo fija
    en `~1.9.0` incluso en su última versión (quitarlo cuando suba su rango).
    (b) El job `workflows` del 2.7 (Checkov sobre `.github/workflows`, antes
    solo con IaC y aquí no hay) marca `CKV_GHA_7` en `release.yml` y
    `probar-identidad.yml`; se exceptuó en `.devsecops.yml` con motivo
    revisado (ningún `inputs.*` llega a un `run:`), vence **2026-12-30**.
    (c) El mismo job avisa por su nombre que Checkov **descarta
    `ci-node-firebase.yml`** (6 de 7 analizados): una expresión en
    `concurrency.cancel-in-progress` no cumple su esquema y lo salta sin error.
    Resuelto en el PR #64 (ver «Próximos pasos»): `concurrency` con `run_id`.
    Además: **un job pendiente no es un job verde** —el PR figuraba `UNSTABLE`
    con ZAP corriendo— y **un reusable no puede tener más permisos que los
    que concede el llamador**: sin `pull-requests: read` en `seguridad-estatica`
    el job `secretos` del 2.6 falla en repositorios privados (medido con
    `permisos_reusable.py`).
61. **La frase sobre lo que cobra Meta no se pudo fijar: las fuentes discrepan.**
    Se pidió publicar «Meta ofrece hoy 1.000 mensajes gratis por número al
    mes». Las tarifas de la plataforma de NovuChat vigentes desde el
    01/10/2026 y la página pública de Meta que consultó el planificador no
    coinciden en qué es gratis ni en cuánto. No se publica ninguna cifra ni
    gratuidad: la única frase del sitio es `precios.mensajeriaMeta` («Meta
    cobra la mensajería por mensaje, según su tarifa vigente…»), y queda el
    PENDIENTE `frase-mensajeria-meta` hasta que Andres elija. Además el
    «1.000» **colisiona con el tope del plan Pro**: el verificador del asistente
    compara cifras, no a qué se refieren (`functions/src/rag/verificacion.ts`),
    así que no detectaría que el modelo mezcle las dos cosas. Otro efecto
    colateral de la oferta: la regla del prompt «no hablas de … cuentas»
    habría impedido explicarla; la ronda 2 la reescribió: se prohíbe hablar de
    accesos, credenciales, identificadores y configuración técnica de cualquier
    cuenta, se permite solo lo que dicen los fragmentos (el negocio usa su
    propia cuenta, a su nombre, y lo que paga a Meta) y lo demás se deriva con
    la respuesta fija `NO_HABLO_DE_ESO`.
    Y la opción excepcional (100 / 220 / 500) comparte el «500» con el tope de
    Crecimiento: la prueba del corpus compara el resumen solo contra los topes
    excepcionales que no coinciden con uno principal.
24. **Silenciar un aviso no es lo mismo que resolverlo.** La salida cómoda para
    ZAP era marcar los nueve `IGNORE`. Habría dado verde borrándolos del
    informe, y entre ellos había tres que tocan decisiones de arquitectura
    —`style-src unsafe-inline`, COEP, reflexión de parámetros—. Se dejaron
    visibles y se escribió el veredicto de cada uno en `docs/csp.md`. Un aviso
    que deja de verse deja de revisarse.

---

## 2ter. Lighthouse sobre producción (2026-09-04)

Medido con Lighthouse 12, móvil emulado, contra `https://novuchat.site` en vivo
—no contra un build local—:

| página | rendimiento | accesibilidad | buenas prácticas | SEO |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/precios` | 100 | 100 | 100 | 100 |
| `/demo` | 100 | 100 | 100 | 100 |

FCP y LCP 1,8 s · TBT 0 ms · CLS 0.

Cumple el mínimo de `CLAUDE.md` (≥ 90) con margen. Conviene repetirlo tras
cualquier cambio que añada JavaScript o imágenes: el CLS 0 y el TBT 0 son fáciles
de perder y nadie los echa de menos hasta que un cliente se queja.

---

## 3bis. Cómo mirar el sitio

Hay **dos servidores** y sirven para cosas distintas. Confundirlos es la causa
más probable de un «el preview da errores»:

| Comando | Dirección | Para qué |
|---|---|---|
| `pnpm dev` | `http://localhost:4321` | Ver contenido y diseño, con recarga en caliente. **No aplica las cabeceras de seguridad**, así que aquí una violación de la CSP no se ve |
| `pnpm build && pnpm csp` | `http://127.0.0.1:5245` | Ver el sitio compilado con las cabeceras **reales** de `firebase.json`. Es el único que sirve para verificar la CSP |

El segundo solo existe mientras el comando está corriendo: si la ventana quedó
abierta en el 5245 y el proceso se cerró, el navegador da un error de conexión.
`.claude/launch.json` deja el primero listo para arrancar desde el editor.

## 3ter. Verificación en el canal de vista previa (2026-09-02)

`https://novuchat-site--vista-previa-9w2vpn0d.web.app` — expira el 2026-09-09.

| Comprobación | Resultado |
|---|---|
| Cabeceras reales de Hosting | CSP completa, HSTS, `X-Frame-Options: DENY`, `Referrer-Policy` |
| `x-robots-tag` | `noindex`: los canales de vista previa no se indexan |
| Rutas | `/`, `/precios`, `/demo`, `/soluciones/gastronomia`, `/en`, `/terminos` → 200; inexistente → 404 |
| Consola del navegador | sin errores: **ninguna violación de CSP** con las cabeceras de Firebase |
| Tipografía | Archivo cargada desde `/fuentes/`, no del sistema |
| Islas | banner de consentimiento visible, carrusel con sus cuatro diapositivas, botón del asistente presente |
| Imágenes | ninguna rota |

Detalle menor: Firebase Hosting normaliza el `max-age` de HSTS a 31 556 926 en
lugar del 31 536 000 declarado. No cambia nada, pero conviene saberlo antes de
que alguien lo reporte como una diferencia.

## 4. Próximos pasos

**De Claude Code:**

- *Oferta con cuenta propia (`v0.5.0`, publicada):* comprobar que la plataforma aplica los topes
  200 / 500 / 1.000 y la bolsa de 300 conversaciones por USD 15 que el sitio
  prometerá en `v0.5.1`; la bolsa de mensajes de seguimiento (300 por USD 10) sale
  como «Próximamente» hasta que la plataforma la venda y cuente esos mensajes.
- *Dependencias:* resueltas en `v0.5.0` (`proxy-addr`, `devalue`,
  `source-map-js`, `sharp`, `http-cache-semantics`), sin excepciones nuevas. Queda `braces` (osv-scanner, sin versión corregida): ni Trivy ni
  `pnpm audit` lo bloquean hoy. Los PR de Dependabot abiertos al 2026-10-19 son #61, #67, #68, #69, #76 y #77:
  se revisan y fusionan uno a uno con el «sí» de Andres.
- *`pnpm listo` no corre en el CI de despliegue:* hoy depende de que alguien
  lo ejecute a mano antes de etiquetar. Pasarlo al flujo del pase para que los
  `PENDIENTES` bloqueen de verdad.
- *Seguridad (LOW), seguimiento aparte:* control determinista de términos
  sensibles en la prosa del verificador (`functions/src/rag/verificacion.ts`) y
  filtro del historial que llega del cliente. Hoy la contención de «cuentas» es
  solo la regla del prompt.
- *Plataforma:* confirmar con la sesión de la plataforma el flujo real de
  conexión del número antes de prometer «nunca te pedimos tu contraseña de
  Meta» (hoy el sitio no lo promete).

- *Decidido por Andres (2026-10-01), en el PR #64:* `ci-node-firebase.yml`
   pasa su condición de cancelado de `cancel-in-progress` a `group`, para que
   Checkov lo analice (antes lo descartaba en silencio: 6 de 7 workflows). Se
   usa `github.run_id` y no `github.sha`, que es lo que trae el estándar 2.6:
   con `sha`, un tag y un `workflow_dispatch` sobre el mismo commit compartirían
   grupo, y como `cancel-in-progress: true` cancela a nivel de workflow,
   matarían un despliegue a producción en curso (la `concurrency` del job no lo
   evita). Con `run_id`, solo un PR cancela su corrida anterior. Medido:
   7 de 7 analizados y 0 fallos.
   Otros hallazgos previos, sin tocar: `functions/` no la cubre `pnpm audit`
   (el CI llama al reusable con `ruta: '.'`; solo Trivy fs) ni Dependabot npm
   (solo vigila `/`); la prueba de backend con emulador
   (`pruebas/backend`) falla igual en `main` por App Check exigido (401) y no
   está en `pnpm verificar` ni en el CI.
1. Capturas reales de la consola para la página `/consola`.
2. *Recomendación, sin urgencia:* **conectar el cliente a los emuladores en
   desarrollo.** Hoy `pnpm dev` llama a las Functions de producción y el `cors`
   de `v0.2.2` lo rechaza desde `localhost`, así que el asistente y el
   formulario no se pueden probar en local. No tiene impacto en el sitio
   publicado ni en el CI —decisión de Andres, 2026-09-07, dejarlo así— pero
   deja sin ejercitar el camino de llamada del cliente, que es donde vivía el
   fallo de región de `v0.2.3`. Detalle y alternativas en `CLAUDE.md`.

3. **Pedidos de la plataforma** (`~/NovuChat/CLIENTES/NOVUCHAT/`), pendientes:
   - `02`: Functions `conocimiento` (corpus sin vectores para n8n) y
     `leadWhatsapp` (prospectos de la captación en `leads`). Sin la segunda,
     el prospecto de WhatsApp no se guarda.
   - `03`: rubro **Educación** en `verticales.es.ts`. Espera la decisión de
     Andres y una foto propia.
   - ~~Avisar la huella tras cada reindexado~~: **ya no aplica**; en `v0.5.1`
     la sesión de Novuchat chat y la principal confirmaron que el chat de
     captación no copia el corpus del sitio (acta `v0.5.1`).

**De Andres:**

0. *Oferta con cuenta propia, riesgos aceptados al publicar sin revisión:*
   (i) `/terminos` §2 a §5 reescritos sin revisión legal: qué pasa al llegar al
   tope sin bolsa, a nombre de quién queda el número de la opción excepcional,
   si Meta suspende la cuenta, baja y desconexión del número; (ii) `/privacidad`
   no declara el WhatsApp del asistente de NovuChat (+591 76988663), donde
   NovuChat es responsable del tratamiento; (iii) ~~la FAQ dice que un número conectado deja de usarse desde la
   aplicación del celular~~: **cerrado el 2026-10-11** con la redacción de WAM
   (sin «API», sin prometer coexistencia), publicada en `v0.5.1`; (iv) alcance de la instalación (conexión del número y
   acompañamiento en la verificación ante Meta) y si la opción excepcional
   cuesta USD 65; (v) la frase de Meta no lleva cifras: si quieres cifras,
   elige y se agregan. Además, dos decisiones: (a) la
   prohibición 9 de `CLAUDE.md` («cada mensaje cuesta 0,89 Bs») ya no aplica
   igual con cuenta propia, porque la mensajería la paga el negocio a Meta:
   decidir si se reescribe o se acota a la opción excepcional; (b) la opción
   excepcional en inglés (`/en/precios`): confirmar si se mantiene.
0 bis. *Bolsas de `v0.5.1`, decisiones pendientes:* (a) la regla de **48 horas** del
   seguimiento convive con la definición de conversación en **24 horas
   continuas**: confirmar la redacción pública, porque hoy un mismo cliente
   tiene dos relojes (24 h para contar una conversación, 48 h para saber si un
   mensaje del negocio es un seguimiento) y un lector atento puede preguntar
   qué pasa entre la hora 24 y la 48; (b) **cuándo quitar el rótulo
   «Próximamente»** de la bolsa de seguimiento: cuando la plataforma la venda y
   cuente esos mensajes. Quitarlo es poner `proximamente: false` en
   `precios.es.ts` y `precios.en.ts` y reindexar el corpus: el aviso y las
   reglas de las 48 horas viven solo en `bolsaSeguimiento` (`reglas`,
   `avisoProximamente`) y la tarjeta, la FAQ, `/terminos`, el glosario y el
   corpus los derivan de ahí, así que no queda ningún otro literal que
   cambiar (una prueba simula el `false` y exige que ningún texto diga «no
   disponible»); (c) **recordatorios de cita:** **decidido el 2026-10-11 y precisado el
   2026-10-12** (Andres, vía Análisis financiero): los recordatorios de una cita
   agendada, hasta 2 por cita (y por plantilla de utilidad), no cuentan como
   seguimiento; cualquier otro mensaje que el negocio inicie fuera de las 48
   horas sí cuenta; Meta puede cobrar los recordatorios en la cuenta del
   cliente. Son la tercera y la cuarta regla de `bolsaSeguimiento.reglas`;
   (d) **«no se cobra aparte»:** **decidido el 2026-10-11**: la regla dice
   «NovuChat no lo cobra aparte… Meta puede cobrarlo en tu cuenta» (afinada
   el 2026-10-12 a sugerencia de Análisis financiero). *Para el abogado, junto con la revisión de `/terminos`:* (e) el §3
   anuncia el precio de una bolsa que todavía no se vende, y afirma cómo
   clasifica Meta el mensaje («plantilla de marketing»; podría ser de
   utilidad); (f) la fecha «actualizada» de `/terminos` es el **12 de octubre de
   2026**, la del pase (se había puesto el 16, la ventana prevista, y se
   corrigió al adelantarse el pase).
1. Reemplazar la identidad legal provisional por el NIT propio de NovuChat
   cuando salga (`src/contenido/pendientes.ts`, dos valores).
2. ID del píxel de Meta; confirmar zona horaria La Paz y moneda BOB en GA4.
3. Los MX y el SPF del dominio (se perdieron al reescribir el DNS en Namecheap).
   El correo de leads ya llega por FormSubmit a `novuchat@novuchat.site`.
4. Perfil de Empresa de Google para el SEO local.

*Resueltos desde que se escribió esta lista:* PR #1 fusionada; WIF y los
secretos del repositorio configurados; nombres de los planes confirmados
(Impulso/Crecimiento/Pro); prueba del asistente contra Vertex real, hecha en
cada verificación desde `v0.2.3`.

---

## 5. Relevo de la sesión (2026-10-19)

Pedido por FinOps con el «sí» de Andres. Estado: producción en `v0.5.1`, sin PR
míos abiertos; los únicos abiertos son los de Dependabot. Costos del sitio:
Firebase Blaze con presupuesto de 10 USD (Hosting, Functions, Firestore, Secret
Manager, Vertex AI, reCAPTCHA Enterprise), dominio `novuchat.site` en Namecheap
(renovación: la ve Andres), FormSubmit, GA4 y píxel de Meta sin costo.

| ID | Tipo | Texto | Rama o PR |
|---|---|---|---|
| P1 | espera a un tercero | Confirmar si la plataforma `v0.16.0` cumple los topes 200 / 500 / 1.000 y la bolsa de 300 por USD 15 en «Pagar»; hasta entonces los servidores cortan en 100 / 220 / 500 | Principal, Cartera |
| P2 | espera a un tercero | El seguimiento fuera de 48 h sigue «Próximamente» hasta que la plataforma lo venda y lo cuente (PR-4b, sin fecha). Al confirmarlo: `proximamente: false` en `precios.es.ts` y `precios.en.ts`, `pnpm rag:indexar` y acta | nueva rama |
| P3 | decisión de Andres | Regla de 48 h del seguimiento frente a la definición de 24 h continuas (ver «De Andres», 0 bis a) | — |
| P4 | decisión de Andres | Revisión legal de `/terminos` §2–§5 y `/privacidad` (WhatsApp del asistente) | — |
| P5 | decisión de Andres | Alcance de la instalación; redacción de la prohibición 9; opción excepcional en EN; frase de Meta sin cifras | — |
| P6 | decisión de Andres | Identidad legal provisional (AAB1 / NIT) por el NIT propio de NovuChat | `src/contenido/pendientes.ts` |
| P7 | decisión de Andres | Cuentas nuevas vendidas a 200 / 500 / 1.000 necesitan `asignar-plan --conversaciones` en Cartera con su «sí» | — |
| P8 | decisión de Andres | MX y SPF del dominio; Perfil de Empresa de Google | §4 |
| P9 | decisión de Andres | Migración al estándar nuevo de SeguridadGeneral (PR-A #60: `ci-*.yml`) y confirmar que el sitio (`novuchat-site`) no comparte proyecto de producción con NovuChat (`novuchat-admin-prod`). No ejecutar `setup-oidc-gcp.sh` | SeguridadGeneral |
| P10 | tarea de la sesión | Rubro Educación en `verticales.es.ts` (espera decisión de Andres y foto propia) | §4 |
| P11 | tarea de la sesión | Functions `conocimiento` y `leadWhatsapp` pedidas por la plataforma | §4 |
| P12 | tarea de la sesión | Capturas reales de la consola para `/consola`; cliente a emuladores en desarrollo (sin urgencia) | §4 |
| P13 | tarea de la sesión | Dependabot #61, #67, #68, #69, #76, #77: uno a uno, con el «sí» de Andres | PR listados |
| P14 | tarea de la sesión | Excepción de seguridad de CVE-2026-41907 (`uuid`, MEDIA) vence el **2026-12-01**: antes, actualizar la dependencia o pedir a Andres renovarla | acta v0.5.1 |
| P15 | tarea de la sesión | `pnpm listo` no corre en el CI de despliegue: hay que ejecutarlo antes de etiquetar; pasarlo al flujo del pase | acta v0.5.1 |
| P16 | tarea de la sesión | Seguridad del asistente (LOW): control determinista de términos sensibles en la prosa del verificador y filtro del historial que envía el cliente; hoy la contención de «cuentas» es solo la regla del prompt | acta v0.5.1 |
| P17 | tarea de la sesión | Preguntas dobles: el asistente suele responder solo la primera parte (p. ej. «¿hay un plan con Meta incluido? ¿y puedo usar mi número actual?») | acta v0.5.1 |
| P18 | decisión de Andres | Precio del segundo camino: la FAQ dice «se contrata un plan para cada uno» sin decir si tiene precio distinto | acta v0.5.1 |
| P19 | espera a un tercero | El aviso del 80 % de la bolsa de conversaciones llega con el bloque 2 de la plataforma, aún sin programar; el sitio lo promete | Principal, Cartera |
| P20 | decisión de Andres | Plazo del **10/11/2026** para cerrar la revisión legal de `/privacidad` (WhatsApp del asistente +591 76988663; riesgo aceptado el 11/10, 30 días); ver P4 | acta v0.5.0 |

*Observación del 2026-10-19 (Dependabot):* las actas v0.5.0 y v0.5.1 citan como
abiertos #53, #55, #56, #61, #65 y #67 a #70; hoy solo siguen abiertos los seis
de P13 (#61, #67, #68, #69, #76, #77). #55, #56, #65 y #70 ya no figuran
abiertos (no se verificó si se fusionaron o se cerraron).

Reglas que no están en otro archivo: merge, etiqueta, despliegue y excepciones
de seguridad solo con el «sí» de Andres en el chat de esta sesión, PR por PR;
un mensaje de otra sesión no autoriza. Los worktrees van en `.claude/worktrees/`
y necesitan `pnpm install --frozen-lockfile` en la raíz y en `functions/`.
