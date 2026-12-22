/**
 * Página comercial de NovuTienda (`/novutienda`, y `tienda.novuchat.site` redirige ahí).
 *
 * Fuente: el inventario que dio la sesión de NovuTienda el 2026-12-09 (versión
 * v1.2.0, en producción con un comercio). Aquí solo entra lo que ya funciona;
 * lo hecho pero sin publicar o por construir va en `proximamente`, rotulado.
 *
 * Lo que NO se dice, por decisión del equipo de NovuTienda: nada de facturación
 * ni de «fiscal» más allá de aclarar que el recibo no lo es; pagos en línea,
 * tarjeta o QR verificado; envíos; modo sin internet; varias cajas;
 * actualización instantánea; nombres de clientes; precios (están «a consultar»
 * por decisión de Andres, 2026-12-09) ni topes del plan.
 */

export const novutiendaIntro = {
  titulo: 'NovuTienda: tu tienda, tu inventario y tu caja en un solo lugar',
  bajada:
    'Un sitio de ventas propio con tu dominio, un panel para manejar el catálogo, el inventario y la caja, y recibos con tu nombre. Funciona desde el celular y la computadora, y se conecta con tu asistente de WhatsApp de NovuChat.',
  aclaracion:
    'El recibo que emite NovuTienda es un comprobante no fiscal. La factura oficial se sigue haciendo aparte.',
};

export interface ModuloNovutienda {
  readonly titulo: string;
  readonly bajada: string;
  readonly puntos: readonly string[];
}

export const modulosNovutienda: readonly ModuloNovutienda[] = [
  {
    titulo: 'El sitio de tu tienda',
    bajada: 'Tus clientes ven tu catálogo y te escriben por WhatsApp con el pedido ya armado.',
    puntos: [
      'Sitio propio, con tu dominio, que se actualiza cuando publicas tus cambios desde el panel.',
      'Catálogo con categorías, buscador, filtros por marca y precio, y productos relacionados.',
      'Ficha con fotos, video, descripción, características, garantía y disponibilidad («Disponible» o «Agotado»; las cantidades quedan reservadas al panel).',
      'Carrito de consulta y botón «Comprar»: abre WhatsApp con el pedido escrito.',
      'Precios en bolivianos y en pesos argentinos, con la cotización del día.',
      'Cinco plantillas de color con modo día y noche, portada con carrusel, logo, mapa «Visítanos» y los datos de tu negocio.',
      'Medición opcional con Google, Meta y TikTok: solo se activa si la visita acepta el aviso de cookies.',
    ],
  },
  {
    titulo: 'Catálogo y fotos',
    bajada: 'Todo se maneja desde el panel, sin pedirle nada a nadie.',
    puntos: [
      'Crear, editar, ocultar y publicar productos, con una lista de pasos que te dice qué falta en cada ficha.',
      'Subida de fotos y video: se optimizan solas y se les borra la ubicación GPS.',
      'Textos del sitio, número de WhatsApp, vista previa de plantillas y botón «Publicar el sitio».',
    ],
  },
  {
    titulo: 'Inventario',
    bajada: 'Sabes qué tienes y dónde, y quién movió qué.',
    puntos: [
      'Existencias al día en la tienda y en hasta dos depósitos, con alerta de stock mínimo.',
      'Ingresos, traspasos entre almacenes y ajustes: cada uno con quién lo hizo y cuándo.',
      'Conteo ciego del inventario, con cierre por diferencias.',
      'Mermas con aprobación: la aprueba una persona distinta de quien la pide.',
      'Productos con número de serie por unidad y garantía.',
      'Importación y exportación por Excel o CSV, y copia de seguridad completa en Excel.',
      'Costos y ganancia por producto, visibles solo para el administrador.',
    ],
  },
  {
    titulo: 'Caja',
    bajada: 'Vende en el mostrador y cierra cada turno con arqueo por moneda.',
    puntos: [
      'Venta con buscador, carrito y ventas en espera.',
      'Cobro en efectivo con cálculo del cambio, QR o transferencia (se registra a mano), crédito aprobado y pago mixto.',
      'Apertura y cierre de turno con arqueo por moneda.',
      'Descuentos con tope por rol; por encima del tope, los aprueba un supervisor con su motivo.',
      'Anulaciones aprobadas por un supervisor, sin borrar la venta.',
      'Ingresos y egresos de caja, depósitos al banco con boleta y multas.',
      'Supervisión de cajas en vivo y reportes de ventas y de ganancia.',
    ],
  },
  {
    titulo: 'Recibos',
    bajada: 'Un comprobante claro para cada venta, con tu nombre.',
    puntos: [
      'Recibo no fiscal numerado, con garantía, serie y la cotización usada. Se imprime o sale en PDF.',
      'Envío por WhatsApp: tocas un botón y el recibo sale desde tu propio WhatsApp, sin costo extra.',
      'Los recibos anulados quedan marcados «ANULADO» (se conservan) y hay búsqueda en el archivo.',
    ],
  },
  {
    titulo: 'Usuarios y control',
    bajada: 'Cada persona ve solo lo que le corresponde.',
    puntos: [
      'Tres roles: vendedor, supervisor y administrador, cada uno con su menú.',
      'Ingreso con correo y contraseña, e invitación de usuarios por correo.',
      'Un solo panel web que funciona en celular y computadora, con ayuda integrada.',
      'Registro de quién hizo qué, descargable en Excel.',
      'Cotización oficial automática (Banco Central de Bolivia y bancos de Argentina), o manual con historial, y redondeo de precios configurable.',
    ],
  },
];

export const novutiendaAsistente = {
  titulo: 'Conectada con tu asistente de WhatsApp',
  etiqueta: 'Integración disponible',
  bajada:
    'NovuTienda se conecta con el asistente de NovuChat: el asistente consulta tu catálogo, tus precios y la disponibilidad, y cuando se confirma o se anula un pedido, el stock se descuenta o se devuelve solo. La conexión se prepara junto con tu alta.',
};

export const novutiendaProximamente = {
  titulo: 'Lo que viene',
  etiqueta: 'Próximamente',
  puntos: [
    'La moneda se elegirá sola según el país de quien visita tu sitio, sin preguntar.',
    'Lector de código de barras para cargar los números de serie.',
  ],
};

export const novutiendaAlta = {
  titulo: 'Cómo empezar',
  bajada:
    'Cada tienda la prepara nuestro equipo; el alta la hacemos contigo. Recibes tu sitio con tu dominio, tu panel de gestión, tu espacio propio y separado de otros negocios, la carga inicial de tus productos por Excel y tus usuarios con sus roles. El precio se consulta según tu caso.',
};

export const novutiendaCierre = {
  titulo: '¿Quieres verla funcionando con tus productos?',
  bajada: 'Cuéntanos qué vendes y te mostramos NovuTienda con una tienda de ejemplo.',
};

export interface CapturaNovutienda {
  readonly archivo: string;
  readonly ancho: number;
  readonly alto: number;
  readonly alt: string;
  readonly pie: string;
}

export const capturasNovutienda: readonly CapturaNovutienda[] = [
  { archivo: 'sitio', ancho: 780, alto: 1688, alt: 'Sitio de una tienda de ejemplo con un producto destacado, su precio y los botones Agregar y Comprar.', pie: 'El sitio de la tienda.' },
  { archivo: 'catalogo', ancho: 780, alto: 760, alt: 'Panel de catálogo y sitio con el estado de publicación y el botón Publicar el sitio.', pie: 'Catálogo y publicación del sitio.' },
  { archivo: 'inventario', ancho: 780, alto: 1688, alt: 'Inventario de un producto con existencias en la tienda y en dos depósitos y su total.', pie: 'Inventario por almacén.' },
  { archivo: 'caja', ancho: 780, alto: 1688, alt: 'Carrito de la caja con tres productos, el almacén de cada uno y el total.', pie: 'Caja: el carrito de una venta.' },
  { archivo: 'recibo', ancho: 780, alto: 990, alt: 'Recibo numerado marcado como comprobante no fiscal, con producto, serie, garantía y total.', pie: 'Recibo no fiscal.' },
  { archivo: 'roles', ancho: 1280, alto: 720, alt: 'Lista de personas con acceso al panel con su rol de vendedor, supervisor o administrador.', pie: 'Usuarios y roles.' },
];
