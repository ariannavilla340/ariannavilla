/**
 * Transiciones entre páginas, todas con el mismo lenguaje de tiras de papel y un matiz por destino:
 *   sobre mí  → tiras verticales que suben          inicio   → tiras que bajan
 *   galería   → franjas que entran desde ambos lados  volver → franjas que corren hacia la derecha
 *   proyecto anterior / siguiente → tres franjas desde ese lado
 *   tarjeta → proyecto: la imagen crece hasta ser la cabecera y la cruzan tres cintas finas
 */
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clean = (p: string) => p.replace(/index\.html$/, '').replace(/\/?$/, '/');
const isProject = (p: string) => /^\/proyectos\/[^/]+\/$/.test(p);

/** Qué transición corresponde según de dónde se sale y a dónde se va */
function kind(from: string, a: HTMLAnchorElement, to: string): string | null {
  if (from === to) return null;
  if (to === '/sobre-mi/') return 'about';
  if (to === '/') return 'home';
  if (to === '/proyectos/') return isProject(from) ? 'back' : 'gallery';
  if (isProject(to)) {
    if (a.rel === 'prev') return 'prev';
    if (a.rel === 'next') return 'next';
    return 'card';
  }
  return null;
}
const cover: Record<string, number> = { about: 620, home: 460, gallery: 440, back: 420, prev: 430, next: 430 };

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;

  /* tarjeta → cabecera del proyecto */
  document.querySelectorAll<HTMLElement>('.card img').forEach((i) => (i.style.viewTransitionName = ''));
  if (a.classList.contains('card') && !document.querySelector('.phero')) {
    const img = a.querySelector('img');
    if (img) img.style.viewTransitionName = 'project-hero';
  }

  const k = kind(clean(location.pathname), a, clean(url.pathname));
  if (calm || !k) return;
  try { sessionStorage.setItem('strips', k); } catch {}
  if (k === 'card') return; // sin telón: se conserva el crecimiento de la imagen
  e.preventDefault();
  root.dataset.strips = k;
  root.classList.add('strips-out');
  setTimeout(() => (location.href = url.href), cover[k]);
});
/* con las tiras no se suma además el fundido entre páginas */
addEventListener('pageswap', (e) => {
  if (root.classList.contains('strips-out')) (e as Event & { viewTransition?: { skipTransition(): void } }).viewTransition?.skipTransition();
});
addEventListener('pageshow', (e) => {
  if (e.persisted) { root.classList.remove('strips-out', 'strips-in'); delete root.dataset.strips; }
});
if (root.classList.contains('strips-in')) setTimeout(() => root.classList.remove('strips-in'), 1300);

/* "Sobre mí": el nombre se arma con franjas verticales que llegan desde arriba y abajo */
const title = document.querySelector<HTMLElement>('[data-assemble]');
if (title && !calm) {
  const color = getComputedStyle(title).color;
  const run = async () => {
    await document.fonts.ready;
    const N = innerWidth < 700 ? 7 : 11;
    const copy = title.innerHTML;
    const layer = document.createElement('span');
    layer.className = 'slices';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.color = color;
    const parts = Array.from({ length: N }, (_, i) => {
      const s = document.createElement('span');
      s.innerHTML = copy;
      s.style.clipPath = `inset(-10% ${((N - i - 1) / N) * 100 - 0.15}% -10% ${(i / N) * 100 - 0.15}%)`;
      layer.append(s);
      return s;
    });
    title.append(layer);
    title.classList.add('is-slicing');
    title.classList.remove('is-waiting');
    const all = parts.map((s, i) =>
      s.animate([{ translate: `0 ${i % 2 ? -108 : 108}%` }, { translate: '0 0' }],
        { duration: 1000, delay: Math.abs(i - (N - 1) / 2) * 65, easing: 'cubic-bezier(.77, 0, .18, 1)', fill: 'both' }).finished);
    await Promise.all(all);
    title.classList.remove('is-slicing');
    layer.remove();
  };
  title.classList.add('is-waiting');
  setTimeout(run, root.classList.contains('strips-in') ? 480 : 120);
}
