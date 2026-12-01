/** Cambio de idioma en el navegador: instantáneo, sin recargar y sin perder el lugar. */
export type Lang = 'es' | 'en';
const root = document.documentElement;
export const lang = (): Lang => (root.dataset.lang === 'en' ? 'en' : 'es');
/** Texto creado por código: tr('español', 'english') */
export const tr = (es: string, en: string) => (lang() === 'en' ? en : es);
/** Texto visible de un elemento que contiene los dos idiomas */
export const visibleText = (el: Element) => (el.querySelector(`x-${lang()}`) ?? el).textContent ?? '';

function apply() {
  const l = lang();
  root.lang = l === 'en' ? 'en' : 'es-AR';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    for (const a of [...el.attributes]) if (a.name.startsWith(`data-${l}-`)) el.setAttribute(a.name.slice(8), a.value);
  });
  const title = root.getAttribute(`data-${l}-title`);
  if (title) document.title = title;
  const desc = root.getAttribute(`data-${l}-description`);
  if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
}

export function setLang(next: Lang) {
  // referencia: lo que se está mirando, para volver exactamente a la misma sección
  const probe = Math.min(innerHeight * 0.35, 260);
  let anchor: Element | null = null, ratio = 0, best = Infinity;
  if (scrollY > 10) {
    document.querySelectorAll('#contenido section, #contenido header, #contenido li, #contacto').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height && r.top <= probe && r.bottom > probe && r.height < best) { anchor = el; best = r.height; ratio = (probe - r.top) / r.height; }
    });
  }
  root.dataset.lang = next;
  apply();
  try { localStorage.setItem('lang', next); } catch { /* sin almacenamiento: vale para esta página */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(history.state, '', url); }
  if (anchor) {
    const r = (anchor as Element).getBoundingClientRect();
    scrollBy({ top: r.top + ratio * r.height - probe, behavior: 'instant' });
  }
  dispatchEvent(new CustomEvent('langchange'));
}

apply();
/* Transición propia del idioma: todos los textos salen y entran coordinados */
let switching = false;
function switchLang() {
  const next: Lang = lang() === 'es' ? 'en' : 'es';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setLang(next); return; }
  if (switching) return;
  switching = true;
  root.classList.add('lang-leaving', 'lang-sweep');
  setTimeout(() => {
    setLang(next);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('lang-leaving')));
  }, 210);
  setTimeout(() => { root.classList.remove('lang-sweep'); switching = false; }, 700);
}
document.querySelectorAll('[data-lang-toggle]').forEach((b) => b.addEventListener('click', switchLang));
// volver con el botón "atrás" del navegador puede restaurar una página con el idioma anterior
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  try { const saved = localStorage.getItem('lang'); if ((saved === 'es' || saved === 'en') && saved !== lang()) setLang(saved); } catch { /* nada */ }
});
