/** Imágenes en public/img/p (generadas por scripts/prepare-projects.py): toma el tamaño real de media.json. */
import sizes from './media.json';
import type { Img } from './proyectos/types';

export const img = (name: string, alt: string): Img => {
  const s = (sizes as unknown as Record<string, number[]>)[name];
  if (!s) throw new Error(`No existe la imagen "${name}" en media.json (scripts/prepare-projects.py)`);
  return { src: `/img/p/${name}${name.endsWith('.svg') ? '' : '.webp'}`, w: s[0], h: s[1], alt };
};
