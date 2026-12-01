/**
 * Textos de los proyectos nuevos: se escriben en el mismo archivo del proyecto, en los dos idiomas.
 *   tx('texto en español', 'English text', 'versión corta para celular', 'short mobile version')
 * Devuelve el texto en español, que funciona como clave de la traducción.
 */
export interface Long { es: string; en: string; shortEs?: string; shortEn?: string }
export const extra = new Map<string, Long>();
export function tx(es: string, en: string, shortEs?: string, shortEn?: string): string {
  extra.set(es, { es, en, shortEs, shortEn });
  return es;
}
