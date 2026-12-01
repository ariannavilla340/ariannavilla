import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

export default {
  slug: 'afrodita',
  title: 'Afrodita y el muralismo',
  titleSize: 96,
  category: 'Editorial',
  subtitle: tx('Olimpo Remix · Tomo 04 · Diseño Editorial I, UADE FADI 2024', 'Olimpo Remix · Volume 04 · Editorial Design I, UADE FADI 2024'),
  description: tx('Afrodita y el muralismo, cuarto tomo de la colección Olimpo Remix: mitología griega y arte urbano.', 'Aphrodite and muralism, fourth volume of the Olimpo Remix collection: Greek mythology and street art.'),
  hero: img('afrodita/hero', tx('Detalle del libro Afrodita y el muralismo: columnas intervenidas con grafiti y una escultura', 'Close-up of the book Aphrodite and muralism: graffiti-covered columns and a sculpture')),
  more: ['el-gato-negro', 'raices-profundas', 'pedaleando'],
  blocks: [
    { type: 'pitch', id: 'concepto', decor: [{ src: '/img/p/afrodita/graf-corazones-a.webp', x: 0, y: -10, w: 96, opacity: 0.34, side: 'left' }, { src: '/img/p/afrodita/graf-conchas.webp', x: 0, y: -20, w: 112, opacity: 0.3, side: 'right' }], text: tx(
      '“Afrodita y el Muralismo” es el cuarto tomo de los cinco que componen la colección “Olimpo Remix”.\n\nEl diseño de esta colección, surgió para la materia Diseño Editorial I, donde el objetivo fue diseñar un proyecto de identidad editorial contemplando una serie de cinco libros. Para ello, buscamos combinar dos temáticas distintas cuyo cruce resultara original y enriquecedor. Así, elegimos la mitología griega y el arte urbano para explorar cómo los dioses siguen resonando en el paisaje visual contemporáneo.\n\nCada libro se centra en una deidad específica y su reflejo en distintas ramas del arte callejero. Afrodita y el Muralismo examina la conexión entre la diosa del amor y la belleza con el muralismo, destacando su presencia en expresiones artísticas actuales.',
      '“Aphrodite and Muralism” is the fourth of the five volumes in the “Olimpo Remix” collection.\n\nThe collection was designed for the Editorial Design I course, where the goal was to create an editorial identity for a series of five books. We combined two different themes whose crossover would be original and enriching: Greek mythology and street art, to explore how the gods still resonate in today’s visual landscape.\n\nEach book focuses on one deity and its reflection in a branch of street art. Aphrodite and Muralism examines the connection between the goddess of love and beauty and muralism, highlighting her presence in current artistic expressions.',
      'Cuarto tomo de **Olimpo Remix**, una colección de cinco libros que cruza **mitología griega y arte urbano**. Este conecta a la diosa del amor y la belleza con el muralismo.',
      'Fourth volume of **Olimpo Remix**, a five-book series crossing **Greek mythology and street art**. This one links the goddess of love and beauty with muralism.') },
    { type: 'story', id: 'desarrollo', line: true, decor: [{ src: '/img/p/afrodita/graf-corazones-b.webp', x: 0, y: 150, w: 100, opacity: 0.26, side: 'right' }, { src: '/img/p/afrodita/graf-trazo-a.webp', x: 0, y: -6, w: 1440, opacity: 0.2, side: 'left' }], layout: 'side', title: tx('El desarrollo editorial', 'Editorial development'), text: tx(
      'El desarrollo editorial que abarcó el proyecto fueron: tapas, guardas, legales, portada, portadilla, índice, aperturas de capítulo y dobles páginas. Se trabajaron también aspectos como: formato, materialidad, lenguaje visual, sistema (con constantes y variables), tipografía, paleta cromática, estructura (uso de grilla) y jerarquías, respetando los diferentes niveles de lectura y teniendo en cuenta el publico objetivo al cual nos dirigíamos.\n\nEl proyecto debía identificarse con alguna editorial en particular, y en nuestro caso nos parecio que nuestro proyecto se identificaba bastante con la editorial “Planeta”, ya que nuestro publio objetivo eran jovenes adultos, entre 18 a 27 años',
      'The editorial work covered covers, endpapers, legal page, title page, half title, contents, chapter openers and spreads. We also worked on format, materials, visual language, system (constants and variables), typography, colour palette, structure (grid) and hierarchy, respecting reading levels and keeping our audience in mind.\n\nThe project had to align with a publisher, and we felt it fit well with “Planeta”, since our audience was young adults aged 18 to 27.',
      'Tapas, guardas, índice, aperturas y dobles páginas, pensadas para **jóvenes adultos de 18 a 27 años**, identificadas con la editorial Planeta.',
      'Covers, endpapers, contents, openers and spreads for **young adults aged 18–27**, aligned with the publisher Planeta.'),
      media: [{ image: img('afrodita/tapa', tx('Libro abierto mostrando tapa, lomo y contratapa', 'Open book showing front cover, spine and back cover')) }] },
    { type: 'showcase', id: 'sistema', line: true, cols: 2, decor: [{ src: '/img/p/afrodita/graf-corazones-a.webp', x: 0, y: 40, w: 84, opacity: 0.24, side: 'left' }], title: tx('Guardas', 'Endpapers'), items: [
      { image: img('afrodita/libro-guardas1', tx('Libro abierto en las guardas del comienzo: columnas griegas en blanco y negro', 'Book open at the front endpapers: black-and-white Greek columns')), title: tx('Al abrir', 'Front endpapers') },
      { image: img('afrodita/libro-guardas2', tx('Libro abierto en las guardas del final: columnas griegas cubiertas de grafiti', 'Book open at the back endpapers: graffiti-covered Greek columns')), title: tx('Al cerrar', 'Back endpapers') },
    ] },
    { type: 'book', id: 'libro', line: true, decor: [{ src: '/img/p/afrodita/graf-conchas.webp', x: 0, y: 60, w: 104, opacity: 0.24, side: 'right' }, { src: '/img/p/afrodita/graf-corazones-b.webp', x: 0, y: 260, w: 92, opacity: 0.24, side: 'left' }], title: tx('Hojeá el libro', 'Flip through the book'), book: 'afrodita' },
    { type: 'mockups', id: 'mockups', line: true, decor: [{ src: '/img/p/afrodita/graf-trazo-a.webp', x: 0, y: -4, w: 1440, opacity: 0.18, side: 'left' }], set: 'afrodita', name: 'Afrodita y el muralismo' },
  ],
} satisfies ProjectPage;
