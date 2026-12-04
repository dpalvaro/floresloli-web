/* =====================================================================
   SELECCIÓN DEL CATÁLOGO DE LOLI (T64, orden O-11 de Álvaro)

   Sale de la hoja «Catálogo de productos – Flores Loli» (Google Sheets),
   rellenada por Loli y Álvaro (última edición leída: sábado 28/11/2026).
   `n` es el número de la foto en esa hoja, para encontrarla.

   No es la versión final: la revisa Álvaro y luego Loli. Por eso:
   · ejemplo: false → son productos reales de la tienda.
   · Precios: los de la hoja, que Loli dio por terminada (O-13). Desde el
     04/12/2026 (O-14) están confirmados (precioConfirmado: true), salvo los
     que llevan porConfirmar: 222 y 231, con dos importes sin nombre de
     tamaño; esos siguen saliendo «Precio por WhatsApp» en la web pública.
   · letra: true → el cliente elige la letra (A-Z con Ñ) en un desplegable
     (O-15). Cada letra es una variante con el mismo precio, así que la
     letra sale en la cesta, el pedido, el panel y el CSV como el tamaño.
   · fotos: las de la hoja (columna «Archivo original»), en
     src/assets/fotos/loli-<n>.jpg, reducidas a 1600 px y sin metadatos
     (sin la ubicación del móvil). Las cargó Claude en una sesión con
     Álvaro el 01/12/2026. Los números de CON_FOTO son los que la tienen;
     el resto sigue con su ilustración (ver SIN_FOTO).

   Criterio de la selección (lo explica el mensaje de entrega):
   · Navidad delante: es la temporada de diciembre.
   · Entre 6 y 14 productos por categoría, de precios distintos.
   · Sin repetidos (fotos iguales o casi iguales: se queda una).
   · Sin los que no tienen precio, salvo Bodas y eventos, que va a
     presupuesto por decisión de Álvaro (D-41, 30/11/2026).
   · Fuera de temporada en diciembre no entra: tulipanes, peonías, mimosa,
     fresias y girasoles, ni lo del Día de la Madre o el Día del Libro.
   · Precios con dos importes («50,00/60,00») como dos tamaños, Mediano y
     Grande (la hoja no dice el nombre de cada tamaño: a confirmar por Loli).
   · Ramo Sueño en Rosa (7): Pequeño 45, Mediano 55 y Grande 65 €, por
     decisión de Álvaro (04/12/2026), ya confirmados.
   · Textos de Loli, con las erratas corregidas y sin repetir el nombre.
   ===================================================================== */

import type { CategoriaId, FlorIlustracion, FormaIlustracion, OcasionId, Producto, Variante } from './catalogo.ts';

const C = {
  rosa: '#D9488B', rosaClaro: '#F2A7C3', rojo: '#C4283C', naranja: '#EE7D2B', amarillo: '#F2C230',
  blanco: '#FFFDF7', crema: '#F6E7C8', lila: '#9C7BD0', morado: '#6B4FB3', melocoton: '#F4B183',
  azul: '#8FB7E8', verde: '#4F8A4B', dorado: '#C9A227',
};

const NOTA_TONOS = 'El tono de algunas flores puede variar según lo que entre esa semana. Si quieres un color concreto, pregúntanos antes.';
const NOTA_PRESERVADAS = 'Flores preservadas y secas: no necesitan agua y duran meses lejos del sol directo y de la humedad.';
const NOTA_PRESUPUESTO =
  'Cada trabajo de boda o de evento se prepara a medida, así que va a presupuesto. Cuéntanos la fecha, el sitio y la idea y te decimos el precio sin compromiso.';

interface Datos {
  n: number;
  nombre: string;
  categoria: CategoriaId;
  ocasiones?: OcasionId[];
  resumen: string;
  descripcion: string[];
  detalles?: string[];
  precio?: number;
  /** Dos importes de la hoja → Mediano y Grande; tres → Pequeño, Mediano y Grande. */
  tamanos?: [number, number] | [number, number, number];
  aPresupuesto?: boolean;
  /** Precio aún sin dar por bueno: en la web pública sale «Precio por WhatsApp». */
  porConfirmar?: boolean;
  /** Se elige la letra (A-Z con Ñ) en un desplegable; mismo precio para todas. */
  letra?: boolean;
  forma: FormaIlustracion;
  flor: FlorIlustracion;
  colores: string[];
  hospital?: boolean;
  destacado?: boolean;
}

function slug(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Productos con su foto real en src/assets/fotos/loli-<n>.jpg. */
const CON_FOTO = new Set<number>([
  1, 2, 3, 4, 5, 7, 8, 9, 10, 13, 16, 18, 23, 38, 52, 136, 156, 196, 201, 204, 205, 206, 208, 213, 214, 222, 225, 229, 231, 240, 241, 247, 250, 252, 253, 254, 257, 258, 259, 261, 267, 268, 269, 274, 275, 302, 324, 369, 370, 372, 373, 374, 380, 382, 384, 385, 388, 398, 411, 412, 413, 434, 441, 448, 460, 462, 469, 470, 476, 491, 492, 501, 502, 504, 511, 522, 523, 529,
]);

/**
 * Productos con más de una foto o con una foto que no sale de la hoja.
 * Letras (229, 522 y 529): la letra C sobre tronco que mandó Loli por WhatsApp (03/12/2026)
 * es la foto principal de las tres, por decisión de Álvaro (04/12/2026); detrás, la de la hoja
 * (en 522 y 529 es la que enseña el osito).
 */
const FOTOS_EXTRA: Record<number, string[]> = {
  229: ['loli-229-c', 'loli-229'],
  522: ['loli-229-c', 'loli-522'],
  529: ['loli-229-c', 'loli-529'],
};

/**
 * Sin foto a propósito (01/12/2026): no se publican tal cual.
 * 437: la banda lleva una dedicatoria escrita. 457: la lápida deja leer nombres.
 * 347: sale una persona de la tienda (autorización pendiente, T16).
 * (267 tiene foto desde el 02/12/2026, por decisión de Álvaro: la novia sale sin
 * cara y la foto se recorta por arriba.)
 * Llevan su ilustración hasta que haya otra foto o autorización.
 */
export const SIN_FOTO: Record<number, string> = { 437: 'dedicatoria escrita en la banda', 457: 'nombres legibles en la lápida', 347: 'sale una persona de la tienda' };

/** Abecedario del desplegable de las letras de flores (O-15): de la A a la Z, con la Ñ. */
export const LETRAS = [...'ABCDEFGHIJKLMN', 'Ñ', ...'OPQRSTUVWXYZ'];

function loli(d: Datos): Producto {
  const variantes: Variante[] | undefined = d.letra
    ? LETRAS.map((l) => ({ id: `letra-${l === 'Ñ' ? 'enie' : l.toLowerCase()}`, nombre: `Letra ${l}`, precio: d.precio ?? null }))
    : d.tamanos?.length === 3
    ? [
        { id: 'pequeno', nombre: 'Pequeño', precio: d.tamanos[0] },
        { id: 'mediano', nombre: 'Mediano', precio: d.tamanos[1] },
        { id: 'grande', nombre: 'Grande', precio: d.tamanos[2] },
      ]
    : d.tamanos
    ? [
        { id: 'mediano', nombre: 'Mediano', precio: d.tamanos[0] },
        { id: 'grande', nombre: 'Grande', precio: d.tamanos[1] },
      ]
    : undefined;
  return {
    id: slug(d.nombre),
    nombre: d.nombre,
    categoria: d.categoria,
    ocasiones: d.ocasiones ?? [],
    resumen: d.resumen,
    descripcion: d.aPresupuesto ? [...d.descripcion, NOTA_PRESUPUESTO] : d.descripcion,
    detalles: d.detalles,
    precio: d.aPresupuesto ? null : variantes ? undefined : d.precio,
    eligeLetra: d.letra || undefined,
    variantes,
    aPresupuesto: d.aPresupuesto,
    fotos: FOTOS_EXTRA[d.n] ?? (CON_FOTO.has(d.n) ? [`loli-${d.n}`] : []),
    fotoAlt: FOTOS_EXTRA[d.n] || CON_FOTO.has(d.n) ? d.resumen : undefined,
    ilustracion: { forma: d.forma, flor: d.flor, colores: d.colores },
    destacado: d.destacado,
    ejemplo: false,
    precioConfirmado: !d.porConfirmar,
    iva: 'flores',
    hospital: d.hospital ?? (d.categoria === 'condolencias' || d.categoria === 'bodas' ? false : undefined),
    catalogo: d.n,
  };
}

/* ------------------------------------------------------------------ */
/* Navidad (14 de 63)                                                  */
/* ------------------------------------------------------------------ */

const NAVIDAD: Datos[] = [
  { n: 372, nombre: 'Flor de Pascua grande', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Flor de Pascua roja grande, envuelta en papel decorativo.', descripcion: ['Flor de Pascua roja grande envuelta en papel decorativo, en maceta de cerámica. La planta de la Navidad, lista para regalar.'], precio: 25, forma: 'maceta', flor: 'pascua', colores: [C.rojo], destacado: true },
  { n: 412, nombre: 'Flor de Pascua con ángel', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Flor de Pascua envuelta en arpillera, con una figura de ángel.', descripcion: ['Flor de Pascua envuelta en arpillera con figura de ángel.'], precio: 25, forma: 'maceta', flor: 'pascua', colores: [C.rojo, C.crema] },
  { n: 411, nombre: 'Flor de Pascua en caja', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Flor de Pascua en caja de madera, con bolas doradas y verdes.', descripcion: ['Flor de Pascua en caja de madera con bolas doradas y verdes.'], precio: 55, forma: 'caja', flor: 'pascua', colores: [C.rojo, C.dorado] },
  { n: 369, nombre: 'Corona navideña con lazo', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Corona de abeto natural para la puerta, con piñas y gran lazo rojo.', descripcion: ['Corona de abeto natural con piñas, algodón, bolas y gran lazo rojo. Para la puerta.'], precio: 35, forma: 'corona', flor: 'hojas', colores: [C.verde, C.rojo], hospital: false, destacado: true },
  { n: 388, nombre: 'Corona de Adviento', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Corona de abeto natural con cuatro velas y ruscus.', descripcion: ['Corona de Adviento de abeto natural con cuatro velas y ruscus.'], precio: 45, forma: 'corona', flor: 'hojas', colores: [C.verde, C.dorado], hospital: false },
  { n: 370, nombre: 'Colgante navideño de puerta', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Verdes navideños y ruscus con lazo rojo, para colgar en la puerta.', descripcion: ['Colgante de verdes navideños y ruscus con lazo rojo para la puerta.'], precio: 40, forma: 'corona', flor: 'hojas', colores: [C.verde, C.rojo], hospital: false },
  { n: 374, nombre: 'Centro navideño Feliz Navidad', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Centro con claveles rojos, orquídea, brassica, ilex y abeto.', descripcion: ['Centro navideño con claveles rojos, orquídea, brassica, ilex y abeto. Para la mesa de Nochebuena o para regalar.'], precio: 55, forma: 'centro', flor: 'clavel', colores: [C.rojo, C.blanco, C.verde], destacado: true },
  { n: 373, nombre: 'Centro navideño blanco', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Centro con brassica blanca, claveles, eucalipto y abeto.', descripcion: ['Centro navideño con brassica blanca, claveles, eucalipto y abeto. Elegante y luminoso.'], precio: 60, forma: 'centro', flor: 'clavel', colores: [C.blanco, C.crema, C.verde] },
  { n: 398, nombre: 'Centro de mesa con flor de Pascua', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Centro alargado de mesa con flores de Pascua, abeto y verdes.', descripcion: ['Centro alargado de mesa con flores de Pascua, abeto y verdes.'], precio: 60, forma: 'centro', flor: 'pascua', colores: [C.rojo, C.verde] },
  { n: 385, nombre: 'Cesta navideña con orquídea', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Cesta de mimbre con abeto, orquídeas, ruscus y eucalipto rojo.', descripcion: ['Cesta de mimbre con abeto, orquídeas, ruscus y eucalipto rojo.'], precio: 45, forma: 'cesta', flor: 'orquidea', colores: [C.blanco, C.rojo] },
  { n: 384, nombre: 'Bolsa navideña', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Composición navideña en bolsa roja, con ilex, abeto, eucalipto y ruscus.', descripcion: ['Composición navideña en bolsa roja con ilex, abeto, eucalipto y ruscus. Lista para regalar, sin jarrón.'], precio: 45, forma: 'caja', flor: 'hojas', colores: [C.rojo, C.verde] },
  { n: 380, nombre: 'Ramo navideño blanco', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Abeto, eucalipto plateado, algodón y sauce. De estilo nórdico.', descripcion: ['Ramo navideño con abeto, eucalipto plateado, algodón y sauce. Elegante y nórdico.'], precio: 45, forma: 'ramo', flor: 'hojas', colores: [C.blanco, C.verde] },
  { n: 382, nombre: 'Ramo navideño grande', categoria: 'navidad', ocasiones: ['navidad'], resumen: 'Abeto, ruscus dorado, eucalipto rojo y bayas, en papel dorado.', descripcion: ['Ramo navideño grande con abeto, ruscus dorado, eucalipto rojo y bayas, en papel dorado.'], precio: 45, forma: 'ramo', flor: 'hojas', colores: [C.dorado, C.rojo, C.verde] },
  { n: 413, nombre: 'Ramo navideño de 24 rosas', categoria: 'navidad', ocasiones: ['navidad', 'amor'], resumen: '24 rosas rojas con ruscus dorado y ramas, en papel dorado.', descripcion: ['Ramo de 24 rosas rojas con ruscus dorado y ramas, en papel dorado.'], precio: 120, forma: 'ramo', flor: 'rosa', colores: [C.rojo, C.dorado] },
];

/* ------------------------------------------------------------------ */
/* Ramos (16 de 170 con precio)                                        */
/* ------------------------------------------------------------------ */

const RAMOS: Datos[] = [
  { n: 156, nombre: 'Ramo de 12 rosas rojas', categoria: 'ramos', ocasiones: ['amor', 'cumpleanos'], resumen: 'Doce rosas rojas con paniculata y verdes. El clásico que nunca falla.', descripcion: ['Ramo de 12 rosas rojas con paniculata y verdes, en papel rojo. El clásico que nunca falla.'], precio: 50, forma: 'ramo', flor: 'rosa', colores: [C.rojo], destacado: true },
  { n: 136, nombre: 'Ramo de 6 rosas rojas', categoria: 'ramos', ocasiones: ['amor'], resumen: 'Seis rosas rojas con paniculata y verde. Un detalle romántico.', descripcion: ['Ramo de seis rosas rojas con paniculata y verde, en papel negro. Un detalle romántico.'], precio: 35, forma: 'ramo', flor: 'rosa', colores: [C.rojo] },
  { n: 16, nombre: 'Ramo de 24 rosas rojas', categoria: 'ramos', ocasiones: ['amor'], resumen: 'Veinticuatro rosas rojas con paniculata y eucalipto.', descripcion: ['Ramo de 24 rosas rojas con paniculata y eucalipto, envuelto en papel de encaje. El regalo de amor por excelencia.'], precio: 100, forma: 'ramo', flor: 'rosa', colores: [C.rojo] },
  { n: 4, nombre: 'Ramo Pureza', categoria: 'ramos', ocasiones: ['gracias', 'amor', 'nacimiento'], resumen: 'Doce rosas blancas con toques de esparraguera. La belleza de lo sencillo.', descripcion: ['La belleza de la sencillez hecha ramo: 12 rosas blancas con toques de esparraguera blanca. Para sorprender, agradecer o regalar en cualquier ocasión especial.'], precio: 55, forma: 'ramo', flor: 'rosa', colores: [C.blanco, C.crema] },
  { n: 13, nombre: 'Ramo de 18 rosas blancas', categoria: 'ramos', ocasiones: ['amor', 'gracias'], resumen: 'Dieciocho rosas blancas con paniculata y eucalipto, en papel de encaje.', descripcion: ['Ramo de 18 rosas blancas con paniculata y eucalipto, envuelto en papel de encaje. Elegancia y pureza en un clásico de siempre.'], precio: 80, forma: 'ramo', flor: 'rosa', colores: [C.blanco] },
  { n: 1, nombre: 'Ramo Encanto Rosa', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias', 'amor'], resumen: 'Flor fresca en tonos rosas y crema, con lisianthus, margaritas y clavel.', descripcion: ['Ramo de flores frescas en delicados tonos rosas y crema, con verdes y pequeñas flores: lisianthus, paniculata de color, siemprevivas, limonium, margaritas y clavel. Una composición alegre y romántica para sorprender en cualquier ocasión.'], precio: 35, forma: 'ramo', flor: 'mixta', colores: [C.rosaClaro, C.crema, C.rosa], destacado: true },
  { n: 2, nombre: 'Ramo Alegría', categoria: 'ramos', ocasiones: ['cumpleanos', 'animo', 'gracias'], resumen: 'Lilium rosa, margaritas blancas y clavellinas naranjas con eucalipto.', descripcion: ['Mezcla de flores muy alegres: lilium rosa, margaritas blancas, flores en tonos naranjas de clavellinas, claveles y anastasias, con eucalipto.'], precio: 35, forma: 'ramo', flor: 'mixta', colores: [C.rosa, C.blanco, C.naranja], hospital: false },
  { n: 52, nombre: 'Ramo Lilium Crema', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Lilium crema, crisantemos rosas, ruscus y verdes. Aroma delicado.', descripcion: ['Ramo con lilium crema, crisantemos rosas, ruscus y verdes. Suave y con un aroma delicado.'], precio: 35, forma: 'ramo', flor: 'lirio', colores: [C.crema, C.rosaClaro], hospital: false },
  { n: 23, nombre: 'Ramo Sonrisa', categoria: 'ramos', ocasiones: ['cumpleanos', 'animo'], resumen: 'Gerbera melocotón, alelí amarillo, lisianthus blanco y ramas fucsias.', descripcion: ['Ramo con gerbera melocotón, alelí amarillo, lisianthus blanco y ramas fucsias. Fresco y lleno de color.'], precio: 45, forma: 'ramo', flor: 'margarita', colores: [C.melocoton, C.amarillo, C.rosa] },
  { n: 5, nombre: 'Ramo Dulce Encanto', categoria: 'ramos', ocasiones: ['cumpleanos', 'nacimiento'], resumen: 'Ramo en tonos pastel con un osito de peluche.', descripcion: ['Ramo en tonos pastel con alhelíes, alstroemerias, gerberas, margaritas, lisianthus, paniculata y eucalipto, con un osito.'], precio: 45, forma: 'ramo', flor: 'mixta', colores: [C.rosaClaro, C.crema, C.lila] },
  { n: 9, nombre: 'Ramo Romance Rosa', categoria: 'ramos', ocasiones: ['amor', 'cumpleanos'], resumen: 'Rosas, lisianthus, margaritas y paniculata en rosa pastel.', descripcion: ['Ramo en tonos rosa pastel con rosas, lisianthus, margaritas, paniculata y eucalipto, envuelto en papel rosa. Delicado y romántico.'], precio: 45, forma: 'ramo', flor: 'rosa', colores: [C.rosaClaro, C.blanco] },
  { n: 7, nombre: 'Ramo Sueño en Rosa', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias', 'amor'], resumen: 'Hortensias, margaritas, lisianthus y paniculata. En tres tamaños.', descripcion: ['Un ramo lleno de encanto y delicadeza, con hortensias, margaritas, lisianthus, paniculata y eucalipto. Un regalo especial para transmitir cariño y alegría.', 'El tono de la hortensia puede variar según la temporada, manteniendo siempre el estilo del ramo. Si deseas un color concreto, consúltanos y haz el pedido con antelación.'], tamanos: [45, 55, 65], forma: 'ramo', flor: 'mixta', colores: [C.rosa, C.rosaClaro, C.blanco] },
  { n: 3, nombre: 'Ramo Lavanda Grande', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Grande y abundante, en lilas, rosas y morados.', descripcion: ['Ramo grande y abundante en tonos lilas, rosas y morados, con crisantemos, margaritas, claveles y spider. Un regalo con mucho volumen para una ocasión especial.'], precio: 55, forma: 'ramo', flor: 'mixta', colores: [C.lila, C.morado, C.rosaClaro] },
  { n: 10, nombre: 'Ramo Orquídea Fucsia', categoria: 'ramos', ocasiones: ['cumpleanos', 'amor'], resumen: 'Orquídeas fucsia, rosas rosas, alhelíes y eucalipto, en papel kraft.', descripcion: ['Ramo con orquídeas fucsia, rosas rosas, alhelíes y eucalipto, envuelto en papel kraft estampado. Intenso y muy vistoso.'], precio: 50, forma: 'ramo', flor: 'orquidea', colores: [C.rosa, C.rosaClaro] },
  { n: 8, nombre: 'Ramo Bosque Rojo', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias', 'navidad'], resumen: 'Col ornamental, ilex rojo, ruscus dorado y eucalipto. Rojos y verdes.', descripcion: ['Ramo de inspiración otoñal con brassica (col ornamental), ilex rojo, ruscus dorado y eucalipto. Una composición elegante y diferente en rojos y verdes.'], precio: 45, forma: 'ramo', flor: 'hojas', colores: [C.rojo, C.verde, C.dorado] },
  { n: 18, nombre: 'Ramo Toledo', categoria: 'ramos', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Gerberas melocotón, rosas y verdes, en papel rosa.', descripcion: ['Ramo con gerberas melocotón, rosas y verdes, envuelto en papel rosa. Alegre y luminoso.'], precio: 45, forma: 'ramo', flor: 'margarita', colores: [C.melocoton, C.rosaClaro] },
  { n: 38, nombre: 'Rosa preservada en arpillera', categoria: 'ramos', ocasiones: ['amor', 'gracias'], resumen: 'Una rosa preservada con verdes, en arpillera. Dura meses sin agua.', descripcion: ['Rosa preservada con verdes preservados, envuelta en arpillera. Disponible en rojo, azul, lila y otros colores: dinos cuál en el pedido.', NOTA_PRESERVADAS], precio: 27, forma: 'tallo', flor: 'rosa', colores: [C.rojo] },
];

/* ------------------------------------------------------------------ */
/* Plantas (los 7 que tienen precio)                                   */
/* ------------------------------------------------------------------ */

const PLANTAS: Datos[] = [
  { n: 261, nombre: 'Orquídea amarilla', categoria: 'plantas', ocasiones: ['gracias', 'animo'], resumen: 'Orquídea phalaenopsis amarilla en maceta de cerámica blanca.', descripcion: ['Orquídea phalaenopsis amarilla en maceta de cerámica blanca. Dura mucho y necesita poco riego.'], precio: 35, forma: 'maceta', flor: 'orquidea', colores: [C.amarillo] },
  { n: 258, nombre: 'Orquídea blanca de dos varas', categoria: 'plantas', ocasiones: ['gracias', 'animo', 'nacimiento'], resumen: 'Orquídea phalaenopsis blanca de dos varas. Elegante y fácil de cuidar.', descripcion: ['Orquídea phalaenopsis blanca de dos varas. Elegante y fácil de cuidar.'], precio: 35, forma: 'maceta', flor: 'orquidea', colores: [C.blanco] },
  { n: 257, nombre: 'Orquídea blanca en cesta', categoria: 'plantas', ocasiones: ['gracias', 'animo'], resumen: 'Orquídea phalaenopsis blanca con plantas acompañantes, en cesta de fibra.', descripcion: ['Orquídea phalaenopsis blanca con plantas acompañantes en cesta de fibra.'], precio: 60, forma: 'cesta', flor: 'orquidea', colores: [C.blanco] },
  { n: 252, nombre: 'Caja de plantas Flowers', categoria: 'plantas', ocasiones: ['gracias', 'animo', 'cumpleanos'], resumen: 'Caja de madera con kalanchoe, palmera, hypoestes y plantas verdes.', descripcion: ['Caja de madera con kalanchoe, palmera, hypoestes y plantas verdes. Un regalo que dura.'], precio: 35, forma: 'caja', flor: 'suculenta', colores: [C.rosa, C.verde] },
  { n: 254, nombre: 'Cesta de plantas variada', categoria: 'plantas', ocasiones: ['gracias', 'animo'], resumen: 'Cesta blanca con guzmania, kalanchoe, palmera y helechos.', descripcion: ['Cesta blanca con guzmania, kalanchoe, palmera y helechos. Un jardín para regalar.'], precio: 45, forma: 'cesta', flor: 'hojas', colores: [C.verde, C.rojo] },
  { n: 253, nombre: 'Jardinera de plantas Spring', categoria: 'plantas', ocasiones: ['gracias', 'cumpleanos'], resumen: 'Guzmania, kalanchoe, croton, espatifilo y fitonia en jardinera decorada.', descripcion: ['Jardinera decorada con guzmania, kalanchoe, croton, espatifilo y fitonia.'], precio: 47, forma: 'maceta', flor: 'hojas', colores: [C.verde, C.naranja] },
  { n: 259, nombre: 'Caja Wood Box de plantas', categoria: 'plantas', ocasiones: ['gracias', 'animo'], resumen: 'Caja de madera con espatifilo, anturio y brezo.', descripcion: ['Caja de madera con espatifilo, anturio y brezo. Un regalo verde y duradero.'], precio: 55, forma: 'caja', flor: 'anturio', colores: [C.rojo, C.blanco] },
];

/* ------------------------------------------------------------------ */
/* Centros, cestas y cajas (8 de 22 con precio)                        */
/* ------------------------------------------------------------------ */

const CENTROS: Datos[] = [
  { n: 196, nombre: 'Centro Wood Box Lilium', categoria: 'centros', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Caja de madera con liliums rosas, margaritas, paniculata y verdes.', descripcion: ['Centro en caja de madera con liliums rosas, margaritas, paniculata y verdes. Llega listo para poner en la mesa.'], precio: 50, forma: 'caja', flor: 'lirio', colores: [C.rosa, C.blanco], hospital: false },
  { n: 206, nombre: 'Sombrerera de flores', categoria: 'centros', ocasiones: ['cumpleanos', 'amor'], resumen: 'Caja sombrerera con gerberas, alstroemerias, fresias y limonium.', descripcion: ['Caja sombrerera con gerberas, alstroemerias, fresias y limonium. Un regalo original.'], precio: 50, forma: 'caja', flor: 'margarita', colores: [C.rosa, C.lila, C.amarillo] },
  { n: 214, nombre: 'Caja Rosa Mariposa', categoria: 'centros', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Cajita con rosas, crisantemos y una mariposa decorativa.', descripcion: ['Cajita con rosas, crisantemos y mariposa decorativa. Un detalle tierno.'], precio: 55, forma: 'caja', flor: 'rosa', colores: [C.rosaClaro, C.rosa] },
  { n: 201, nombre: 'Cesta de lisianthus y clavel', categoria: 'centros', ocasiones: ['cumpleanos', 'animo'], resumen: 'Lisianthus, claveles arcoíris, rosas y verdes en cesta.', descripcion: ['Cesta con lisianthus, claveles arcoíris, rosas y verdes. Alegre y colorida.'], precio: 55, forma: 'cesta', flor: 'clavel', colores: [C.rosa, C.amarillo, C.lila] },
  { n: 204, nombre: 'Cesta Felicidades', categoria: 'centros', ocasiones: ['cumpleanos'], resumen: 'Gerberas, claveles, lisianthus y liliums en cesta, con papel rosa.', descripcion: ['Cesta con gerberas, claveles, lisianthus, liliums y verdes, con papel rosa. Para felicitar.'], precio: 60, forma: 'cesta', flor: 'mixta', colores: [C.rosa, C.naranja, C.blanco], hospital: false },
  { n: 208, nombre: 'Cesta Primavera', categoria: 'centros', ocasiones: ['cumpleanos', 'gracias'], resumen: 'Gerbera, crisantemo spider, liliums y alstroemerias en cesta.', descripcion: ['Cesta con gerbera, crisantemo spider, liliums, alstroemerias y verdes, con papel rosa.'], precio: 60, forma: 'cesta', flor: 'mixta', colores: [C.rosa, C.blanco, C.amarillo], hospital: false },
  { n: 205, nombre: 'Centro bajo rosa pastel', categoria: 'centros', ocasiones: ['gracias', 'cumpleanos'], resumen: 'Centro alargado de mesa con mini rosas y claveles en rosa pastel.', descripcion: ['Centro alargado con mini rosas, claveles y flores en tonos rosa pastel. Ideal para una mesa.'], precio: 80, forma: 'centro', flor: 'rosa', colores: [C.rosaClaro, C.rosa] },
  { n: 213, nombre: 'Centro otoñal', categoria: 'centros', ocasiones: ['gracias'], resumen: 'Liliums amarillos, crisantemos, hojas de roble y verdes otoñales.', descripcion: ['Centro con liliums amarillos, crisantemos, hojas de roble y verdes otoñales.'], precio: 85, forma: 'centro', flor: 'lirio', colores: [C.amarillo, C.naranja, C.verde], hospital: false },
];

/* ------------------------------------------------------------------ */
/* Coronas y condolencias (10 de 59)                                   */
/* ------------------------------------------------------------------ */

const FUNERARIO: Datos[] = [
  { n: 457, nombre: 'Centro para lápida rosa', categoria: 'condolencias', resumen: 'Centro bajo para lápida con liliums, gerberas y astilbe en rosa.', descripcion: ['Centro bajo para lápida con liliums, gerberas y astilbe en tonos rosa.'], precio: 120, forma: 'centro', flor: 'lirio', colores: [C.rosa, C.rosaClaro] },
  { n: 470, nombre: 'Corazón de claveles rojos', categoria: 'condolencias', resumen: 'Corazón pequeño de claveles rojos con paniculata.', descripcion: ['Corazón pequeño de claveles rojos con paniculata.'], precio: 100, forma: 'corona', flor: 'clavel', colores: [C.rojo, C.blanco] },
  { n: 448, nombre: 'Centro de condolencias bajo con gerbera', categoria: 'condolencias', resumen: 'Centro bajo con gerberas, liliums, brassica y claveles.', descripcion: ['Centro bajo con gerberas, liliums, brassica y claveles.'], precio: 90, forma: 'centro', flor: 'mixta', colores: [C.rosa, C.blanco, C.lila] },
  { n: 434, nombre: 'Centro de condolencias de liliums', categoria: 'condolencias', resumen: 'Liliums, alhelíes, gerberas y claveles en rosa y blanco.', descripcion: ['Centro con liliums, alhelíes, gerberas y claveles en tonos rosa y blanco.'], precio: 110, forma: 'centro', flor: 'lirio', colores: [C.rosaClaro, C.blanco] },
  { n: 460, nombre: 'Centro de condolencias blanco', categoria: 'condolencias', resumen: 'Liliums, crisantemos y lisianthus blancos.', descripcion: ['Centro con liliums, crisantemos y lisianthus blancos.'], precio: 110, forma: 'centro', flor: 'lirio', colores: [C.blanco, C.crema] },
  { n: 441, nombre: 'Centro de condolencias blanco con anturio', categoria: 'condolencias', resumen: 'Anturios, hortensias, orquídeas y crisantemos blancos.', descripcion: ['Centro con anturios, hortensias, orquídeas y crisantemos blancos. Por encargo.'], precio: 130, forma: 'centro', flor: 'anturio', colores: [C.blanco] },
  { n: 462, nombre: 'Corazón blanco de claveles', categoria: 'condolencias', resumen: 'Corazón de claveles blancos con rosas rojas.', descripcion: ['Corazón de claveles blancos con rosas rojas.'], precio: 160, forma: 'corona', flor: 'clavel', colores: [C.blanco, C.rojo] },
  { n: 437, nombre: 'Corona con banda', categoria: 'condolencias', resumen: 'Corona de flores variadas con banda personalizada.', descripcion: ['Corona de flores variadas con banda personalizada. Escribe el texto de la banda al hacer el pedido.'], precio: 180, forma: 'corona', flor: 'mixta', colores: [C.blanco, C.rosaClaro, C.lila] },
  { n: 469, nombre: 'Corona blanca', categoria: 'condolencias', resumen: 'Corona de pie con liliums, crisantemos y flores blancas.', descripcion: ['Corona de pie con liliums, crisantemos y flores blancas.'], precio: 200, forma: 'corona', flor: 'lirio', colores: [C.blanco] },
  { n: 476, nombre: 'Corona de rosas', categoria: 'condolencias', resumen: 'Corona grande con rosas, gerberas y flores en tonos rosa.', descripcion: ['Corona grande con rosas, gerberas y flores en tonos rosa.'], precio: 230, forma: 'corona', flor: 'rosa', colores: [C.rosa, C.rosaClaro] },
];

/* ------------------------------------------------------------------ */
/* Secas y preservadas (8 de 20 con precio)                            */
/* ------------------------------------------------------------------ */

const SECAS: Datos[] = [
  { n: 225, nombre: 'Cúpula rosa roja Love', categoria: 'secas', ocasiones: ['amor'], resumen: 'Rosa roja preservada bajo cúpula de cristal, con lazo rojo.', descripcion: ['Rosa roja preservada bajo cúpula de cristal con lazo rojo y detalles decorativos.', NOTA_PRESERVADAS], precio: 55, forma: 'cupula', flor: 'rosa', colores: [C.rojo] },
  { n: 240, nombre: 'Cúpula rosa lila con osito', categoria: 'secas', ocasiones: ['amor', 'nacimiento'], resumen: 'Rosa lila preservada con osito y paniculata fucsia, bajo cúpula.', descripcion: ['Rosa lila preservada con osito y paniculata fucsia bajo cúpula de cristal.', NOTA_PRESERVADAS], precio: 55, forma: 'cupula', flor: 'rosa', colores: [C.lila] },
  { n: 241, nombre: 'Cúpula rosa champán', categoria: 'secas', ocasiones: ['amor', 'gracias'], resumen: 'Rosa preservada color champán con flores secas, bajo cúpula.', descripcion: ['Rosa preservada color champán con flores secas bajo cúpula de cristal y cinta de corazones.', NOTA_PRESERVADAS], precio: 50, forma: 'cupula', flor: 'rosa', colores: [C.crema] },
  { n: 231, nombre: 'Maceta preservada rosa', categoria: 'secas', ocasiones: ['gracias', 'cumpleanos'], resumen: 'Flores preservadas en tonos rosas y eucalipto, en maceta de fibra.', descripcion: ['Composición de flores preservadas en tonos rosas y eucalipto en maceta de fibra.', NOTA_PRESERVADAS], tamanos: [55, 65], porConfirmar: true, forma: 'maceta', flor: 'espiga', colores: [C.rosaClaro, C.rosa, C.crema] },
  { n: 222, nombre: 'Cesto preservado', categoria: 'secas', ocasiones: ['gracias'], resumen: 'Flores secas y preservadas en tonos tierra, en maceta de fibra.', descripcion: ['Composición de flores secas y preservadas en tonos tierra en maceta de fibra.', NOTA_PRESERVADAS], tamanos: [50, 60], porConfirmar: true, forma: 'maceta', flor: 'espiga', colores: [C.melocoton, C.crema, C.naranja] },
  { n: 247, nombre: 'Maceta preservada granate', categoria: 'secas', ocasiones: ['gracias', 'navidad'], resumen: 'Flores secas y preservadas en granate y crema, con eucalipto.', descripcion: ['Composición de flores secas y preservadas en granate, crema y eucalipto en maceta de fibra.', NOTA_PRESERVADAS], precio: 65, forma: 'maceta', flor: 'espiga', colores: [C.rojo, C.crema] },
  { n: 229, nombre: 'Inicial de flores preservadas', categoria: 'secas', ocasiones: ['nacimiento', 'cumpleanos'], resumen: 'Letra pequeña decorada con flores preservadas. Precio por letra.', descripcion: ['Letra pequeña decorada con flores preservadas. Precio por letra: elige la letra y, si quieres unos colores concretos, dínoslo en la nota.', NOTA_PRESERVADAS], detalles: ['Precio por letra'], letra: true, precio: 55, forma: 'objeto', flor: 'espiga', colores: [C.rosaClaro, C.lila, C.crema] },
  { n: 250, nombre: 'Centro seco campestre', categoria: 'secas', ocasiones: ['gracias'], resumen: 'Centro alargado de flores secas con algodón, espigas y eucalipto.', descripcion: ['Centro alargado de flores secas y preservadas con algodón, espigas y eucalipto.', NOTA_PRESERVADAS], precio: 90, forma: 'centro', flor: 'espiga', colores: [C.crema, C.blanco, C.verde] },
];

/* ------------------------------------------------------------------ */
/* Regalos (9 de 47)                                                   */
/* ------------------------------------------------------------------ */

const REGALOS: Datos[] = [
  { n: 492, nombre: 'Ramo de nacimiento de niño con globo', categoria: 'regalos', ocasiones: ['nacimiento'], resumen: 'Liliums rosas y verdes en papel verde agua, con globo «It’s a Boy».', descripcion: ['Ramo con liliums rosas y verdes en papel verde agua, con globo «It’s a Boy».'], precio: 50, forma: 'ramo', flor: 'lirio', colores: [C.rosaClaro, C.azul], hospital: false },
  { n: 501, nombre: 'Ramo de nacimiento de niña con muñeca', categoria: 'regalos', ocasiones: ['nacimiento'], resumen: 'Claveles blancos y flores rosas con muñeca y pick «Baby girl».', descripcion: ['Ramo con claveles blancos, flores rosas y muñeca, con pick «Baby girl».'], precio: 50, forma: 'ramo', flor: 'clavel', colores: [C.blanco, C.rosaClaro] },
  { n: 491, nombre: 'Cesta de nacimiento con osito', categoria: 'regalos', ocasiones: ['nacimiento'], resumen: 'Liliums, gerberas y rosas con osito de peluche.', descripcion: ['Cesta con liliums, gerberas, rosas y osito de peluche. Para celebrar un nacimiento.'], precio: 70, forma: 'cesta', flor: 'mixta', colores: [C.rosaClaro, C.blanco], hospital: false },
  { n: 511, nombre: 'Capazo de paniculata de colores', categoria: 'regalos', ocasiones: ['cumpleanos', 'nacimiento'], resumen: 'Capazo de palma con paniculata de colores y lazo.', descripcion: ['Capazo de palma con paniculata de colores y lazo.'], precio: 45, forma: 'cesta', flor: 'espiga', colores: [C.rosa, C.azul, C.amarillo, C.lila] },
  { n: 504, nombre: 'Orquídea con osito rosa', categoria: 'regalos', ocasiones: ['gracias', 'nacimiento'], resumen: 'Orquídea en envoltorio con osito de peluche rosa.', descripcion: ['Orquídea en envoltorio con osito de peluche rosa.'], precio: 45, forma: 'maceta', flor: 'orquidea', colores: [C.rosaClaro, C.blanco] },
  { n: 523, nombre: 'Ramo Felicidades con globo', categoria: 'regalos', ocasiones: ['cumpleanos'], resumen: 'Liliums, gerberas y crisantemos con globo «Felicidades».', descripcion: ['Ramo con liliums, gerberas y crisantemos con globo «Felicidades».'], precio: 55, forma: 'ramo', flor: 'mixta', colores: [C.rosa, C.naranja, C.amarillo], hospital: false },
  { n: 502, nombre: 'Ramo de 12 rosas con osito', categoria: 'regalos', ocasiones: ['amor'], resumen: 'Rosas rojas en papel rojo con osito de peluche.', descripcion: ['Ramo de 12 rosas rojas en papel rojo con osito de peluche.'], precio: 65, forma: 'ramo', flor: 'rosa', colores: [C.rojo] },
  { n: 522, nombre: 'Letra de flores preservadas con osito', categoria: 'regalos', ocasiones: ['nacimiento'], resumen: 'Letra decorada con flores preservadas y osito «Es una niña».', descripcion: ['Letra decorada con flores preservadas y osito «Es una niña». Elige la letra.', NOTA_PRESERVADAS], detalles: ['Precio por letra'], letra: true, precio: 70, forma: 'objeto', flor: 'peluche', colores: [C.rosaClaro, C.crema, C.azul] },
  { n: 529, nombre: 'Letra pequeña con osito de niña', categoria: 'regalos', ocasiones: ['nacimiento'], resumen: 'Letra pequeña con flores preservadas y osito «Es una niña».', descripcion: ['Letra pequeña con flores preservadas y osito «Es una niña». Elige la letra.', NOTA_PRESERVADAS], detalles: ['Precio por letra'], letra: true, precio: 70, forma: 'objeto', flor: 'peluche', colores: [C.rosaClaro, C.rosa, C.crema] },
];

/* ------------------------------------------------------------------ */
/* Bodas y eventos: a presupuesto (8 de 102)                           */
/* ------------------------------------------------------------------ */

const BODAS: Datos[] = [
  { n: 269, nombre: 'Ramo de novia blanco', categoria: 'bodas', resumen: 'Lisianthus, rosas blancas, paniculata y eucalipto, atado con cinta.', descripcion: ['Ramo de novia con lisianthus, rosas blancas, paniculata y eucalipto, atado con cinta.'], aPresupuesto: true, forma: 'ramo', flor: 'rosa', colores: [C.blanco, C.crema] },
  { n: 275, nombre: 'Ramo de novia en cascada', categoria: 'bodas', resumen: 'Dalia, peonía, paniculata, eucalipto y verdes colgantes.', descripcion: ['Ramo de novia en cascada con dalia, peonía, paniculata, eucalipto y verdes colgantes.'], aPresupuesto: true, forma: 'ramo', flor: 'mixta', colores: [C.blanco, C.rosaClaro, C.crema] },
  { n: 267, nombre: 'Ramo de novia preservado', categoria: 'bodas', resumen: 'Rosas y flores preservadas en rosa empolvado. Se conserva de recuerdo.', descripcion: ['Ramo de novia con rosas y flores preservadas en tonos rosa empolvado y eucalipto. Se conserva como recuerdo.'], aPresupuesto: true, forma: 'ramo', flor: 'rosa', colores: [C.rosaClaro, C.crema] },
  { n: 268, nombre: 'Prendido de novio silvestre', categoria: 'bodas', resumen: 'Prendido con rosa, lisianthus, margaritas y astilbe.', descripcion: ['Prendido con rosa, lisianthus, margaritas y astilbe.'], aPresupuesto: true, forma: 'tallo', flor: 'margarita', colores: [C.blanco, C.rosaClaro] },
  { n: 274, nombre: 'Tocado de flores preservadas', categoria: 'bodas', resumen: 'Tocado para el pelo de flores preservadas en rosa y crema.', descripcion: ['Tocado de flores preservadas en tonos rosa y crema para el pelo. Para novias, invitadas o comuniones.'], aPresupuesto: true, forma: 'corona', flor: 'espiga', colores: [C.rosaClaro, C.crema] },
  { n: 302, nombre: 'Adorno del coche de novios', categoria: 'bodas', resumen: 'Lisianthus, paniculata, olivo y lazos de tul blanco para el coche.', descripcion: ['Adornos para el coche con lisianthus, paniculata, olivo y lazos de tul blanco.'], aPresupuesto: true, forma: 'ramo', flor: 'hojas', colores: [C.blanco, C.verde] },
  { n: 324, nombre: 'Decoración de iglesia para boda', categoria: 'bodas', resumen: 'Decoración completa de iglesia: altar, reclinatorios y bancos.', descripcion: ['Decoración completa de iglesia: altar, reclinatorios y bancos.'], aPresupuesto: true, forma: 'centro', flor: 'lirio', colores: [C.blanco, C.verde] },
  { n: 347, nombre: 'Arco floral para ceremonia', categoria: 'bodas', resumen: 'Arco de flores silvestres de colores para ceremonias al aire libre.', descripcion: ['Arco de flores silvestres de colores para ceremonias al aire libre.'], aPresupuesto: true, forma: 'corona', flor: 'mixta', colores: [C.rosa, C.amarillo, C.lila, C.blanco] },
];

export const PRODUCTOS_LOLI: Producto[] = [...NAVIDAD, ...RAMOS, ...PLANTAS, ...CENTROS, ...FUNERARIO, ...SECAS, ...REGALOS, ...BODAS].map(loli);
