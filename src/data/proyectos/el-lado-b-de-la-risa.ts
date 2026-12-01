import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

export default {
  slug: 'el-lado-b-de-la-risa',
  title: 'El lado b de la risa',
  titleSize: 104,
  category: 'Diseño web',
  subtitle: tx('Micrositio experimental · Diseño Editorial II · UADE 2025', 'Experimental microsite · Editorial Design II · UADE 2025'),
  description: tx('El lado B de la risa: micrositio experimental sobre cómo sentimos en la era digital.', 'The B-side of laughter: an experimental microsite about how we feel in the digital age.'),
  hero: img('ladob/portada', tx('Pantallas del micrositio El lado b de la risa y su isologo', 'Screens from the B-side of laughter microsite and its logo')),
  heroPos: 'center',
  align: 'left',
  more: ['afrodita', 'pedaleando', 'tecnicas-graficas'],
  blocks: [
    { type: 'pitch', id: 'concepto', stickers: [
        { src: '/img/p/ladob/miscelanea-gota.svg', x: 4, y: 48, w: 15, rot: -12 },
        { src: '/img/p/ladob/personaje.svg', x: 30, y: 22, w: 34, rot: 0 },
        { src: '/img/p/ladob/globo.svg', x: 62, y: 2, w: 34, rot: 4 },
        { src: '/img/p/ladob/el-derretida.webp', x: 2, y: 4, w: 19, rot: -10 },
        { src: '/img/p/ladob/el-corazon.webp', x: 70, y: 52, w: 20, rot: 10 },
        { src: '/img/p/ladob/el-auriculares.webp', x: 50, y: 70, w: 16, rot: -8 },
        { src: '/img/p/ladob/ui-play.webp', x: 22, y: 76, w: 10, rot: 0 },
      ], text: tx(
      'El lado B de la risa es un micrositio experimental que deriva del universo principal de El Manual de la Risa.\n\nMientras el sitio madre explora la risa desde una mirada más amplia e informativa, este espacio se enfoca en su costado más absurdo, incómodo y caótico, transformando la navegación en una experiencia interactiva, inmersiva y emocional.',
      'The B-side of laughter is an experimental microsite that grows out of the main universe of The Laughter Manual.\n\nWhile the parent site explores laughter from a broader, informative angle, this space focuses on its most absurd, uncomfortable and chaotic side, turning navigation into an interactive, immersive and emotional experience.') },
    { type: 'story', line: true, layout: 'center', title: tx('Descripción del micrositio', 'About the microsite'), text: tx(
      'Este micrositio **explora cómo sentimos en la era digital**, en un mundo donde las emociones viajan por pantallas, emojis, videollamadas y canciones que se vuelven parte del clima afectivo global. A través de cápsulas de lectura, datos interactivos, visualizaciones y pequeñas experiencias, el sitio invita a descubrir cómo la vida online moldea nuestros vínculos, nuestros estados de ánimo y la forma en que nos conectamos con los demás.\n\nEs un recorrido sensible y contemporáneo que combina información, interacción y diseño emocional para mostrar que, aunque el mundo sea cada vez más digital, las emociones siguen siendo profundamente humanas.',
      'This microsite **explores how we feel in the digital age**, in a world where emotions travel through screens, emojis, video calls and songs that become part of the global emotional climate. Through short reads, interactive data, visualisations and small experiences, the site invites you to discover how online life shapes our relationships, our moods and the way we connect with others.\n\nIt is a sensitive, contemporary journey that combines information, interaction and emotional design to show that, even as the world grows more digital, emotions remain deeply human.',
      'Un recorrido que **explora cómo sentimos en la era digital**: aunque el mundo sea cada vez más digital, las emociones siguen siendo profundamente humanas.',
      'A journey that **explores how we feel in the digital age**: even as the world grows more digital, emotions remain deeply human.') },
    { type: 'brand', id: 'sistema', line: true, title: tx('Marca visual', 'Visual identity'), alt: tx('Isologo de El lado b de la risa', 'The B-side of laughter logo lockup'), text: tx(
      'El logo **parte de un emoticón clásico** y lo reinterpreta: un mismo gesto puede leerse como risa, ironía, incomodidad o complicidad.',
      'The logo **starts from a classic emoticon** and reinterprets it: one gesture can read as laughter, irony, discomfort or complicity.') },
    { type: 'story', layout: 'side', title: tx('Paleta', 'Palette'), text: tx(
      '**La paleta combina 2 colores del sitio madre y agrega 2 colores particulares, que lo diferencian.** Para mantener una coherencia visual en el sistema gráfico, decidimos mantener los colores azul y amarillo lima y a estos, agregarles 2 colores representativos para cada micrositio. En este caso el lila, que es el color principal del sitio y además remite al entorno digital y a la estética contemporánea y un bordó que acompaña y aporta un poco de calidez y cercanía emocional.',
      '**The palette combines 2 colours from the parent site and adds 2 of its own that set it apart.** To keep the system coherent, we kept the blue and lime yellow and added 2 colours for each microsite. Here, lilac is the main colour, evoking the digital environment and a contemporary aesthetic, and burgundy brings some warmth and emotional closeness.',
      '**2 colores del sitio madre y 2 propios:** lila, que remite al entorno digital, y un bordó que aporta calidez.',
      '**2 colours from the parent site and 2 of its own:** a digital lilac and a warm burgundy.'),
      colors: ['#822c53', '#c8a8fe', '#293288', '#dce75d'] },
    { type: 'deck', id: 'desarrollo', line: true, title: tx('Elementos gráficos', 'Graphic elements'), text: tx(
      '**Emojis**, **formas redondeadas**, botones y un personaje/usuario que se asoma y comenta la información.',
      '**Emojis**, **rounded shapes**, buttons and a character/user who peeks in and comments.'),
      cards: [
        { title: tx('Emojis', 'Emojis'), image: img('ladob/deck-emojis', tx('Emojis: cara derretida, corazón vendado, cara suplicante, persona bailando y libro', 'Emojis: melting face, mending heart, pleading face, dancer and book')) },
        { title: tx('Cultura pop', 'Pop culture'), image: img('ladob/deck-pop', tx('Vinilo, auriculares y claqueta', 'Vinyl record, headphones and clapperboard')) },
        { title: tx('Personaje y misceláneas', 'Character and extras'), image: img('ladob/deck-personaje', tx('El personaje que se asoma, un globo de diálogo y una miscelánea', 'The peeking character, a speech bubble and a decorative shape')) },
        { title: tx('Contenedores redondeados', 'Rounded containers'), image: img('ladob/deck-arcos', tx('Tres arcos con degradé bordó, azul y lima', 'Three arches with burgundy, blue and lime gradients')) },
        { title: tx('Botones y llamados a la acción', 'Buttons and calls to action'), glow: true, image: img('ladob/deck-botones', tx('Botones de sumar, reproducir, me gusta, compartir y enviar', 'Add, play, like, share and send buttons')) },
      ] },
    { type: 'panel', id: 'mapa', line: true, title: tx('Mapa de contenidos', 'Content map'), image: img('ladob/mapa-contenidos.svg', tx('Mapa de contenidos: Historias, Emociones en el mundo, En la cultura pop, Voces invitadas y Lenguajes de la emoción', 'Content map: Stories, Emotions around the world, In pop culture, Guest voices and Languages of emotion')) },
    { type: 'prototype', id: 'prototipo', line: true, title: tx('Prototipo', 'Prototype'), text: tx('Recorré el micrositio **sin salir de esta página.**', 'Browse the microsite **without leaving this page.**'),
      poster: img('ladob/proto-pantalla', tx('Pantalla de inicio del micrositio El lado b de la risa', 'Home screen of the B-side of laughter microsite')),
      embed: 'https://embed.figma.com/proto/eacILCn54xZUOptIhx6Wn2/El-lado-B-de-la-risa?node-id=545-1572&page-id=181%3A555&starting-point-node-id=545%3A1572&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&embed-host=portfolio',
      embedMobile: 'https://embed.figma.com/proto/eacILCn54xZUOptIhx6Wn2/El-lado-B-de-la-risa?node-id=269-1612&page-id=181%3A555&starting-point-node-id=269%3A1612&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&embed-host=portfolio',
      desktop: 'https://www.figma.com/proto/eacILCn54xZUOptIhx6Wn2/El-lado-B-de-la-risa?node-id=545-1572&t=2Eev06VGoG3bmC7X-1&scaling=scale-down-width&content-scaling=fixed&page-id=181%3A555&starting-point-node-id=545%3A1572',
      mobile: 'https://www.figma.com/proto/eacILCn54xZUOptIhx6Wn2/El-lado-B-de-la-risa?node-id=269-1612&t=Y50AeDsvcTUCAi4I-1&scaling=min-zoom&content-scaling=fixed&page-id=181%3A555&starting-point-node-id=269%3A1612' },
  ],
} satisfies ProjectPage;
