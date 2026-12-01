/* =====================================================================
   PENDIENTES: todo lo que falta por confirmar o por recibir.

   Es la lista única de «huecos» del proyecto. `npm run comprobar` la
   imprime junto con lo que detecta solo (productos de ejemplo, precios
   sin confirmar, fotos que faltan…) y genera docs/PENDIENTES.md.

   Al resolver uno: cambia el dato en el archivo que indica «donde» y
   borra aquí su entrada (o deja solo lo que siga abierto).
   ===================================================================== */

export interface Pendiente {
  id: string;
  area: 'Catálogo y precios' | 'Reparto y fechas' | 'Fotos y marca' | 'Pagos y cuentas' | 'Fiscal y legal' | 'Decisiones';
  /** Qué falta. */
  que: string;
  /** Qué hay puesto mientras tanto. */
  provisional: string;
  /** Dónde se cambia. */
  donde: string;
  /** Quién lo tiene que dar o decidir. */
  quien: string;
  /** Tarea del centro de mando relacionada. */
  tarea?: string;
  /**
   * 'venta'  = sin esto no se puede cobrar en la web.
   * 'publicar' = conviene cerrarlo antes de fusionar en main.
   * 'no' = se puede lanzar sin ello.
   */
  bloquea: 'venta' | 'publicar' | 'no';
}

export const PENDIENTES: Pendiente[] = [
  /* ---------------- Catálogo y precios ---------------- */
  {
    id: 'precios',
    area: 'Catálogo y precios',
    que: 'Que Loli dé por buenos los precios de la selección (los de su hoja del catálogo) y el nombre de cada tamaño cuando hay dos importes.',
    provisional:
      'Los precios de la selección son los de la hoja «Catálogo de productos – Flores Loli», pero siguen sin confirmar (precioConfirmado: false): en la web pública sale «Te decimos el precio por WhatsApp». Donde la hoja tiene dos importes («50,00/60,00») se han puesto como Mediano y Grande.',
    donde: 'compartido/catalogo-loli.ts → precio / tamanos, y precioConfirmado: true',
    quien: 'Loli',
    tarea: 'T15',
    bloquea: 'venta',
  },
  {
    id: 'seleccion-catalogo',
    area: 'Catálogo y precios',
    que: 'Que Álvaro y luego Loli revisen la selección del catálogo (T64): qué sobra, qué falta y en qué orden.',
    provisional:
      'Selección de 80 productos de la hoja del catálogo, con Navidad delante. Bodas y eventos va a presupuesto (D-41). Quedan además los 8 productos con foto de la landing y los complementos de ejemplo.',
    donde: 'compartido/catalogo-loli.ts',
    quien: 'Álvaro',
    tarea: 'T64',
    bloquea: 'publicar',
  },
  {
    id: 'fotos-catalogo',
    area: 'Catálogo y precios',
    que: 'Foto para 4 productos de la selección cuya foto no se puede publicar tal cual (n.º 267, 347, 437 y 457: personas, una dedicatoria escrita y nombres en una lápida). Las otras 76 ya están.',
    provisional: 'Esos 4 llevan su ilustración. No se inventan imágenes.',
    donde: 'src/assets/fotos/loli-<n>.jpg y fotos: [\'loli-<n>\'] en compartido/catalogo-loli.ts',
    quien: 'Álvaro',
    tarea: 'T15',
    bloquea: 'publicar',
  },
  {
    id: 'ramo-a-medida',
    area: 'Catálogo y precios',
    que: 'Importes habituales del ramo a presupuesto, y el mínimo y el máximo que se aceptan.',
    provisional: 'Botones de 25, 35, 50 y 75 €; mínimo 20 € y máximo 300 €.',
    donde: 'compartido/tienda.ts → ramoAMedida, y precioConfirmado: true en «ramo-a-tu-medida»',
    quien: 'Loli',
    bloquea: 'venta',
  },
  {
    id: 'temporadas',
    area: 'Catálogo y precios',
    que: 'Fechas de temporada de crisantemos y de los productos de Navidad (hasta qué día se venden).',
    provisional: 'Temporadas habituales en España. Fuera de temporada el producto se ve, pero no se puede pedir para esas fechas.',
    donde: 'compartido/catalogo.ts → temporada de cada producto',
    quien: 'Loli',
    bloquea: 'no',
  },

  /* ---------------- Reparto y fechas ---------------- */
  {
    id: 'festivos',
    area: 'Reparto y fechas',
    que: 'Qué festivos cierra, los festivos locales de Toledo de 2027 y qué domingos señalados abre (San Valentín, domingo 14/02/2027; Día de la Madre, domingo 02/05/2027).',
    provisional:
      'Cerrado los domingos y los festivos nacionales y de Castilla-La Mancha de 2026 y 2027 (lista sin confirmar con el calendario oficial). Ningún domingo abierto.',
    donde: 'compartido/tienda.ts → festivos y aperturasEspeciales (o día a día desde el panel, pestaña «Calendario»)',
    quien: 'Loli',
    bloquea: 'venta',
  },
  {
    id: 'pueblos',
    area: 'Reparto y fechas',
    que: 'Que Loli revise la lista de pueblos a 25 km o menos y sus km (si falta alguno o algún precio no le cuadra).',
    provisional:
      '15 pueblos, con los km por carretera desde la tienda hasta el centro del pueblo calculados con OpenStreetMap el 24/11/2026 y redondeados hacia arriba, a 1 € el km. Otro código postal se remite a WhatsApp.',
    donde: 'compartido/tienda.ts → PUEBLOS',
    quien: 'Loli',
    bloquea: 'no',
  },
  {
    id: 'pago-en-tienda',
    area: 'Reparto y fechas',
    que: 'Si se puede encargar en la web y pagar al recoger en la tienda (momento del cobro, sin confirmar en la ficha).',
    provisional: 'Desactivado: en la web se paga siempre al hacer el pedido.',
    donde: 'compartido/tienda.ts → pagoEnTienda',
    quien: 'Loli',
    bloquea: 'no',
  },

  /* ---------------- Fotos y marca ---------------- */
  {
    id: 'logo',
    area: 'Fotos y marca',
    que: 'Logo en buena calidad (mejor en SVG o PNG con fondo transparente).',
    provisional: 'La cabecera escribe «Flores Loli» con la tipografía de la web y los colores del rótulo.',
    donde: 'src/assets/logo.svg (o .png) y compartido/negocio.ts → logo; después, `npm run imagenes` para rehacer el icono y la imagen de compartir',
    quien: 'Loli',
    tarea: 'T15',
    bloquea: 'no',
  },
  {
    id: 'fotos-de-producto',
    area: 'Fotos y marca',
    que: 'Fotos reales de los productos que no tienen (de 20 a 30 fotos de trabajos).',
    provisional: 'Cada producto sin foto lleva una ilustración propia dibujada con código. Hay 15 fotos reales, las de la landing.',
    donde: 'src/assets/fotos/<nombre>.jpg y compartido/catalogo.ts → fotos: [\'<nombre>\'] y fotoAlt',
    quien: 'Loli',
    tarea: 'T15',
    bloquea: 'no',
  },
  {
    id: 'foto-fachada',
    area: 'Fotos y marca',
    que: 'Autorización de imagen firmada del equipo que sale en la foto de la fachada.',
    provisional: 'La foto se usa en la portada y en «Dónde estamos» (el uso en la web se confirmó en T34). No se usa en la imagen de compartir.',
    donde: 'src/assets/fotos/fachada.jpg (si no hay autorización, cambiarla por una sin personas)',
    quien: 'Loli',
    tarea: 'T16',
    bloquea: 'no',
  },
  {
    id: 'redes',
    area: 'Fotos y marca',
    que: 'Dirección de la página de Facebook y confirmar que el Instagram @floresyplantasloli está activo.',
    provisional: 'No se enlaza ninguna red social.',
    donde: 'compartido/negocio.ts → redes (url y confirmada: true)',
    quien: 'Loli',
    tarea: 'T13',
    bloquea: 'no',
  },

  /* ---------------- Pagos y cuentas ---------------- */
  {
    id: 'pasarela',
    area: 'Pagos y cuentas',
    que: 'Decidir la pasarela de pago y abrir la cuenta a nombre de Loli. Stripe es la recomendada y la que está integrada.',
    provisional:
      'Sin claves, la web pública no cobra: funciona como catálogo y los encargos van por WhatsApp. En las vistas de prueba el pago es simulado.',
    donde: 'Servidor propio: /etc/floresloli/entorno → STRIPE_SECRET_KEY y STRIPE_WEBHOOK_SECRET (docs/PUESTA-EN-MARCHA.md, apartado 3)',
    quien: 'Álvaro y Loli',
    tarea: 'T39',
    bloquea: 'venta',
  },
  {
    id: 'bizum',
    area: 'Pagos y cuentas',
    que: 'Si se activa Bizum además de la tarjeta (se hace en el panel de Stripe, sin tocar código).',
    provisional: 'Los textos de la web hablan solo de tarjeta.',
    donde: 'Panel de Stripe → Métodos de pago; después compartido/tienda.ts → pago.bizum: true',
    quien: 'Álvaro y Loli',
    bloquea: 'no',
  },
  {
    id: 'servidor',
    area: 'Pagos y cuentas',
    que: 'Contratar el servidor propio (VPS en la UE), prepararlo con servidor/sistema/preparar.sh y dejar en GitHub los datos para publicar. Decidido el 22/11/2026 por los bloqueos de LaLiga a Cloudflare.',
    provisional: 'Sin servidor, main solo se publica en Cloudflare (pages.dev), que los días de partido puede no cargar en España.',
    donde: 'docs/SERVIDOR.md, pasos 1 a 8',
    quien: 'Álvaro',
    tarea: 'T39',
    bloquea: 'publicar',
  },
  {
    id: 'alojamiento',
    area: 'Pagos y cuentas',
    que: 'Confirmar el proveedor del servidor al contratarlo (el recomendado es OVHcloud) y que los datos quedan en la Unión Europea.',
    provisional: 'La política de privacidad dice OVHcloud (OVH SAS, Francia), en centros de datos de la Unión Europea.',
    donde: 'compartido/negocio.ts → alojamiento',
    quien: 'Álvaro',
    bloquea: 'publicar',
  },
  {
    id: 'vistas-previas',
    area: 'Pagos y cuentas',
    que: 'Base de datos y claves de las vistas previas de Cloudflare, para probar la tienda con Loli (diez pedidos de prueba, T23). La compilación ya está cambiada.',
    provisional: 'Sin base de datos, las vistas previas enseñan la tienda pero no guardan pedidos.',
    donde: 'Panel de Cloudflare, solo el entorno Preview (docs/PUESTA-EN-MARCHA.md, apartado 1)',
    quien: 'Álvaro',
    bloquea: 'publicar',
  },
  {
    id: 'panel-clave',
    area: 'Pagos y cuentas',
    que: 'Clave del panel de pedidos y secreto de sesión.',
    provisional: 'preparar.sh las genera al preparar el servidor; sin ellas nadie puede entrar en el panel.',
    donde: 'Servidor propio: /etc/floresloli/entorno → PANEL_CLAVE y SECRETO_SESION. Vistas previas: Cloudflare, entorno Preview',
    quien: 'Álvaro',
    bloquea: 'venta',
  },
  {
    id: 'dominio',
    area: 'Pagos y cuentas',
    que: 'Dominio propio para la tienda (a nombre de Loli). Hace falta para el servidor propio y su HTTPS.',
    provisional: 'https://floresyplantasloli.pages.dev',
    donde: 'Registrador del dominio y DNS al servidor (docs/SERVIDOR.md, paso 3); después compartido/negocio.ts → web.url y astro.config.mjs → SITIO (las dos a la vez)',
    quien: 'Álvaro y Loli',
    bloquea: 'publicar',
  },
  {
    id: 'correo-avisos',
    area: 'Pagos y cuentas',
    que: 'Correos automáticos al cliente y a la tienda con cada pedido (hace falta un dominio propio verificado en Resend).',
    provisional: 'Sin correo propio: el cliente recibe el justificante de Stripe y Loli ve los pedidos en el panel.',
    donde: 'Servidor propio: /etc/floresloli/entorno → RESEND_API_KEY, CORREO_REMITENTE y CORREO_AVISOS',
    quien: 'Álvaro',
    bloquea: 'no',
  },

  /* ---------------- Fiscal y legal ---------------- */
  {
    id: 'iva',
    area: 'Fiscal y legal',
    que: 'IVA de los complementos y del envío.',
    provisional: 'Flores y plantas al 10 % (ficha); complementos y envío al 21 %. Los precios se muestran siempre con el IVA incluido.',
    donde: 'compartido/tienda.ts → iva',
    quien: 'Gestor de Loli',
    tarea: 'T18',
    bloquea: 'venta',
  },
  {
    id: 'facturas',
    area: 'Fiscal y legal',
    que: 'Cómo se factura la venta online (factura simplificada o completa, Verifactu) y quién la emite.',
    provisional: 'La web no emite facturas. Las condiciones dicen que la factura se pide a la tienda. El panel exporta los pedidos en CSV para el gestor.',
    donde: 'src/pages/condiciones-de-venta.astro (apartado «Factura»)',
    quien: 'Gestor de Loli',
    tarea: 'T18',
    bloquea: 'venta',
  },
  {
    id: 'textos-legales',
    area: 'Fiscal y legal',
    que: 'Revisión del aviso legal, la política de privacidad, la de cookies y las condiciones de venta.',
    provisional: 'Textos completos redactados con los datos de la ficha, sin revisión jurídica.',
    donde: 'src/pages/aviso-legal.astro, privacidad.astro, cookies.astro y condiciones-de-venta.astro',
    quien: 'Álvaro',
    bloquea: 'venta',
  },
  {
    id: 'compromisos-de-venta',
    area: 'Fiscal y legal',
    que: 'Compromisos de las condiciones de venta: cambiar una flor por otra parecida, plazo para avisar de un problema, devolución si se cancela antes de prepararlo y hojas de reclamaciones.',
    provisional:
      'Sustitución por flor parecida del mismo valor; aviso de problemas en 24 horas con foto; cancelación con devolución íntegra hasta el día anterior a la entrega; hojas de reclamaciones en la tienda.',
    donde: 'compartido/tienda.ts → condiciones, y src/pages/condiciones-de-venta.astro',
    quien: 'Loli',
    bloquea: 'venta',
  },
  {
    id: 'domicilio-legal',
    area: 'Fiscal y legal',
    que: 'Domicilio de la titular a efectos del aviso legal.',
    provisional: 'Se usa la dirección de la tienda (C/ Río Alberche, 30).',
    donde: 'compartido/negocio.ts → legal.domicilio',
    quien: 'Loli',
    bloquea: 'no',
  },
  {
    id: 'conservacion-de-datos',
    area: 'Fiscal y legal',
    que: 'Cuánto tiempo se guardan los datos de quien recibe las flores (nombre, dirección, habitación y dedicatoria).',
    provisional: 'Se borran solos a los 90 días de la entrega; el resto del pedido se conserva para la contabilidad.',
    donde: 'compartido/tienda.ts → privacidad.diasDatosDestinatario (null = no borrar nunca)',
    quien: 'Álvaro',
    bloquea: 'no',
  },
  {
    id: 'encargo-de-tratamiento',
    area: 'Fiscal y legal',
    que: 'Contrato de encargo de tratamiento entre Loli e impulsaDT y registro de actividades, antes de guardar datos de clientes.',
    provisional: 'La política de privacidad nombra a los proveedores (el del servidor, Stripe y, si se activa, Resend) y a impulsaDT como mantenimiento.',
    donde: 'Documentos de la agencia; src/pages/privacidad.astro si cambia algún proveedor',
    quien: 'Álvaro',
    tarea: 'T16 y T19',
    bloquea: 'venta',
  },

  /* ---------------- Decisiones ---------------- */
  {
    id: 'voz-de-marca',
    area: 'Decisiones',
    que: 'Validar con Loli la voz de marca y si se habla de «nosotras», «nosotros» o «Loli».',
    provisional: 'Textos en el tono del borrador de voz de marca, sin usar «nosotras» ni «nosotros».',
    donde: 'Textos de src/pages y compartido/catalogo.ts',
    quien: 'Loli',
    tarea: 'T11',
    bloquea: 'no',
  },
  {
    id: 'analitica',
    area: 'Decisiones',
    que: 'Si se quiere medir las visitas.',
    provisional:
      'Sin analítica ni cookies de terceros (decisión del 28/10/2026). Los encargos por WhatsApp siguen empezando por «Hola, quiero hacer un encargo desde la web».',
    donde: 'Si se añade: src/layouts/Base.astro y src/pages/cookies.astro (y aviso de cookies si no es analítica sin cookies)',
    quien: 'Álvaro',
    bloquea: 'no',
  },
  {
    id: 'pedidos-de-prueba',
    area: 'Decisiones',
    que: 'Diez pedidos de prueba sin errores, con Loli usando el panel, antes de vender.',
    provisional: 'Hecha la prueba automática de compra completa (`npm run prueba:compra`) y la revisión en móvil y escritorio.',
    donde: 'Vista previa de la rama, con pago simulado o con Stripe en modo prueba',
    quien: 'Álvaro y Loli',
    tarea: 'T23',
    bloquea: 'venta',
  },
];
