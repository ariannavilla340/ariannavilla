import { tr } from './i18n';
import './transitions';
import './cursor';
import './deck';
import './brand';
import './proto';
import './sleeve';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Barra: se esconde al bajar y vuelve al subir */
const nav = document.querySelector<HTMLElement>('[data-nav]');
let lastY = scrollY;
const onScroll = () => {
  const y = Math.max(0, scrollY);
  nav?.classList.toggle('is-scrolled', y > 10);
  if (Math.abs(y - lastY) > 6) {
    nav?.classList.toggle('is-hidden', y > lastY && y > 180);
    lastY = y;
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Entradas al hacer scroll */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
  { rootMargin: '0px 0px -6% 0px' },
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

/* Avisos */
const toast = document.querySelector<HTMLElement>('[data-toast]')!;
let toastTimer = 0;
document.addEventListener('click', (ev) => {
  const el = (ev.target as HTMLElement).closest<HTMLElement>('[data-toast-msg]');
  if (!el) return;
  toast.textContent = el.dataset.toastMsg!;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-on'), 4000);
});

/* Banners animados (cambian cada 0,8 s, como en el prototipo). Solo corren cuando se ven. */
document.querySelectorAll<HTMLElement>('[data-autoplay]').forEach((box) => {
  const frames = [...box.querySelectorAll<HTMLElement>('img')];
  const btn = box.querySelector<HTMLButtonElement>('button');
  let i = 0, timer = 0, visible = false, paused = reduce;
  const sync = () => {
    clearInterval(timer);
    if (btn) { btn.setAttribute('aria-pressed', String(paused)); btn.setAttribute('aria-label', paused ? tr('Reproducir animación', 'Play animation') : tr('Pausar animación', 'Pause animation')); }
    if (!visible || paused) return;
    timer = window.setInterval(() => {
      const next = (i + 1) % frames.length;
      if (!frames[next].matches('img') || !(frames[next] as HTMLImageElement).complete) return;
      frames[i].classList.remove('is-on'); frames[next].classList.add('is-on'); i = next;
    }, Number(box.dataset.autoplay) || 800);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) frames.forEach((f) => f.removeAttribute('loading'));
    sync();
  }, { rootMargin: '200px' }).observe(box);
  btn?.addEventListener('click', () => { paused = !paused; sync(); });
  addEventListener('langchange', sync);
});

/* Zonas interactivas: con mouse alcanza con pasar por encima; en táctil, tocar */
document.querySelectorAll<HTMLElement>('[data-zones]').forEach((box) => {
  const imgs = [...box.querySelectorAll<HTMLElement>('img')];
  const zones = [...box.querySelectorAll<HTMLButtonElement>('button')];
  const show = (n: number) => {
    imgs.forEach((img, i) => img.classList.toggle('is-on', i === n));
    zones.forEach((z, i) => z.setAttribute('aria-pressed', String(i + 1 === n)));
  };
  zones.forEach((z, i) => {
    z.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(i + 1); });
    z.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(0); });
    z.addEventListener('click', () => {
      const on = z.getAttribute('aria-pressed') === 'true';
      show(finePointer ? i + 1 : on ? 0 : i + 1);
    });
    z.addEventListener('focus', () => { if (z.matches(':focus-visible')) show(i + 1); });
    z.addEventListener('blur', () => show(0));
  });
});

/* Interruptores (cartas que se dan vuelta, "resultado final") */
document.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((b) =>
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    const target = b.dataset.toggle ? document.getElementById(b.dataset.toggle) : null;
    target?.classList.toggle('is-on', on);
  }),
);

/* Deslizar con el dedo */
export function swipe(el: HTMLElement, go: (dir: 1 | -1) => void) {
  let x = 0, y = 0;
  el.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  });
}

/* Ampliar imágenes */
if (document.querySelector('[data-zoom], [data-book-zoom], [data-marquee]')) {
  const dlg = document.createElement('dialog');
  dlg.className = 'zoom';
  dlg.innerHTML = '<button type="button" class="zoom__close">×</button><div class="zoom__scroll"><img alt=""></div>';
  document.body.append(dlg);
  const img = dlg.querySelector('img')!;
  // delegado en el documento: también funciona con las copias del carrusel infinito
  document.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('[data-zoom], [data-book-zoom]');
    if (!b) return;
    dlg.querySelector('button')!.setAttribute('aria-label', tr('Cerrar', 'Close'));
    const source = b.querySelector('img');
    if (b.dataset.bookZoom) { img.src = b.dataset.bookZoom; img.alt = b.dataset.alt ?? ''; }
    else if (source) { img.src = b.dataset.zoomSrc || source.currentSrc || source.src; img.alt = source.alt; }
    else return;
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => { if (e.target !== img) dlg.close(); });
}

/* Copiar color de la paleta */
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const color = b.dataset.copy!.toUpperCase();
    let msg = tr(`Color ${color}`, `Colour ${color}`);
    try { await navigator.clipboard.writeText(color); msg = tr(`Color ${color} copiado`, `Colour ${color} copied`); } catch { /* sin permiso: solo se muestra */ }
     
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = window.setTimeout(() => toast.classList.remove('is-on'), 2500);
  }),
);
