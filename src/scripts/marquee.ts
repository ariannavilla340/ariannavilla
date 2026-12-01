/**
 * Carrusel infinito: se repite la serie las veces necesarias y la posición avanza "en círculo",
 * así que no hay salto visible. Se puede arrastrar (mouse o dedo), mover con el trackpad o el teclado.
 */
import { tr } from './i18n';

const SPEED = 42; // px por segundo
let started = false;
export function initMarquees() {
  if (started) return;
  started = true;
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach(setup);
}

function setup(root: HTMLElement) {
  const view = root.querySelector<HTMLElement>('.mq__view')!;
  const track = root.querySelector<HTMLElement>('.mq__track')!;
  const ctl = root.querySelector<HTMLButtonElement>('.mq__ctl')!;
  const originals = [...track.children] as HTMLElement[];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let set = 0;       // ancho de una serie completa
  let x = 0;         // posición recorrida
  let vel = reduce ? 0 : SPEED;
  let fling = 0, hover = false, focus = false, paused = reduce, visible = false, last = 0, raf = 0;
  let drag: { x: number; y: number; px: number; t: number; moved: boolean; id: number } | null = null;
  let holdUntil = 0, suppress = false;

  const addCopy = () => originals.forEach((li) => {
    const c = li.cloneNode(true) as HTMLElement;
    c.setAttribute('aria-hidden', 'true');
    c.querySelector('button')!.tabIndex = -1;
    track.append(c);
  });
  const measure = () => {
    if (track.children.length === originals.length) addCopy();
    const next = (track.children[originals.length] as HTMLElement).offsetLeft - originals[0].offsetLeft;
    if (!next) return;
    if (set) x = (x / set) * next;
    set = next;
    while ((track.children.length / originals.length - 1) * set < view.clientWidth + set * 0.1) addCopy();
    paint();
  };
  const paint = () => {
    if (!set) return;
    x = ((x % set) + set) % set;
    track.style.transform = `translate3d(${-x}px,0,0)`;
  };

  const frame = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    if (!drag) {
      const target = paused || hover || focus || t < holdUntil ? 0 : SPEED;
      vel += (target - vel) * Math.min(1, dt * 3.5);          // frena y arranca suave
      fling *= Math.pow(0.04, dt);                            // inercia del gesto
      x += (vel + fling) * dt;
      paint();
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { track.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); measure(); }
    run();
  }, { rootMargin: '300px 0px' }).observe(root);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(measure).observe(view);

  view.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, px: e.clientX, t: e.timeStamp, moved: false, id: e.pointerId };
    fling = 0; suppress = false;
  });
  view.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved) {
      const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
      if (dx < 6 || dx < dy) return;
      drag.moved = true; suppress = true; root.classList.add('is-drag'); view.setPointerCapture(e.pointerId);
    }
    const d = drag.px - e.clientX, dt = Math.max(8, e.timeStamp - drag.t) / 1000;
    x += d; paint();
    fling = fling * 0.4 + (d / dt) * 0.6;
    drag.px = e.clientX; drag.t = e.timeStamp;
  });
  const release = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) {
      if (e.timeStamp - drag.t > 90) fling = 0;
      fling = Math.max(-2200, Math.min(2200, fling));
      vel = 0; holdUntil = performance.now() + 1600;
    } else if (e.pointerType !== 'mouse') holdUntil = performance.now() + 2500;
    drag = null; root.classList.remove('is-drag');
  };
  view.addEventListener('pointerup', release);
  view.addEventListener('pointercancel', release);
  // un arrastre no debe abrir la imagen
  root.addEventListener('click', (e) => { if (suppress && view.contains(e.target as Node)) { e.stopPropagation(); e.preventDefault(); suppress = false; } }, true);
  view.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  view.addEventListener('pointerleave', () => (hover = false));
  view.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); x += e.deltaX; paint(); holdUntil = performance.now() + 1200;
  }, { passive: false });
  view.addEventListener('focusin', (e) => {
    const t = e.target as HTMLElement;
    focus = t.matches(':focus-visible');
    view.scrollLeft = 0;
    const li = t.closest('li');
    if (focus && li) { x = li.offsetLeft - originals[0].offsetLeft - 24; paint(); }
  });
  view.addEventListener('focusout', () => (focus = false));
  view.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); fling = (e.key === 'ArrowRight' ? 1 : -1) * 900; holdUntil = performance.now() + 1500;
  });
  const label = () => {
    ctl.setAttribute('aria-pressed', String(paused));
    ctl.setAttribute('aria-label', paused ? tr('Reproducir animación', 'Play animation') : tr('Pausar animación', 'Pause animation'));
  };
  ctl.addEventListener('click', () => { paused = !paused; label(); });
  addEventListener('langchange', label);
  label();
  measure();
}
