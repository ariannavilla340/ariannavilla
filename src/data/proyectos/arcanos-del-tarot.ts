import t from '../figma-texts.json';
import type { ProjectPage } from './types';

const card = (name: string, label: string) => ({ src: `/img/tarot/${name}.webp`, w: 304, h: 456, alt: `Frente de la carta ${label}` });

export default {
  slug: 'arcanos-del-tarot',
  title: 'Cartas tarot',
  titleSize: 134,
  category: 'Ilustración',
  subtitle: t['2005:635'],
  description: 'Ilustración digital y monotipia: ocho arcanos mayores del tarot reinterpretados a través de los cuentos de los Hermanos Grimm.',
  hero: { src: '/img/tarot/hero.webp', w: 1440, h: 609, alt: 'Cartas de tarot ilustradas y mazo sobre una mesa oscura' },
  end: 7994,
  more: ['raices-profundas', 'animales-exoticos', 'tecnicas-graficas', 'el-gato-negro'],
  blocks: [
    { type: 'pitch', y: 1153, text: t['2005:637'], decor: [{ src: '/img/tarot/617.webp', blend: 'multiply', x: 0, y: -62, w: 624, side: 'left' }] },
    { type: 'concept', id: 'concepto', y: 1415, line: true, word: 'LaDO OSCURO', text: t['2005:639'] },
    { type: 'heading', id: 'desarrollo', y: 2004, line: true, text: 'Desarrollo', textY: 2153 },
    { type: 'system', y: 2240, text: t['2005:640'], banner: 'tarot', bannerAlt: 'Animación con las ilustraciones del sistema de arcanos',
      fonts: [ { label: 'Arcanos', image: { src: '/img/tarot/arcanos.webp', w: 414, h: 92, alt: 'Muestra de la tipografía uncial: “Arcanos”' } } ],
      colors: ['#520b17', '#ffffff', '#ec9b50', '#2d2e37'] },
    { type: 'fronts', y: 2860, title: 'FRentes', text: t['2005:698'],
      cards: [card('luna', 'La luna'), card('diablo', 'El diablo'), card('emperatriz', 'La emperatriz'), card('torre', 'La torre')],
      decor: [{ src: '/img/tarot/612.webp', blend: 'multiply', x: 1063, y: 302, w: 377, side: 'right' }, { src: '/img/tarot/720.webp', blend: 'multiply', x: 0, y: 291, w: 222, side: 'left' }, { src: '/img/tarot/721.webp', blend: 'multiply', x: 0, y: 368, w: 295, side: 'left' }] },
    { type: 'feature', y: 3521, title: 'dorsos', text: t['2005:700'], textX: 623, imageX: 293, imageSide: 'left', image: { src: '/img/tarot/dorso-torre.webp', w: 304, h: 456, alt: 'Dorso de las cartas, con una cerradura ilustrada' }, decor: [{ src: '/img/tarot/613.webp', blend: 'multiply', x: 495, y: -187, w: 349 }] },
    { type: 'textures', y: 4071, title: 'Texturas y tipografías', text: t['2005:711'],
      textures: [ { src: '/img/tarot/textura1.webp', w: 301, h: 715, alt: 'Textura de ladrillos en monotipia' }, { src: '/img/tarot/textura2.webp', w: 304, h: 715, alt: 'Textura oscura en monotipia' } ],
      names: { src: '/img/tarot/nombres.webp', w: 560, h: 380, alt: 'Nombres de las cartas escritos a pluma en tipografía uncial' } },
    { type: 'mirror', y: 4934, title: 'construcción de las ilustraciones', text: t['2005:641'] },
    { type: 'action', id: 'sistema', y: 5965, line: true, title: 'eL sistema en acción', text: t['2005:699'],
      cards: ['El diablo', 'El mago', 'La emperatriz', 'Los enamorados', 'La justicia', 'La luna', 'La muerte', 'La torre'] },
    { type: 'mockups', id: 'mockups', y: 7071, line: true, set: 'tarot', name: 'Arcanos del tarot' },
  ],
} satisfies ProjectPage;
