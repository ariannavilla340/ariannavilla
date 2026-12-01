/**
 * Categorías de la galería y del menú de celular.
 * Una categoría aparece solo si al menos un proyecto la usa (campo "tags" en projects.ts).
 */
export const categories = [
  { id: 'branding', label: 'Identidad visual' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'ilustracion', label: 'Ilustración' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'digital', label: 'Diseño digital' },
  { id: 'otros', label: 'Otros proyectos' },
] as const;
export type CategoryId = (typeof categories)[number]['id'];
