/** Texto con negritas: **así**. Párrafos separados por línea en blanco. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s: string) =>
  esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
export const rich = (s: string) =>
  s.trim().split(/\n{2,}/).map((p) => `<p>${inline(p)}</p>`).join('');
