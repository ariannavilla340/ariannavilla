import t from '../figma-texts.json';
import type { ProjectPage } from './types';

export default {
  slug: 'raices-profundas',
  title: 'Raices profundas',
  titleSize: 127,
  category: 'Ilustración',
  // REVISAR: en el Figma este subtítulo es el mismo del proyecto de tarot.
  subtitle: t['2005:767'],
  description: 'Raíces profundas, un libro álbum ilustrado sobre una familia de zapallos que nace de un mismo árbol.',
  hero: { src: '/img/raices/hero.webp', w: 1440, h: 609, alt: 'Doble página del libro Raíces profundas y taza ilustrada' },
  end: 8863,
  more: ['arcanos-del-tarot', 'animales-exoticos', 'tecnicas-graficas', 'el-gato-negro'],
  blocks: [
    { type: 'pitch', y: 1153, text: t['2005:769'], decor: [{ src: '/img/raices/746.webp', x: 54, y: -41, w: 647 }] },
    { type: 'concept', id: 'concepto', y: 1415, line: true, word: 'Pertenencia', text: t['2005:771'] },
    { type: 'heading', id: 'desarrollo', y: 1909, line: true, text: 'Desarrollo', textY: 2035 },
    { type: 'system', y: 2122, text: t['2005:772'], banner: 'raices', bannerAlt: 'Animación con los elementos gráficos de Raíces profundas', dot: 72,
      fonts: [ { label: 'Montserrat', family: "'Montserrat', sans-serif", href: 'https://fonts.google.com/specimen/Montserrat' } ],
      colors: ['#77b5cf', '#edbcd9', '#ec6c2f', '#fab52f', '#aea535'] },
    { type: 'editorial', y: 2829, title: 'Diseño editorial', text: t['2005:829'],
      images: [ { src: '/img/raices/editorial1.webp', w: 852, h: 288, alt: 'Doble página con retratos familiares enmarcados' }, { src: '/img/raices/editorial2.webp', w: 854, h: 288, alt: 'Doble página con las raíces bajo tierra' } ],
      decor: [{ src: '/img/raices/744.webp', blend: 'color-burn', x: 921, y: -169, w: 481 }] },
    { type: 'panel', y: 3630, title: 'resolución de dobles páginas', image: { src: '/img/raices/dobles.webp', w: 1296, h: 715, alt: 'Todas las dobles páginas del libro Raíces profundas' } },
    { type: 'techniques', y: 4506, title: 'las técnicas aliadas', text: t['2005:859'], frames: 7 },
    { type: 'character', y: 5379, title: 'construcción de personaje', text: t['2005:858'], image: { src: '/img/raices/745.webp', w: 854, h: 774, alt: 'La tía Federica, un personaje con forma de calabaza' } },
    { type: 'action', id: 'sistema', y: 6211, line: true, title: 'eL sistema en acción', text: t['2005:830'], book: 'raices', decor: [{ src: '/img/raices/743.webp', blend: 'color-burn', x: 0, y: 20, w: 1440, side: 'left' }] },
    { type: 'extras', y: 6944, line: true, title: 'Piezas extra', text: t['2005:831'],
      images: [ { src: '/img/raices/extra1.webp', w: 426, h: 320, alt: 'Taza con los retratos de la familia' }, { src: '/img/raices/extra2.webp', w: 403, h: 320, alt: 'Plato con guarda de marcos ilustrados' } ],
      row: { src: '/img/raices/extras-row.webp', w: 1440, h: 450, alt: 'Taza y plato en distintas escenas' } },
    { type: 'mockups', id: 'mockups', y: 7879, line: true, set: 'raices', name: 'Raices profundas' },
  ],
} satisfies ProjectPage;
