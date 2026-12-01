/** Libros hojeables: curvatura y sombra con StPageFlip (MIT). Mouse, tacto, botones y teclado. */
import { PageFlip } from 'page-flip';
import 'page-flip/src/Style/stPageFlip.css';
import { tr } from './i18n';

let started = false;
export function initBooks() {
  if (started) return;
  started = true;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    setup(e.target as HTMLElement);
  }), { rootMargin: '700px 0px' });
  document.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => io.observe(el));
}

function setup(root: HTMLElement) {
  const id = root.dataset.flip!;
  const w = Number(root.dataset.w), h = Number(root.dataset.h);
  const vol = root.querySelector<HTMLElement>('.bk__vol')!;
  const block = root.querySelector<HTMLElement>('.bk__book')!;
  const pages = [...block.querySelectorAll<HTMLElement>('.bk__page')];
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const zoom = root.querySelector<HTMLButtonElement>('[data-book-zoom]')!;
  const total = pages.length;
  const views = total / 2 + 1;
  const range = root.querySelector<HTMLInputElement>('[data-range]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const eager = (i: number) => pages.slice(Math.max(0, i - 3), i + 7).forEach((p) => { const img = p.querySelector('img')!; img.loading = 'eager'; });
  eager(0);

  const flip = new PageFlip(block, {
    width: w, height: h, size: 'stretch' as never,
    minWidth: 100, maxWidth: 720, minHeight: 60, maxHeight: 900,
    showCover: true, usePortrait: false, autoSize: true,
    drawShadow: true, maxShadowOpacity: 0.55, flippingTime: reduce ? 60 : 900,
    mobileScrollSupport: true, swipeDistance: 24,
  });
  flip.loadFromHTML(pages);
  root.classList.add('is-ready');

  /* Arrastre con el dedo: la librería recién "agarra" la hoja a los 250 ms y, si el gesto ya cruzó
     el lomo, la giraba para el lado contrario. Se agarra desde donde empezó el toque. */
  let from: { x: number; y: number } | null = null;
  block.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; from = { x: t.clientX, y: t.clientY }; }, { passive: true });
  block.addEventListener('touchmove', (e) => {
    if (!from) return;
    const t = e.changedTouches[0], dx = t.clientX - from.x, dy = t.clientY - from.y;
    if (Math.abs(dx) <= 10) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      const r = (block.querySelector('.stf__block') ?? block).getBoundingClientRect();
      flip.startUserTouch({ x: from.x - r.left, y: from.y - r.top });
    }
    from = null;
  }, { passive: true });

  let page = 0;
  const view = () => (page === 0 ? 0 : Math.ceil(page / 2));
  const sync = () => {
    const v = view();
    prev.disabled = v === 0;
    next.disabled = v === views - 1;
    vol.dataset.pos = v === 0 ? 'cover' : v === views - 1 ? 'back' : 'open';
    // grosor visible de las hojas a cada lado, según cuánto se avanzó
    const done = v / (views - 1);
    vol.style.setProperty('--left', String(done));
    vol.style.setProperty('--right', String(1 - done));
    status.textContent = tr(`Vista ${v + 1} de ${views}`, `View ${v + 1} of ${views}`);
    zoom.dataset.bookZoom = `/img/books/${id}/s${v}.webp`;
    zoom.dataset.alt = pages[page].querySelector('img')!.alt;
    eager(page);
    if (range) { range.value = String(v); range.style.setProperty('--p', `${done * 100}%`); }
  };
  // salto directo a cualquier doble (libros largos)
  range?.addEventListener('input', () => {
    const v = Number(range.value);
    const target = v === 0 ? 0 : v === views - 1 ? total - 1 : v * 2 - 1;
    eager(target);
    flip.turnToPage(target);
    page = target;
    sync();
  });
  flip.on('flip', (e) => { page = e.data as number; sync(); });
  flip.on('changeState', (e) => {
    const state = e.data as string;
    root.classList.toggle('is-turning', state !== 'read');
    // al empezar a abrir la tapa (o la contratapa) el libro se centra
    if (state === 'flipping' || state === 'user_fold') vol.dataset.pos = 'open';
    if (state === 'read') setTimeout(() => { page = flip.getCurrentPageIndex(); sync(); }, 0);
  });
  const go = (dir: 1 | -1) => {
    if (flip.getState() !== 'read') return;
    const target = view() + dir;
    if (target < 0 || target > views - 1) return;
    eager(page + dir * 2);
    if (dir === 1) flip.flipNext('bottom' as never); else flip.flipPrev('bottom' as never);
    // el libro se acomoda mientras gira la hoja
    vol.dataset.pos = target === 0 ? 'cover' : target === views - 1 ? 'back' : 'open';
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  root.addEventListener('keydown', (e) => {
    if (e.target === range) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  });
  addEventListener('langchange', sync);
  sync();
}
