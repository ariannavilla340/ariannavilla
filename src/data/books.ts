/**
 * Libros hojeables. Cada libro usa:
 *   public/img/books/<id>/p00.webp …  páginas sueltas (tapa, izquierda/derecha…, contratapa)
 *   public/img/books/<id>/s0.webp …   cada doble completa (para "Ampliar")
 * w y h = tamaño de UNA página en píxeles (define la proporción, no se deforma nada).
 */
export const books = {
  gato: { w: 537, h: 537, pages: 16, es: 'Libro El gato negro', en: 'El gato negro book' },
  raices: { w: 536, h: 353, pages: 22, es: 'Libro Raíces profundas', en: 'Raíces profundas book' },
  afrodita: { w: 1100, h: 733, pages: 52, es: 'Libro Afrodita y el muralismo', en: 'Aphrodite and muralism book' },
  'koreia-grupal': { w: 1000, h: 1414, pages: 28, es: 'Dossier grupal My Type of Summer', en: 'My Type of Summer group dossier' },
  'koreia-ari': { w: 1000, h: 1414, pages: 12, es: 'Dossier individual My Type of Summer', en: 'My Type of Summer individual dossier' },
} as const;
export type BookId = keyof typeof books;
