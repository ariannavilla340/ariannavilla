import t from '../figma-texts.json';
import type { ProjectPage } from './types';

export default {
  slug: 'el-gato-negro',
  title: 'eL GATO NEGRO',
  titleSize: 134,
  category: 'Editorial',
  subtitle: t['2005:507'],
  description: 'Proyecto editorial e infográfico sobre El gato negro de Edgar Allan Poe, construido a partir del concepto Alter Ego.',
  hero: { src: '/img/gato/hero.webp', w: 1440, h: 609, alt: 'Portada y doble página interior del libro El gato negro' },
  end: 8590,
  more: ['arcanos-del-tarot', 'el-lado-b-de-la-risa', 'afrodita'],
  blocks: [
    { type: 'pitch', y: 1153, text: t['2005:509'], decor: [{ src: '/img/gato/face.webp', x: 0, y: 66, w: 765, side: 'left' }] },
    { type: 'concept', id: 'concepto', y: 1415, line: true, word: 'alterego', text: t['2005:511'], aside: { title: '¿Que es un alterego?', text: t['2005:518'] } },
    { type: 'heading', id: 'desarrollo', y: 2161, line: true, text: 'Desarrollo', textY: 2269 },
    { type: 'system', y: 2356, text: t['2005:512'], banner: 'gato', bannerAlt: 'Animación del sistema gráfico de El gato negro',
      fonts: [ { label: 'Proxima Nova', href: 'https://fonts.adobe.com/fonts/proxima-nova' }, { label: 'Source Serif Pro', family: "'Source Serif 4', serif", href: 'https://fonts.google.com/specimen/Source+Serif+4?query=source+serif+pro' } ],
      colors: ['#b41827', '#020202', '#ffffff'] },
    { type: 'feature', y: 3033, title: 'INfografía', text: t['2005:590'], textX: 185, imageX: 623, imageSide: 'right', image: { src: '/img/gato/infografia.webp', w: 744, h: 372, alt: 'Infografía “El crimen en la botella”' } },
    { type: 'feature', y: 3461, title: 'Diagrama', text: t['2005:592'], textX: 733, imageX: 183, imageSide: 'left', image: { src: '/img/gato/diagrama.webp', w: 524, h: 524, alt: 'Diagrama ilustrado “Una voluntad que eclipsa a la otra”' }, decor: [{ src: '/img/gato/rope.webp', x: 1110, y: -145, w: 233 }] },
    { type: 'panel', y: 4099, title: 'Resolución de dobles páginas', image: { src: '/img/gato/dobles.webp', w: 1296, h: 715, alt: 'Todas las dobles páginas del libro El gato negro' } },
    { type: 'book', title: 'Hojeá el libro', book: 'gato' },
    { type: 'action', id: 'sistema', y: 4969, line: true, title: 'eL sistema en acción', text: t['2005:591'],
      hover: [ { name: 's1', count: 3, alt: 'Doble página de apertura' }, { name: 's2', count: 3, alt: 'Doble página con ilustración de la casa en llamas' }, { name: 's3', count: 2, alt: 'Doble página tipográfica “Locura”' } ],
      grid: { title: 'Grilla constructiva', name: 'grilla', alt: 'Infografía y su grilla constructiva' } },
    { type: 'mockups', id: 'mockups', y: 7667, line: true, set: 'gato', name: 'El gato negro' },
  ],
} satisfies ProjectPage;
