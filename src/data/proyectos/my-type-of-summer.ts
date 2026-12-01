import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

const K = '/img/p/koreia/';
const GRUPO = tx('Trabajo grupal', 'Group work');
const MIO = tx('Trabajo individual', 'Individual work');
/* punto focal de las fotos apaisadas, para cuando el carrusel iguala las alturas */
const FOCO: Record<string, string> = { 'f-canasto.webp': '64% center', 'f-coco.webp': '50% center', 'f-burbujas.webp': '50% center' };
const k = (name: string, es: string, en: string) => img(`koreia/${name}`, tx(es, en));

/* Visor giratorio: las caras de cada caja salen de su troquel (TP3, «A4 para imprimir») */
const turn = (id: string, name: string, color: string, w: number, h: number, d: number, ph: number) => {
  const f = (side: string, es: string, en: string) => k(`360/${id}-${side}`, `${name}: ${es}`, `${name}: ${en}`);
  return { id, name, color, spin: `${K}giro/${id}`,
    box: { w, h, d, front: f('front', 'frente de la caja', 'front of the box'), back: f('back', 'dorso de la caja', 'back of the box'), left: f('left', 'lateral de la caja con la ventana', 'box side with the window'), right: f('right', 'lateral de la caja con los sellos', 'box side with the seals'), top: f('top', 'tapa de la caja', 'top of the box'), bottom: f('bottom', 'base de la caja', 'bottom of the box') },
    pack: { h: ph, front: k(`360/envase-${id}-frente`, `${name}: frente del envase`, `${name}: front of the container`), back: k(`360/envase-${id}-dorso`, `${name}: dorso del envase`, `${name}: back of the container`) } };
};

/* Textos técnicos que se repiten en las tres fichas de envases (pieza editorial, páginas 22 a 24) */
const TAPA = tx('Tapa', 'Cap');
const CUERPO = tx('Cuerpo', 'Body');
const GRAFICA = tx('Gráfica', 'Graphics');
const TERMINACION = tx('Terminación', 'Finish');
const ROSCA = tx('Rosca', 'Thread');
const TAMPO = tx('Impresión directa por **tampografía**.', 'Direct **pad printing**.');
const RELIEVE = tx('Sobre relieve orgánico integrado mediante moldeo por inyección. Diseño de matriz con cavidades y salientes para la tapa.', 'Organic raised relief built in through injection moulding. Mould designed with cavities and ridges for the cap.');
const CIERRE = tx('Sistema de cierre a rosca continua.', 'Continuous-thread closure.');
const pp = (es: string, en: string) => tx(`**Material:** Plástico PP\n**Color:** pigmento ${es} incorporado directamente a la resina plástica durante su procesamiento.\n**Cierre:** Rosca continua`, `**Material:** PP plastic\n**Colour:** ${en} pigment added directly to the plastic resin during processing.\n**Closure:** continuous thread`);
const pet = (es: string, en: string) => tx(`**Material:** Plástico PET\n**Color:** pigmento ${es} incorporado directamente a la resina plástica durante su procesamiento.`, `**Material:** PET plastic\n**Colour:** ${en} pigment added directly to the plastic resin during processing.`);

export default {
  slug: 'my-type-of-summer',
  title: 'My type of Summer',
  titleSize: 104,
  category: 'Packaging',
  subtitle: tx('Kit de verano para Koreia · Diseño de productos y envases · UADE 2026', 'A summer kit for Koreia · Product and Packaging Design · UADE 2026'),
  team: 'García Villamayor Carolina, Larrosa Catalina, Villa Loret de Mola Arianna',
  note: tx('**Proyecto académico** inspirado en Koreia, una marca existente. No es un trabajo oficial de la marca ni una colaboración comercial.', '**Academic project** inspired by Koreia, an existing brand. It is not official brand work or a commercial collaboration.'),
  description: tx('My type of Summer: una línea de maquillaje de verano para Koreia, con su kit reutilizable en formato neceser.', 'My type of Summer: a summer make-up line for Koreia, with a reusable pouch kit.'),
  hero: k('portada', 'Los tres productos de la línea My type of Summer: la máscara Clear Glow entre pepinos, las gotas Sunkissed entre cocos y la tinta Juicy Tint entre frutillas y sandía', 'The three My type of Summer products: Clear Glow mascara among cucumbers, Sunkissed drops among coconuts and Juicy Tint among strawberries and watermelon'),
  heroWhole: true,
  more: [],
  blocks: [
    { type: 'pitch', id: 'concepto', stickers: [
        { src: `${K}sk-tipo-violeta-claro.webp`, x: 24, y: 8, w: 46, rot: -4 },
        { src: `${K}sk-concha.webp`, x: 77, y: 10, w: 17, rot: 10 },
        { src: `${K}sk-sombrilla.webp`, x: 4, y: 28, w: 16, rot: -10 },
        { src: `${K}sk-caracol.webp`, x: 69, y: 56, w: 18, rot: 8 },
      ], text: tx(
      '**My type of Summer** es una línea de maquillaje planteada para Koreia: **tres esenciales que combinan color, luminosidad y definición** para lograr un look fresco y natural.\n\nLa marca, la línea y sus envases los trabajamos **en grupo**; después, cada integrante desarrolló su propio kit. El mío es el **neceser reutilizable**, con su faja y las piezas que lo acompañan.',
      '**My type of Summer** is a make-up line proposed for Koreia: **three essentials combining colour, glow and definition** for a fresh, natural look.\n\nWe worked on the brand, the line and its containers **as a group**; then each member developed her own kit. Mine is the **reusable pouch**, with its sleeve and companion pieces.') },

    { type: 'chapter', id: 'grupo', line: true, kicker: GRUPO, title: tx('La línea', 'The line'), text: tx(
      'La identidad, el concepto y el desarrollo general de **My Type of Summer**, la línea que creamos entre las tres.',
      'The identity, concept and overall development of **My Type of Summer**, the line the three of us created.') },
    { type: 'profile', title: tx('Perfil de marca', 'Brand profile'), text: tx(
      'Koreia es una **marca argentina** de cuidado personal y skincare, lanzada en **2026** por el grupo Buhl, vinculado a Ferrini. Su propuesta se relaciona con el interés por la **cosmética coreana** y busca acercar el cuidado de la piel mediante productos accesibles y rutinas cotidianas.',
      'Koreia is an **Argentine** personal care and skincare **brand**, launched in **2026** by the Buhl group, linked to Ferrini. It draws on the interest in **Korean cosmetics** and aims to bring skincare closer through accessible products and everyday routines.'),
      image: k('marca-principal', 'Koreia, My type of skincare: productos de la marca sobre pedestales de colores con burbujas', 'Koreia, My type of skincare: the brand’s products on colourful stands with bubbles'),
      asks: tx('¿Qué define a la marca?', 'What defines the brand?'),
      traits: [
        { name: tx('Cuidado cotidiano', 'Everyday care'), text: tx('Productos que se incorporan fácilmente a la rutina.', 'Products that fit easily into a routine.') },
        { name: tx('Accesibilidad', 'Accessibility'), text: tx('Una propuesta que busca acercar el skincare a más personas.', 'A proposal that aims to bring skincare to more people.') },
        { name: tx('Inspirado en cosmética coreana', 'Inspired by Korean cosmetics'), text: tx('Tiene una conexión con una categoría que combina cuidado, innovación y belleza.', 'It connects with a category that combines care, innovation and beauty.') },
        { name: tx('Variedades de necesidades', 'A range of needs'), text: tx('Productos faciales y corporales para distintos momentos del cuidado personal.', 'Face and body products for different moments of personal care.') },
      ],
      products: tx('Productos de la marca', 'The brand’s products'),
      productsText: tx('Distinguen los productos a través de diferentes categorías.', 'Products are organised into different categories.'),
      categories: [
        { title: tx('Línea de cuidado de la piel', 'Skincare line'), image: k('cat-cuidado', 'My type of Care: una chica sostiene el gel para pieles acneicas', 'My type of Care: a girl holding the gel for acne-prone skin') },
        { title: tx('Rutina de cuerpo', 'Body routine'), image: k('cat-cuerpo', 'My type of Me-Time: espuma de baño cítrica', 'My type of Me-Time: citrus bath foam') },
        { title: tx('Rutina para la piel', 'Skin routine'), image: k('cat-rutina', 'My type of Routine: agua micelar', 'My type of Routine: micellar water') },
        { title: tx('Línea de bálsamos', 'Balm line'), image: k('cat-balsamos', 'My type of obsession: bálsamo labial de frutilla', 'My type of obsession: strawberry lip balm') },
      ] },
    { type: 'story', line: true, layout: 'flip', title: tx('Un glow que se siente en la piel', 'A glow you can feel on your skin'), subtitle: tx('Concepto de la línea', 'Line concept'), text: tx(
      'Una nueva forma de vivir el verano a través del cuidado y el color. **Tres esenciales** para aportar luminosidad, color y brillo, acompañando una **belleza espontánea que se adapta a cada persona y a cada momento**.\n\nPensada para **jóvenes de entre 16 y 25 años** que buscan expresar su estilo personal a través del maquillaje, pero prefieren looks frescos, naturales y luminosos.',
      'A new way to live the summer through care and colour. **Three essentials** that bring glow, colour and shine to a **spontaneous beauty that adapts to every person and every moment**.\n\nDesigned for **16- to 25-year-olds** who want to express their personal style through make-up, but prefer fresh, natural, luminous looks.'),
      media: [{ image: k('f-cartera', 'Una mano guarda los tres productos en una cartera rosa', 'A hand placing the three products in a pink bag') }, { image: k('f-playa-chicas', 'Tres chicas en un puesto de playa', 'Three girls at a beach stand') }], cols: 2, even: '4/5' },
    { type: 'story', line: true, layout: 'side', title: tx('Situaciones de uso', 'Moments of use'), text: tx(
      '**01. Slow mornings**\nUn comienzo sin apuros. Un toque de bronceado, mejillas sonrosadas y pestañas definidas para acompañar las primeras horas del día.\n\n**02. Beach day**\nSol, aire libre y cero complicaciones. Luminosidad y color natural para disfrutar del verano con lo justo.\n\n**03. Golden hour**\nLa hora dorada tiene su encanto. Realzá el bronceado, intensificá el color de tus labios y mejillas y dejá que el sol haga lo suyo.\n\n**04. Summer night**\nEl día termina, el verano continúa. Subí un poquito la intensidad del color, definí tu mirada y preparate para una noche más.',
      '**01. Slow mornings**\nAn unhurried start. A touch of tan, rosy cheeks and defined lashes for the first hours of the day.\n\n**02. Beach day**\nSun, open air and zero fuss. Natural glow and colour to enjoy the summer with just enough.\n\n**03. Golden hour**\nThe golden hour has its charm. Boost your tan, deepen the colour of lips and cheeks, and let the sun do the rest.\n\n**04. Summer night**\nThe day ends, summer carries on. Turn the colour up a little, define your eyes and get ready for one more night.'),
      media: [{ image: k('f-espejo', 'Tres chicas maquillándose frente al espejo con los productos', 'Three girls doing their make-up in the mirror with the products') }] },
    { type: 'story', line: true, layout: 'flip', title: tx('Our type of summer', 'Our type of summer'), subtitle: GRUPO, text: tx(
      '**El diseño de la nueva línea** que planteamos busca introducir a Koreia en el universo del maquillaje, ampliando su identidad visual sin perder su esencia vinculada al skincare y al cuidado de la piel.\n\nSe seleccionaron **tonos vibrantes** que aportan la energía del verano: cada producto combina una tapa de color intenso con un cuerpo más claro para generar **contraste**. Un **sobre relieve** en las tapas aporta textura y dinamismo y remite al movimiento y la frescura.\n\nLas cajas acompañan con **degradés**, se conserva el logotipo original y se suman **sellos informativos**, como Cruelty Free, en formato sticker.',
      '**The new line** we proposed brings Koreia into the world of make-up, extending its visual identity without losing its roots in skincare.\n\n**Vibrant tones** carry the energy of summer: each product pairs an intense cap with a lighter body to create **contrast**. A **raised relief** on the caps adds texture and movement and evokes freshness.\n\nThe boxes follow with **gradients**, the original logo stays, and **information seals** such as Cruelty Free are added as stickers.'),
      media: [{ image: k('f-pileta', 'Los envases junto a una pileta, sobre una reposera y un flotador', 'The containers by a pool, on a lounger and a float') }, { image: k('f-cajas', 'Las cajas de los tres productos en la arena', 'The boxes of the three products on the sand') }], cols: 2, even: '3/4' },
    { type: 'anatomy', id: 'envases', line: true, title: tx('Información técnica', 'Technical information'), text: tx('Las cajas y los envases de la línea, y la ficha de cada uno.', 'The line’s boxes and containers, and a data sheet for each one.'),
      turn: [turn('gotas', 'Sunkissed Drops', '#642815', 596, 1196, 396, 1079), turn('tinta', 'Juicy Tint', '#a50043', 412, 988, 296, 909), turn('mascara', 'Clear Glow', '#f58500', 346, 1643, 286, 1420)],
      items: [
      { name: 'Sunkissed Drops', kind: tx('Gotitas bronceadoras e iluminadoras', 'Bronzing, illuminating drops'), color: '#5b2a1c',
        image: k('env-gotas', 'Envase de Sunkissed Drops', 'Sunkissed Drops container'), height: 10.5, split: 0.376,
        capHeight: tx('Tapa alto: 4 cm', 'Cap height: 4 cm'), bodyHeight: tx('Cuerpo alto: 6,5 cm', 'Body height: 6.5 cm'),
        capSize: tx('Tapa: ancho 4,1 cm · profundidad 3 cm', 'Cap: 4.1 cm wide · 3 cm deep'), bodySize: tx('Cuerpo: ancho 4,1 cm · profundidad 3 cm', 'Body: 4.1 cm wide · 3 cm deep'),
        left: [{ label: TAPA, text: pp('marrón', 'brown') }, { label: GRAFICA, text: TAMPO }, { label: CUERPO, text: pet('beige', 'beige') }],
        right: [{ label: TERMINACION, text: RELIEVE },
          { label: tx('Dosificador', 'Dispenser'), text: tx('Reductor de salida para la dosificación controlada del producto.', 'Reducer tip for controlled dosing.'), image: k('det-dosificador', 'Detalle del dosificador', 'Close-up of the dispenser') },
          { label: ROSCA, text: CIERRE, image: k('det-rosca-gotas', 'Detalle de la rosca', 'Close-up of the thread') }] },
      { name: 'Juicy Tint', kind: tx('Tinta para rostro y labios', 'Face and lip tint'), color: '#a3103f',
        image: k('env-tinta', 'Envase de Juicy Tint', 'Juicy Tint container'), height: 8, split: 0.4,
        capHeight: tx('Tapa alto: 3 cm', 'Cap height: 3 cm'), bodyHeight: tx('Cuerpo alto: 5 cm', 'Body height: 5 cm'),
        capSize: tx('Tapa: ancho 3 cm · profundidad 2,5 cm', 'Cap: 3 cm wide · 2.5 cm deep'), bodySize: tx('Cuerpo: ancho 3 cm · profundidad 2,5 cm', 'Body: 3 cm wide · 2.5 cm deep'),
        left: [{ label: TAPA, text: pp('magenta', 'magenta') }, { label: GRAFICA, text: TAMPO }, { label: CUERPO, text: pet('rosa', 'pink') }],
        right: [{ label: TERMINACION, text: RELIEVE },
          { label: tx('Aplicador', 'Applicator'), text: tx('Aplicador con punta aterciopelada para la aplicación de la tinta.', 'Velvet-tip applicator for the tint.'), image: k('det-aplicador', 'Detalle del aplicador', 'Close-up of the applicator') },
          { label: ROSCA, text: CIERRE, image: k('det-rosca-tinta', 'Detalle de la rosca', 'Close-up of the thread') }] },
      { name: 'Clear Glow', kind: tx('Máscara transparente', 'Clear mascara'), color: '#c96d00',
        image: k('env-mascara', 'Envase de Clear Glow', 'Clear Glow container'), height: 12.5, split: 0.332,
        capHeight: tx('Tapa alto: 4 cm', 'Cap height: 4 cm'), bodyHeight: tx('Cuerpo alto: 8,5 cm', 'Body height: 8.5 cm'),
        capSize: tx('Tapa: ancho 2,5 cm · profundidad 2,1 cm', 'Cap: 2.5 cm wide · 2.1 cm deep'), bodySize: tx('Cuerpo: ancho 2,5 cm · profundidad 2,1 cm', 'Body: 2.5 cm wide · 2.1 cm deep'),
        left: [{ label: TAPA, text: pp('naranja', 'orange') }, { label: CUERPO, text: pet('amarillo', 'yellow') }, { label: GRAFICA, text: TAMPO }],
        right: [{ label: TERMINACION, text: RELIEVE },
          { label: tx('Cepillo', 'Brush'), text: tx('Cepillo helicoidal de cerdas sintéticas.', 'Spiral brush with synthetic bristles.'), image: k('det-cepillo', 'Detalle del cepillo', 'Close-up of the brush') },
          { label: ROSCA, text: CIERRE, image: k('det-rosca-mascara', 'Detalle de la rosca', 'Close-up of the thread') }] },
    ] },
    { type: 'book', id: 'dossier-grupal', line: true, kicker: GRUPO, title: tx('Dossier de la línea', 'The line dossier'), text: tx('La pieza editorial completa que presentamos en grupo.', 'The complete editorial piece we presented as a group.'), book: 'koreia-grupal' },

    { type: 'chapter', id: 'individual', line: true, kicker: MIO, title: tx('Mi propuesta individual', 'My individual proposal'), text: tx(
      'En grupo desarrollamos la línea **My Type of Summer**, su identidad y su concepto general. Lo que sigue es **mi propuesta**: un kit de productos dentro de esa línea, con concepto y resolución propios.',
      'As a group we developed the **My Type of Summer** line, its identity and general concept. What follows is **my own proposal**: a product kit within that line, with its own concept and execution.') },
    { type: 'story', layout: 'side', title: tx('Hecho para acompañarte', 'Made to stay with you'), subtitle: tx('Concepto', 'Concept'), text: tx(
      'El neceser está pensado como **parte de la experiencia de uso de la línea**. No es solamente un envoltorio que contiene los productos, sino que es un accesorio que extiende el universo de los productos y te permite llevar tus esenciales del verano a donde sea que vayas.\n\n**Idea central:** Tu rutina de verano, siempre con vos.',
      'The pouch is designed as **part of the experience of using the line**. It is not just a wrapper that holds the products: it is an accessory that extends their world and lets you take your summer essentials wherever you go.\n\n**Core idea:** Your summer routine, always with you.'),
      media: [{ image: k('f-canasto', 'Una mano saca el neceser Koreia de un canasto en la playa', 'A hand taking the Koreia pouch out of a basket on the beach') }] },
    { type: 'story', line: true, layout: 'flip', title: tx('El manifiesto', 'The manifesto'), text: tx(
      '**El verano no termina acá…**\nCreemos que las cosas pueden tener más de una sola vida. Por eso, pensamos una propuesta de kit que va más allá de contener. Un espacio para guardar tus esenciales, acompañarte en tus días de playa y seguir formando parte de tus planes mucho después de abrirlo.\n\nSu materialidad está pensada para acompañar el verano, resistir la humedad, convivir con la arena y llevar con vos todo lo que necesitás.\n\nPorque nos gusta aprovechar las cosas, darles nuevos usos y hacer que duren un poco más. **Lo que empieza como packaging, continúa siendo parte de tu día a día.**',
      '**Summer doesn’t end here…**\nWe believe things can have more than one life. So we imagined a kit that does more than contain: a place to keep your essentials, come along on beach days and stay part of your plans long after you open it.\n\nIts materials are chosen for summer: to resist moisture, live with the sand and carry everything you need.\n\nBecause we like to make the most of things, give them new uses and help them last a little longer. **What starts as packaging carries on as part of your everyday life.**'),
      media: [{ image: k('f-neceser-en-uso', 'Dos chicas en la playa mostrando el kit', 'Two girls on the beach showing the kit') }] },
    { type: 'story', id: 'neceser', line: true, layout: 'under', title: tx('El neceser', 'The pouch'), subtitle: tx('Información tecnológica', 'Technical information'), text: tx(
      'Packaging secundario reutilizable en formato neceser, diseñado para contener y transportar los tres productos de la línea “My Type of Summer”. Permite conservar los productos y reutilizar luego el envase como un accesorio personal.\n\n**Medidas:** 20 × 15 × 6 cm\n**Material principal:** PVC flexible transparente.\n**Terminaciones:** vivo estructural en las costuras, para reforzar los bordes y definir la morfología.\n**Cierre:** cinta de zíper con dientes plásticos.\n**Aplicación gráfica:** impresión en DTF UV; permite incorporar la identidad visual con buena definición.\n**Llaveros:** plástico ABS, con acabado superficial brillante y argolla metálica de sujeción.',
      'Reusable secondary packaging in pouch form, designed to hold and carry the three products of the “My Type of Summer” line. It protects the products and can then be reused as a personal accessory.\n\n**Size:** 20 × 15 × 6 cm\n**Main material:** flexible transparent PVC.\n**Finishes:** structural piping on the seams to reinforce edges and define the shape.\n**Closure:** zip tape with plastic teeth.\n**Graphics:** UV DTF printing, which carries the visual identity with good definition.\n**Keyrings:** ABS plastic with a glossy finish and a metal ring.'),
      media: [{ image: k('neceser-blanco', 'Neceser transparente de Koreia con llaveros de coco, flor y ojota, sobre fondo blanco', 'Transparent Koreia pouch with coconut, flower and flip-flop keyrings on a white background') }, { image: k('detalle-dtf', 'Detalle del logo aplicado sobre el PVC transparente', 'Close-up of the logo applied to the clear PVC') }, { image: k('llaveros', 'Detalle de los llaveros de coco, flor y ojota', 'Close-up of the coconut, flower and flip-flop keyrings') }] },
    { type: 'sleeve', id: 'faja', line: true, title: tx('La faja de presentación', 'The presentation sleeve'), text: tx(
      'La pieza se obtiene mediante **troquelado y hendido**, para facilitar su plegado y adaptación al contorno del neceser. **Cartulina triplex de 250 g**, impresa en offset, con laca sectorizada. Contaría con laminado mate como protección superficial y terminación estética.',
      'The piece is **die-cut and creased** so it folds easily around the pouch. **250 gsm triplex board**, offset printed, with spot varnish. It would have a matte laminate for protection and finish.'),
      faces: {
        top: k('faja-arriba', 'Cara superior de la faja, con el logo de Koreia', 'Top of the sleeve with the Koreia logo'),
        front: k('faja-frente', 'Frente de la faja: My type of Summer y los tres productos', 'Front of the sleeve: My type of Summer and the three products'),
        bottom: k('faja-abajo', 'Cara inferior de la faja, con formas de ola', 'Bottom of the sleeve with wave shapes'),
        back: k('faja-dorso', 'Dorso de la faja, con ingredientes y modo de uso', 'Back of the sleeve with ingredients and directions'),
      },
      placed: { image: k('faja-en-neceser', 'La faja colocada sobre el neceser con los productos adentro', 'The sleeve fitted on the pouch with the products inside'),
        text: tx('La faja abraza el neceser y presenta los tres esenciales que lleva adentro.', 'The sleeve wraps the pouch and presents the three essentials inside.') } },
    { type: 'reveal', id: 'carton', line: true, title: tx('Cada esencial en su lugar', 'A place for each essential'), text: tx(
      'Un **cartón diseñado para ir dentro del neceser y sostener los productos**. Cada esencial queda abrazado por una **pequeña faja plástica** que lo mantiene en su lugar y evita que se mueva dentro del neceser.\n\nLa huella de cada envase en la arena marca dónde va cada uno y prolonga el universo del verano.',
      'A **card insert designed to sit inside the pouch and hold the products**. A **small plastic band** hugs each essential, keeping it in place so it can’t move around inside the pouch.\n\nThe imprint of each container in the sand marks where it goes and extends the summer world.'),
      before: k('carton-huecos', 'Frente del cartón: arena con las huellas de los tres productos', 'Front of the insert: sand with the imprints of the three products'),
      after: k('carton-productos', 'El cartón con los tres productos colocados sobre sus huellas', 'The insert with the three products placed on their imprints'),
      on: tx('Colocar los productos', 'Place the products'), off: tx('Sacar los productos', 'Remove the products') },
    { type: 'gift', id: 'regalo', line: true, title: tx('A summer gift for you', 'A summer gift for you'), text: tx(
      'La sumé para darle **más realismo y completar la experiencia de packaging**. Va en el **dorso del cartón que sostiene los productos** y completa la composición de **Koreia sobre la arena**. Del otro lado agradece la elección del kit, para vos o para regalar, e invita a volver con **20% de descuento** (código SUMMER20).',
      'I added it to give **more realism and complete the packaging experience**. It sits **on the back of the card that holds the products** and completes the **Koreia composition on the sand**. The other side thanks you for choosing the kit, for yourself or as a gift, and invites you back with **20% off** (code SUMMER20).'),
      base: k('carton-dorso', 'Dorso del cartón que sostiene los productos: arena lisa', 'Back of the product insert: smooth sand'),
      front: k('tarjeta-frente', 'Frente de la tarjeta: el logo de Koreia marcado en la arena', 'Card front: the Koreia logo pressed into the sand'),
      back: k('tarjeta-dorso', 'Dorso de la tarjeta con el mensaje de agradecimiento y el código de descuento', 'Card back with the thank-you note and discount code'),
      place: { x: 144, y: 163, w: 1278, h: 854 } },
    { type: 'book', id: 'dossier', line: true, kicker: MIO, title: tx('Mi dossier', 'My dossier'), text: tx('El desarrollo completo de mi kit, en formato revista.', 'The full development of my kit, as a magazine.'), book: 'koreia-ari' },
    { type: 'gallery', id: 'mockups', line: true, loop: true, title: tx('Fotos y mockups', 'Photos and mockups'), items: [
      k('f-kit-reposera', 'El kit y los tres productos sobre una isla de arena con reposera', 'The kit and the three products on a sand island with a deckchair'),
      k('f-kit-arena', 'Los productos y el neceser con su faja sobre la arena, con cielo azul', 'The products and the pouch with its sleeve on the sand under a blue sky'),
      k('f-neceser-en-uso', 'Dos chicas en la playa mostrando el kit', 'Two girls on the beach showing the kit'),
      k('f-canasto', 'El neceser en un canasto de playa', 'The pouch in a beach basket'),
      k('f-faja-puesta', 'El kit con la faja, sobre fondo blanco', 'The kit with its sleeve on a white background'),
      k('f-gondola', 'El kit exhibido en la góndola de una tienda', 'The kit displayed on a shop shelf'),
      k('f-red', 'Los tres productos sobre un bolso de red', 'The three products on a net bag'),
      k('f-piedra', 'Los tres productos apoyados sobre piedra', 'The three products resting on stone'),
      k('f-coco', 'Sunkissed Drops flotando en un coco', 'Sunkissed Drops floating in a coconut'),
      k('f-pileta', 'Los productos junto a la pileta', 'The products by the pool'),
      k('f-cajas', 'Las cajas de los productos en la playa', 'The product boxes on the beach'),
      k('f-burbujas', 'Los tres productos sobre pedestales de colores con burbujas', 'The three products on colourful stands with bubbles'),
      k('f-pepino', 'Clear Glow abierto, con rodajas de pepino', 'Clear Glow open, with cucumber slices'),
      k('f-vainilla', 'Sunkissed Drops con coco y vainilla', 'Sunkissed Drops with coconut and vanilla'),
      k('f-sandia', 'Juicy Tint abierto, con frutillas y sandía', 'Juicy Tint open, with strawberries and watermelon'),
      k('f-cartera', 'Los productos en una cartera', 'The products in a bag'),
      k('f-espejo', 'Maquillaje frente al espejo', 'Make-up at the mirror'),
      k('f-playa-chicas', 'Tres chicas en la playa', 'Three girls at the beach'),
    ].map((image) => ({ image, pos: FOCO[image.src.split('/').pop()!] })) },
  ],
} satisfies ProjectPage;
