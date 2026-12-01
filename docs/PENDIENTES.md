# Pendientes de la tienda

Generado con `npm run comprobar` el 01/12/2026. No edites este archivo: la lista sale de `compartido/pendientes.ts`.

Abiertos: **30** (11 hay que cerrarlos antes de vender; 6, antes de publicar).

## Detectado automáticamente

- Productos confirmados (se ven en la web pública): 88. De ejemplo (solo en las vistas de prueba): 4.
- Productos confirmados con el precio sin confirmar (en la web pública salen sin precio y se encargan por WhatsApp): 88 de 88 → flor-de-pascua-grande, flor-de-pascua-con-angel, flor-de-pascua-en-caja, corona-navidena-con-lazo, corona-de-adviento, colgante-navideno-de-puerta, centro-navideno-feliz-navidad, centro-navideno-blanco, centro-de-mesa-con-flor-de-pascua, cesta-navidena-con-orquidea, bolsa-navidena, ramo-navideno-blanco, ramo-navideno-grande, ramo-navideno-de-24-rosas, ramo-de-12-rosas-rojas, ramo-de-6-rosas-rojas, ramo-de-24-rosas-rojas, ramo-pureza, ramo-de-18-rosas-blancas, ramo-encanto-rosa, ramo-alegria, ramo-lilium-crema, ramo-sonrisa, ramo-dulce-encanto, ramo-romance-rosa, ramo-sueno-en-rosa, ramo-lavanda-grande, ramo-orquidea-fucsia, ramo-bosque-rojo, ramo-toledo, rosa-preservada-en-arpillera, orquidea-amarilla, orquidea-blanca-de-dos-varas, orquidea-blanca-en-cesta, caja-de-plantas-flowers, cesta-de-plantas-variada, jardinera-de-plantas-spring, caja-wood-box-de-plantas, centro-wood-box-lilium, sombrerera-de-flores, caja-rosa-mariposa, cesta-de-lisianthus-y-clavel, cesta-felicidades, cesta-primavera, centro-bajo-rosa-pastel, centro-otonal, centro-para-lapida-rosa, corazon-de-claveles-rojos, centro-de-condolencias-bajo-con-gerbera, centro-de-condolencias-de-liliums, centro-de-condolencias-blanco, centro-de-condolencias-blanco-con-anturio, corazon-blanco-de-claveles, corona-con-banda, corona-blanca, corona-de-rosas, cupula-rosa-roja-love, cupula-rosa-lila-con-osito, cupula-rosa-champan, maceta-preservada-rosa, cesto-preservado, maceta-preservada-granate, inicial-de-flores-preservadas, centro-seco-campestre, ramo-de-nacimiento-de-nino-con-globo, ramo-de-nacimiento-de-nina-con-muneca, cesta-de-nacimiento-con-osito, capazo-de-paniculata-de-colores, orquidea-con-osito-rosa, ramo-felicidades-con-globo, ramo-de-12-rosas-con-osito, caja-corazon-de-rosas-rojas, ramo-de-novia-blanco, ramo-de-novia-en-cascada, ramo-de-novia-preservado, prendido-de-novio-silvestre, tocado-de-flores-preservadas, adorno-del-coche-de-novios, decoracion-de-iglesia-para-boda, arco-floral-para-ceremonia, ramo-variado-de-temporada, ramo-a-tu-medida, crisantemo-en-maceta, jardinera-de-temporada, centro-de-flor-natural, centro-de-flor-artificial, corona-funeraria, centro-para-lapida.
- Productos sin foto real (llevan ilustración): 8 → centro-para-lapida-rosa, corona-con-banda, ramo-de-novia-preservado, arco-floral-para-ceremonia, jarron-de-cristal, caja-de-bombones, peluche, globo.
- Logo: falta (la cabecera escribe el nombre).
- Redes sociales enlazadas: ninguna.
- Festivos cargados hasta el 2027-12-25.
- Pago en la tienda al recoger: desactivado. Bizum anunciado: no.

## Catálogo y precios

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| Que Loli dé por buenos los precios de la selección (los de su hoja del catálogo) y el nombre de cada tamaño cuando hay dos importes. | Los precios de la selección son los de la hoja «Catálogo de productos – Flores Loli», pero siguen sin confirmar (precioConfirmado: false): en la web pública sale «Te decimos el precio por WhatsApp». Donde la hoja tiene dos importes («50,00/60,00») se han puesto como Mediano y Grande. | compartido/catalogo-loli.ts → precio / tamanos, y precioConfirmado: true | Loli | T15 | Antes de vender |
| Que Álvaro y luego Loli revisen la selección del catálogo (T64): qué sobra, qué falta y en qué orden. | Selección de 80 productos de la hoja del catálogo, con Navidad delante. Bodas y eventos va a presupuesto (D-41). Quedan además los 8 productos con foto de la landing y los complementos de ejemplo. | compartido/catalogo-loli.ts | Álvaro | T64 | Antes de publicar |
| Foto para 4 productos de la selección cuya foto no se puede publicar tal cual (n.º 267, 347, 437 y 457: personas, una dedicatoria escrita y nombres en una lápida). Las otras 76 ya están. | Esos 4 llevan su ilustración. No se inventan imágenes. | src/assets/fotos/loli-<n>.jpg y fotos: ['loli-<n>'] en compartido/catalogo-loli.ts | Álvaro | T15 | Antes de publicar |
| Importes habituales del ramo a presupuesto, y el mínimo y el máximo que se aceptan. | Botones de 25, 35, 50 y 75 €; mínimo 20 € y máximo 300 €. | compartido/tienda.ts → ramoAMedida, y precioConfirmado: true en «ramo-a-tu-medida» | Loli |  | Antes de vender |
| Fechas de temporada de crisantemos y de los productos de Navidad (hasta qué día se venden). | Temporadas habituales en España. Fuera de temporada el producto se ve, pero no se puede pedir para esas fechas. | compartido/catalogo.ts → temporada de cada producto | Loli |  | Se puede lanzar sin ello |

## Reparto y fechas

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| Qué festivos cierra, los festivos locales de Toledo de 2027 y qué domingos señalados abre (San Valentín, domingo 14/02/2027; Día de la Madre, domingo 02/05/2027). | Cerrado los domingos y los festivos nacionales y de Castilla-La Mancha de 2026 y 2027 (lista sin confirmar con el calendario oficial). Ningún domingo abierto. | compartido/tienda.ts → festivos y aperturasEspeciales (o día a día desde el panel, pestaña «Calendario») | Loli |  | Antes de vender |
| Que Loli revise la lista de pueblos a 25 km o menos y sus km (si falta alguno o algún precio no le cuadra). | 15 pueblos, con los km por carretera desde la tienda hasta el centro del pueblo calculados con OpenStreetMap el 24/11/2026 y redondeados hacia arriba, a 1 € el km. Otro código postal se remite a WhatsApp. | compartido/tienda.ts → PUEBLOS | Loli |  | Se puede lanzar sin ello |
| Si se puede encargar en la web y pagar al recoger en la tienda (momento del cobro, sin confirmar en la ficha). | Desactivado: en la web se paga siempre al hacer el pedido. | compartido/tienda.ts → pagoEnTienda | Loli |  | Se puede lanzar sin ello |

## Fotos y marca

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| Logo en buena calidad (mejor en SVG o PNG con fondo transparente). | La cabecera escribe «Flores Loli» con la tipografía de la web y los colores del rótulo. | src/assets/logo.svg (o .png) y compartido/negocio.ts → logo; después, `npm run imagenes` para rehacer el icono y la imagen de compartir | Loli | T15 | Se puede lanzar sin ello |
| Fotos reales de los productos que no tienen (de 20 a 30 fotos de trabajos). | Cada producto sin foto lleva una ilustración propia dibujada con código. Hay 15 fotos reales, las de la landing. | src/assets/fotos/<nombre>.jpg y compartido/catalogo.ts → fotos: ['<nombre>'] y fotoAlt | Loli | T15 | Se puede lanzar sin ello |
| Autorización de imagen firmada del equipo que sale en la foto de la fachada. | La foto se usa en la portada y en «Dónde estamos» (el uso en la web se confirmó en T34). No se usa en la imagen de compartir. | src/assets/fotos/fachada.jpg (si no hay autorización, cambiarla por una sin personas) | Loli | T16 | Se puede lanzar sin ello |
| Dirección de la página de Facebook y confirmar que el Instagram @floresyplantasloli está activo. | No se enlaza ninguna red social. | compartido/negocio.ts → redes (url y confirmada: true) | Loli | T13 | Se puede lanzar sin ello |

## Pagos y cuentas

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| Decidir la pasarela de pago y abrir la cuenta a nombre de Loli. Stripe es la recomendada y la que está integrada. | Sin claves, la web pública no cobra: funciona como catálogo y los encargos van por WhatsApp. En las vistas de prueba el pago es simulado. | Servidor propio: /etc/floresloli/entorno → STRIPE_SECRET_KEY y STRIPE_WEBHOOK_SECRET (docs/PUESTA-EN-MARCHA.md, apartado 3) | Álvaro y Loli | T39 | Antes de vender |
| Si se activa Bizum además de la tarjeta (se hace en el panel de Stripe, sin tocar código). | Los textos de la web hablan solo de tarjeta. | Panel de Stripe → Métodos de pago; después compartido/tienda.ts → pago.bizum: true | Álvaro y Loli |  | Se puede lanzar sin ello |
| Contratar el servidor propio (VPS en la UE), prepararlo con servidor/sistema/preparar.sh y dejar en GitHub los datos para publicar. Decidido el 22/11/2026 por los bloqueos de LaLiga a Cloudflare. | Sin servidor, main solo se publica en Cloudflare (pages.dev), que los días de partido puede no cargar en España. | docs/SERVIDOR.md, pasos 1 a 8 | Álvaro | T39 | Antes de publicar |
| Confirmar el proveedor del servidor al contratarlo (el recomendado es OVHcloud) y que los datos quedan en la Unión Europea. | La política de privacidad dice OVHcloud (OVH SAS, Francia), en centros de datos de la Unión Europea. | compartido/negocio.ts → alojamiento | Álvaro |  | Antes de publicar |
| Base de datos y claves de las vistas previas de Cloudflare, para probar la tienda con Loli (diez pedidos de prueba, T23). La compilación ya está cambiada. | Sin base de datos, las vistas previas enseñan la tienda pero no guardan pedidos. | Panel de Cloudflare, solo el entorno Preview (docs/PUESTA-EN-MARCHA.md, apartado 1) | Álvaro |  | Antes de publicar |
| Clave del panel de pedidos y secreto de sesión. | preparar.sh las genera al preparar el servidor; sin ellas nadie puede entrar en el panel. | Servidor propio: /etc/floresloli/entorno → PANEL_CLAVE y SECRETO_SESION. Vistas previas: Cloudflare, entorno Preview | Álvaro |  | Antes de vender |
| Dominio propio para la tienda (a nombre de Loli). Hace falta para el servidor propio y su HTTPS. | https://floresyplantasloli.pages.dev | Registrador del dominio y DNS al servidor (docs/SERVIDOR.md, paso 3); después compartido/negocio.ts → web.url y astro.config.mjs → SITIO (las dos a la vez) | Álvaro y Loli |  | Antes de publicar |
| Correos automáticos al cliente y a la tienda con cada pedido (hace falta un dominio propio verificado en Resend). | Sin correo propio: el cliente recibe el justificante de Stripe y Loli ve los pedidos en el panel. | Servidor propio: /etc/floresloli/entorno → RESEND_API_KEY, CORREO_REMITENTE y CORREO_AVISOS | Álvaro |  | Se puede lanzar sin ello |

## Fiscal y legal

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| IVA de los complementos y del envío. | Flores y plantas al 10 % (ficha); complementos y envío al 21 %. Los precios se muestran siempre con el IVA incluido. | compartido/tienda.ts → iva | Gestor de Loli | T18 | Antes de vender |
| Cómo se factura la venta online (factura simplificada o completa, Verifactu) y quién la emite. | La web no emite facturas. Las condiciones dicen que la factura se pide a la tienda. El panel exporta los pedidos en CSV para el gestor. | src/pages/condiciones-de-venta.astro (apartado «Factura») | Gestor de Loli | T18 | Antes de vender |
| Revisión del aviso legal, la política de privacidad, la de cookies y las condiciones de venta. | Textos completos redactados con los datos de la ficha, sin revisión jurídica. | src/pages/aviso-legal.astro, privacidad.astro, cookies.astro y condiciones-de-venta.astro | Álvaro |  | Antes de vender |
| Compromisos de las condiciones de venta: cambiar una flor por otra parecida, plazo para avisar de un problema, devolución si se cancela antes de prepararlo y hojas de reclamaciones. | Sustitución por flor parecida del mismo valor; aviso de problemas en 24 horas con foto; cancelación con devolución íntegra hasta el día anterior a la entrega; hojas de reclamaciones en la tienda. | compartido/tienda.ts → condiciones, y src/pages/condiciones-de-venta.astro | Loli |  | Antes de vender |
| Domicilio de la titular a efectos del aviso legal. | Se usa la dirección de la tienda (C/ Río Alberche, 30). | compartido/negocio.ts → legal.domicilio | Loli |  | Se puede lanzar sin ello |
| Cuánto tiempo se guardan los datos de quien recibe las flores (nombre, dirección, habitación y dedicatoria). | Se borran solos a los 90 días de la entrega; el resto del pedido se conserva para la contabilidad. | compartido/tienda.ts → privacidad.diasDatosDestinatario (null = no borrar nunca) | Álvaro |  | Se puede lanzar sin ello |
| Contrato de encargo de tratamiento entre Loli e impulsaDT y registro de actividades, antes de guardar datos de clientes. | La política de privacidad nombra a los proveedores (el del servidor, Stripe y, si se activa, Resend) y a impulsaDT como mantenimiento. | Documentos de la agencia; src/pages/privacidad.astro si cambia algún proveedor | Álvaro | T16 y T19 | Antes de vender |

## Decisiones

| Qué falta | Qué hay puesto mientras tanto | Dónde se cambia | Quién | Tarea | Cuándo |
|---|---|---|---|---|---|
| Validar con Loli la voz de marca y si se habla de «nosotras», «nosotros» o «Loli». | Textos en el tono del borrador de voz de marca, sin usar «nosotras» ni «nosotros». | Textos de src/pages y compartido/catalogo.ts | Loli | T11 | Se puede lanzar sin ello |
| Si se quiere medir las visitas. | Sin analítica ni cookies de terceros (decisión del 28/10/2026). Los encargos por WhatsApp siguen empezando por «Hola, quiero hacer un encargo desde la web». | Si se añade: src/layouts/Base.astro y src/pages/cookies.astro (y aviso de cookies si no es analítica sin cookies) | Álvaro |  | Se puede lanzar sin ello |
| Diez pedidos de prueba sin errores, con Loli usando el panel, antes de vender. | Hecha la prueba automática de compra completa (`npm run prueba:compra`) y la revisión en móvil y escritorio. | Vista previa de la rama, con pago simulado o con Stripe en modo prueba | Álvaro y Loli | T23 | Antes de vender |
