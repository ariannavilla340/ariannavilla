import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

export default {
  slug: 'pedaleando',
  title: 'Pedaleando a lo largo del tiempo',
  titleSize: 76,
  category: 'Editorial',
  subtitle: tx('200 años de innovación sobre dos ruedas', '200 years of innovation on two wheels'),
  description: tx('Infografía sobre la historia y evolución de la bicicleta desde 1817 hasta hoy.', 'An infographic on the history and evolution of the bicycle from 1817 to today.'),
  hero: img('pedaleando/hero', tx('La infografía Pedaleando a lo largo del tiempo enmarcada, junto a un detalle', 'The Pedalling through time infographic, framed, next to a close-up')),
  more: ['el-gato-negro', 'afrodita', 'tecnicas-graficas'],
  blocks: [
    { type: 'pitch', id: 'concepto', text: tx(
      'Partiendo de la elección de un objeto, en este caso, **la bicicleta**, esta infografía se centra en la **historia y evolución de la misma**. A través de un recorrido visual y cronológico, se investigaron los hitos clave del desarrollo de la bicicleta desde 1817 hasta la actualidad, abordando inventos e inventores claves, transformaciones técnicas, cambios de uso y datos interesantes.\n\nLa elección de esta temática busca reflejar cómo **un objeto cotidiano ha atravesado más de dos siglos de innovación**, convirtiéndose en símbolo de sostenibilidad, libertad y cambio social. Además, se incluyen datos curiosos, comparaciones visuales entre el pasado y la actualidad y contexto global, lo que permite una comprensión más amplia de su relevancia histórica.',
      'Starting from the choice of an object — **the bicycle** — this infographic focuses on its **history and evolution**. Through a visual, chronological journey, it researches the key milestones in the bicycle’s development from 1817 to today: inventions and inventors, technical changes, new uses and interesting facts.\n\nThe theme shows how **an everyday object has gone through more than two centuries of innovation**, becoming a symbol of sustainability, freedom and social change. Fun facts, visual comparisons between past and present, and global context give a broader sense of its historical relevance.',
      'Una infografía sobre **la historia y evolución de la bicicleta**: **un objeto cotidiano que atravesó más de dos siglos de innovación.**',
      'An infographic on **the history and evolution of the bicycle**: **an everyday object with more than two centuries of innovation.**') },
    { type: 'panel', id: 'desarrollo', line: true, title: tx('La infografía', 'The infographic'), text: tx('Tocá la pieza para ampliarla y leerla.', 'Tap the piece to enlarge and read it.'),
      image: img('pedaleando/infografia', tx('Infografía completa Pedaleando a lo largo del tiempo', 'Full infographic Pedalling through time')) },
    { type: 'deck', id: 'sistema', line: true, paper: true, title: tx('Partido gráfico', 'Graphic approach'), text: tx(
      'Una **composición horizontal** recorre la historia de forma cronológica. Naranja y turquesa **marcan el contraste entre pasado y presente**: dibujos de época, íconos vectoriales y retratos.',
      'A **horizontal composition** tells the story chronologically. Orange and turquoise **contrast past and present**: period drawings, vector icons and portraits.'),
      cards: [
        { title: tx('Ciclistas de época', 'Period riders'), image: img('pedaleando/deck-ciclistas', tx('Ilustraciones antiguas de ciclistas en naranja', 'Vintage illustrations of cyclists in orange')) },
        { title: tx('Antes y ahora', 'Then and now'), image: img('pedaleando/deck-bicicletas', tx('Una bicicleta mitad antigua, en naranja, y mitad actual, en turquesa', 'A bicycle that is half vintage, in orange, and half modern, in turquoise')) },
        { title: tx('Tipos de rueda', 'Wheel types'), image: img('pedaleando/deck-ruedas', tx('Las ruedas a lo largo del tiempo', 'Wheels through the ages')) },
        { title: tx('Íconos', 'Icons'), image: img('pedaleando/deck-iconos', tx('Íconos vectoriales de bicicletas actuales y datos', 'Vector icons of modern bicycles and data')) },
        { title: tx('Inventores', 'Inventors'), image: img('pedaleando/deck-inventores', tx('Retratos de los inventores más relevantes', 'Portraits of the most important inventors')) },
      ] },
    { type: 'typo', line: true, title: tx('Color y tipografía', 'Colour and type'), text: tx(
      '**Turquesa** para la frescura de lo actual; **naranja rojizo** para lo retro y lo histórico.',
      '**Turquoise** for the freshness of today; **reddish orange** for the retro and historical.'),
      colors: [
        { name: 'Celadon Green', hex: '#309092', cmyk: '67 · 2 · 0 · 44' },
        { name: 'Vivid Red-Tangelo', hex: '#d4602c', cmyk: '0 · 54 · 80 · 17' },
      ],
      fonts: [
        { name: 'Cheddar Gothic Rough',
          specimen: [img('pedaleando/muestra-cheddar', tx('Muestra de Cheddar Gothic Rough: el título Pedaleando a lo largo del tiempo', 'Cheddar Gothic Rough specimen: the title Pedaleando a lo largo del tiempo'))],
          href: 'https://fonts.adobe.com/fonts/cheddar-gothic-rough', link: tx('Ver en Adobe Fonts', 'View on Adobe Fonts') },
        { name: 'PMN Caecilia LT Pro',
          specimen: [img('pedaleando/muestra-caecilia-bold', tx('Muestra de Caecilia en negrita: las palabras Memoria gráfica', 'Caecilia bold specimen: the words Memoria gráfica'))],
          href: 'https://fonts.adobe.com/fonts/pmn-caecilia', link: tx('Ver en Adobe Fonts', 'View on Adobe Fonts') },
      ] },
    { type: 'panel', id: 'mockups', line: true, title: tx('Mockups', 'Mockups'), image: img('pedaleando/enmarcada', tx('Infografía enmarcada, apoyada en una pared sobre piso de madera', 'Framed infographic leaning against a wall on a wooden floor')) },
  ],
} satisfies ProjectPage;
