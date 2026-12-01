/**
 * Idiomas y versiones para celular.
 * - ui.ts    → textos cortos (menú, títulos, botones, descripciones de imágenes). Clave: el texto en español.
 * - texts.ts → textos largos: traducción al inglés y versiones sintetizadas para celular.
 * Si falta una traducción, la compilación se detiene y avisa cuál es.
 * El sitio imprime ambos idiomas y el CSS muestra el elegido: el cambio es instantáneo.
 */
import { ui } from './ui';
import { texts } from './texts';
import { extra, type Long } from './tx';
import { inline, rich } from '../data/rich';

const long = new Map<string, Long>(texts.map((t) => [t.es, t]));
const find = (es: string) => long.get(es) ?? extra.get(es);

export function en(es: string): string {
  const hit = find(es)?.en ?? ui[es];
  if (hit === undefined) throw new Error(`Falta la traducción al inglés de: ${JSON.stringify(es)} (src/i18n)`);
  return hit;
}

/* Parejas que van juntas en títulos y rótulos cortos, para que no quede una palabra sola abajo. */
const KEEP = /\b(de concientización|de necesidades|the illustrations|and slotting|y encastre|supporting techniques|project gallery|and mockups|universo creativo|creative universe|proyecto favorito|favourite project|gato negro|de pinterest|scientific world|awareness world)\b/gi;
const keep = (s: string) => s.replace(KEEP, (m) => m.replace(/ /g, '\u00a0'));

/* Sin viudas: las dos últimas palabras de cada párrafo quedan siempre juntas (en cualquier navegador). */
const glue = (s: string) => keep(s).split('\n').map((line) => {
  const words = line.trim().split(' ');
  if (words.length < 4) return line;
  const tail = words.slice(-2).join(' ').replace(/\*/g, '');
  return tail.length > 22 ? line : line.replace(/ (?=[^ ]+\s*$)/, '\u00a0');
}).join('\n');

/* Etiquetas propias (x-es, x-en…) para no chocar con estilos existentes sobre span/div */
const render = (es: string, format: (s: string) => string) => {
  const t = find(es);
  const variant = (full: string, short?: string) =>
    short ? `<x-full>${format(glue(full))}</x-full><x-short>${format(glue(short))}</x-short>` : format(glue(full));
  const english = en(es);
  if (english === es && !t?.shortEs) return format(glue(es));
  return `<x-es lang="es">${variant(es, t?.shortEs)}</x-es><x-en lang="en">${variant(english, t?.shortEn)}</x-en>`;
};
/** Texto en línea (admite **negritas** y saltos de línea) en los dos idiomas. */
export const html = (es: string) => render(es, inline);
/** Texto con párrafos. */
export const blocks = (es: string) => render(es, rich);

/** Atributo traducible (alt, aria-label, data-cursor…): {...attr('alt', 'texto')} */
export const attr = (name: string, es: string, english: string = en(es)) =>
  english === es ? { [name]: es } : { [name]: es, 'data-i18n': '', [`data-es-${name}`]: es, [`data-en-${name}`]: english };
