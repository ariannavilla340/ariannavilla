/**
 * LISTA DE PROYECTOS (galería, menú y "Más proyectos"). El orden de la lista es el orden de la galería.
 * - published: true  → tiene página propia (src/data/proyectos/<slug>.ts)
 * - published: false → aparece en "Work in progress", sin enlace
 * - hidden: true     → no se muestra (sus archivos se conservan)
 * - tags             → categorías de los filtros de la galería (ver categories.ts)
 */
import type { CategoryId } from './categories';
import { tx } from '../i18n/tx';

export interface Project {
  slug: string;
  title: string;
  category: string;
  tags: CategoryId[];
  image: string;
  alt: string;
  published: boolean;
  hidden?: boolean;
}

const all: Project[] = [
  { slug: 'el-gato-negro', title: 'El gato negro', category: 'Editorial', tags: ['editorial'], image: 'gato', alt: 'Libro abierto de El gato negro con la infografía sobre alcoholismo', published: true },
  { slug: 'arcanos-del-tarot', title: 'Arcanos del tarot', category: 'Ilustración', tags: ['ilustracion'], image: 'tarot', alt: 'Ocho cartas de tarot ilustradas', published: true },
  { slug: 'raices-profundas', title: 'Raices profundas', category: 'Editorial', tags: ['editorial', 'ilustracion'], image: 'raices', alt: 'Libro álbum Raíces Profundas', published: true },
  { slug: 'un-jardin-de-historias', title: tx('Un jardín de historias', 'A garden of stories'), category: 'Ilustración', tags: ['ilustracion', 'editorial'], image: 'jardin', alt: tx('Postales ilustradas de Un jardín de historias', 'Illustrated postcards from A garden of stories'), published: true },
  { slug: 'animales-exoticos', title: 'Animales exóticos', category: 'Ilustración', tags: ['ilustracion', 'editorial'], image: 'animales', alt: 'Libro Mundo animales exóticos', published: true },
  { slug: 'pedaleando', title: tx('Pedaleando a lo largo del tiempo', 'Pedalling through time'), category: 'Editorial', tags: ['editorial'], image: 'pedaleando', alt: 'Infografía enmarcada Pedaleando a lo largo del tiempo', published: true },
  { slug: 'afrodita', title: tx('Afrodita y el muralismo', 'Aphrodite and muralism'), category: 'Editorial', tags: ['editorial', 'branding'], image: 'afrodita', alt: 'Libro Afrodita y el muralismo', published: true },
  { slug: 'tecnicas-graficas', title: tx('Técnicas gráficas', 'Graphic techniques'), category: 'Ilustración', tags: ['ilustracion', 'otros'], image: 'tecnicas', alt: tx('Impresiones de la exploración de técnicas gráficas', 'Prints from the graphic techniques exploration'), published: true },
  { slug: 'el-lado-b-de-la-risa', title: 'El lado b de la risa', category: 'Diseño web', tags: ['digital', 'branding'], image: 'ladob', alt: 'Identidad de El lado b de la risa', published: true },
  { slug: 'my-type-of-summer', title: 'My type of Summer', category: 'Packaging', tags: ['packaging', 'branding'], image: 'mytype', alt: 'Portada del proyecto My type of Summer: los tres productos en la arena', published: true },
  { slug: 'suyu', title: tx('Suyu', 'Suyu'), category: 'Packaging', tags: ['packaging', 'branding'], image: 'suyu', alt: tx('Las tres botellas de té frío Suyu para Inti Zen', 'The three bottles of Suyu iced tea for Inti Zen'), published: true },
  { slug: 'pochoclera-vr', title: tx('Buscando a Nemo', 'Finding Nemo'), category: 'Packaging', tags: ['packaging'], image: 'nemo', alt: tx('Pochoclera de Buscando a Nemo para Cinemark que se transforma en visor VR', 'Finding Nemo popcorn box for Cinemark that becomes a VR viewer'), published: true },
  // Sacado de la galería a pedido (no está en Behance). Para volver a mostrarlo, borrá "hidden".
  { slug: 'city-sounds', title: 'city sounds', category: 'Sistema visual', tags: ['branding'], image: 'citysounds', alt: 'Discos de vinilo City Sounds', published: false, hidden: true },
];

export const projects = all.filter((p) => !p.hidden);
export const bySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existe el proyecto "${slug}" en src/data/projects.ts`);
  return p;
};
