import { precios } from '../src/contenido/precios.es';
import { preguntas } from '../src/contenido/faq.es';
import { verticales } from '../src/contenido/verticales.es';
import { sitio } from '../src/contenido/sitio.es';
import { aislamiento, tuCuenta, receptor } from '../src/contenido/plataforma.es';
import {
  novutiendaIntro,
  modulosNovutienda,
  novutiendaAsistente,
  novutiendaProximamente,
  novutiendaAlta,
} from '../src/contenido/novutienda.es';
import {
  heroe,
  problema,
  capacidades,
  comparativa,
  instalacion48,
  compromiso,
  miniCrm,
} from '../src/contenido/inicio.es';

/**
 * Corpus del asistente, **derivado del contenido del sitio**.
 *
 * POR QUÉ SE DERIVA Y NO SE ESCRIBE A MANO. El sitio de referencia tenía la
 * base de conocimiento duplicada en dos archivos, y las dos copias se
 * separaron: el chat decía un precio y la página decía otro. Aquí el asistente
 * **no puede** contradecir a la página, porque lee de los mismos objetos que la
 * página renderiza. Si Andres cambia un precio en `precios.es.ts`, cambian los
 * dos a la vez.
 *
 * QUÉ NO ENTRA (riesgo S-3 del doc 04): infraestructura, proveedores internos,
 * costos propios, clientes reales, descuentos no publicados y cualquier
 * mención a AAB1 (decisión de Andres del 2026-09-02). El corpus solo puede
 * contener lo que ya es público en el sitio.
 */

export interface Fragmento {
  id: string;
  texto: string;
  titulo: string;
  url: string;
}

// Los precios se denominan en dólares y se cobran en bolivianos al Tipo de
// Cambio Oficial del BCB. El asistente tiene que decir la moneda siempre: un
// número suelto lo leería cualquiera como bolivianos.
const usd = (n: number) => `USD ${n}`;

export function construirCorpus(): Fragmento[] {
  const fragmentos: Fragmento[] = [];

  // — Qué es —
  fragmentos.push({
    id: 'que-es',
    titulo: 'Qué es NovuChat',
    url: '/',
    texto:
      `NovuChat es un asistente para WhatsApp con inteligencia artificial, para negocios de ${sitio.contacto.pais}. ` +
      `${heroe.bajada} ` +
      `Se resume así: ${sitio.lema}`,
  });

  // — Qué hace —
  for (const c of capacidades) {
    fragmentos.push({
      id: `capacidad-${ranurar(c.titulo)}`,
      titulo: c.titulo,
      url: '/',
      texto: `${c.titulo}. ${c.texto}`,
    });
  }

  // — El problema que resuelve —
  fragmentos.push({
    id: 'problema',
    titulo: 'Qué problema resuelve',
    url: '/',
    texto: `${problema.titulo}. ${problema.bajada} ${problema.tarjetas
      .map((t) => `${t.titulo}: ${t.texto}`)
      .join(' ')}`,
  });

  // — Contra los chatbots de botones —
  fragmentos.push({
    id: 'ia-contra-botones',
    titulo: comparativa.titulo,
    url: '/',
    texto: comparativa.columnas
      .map((c) => `${c.titulo}: ${c.puntos.join('; ')}.`)
      .join(' '),
  });

  // — Resumen de precios —
  // Existe porque la calibración lo pidió: «¿cuánto cuesta?», que es la
  // pregunta más frecuente de un sitio comercial, no recuperaba ningún plan.
  // Los fragmentos por plan responden «qué incluye el plan X», no «cuánto
  // cuesta esto». Son preguntas distintas y necesitan material distinto.
  fragmentos.push({
    id: 'precios-resumen',
    titulo: 'Cuánto cuesta NovuChat',
    url: '/precios',
    texto:
      `¿Cuánto cuesta NovuChat? Hay ${precios.planes.length} planes mensuales, con los precios expresados en dólares, ` +
      `que funcionan con la propia cuenta de WhatsApp Business del negocio: ` +
      precios.planes
        .map((p) => `${p.nombre} a ${usd(p.precioUsd)} al mes con hasta ${p.conversaciones.toLocaleString('es-BO')} conversaciones`)
        .join(', ') +
      `. El más económico es ${precios.planes[0]!.nombre}, desde ${usd(precios.planes[0]!.precioUsd)} al mes. ` +
      `Aparte se paga una única instalación de ${usd(precios.instalacion.estandar)}. ` +
      `El precio incluye el consumo de la inteligencia artificial. La mensajería de WhatsApp va aparte: ` +
      `el negocio la paga directamente a Meta, en su propia cuenta, y depende de su volumen. ` +
      `El cobro se hace en bolivianos, al Tipo de Cambio Oficial del Banco Central de Bolivia ` +
      `del primer día hábil de cada mes, que se mantiene durante todo ese mes. Estos son los planes habituales.`,
  });

  // — Planes, uno por plan para que la recuperación sea precisa —
  for (const plan of precios.planes) {
    fragmentos.push({
      id: `plan-${plan.id}`,
      titulo: `Plan ${plan.nombre}`,
      url: '/precios',
      texto:
        `El plan ${plan.nombre} cuesta ${usd(plan.precioUsd)} al mes, en modalidad prepago ` +
        `(cada mes se paga por adelantado), e incluye hasta ` +
        `${plan.conversaciones.toLocaleString('es-BO')} conversaciones mensuales. ` +
        `Funciona con la propia cuenta de WhatsApp Business del negocio: el negocio paga la mensajería de WhatsApp ` +
        `directamente a Meta. ${plan.resumen} ` +
        `Incluye siempre: ${plan.incluye
          .map((c) => (c.proximamente ? `${c.texto} (es una función próxima)` : c.texto))
          .join('; ')}. ` +
        // El «o bien» tiene que estar EN el fragmento: si el asistente lista los
        // dos caminos seguidos, el cliente entiende que trae los dos, que es
        // exactamente el malentendido que la oferta nueva viene a evitar.
        // Cifras, no palabras: el verificador descarta un «2» del modelo si la
        // fuente solo dice «dos» (hallazgo 56; falló el 2026-09-15 con «2 caminos»).
        `Además el negocio ELIGE 1 SOLO de estos 2 caminos: ` +
        plan.caminos.map((c) => `${c.titulo} — ${c.texto}`).join(' O BIEN ') +
        ` Si un negocio necesita los 2 caminos, contrata un plan para cada uno, ` +
        `cada uno en su propio número de WhatsApp.`,
    });
  }

  // — Instalación y excedentes —
  fragmentos.push({
    id: 'instalacion-costo',
    titulo: 'Cuánto cuesta la instalación',
    url: '/precios',
    texto:
      `La instalación es un pago único, por adelantado al inicio del servicio, y cuesta ${usd(precios.instalacion.estandar)}. ` +
      `Incluye: ${precios.instalacion.incluye.join('; ')}. ` +
      `Si el negocio necesita desarrollo a medida (${precios.instalacion.aMedidaEjemplos.join('; ')}), ` +
      `la instalación arranca en ${usd(precios.instalacion.aMedidaDesde)}. ${precios.instalacion.aMedidaNota} ` +
      (precios.instalacion.bonificacion ?? ''),
  });

  fragmentos.push({
    id: 'que-pagas',
    titulo: precios.quePagas.titulo,
    url: '/precios',
    texto:
      `${precios.quePagas.titulo}. ` +
      precios.quePagas.items.map((i) => `${i.aQuien}: ${i.que}`).join(' ') +
      ` ${precios.pie}`,
  });

  fragmentos.push({
    id: 'que-necesitamos',
    titulo: precios.queNecesitamos.titulo,
    url: '/como-funciona',
    texto: `${precios.queNecesitamos.titulo} para empezar: ${precios.queNecesitamos.items.join('; ')}. Nosotros nos encargamos de toda la programación.`,
  });

  // Una sola bolsa: «La bolsa disponible es…»; varias: «Las bolsas disponibles son: …».
  const bolsasDisponibles =
    precios.bolsas.length === 1
      ? `La bolsa disponible es ${precios.bolsasResumen}.`
      : `Las bolsas disponibles son: ${precios.bolsasResumen}.`;
  fragmentos.push({
    id: 'excedentes',
    titulo: `${precios.bolsasTexto.titulo}: qué pasa si me paso del plan`,
    url: '/precios',
    texto:
      `${precios.bolsasTexto.titulo}. ${precios.bolsasTexto.texto} ${bolsasDisponibles} ` +
      `La mensajería de WhatsApp de esas conversaciones la sigue pagando el negocio directamente a Meta.`,
  });

  // La bolsa de seguimiento es PRÓXIMA mientras `proximamente` sea true: el
  // fragmento tiene que decirlo con la misma advertencia que los planes
  // (prohibición 8), o el asistente la vendería. Las reglas de las 48 horas se
  // interpolan de `reglas` (fuente única); el aviso sale SOLO de `proximamente`
  // y se dice una vez. Cifras en dígitos, no en letras (hallazgo 56).
  const seg = precios.bolsaSeguimiento;
  fragmentos.push({
    id: 'bolsa-seguimiento',
    titulo: `${seg.titulo}: mensajes de seguimiento después de 48 horas`,
    url: '/precios',
    texto:
      `${seg.titulo}: ${seg.mensajes} mensajes por ${usd(seg.precioUsd)}. ` +
      (seg.proximamente ? `${seg.avisoProximamente} ` : '') +
      `${seg.descripcion} ${seg.reglas.join(' ')}`,
  });

  const ex = precios.excepcional;
  fragmentos.push({
    id: 'opcion-excepcional',
    titulo: ex.titulo,
    url: '/precios',
    texto:
      `OPCIÓN EXCEPCIONAL, distinta de la oferta habitual: se consulta caso por caso. ${ex.paraQuien} ` +
      `Tiene los mismos precios que los planes habituales, con menos conversaciones: ` +
      precios.planes
        .map((p) => `${p.nombre} a ${usd(p.precioUsd)} al mes con hasta ${ex.conversaciones[p.id].toLocaleString('es-BO')} conversaciones`)
        .join(', ') +
      '. ' +
      `${ex.diferencias.join('. ')}. La instalación cuesta ${usd(ex.instalacionUsd)}, pago único por adelantado. ` +
      `En esta opción la bolsa adicional es de ${ex.bolsa.conversaciones} conversaciones por ${usd(ex.bolsa.precioUsd)} y dura sin vencimiento. ${ex.nota}`,
  });

  // — Cómo se cuenta —
  fragmentos.push({
    id: 'como-se-cuenta',
    titulo: precios.comoContamos.titulo,
    url: '/precios',
    texto: `${precios.comoContamos.parrafos.join(' ')} ${precios.comoContamos.glosario
      .map((g) => `${g.termino}: ${g.definicion}`)
      .join(' ')}`,
  });

  // — Instalación en 48 horas —
  fragmentos.push({
    id: 'instalacion-proceso',
    titulo: instalacion48.titulo,
    url: '/como-funciona',
    texto:
      `${instalacion48.titulo}. ${instalacion48.bajada} ` +
      instalacion48.pasos.map((p, i) => `Paso ${i + 1}, ${p.titulo}: ${p.texto}`).join(' '),
  });

  // — Rubros —
  for (const v of verticales) {
    fragmentos.push({
      id: `rubro-${v.id}`,
      titulo: v.nombre,
      url: `/soluciones/${v.id}`,
      texto:
        `Para el rubro ${v.nombre}: ${v.bajada} ` +
        v.casos.map((c) => `${c.titulo}: ${c.texto}`).join(' ') +
        ` El plan recomendado para este rubro es ${v.planRecomendado}.`,
    });
  }

  // — Compromiso ético —
  fragmentos.push({
    id: 'compromiso',
    titulo: compromiso.titulo,
    url: '/nosotros',
    texto: compromiso.puntos.join(' '),
  });

  // — Contacto —
  fragmentos.push({
    id: 'contacto',
    titulo: 'Cómo contactarnos',
    url: '/contacto',
    texto:
      `Para hablar con una persona: WhatsApp ${sitio.contacto.whatsapp} o correo ${sitio.contacto.correo}. ` +
      `También puedes escribirle por WhatsApp al asistente virtual de NovuChat, que es una inteligencia artificial: ${sitio.contacto.whatsappAsistente}. ` +
      `Estamos en ${sitio.contacto.ciudad}, ${sitio.contacto.pais}. ` +
      `Para una demostración conviene dejar los datos en el formulario de la página de demostración; ` +
      `respondemos por WhatsApp en menos de 24 horas hábiles.`,
  });

  // — Preguntas frecuentes, una por pregunta —
  for (const p of preguntas) {
    fragmentos.push({
      // El id es clave para la calibración y la captación: no cambia al reescribir la pregunta.
      id: p.pregunta === '¿Qué pasa si me atraso un mes en el pago?' ? 'faq-que-pasa-si-no-pago' : `faq-${ranurar(p.pregunta)}`,
      titulo: p.pregunta,
      url: '/preguntas-frecuentes',
      texto: `Pregunta: ${p.pregunta} Respuesta: ${p.respuesta}`,
    });
  }

  // — La plataforma: aislamiento, cuenta propia, receptor y NovuTienda —
  for (const [id, b] of [
    ['plataforma-aislamiento', aislamiento],
    ['plataforma-tu-cuenta', tuCuenta],
    ['plataforma-receptor', receptor],
  ] as const) {
    fragmentos.push({
      id,
      titulo: b.titulo,
      url: '/plataforma',
      texto: `${b.titulo}. ${b.bajada} ${b.puntos.map((p) => `${p.titulo}: ${p.texto}`).join(' ')}`,
    });
  }
  // — NovuTienda y miniCRM —
  fragmentos.push({
    id: 'novutienda-resumen',
    titulo: 'NovuTienda',
    url: '/novutienda',
    texto: `${novutiendaIntro.titulo}. ${novutiendaIntro.bajada} ${novutiendaIntro.aclaracion} ${novutiendaAlta.titulo}. ${novutiendaAlta.bajada} ${novutiendaAsistente.titulo} (${novutiendaAsistente.etiqueta}). ${novutiendaAsistente.bajada} ${novutiendaProximamente.titulo} (${novutiendaProximamente.etiqueta}): ${novutiendaProximamente.puntos.join(' ')}`,
  });
  for (const m of modulosNovutienda) {
    fragmentos.push({
      id: `novutienda-${ranurar(m.titulo)}`,
      titulo: `NovuTienda: ${m.titulo}`,
      url: '/novutienda',
      texto: `${m.titulo}. ${m.bajada} ${m.puntos.join(' ')}`,
    });
  }
  fragmentos.push({
    id: 'minicrm',
    titulo: 'miniCRM',
    url: '/',
    texto: `${miniCrm.titulo} (${miniCrm.etiqueta}). ${miniCrm.bajada} ${miniCrm.puntos.map((p) => `${p.titulo}: ${p.texto}`).join(' ')} Próximamente: ${miniCrm.proximamente.texto}`,
  });

  return fragmentos;
}

/** Identificador estable y legible a partir de un título. */
function ranurar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .split('-')
    .slice(0, 5)
    .join('-');
}
