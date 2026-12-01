/*
 * Carrusel infinito. La tira se desplaza con transform (movimiento fluido, sin redondeos) y la
 * posición se toma módulo el ancho de una vuelta: como detrás hay copias, el reinicio no se ve.
 */
import { tr } from './i18n';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const REST = 2600; // ms sin tocarlo antes de volver a avanzar solo

export function initLoops() {
  document.querySelectorAll<HTMLElement>('[data-loop]:not([data-ready])').forEach((root) => {
    root.dataset.ready = '';
    const view = root.querySelector<HTMLElement>('[data-loop-view]')!;
    const strip = root.querySelector<HTMLElement>('[data-loop-strip]')!;
    const set = root.querySelector<HTMLElement>('[data-loop-set]')!;
    const play = root.querySelector<HTMLButtonElement>('[data-loop-play]')!;
    const items = [...set.children] as HTMLElement[];
    let lap = 0, x = 0, raf = 0, last = 0, hold = 0, speed = 0, ease = 0;
    let goal: number | null = null, stopped = false, hover = false, seen = false;
    let drag: { id: number; x: number; y: number; from: number; px: number; t: number; on: boolean } | null = null;
    let moved = false;

    const wrap = (v: number) => (lap ? ((v % lap) + lap) % lap : 0);
    const draw = () => { strip.style.transform = `translate3d(${-wrap(x)}px,0,0)`; };

    /* copias suficientes para que nunca quede un hueco a la derecha */
    const fill = () => {
      const w = set.getBoundingClientRect().width;
      if (!w) return;
      const part = lap ? x / lap : 0;
      lap = w;
      const need = Math.ceil(view.clientWidth / w) + 1;
      while (strip.children.length - 1 < need) {
        const copy = set.cloneNode(true) as HTMLElement;
        copy.removeAttribute('data-loop-set');
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll<HTMLElement>('button, a').forEach((e) => { e.tabIndex = -1; });
        copy.querySelectorAll('img').forEach((i) => i.removeAttribute('loading'));
        strip.append(copy);
      }
      x = part * lap; draw(); wake();
    };

    /* avanza solo cuando nadie lo está usando */
    const free = () => !calm.matches && !stopped && !hover && !drag && seen
      && !document.hidden && !root.contains(document.activeElement?.matches(':focus-visible') ? document.activeElement : null)
      && !document.querySelector('dialog[open]');
    const tick = (now: number) => {
      const dt = Math.min(48, last ? now - last : 16); last = now;
      if (goal !== null) {
        x += (goal - x) * (calm.matches ? 1 : 1 - Math.pow(0.001, dt / 520));
        if (Math.abs(goal - x) < 0.4) { x = goal; goal = null; }
        ease = 0;
      } else if (!drag) {
        if (Math.abs(speed) > 0.02) { x += speed * dt; speed *= Math.pow(0.94, dt / 16); hold = now + REST; ease = 0; }
        else if (free() && now >= hold) {
          ease = Math.min(1, ease + dt / 700); // arranca de a poco
          x += (view.clientWidth < 700 ? 0.032 : 0.048) * dt * ease;
        } else ease = 0;
      }
      draw();
      raf = seen || goal !== null ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf && (seen || goal !== null)) { last = 0; raf = requestAnimationFrame(tick); } };
    const touch = () => { hold = performance.now() + REST; };

    /* inicio de cada foto dentro de la vuelta, con el mismo margen que el resto de la página */
    const stops = () => {
      const base = set.getBoundingClientRect().left;
      return items.map((li) => li.getBoundingClientRect().left - base);
    };
    const step = (dir: 1 | -1) => {
      if (!lap) return;
      speed = 0; touch();
      const at = goal ?? x, turn = Math.floor(at / lap) * lap, now = at - turn;
      const all = stops();
      const ring = [...all.map((s) => s - lap), ...all, ...all.map((s) => s + lap)];
      const next = dir === 1 ? ring.find((s) => s > now + 8)! : [...ring].reverse().find((s) => s < now - 8)!;
      goal = turn + next; wake();
    };
    root.querySelector('[data-loop-prev]')!.addEventListener('click', () => step(-1));
    root.querySelector('[data-loop-next]')!.addEventListener('click', () => step(1));

    const label = () => {
      play.setAttribute('aria-label', stopped ? tr('Reanudar el movimiento', 'Resume the movement') : tr('Pausar el movimiento', 'Pause the movement'));
      play.classList.toggle('is-stopped', stopped);
    };
    play.addEventListener('click', () => { stopped = !stopped; hold = 0; speed = 0; label(); wake(); });
    addEventListener('langchange', () => { label(); requestAnimationFrame(fill); });
    const mode = () => { play.hidden = calm.matches; };
    calm.addEventListener('change', mode); mode(); label();

    view.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    view.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; hold = performance.now() + 500; } });
    view.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      speed = 0; goal = null; moved = false; touch();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: x, px: e.clientX, t: e.timeStamp, on: false };
    });
    view.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
        drag.on = moved = true;
        view.setPointerCapture(e.pointerId);
        view.classList.add('is-drag');
      }
      x = drag.from - dx;
      const dt = Math.max(8, e.timeStamp - drag.t);
      speed = (drag.px - e.clientX) / dt;
      drag.px = e.clientX; drag.t = e.timeStamp;
      draw();
    });
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.timeStamp - drag.t > 90 || calm.matches || !drag.on) speed = 0;
      speed = Math.max(-2.4, Math.min(2.4, speed));
      drag = null; view.classList.remove('is-drag'); touch(); wake();
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
    // un arrastre no abre la foto
    view.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    view.addEventListener('dragstart', (e) => e.preventDefault());
    // trackpad / rueda horizontal
    view.addEventListener('wheel', (e) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault(); goal = null; speed = 0; x += dx; touch(); draw();
    }, { passive: false });
    view.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1);
    });
    // con el teclado, la foto enfocada se trae a la vista
    set.addEventListener('focusin', (e) => {
      const li = (e.target as HTMLElement).closest('li');
      if (!li || !(e.target as HTMLElement).matches(':focus-visible')) return;
      const i = items.indexOf(li as HTMLElement);
      if (i >= 0) { speed = 0; goal = Math.floor(x / lap) * lap + stops()[i] - Math.max(0, (view.clientWidth - li.getBoundingClientRect().width) / 2); wake(); }
    });
    view.addEventListener('scroll', () => { view.scrollLeft = 0; });
    document.addEventListener('visibilitychange', () => { last = 0; });

    new ResizeObserver(fill).observe(view);
    new ResizeObserver(fill).observe(set);
    new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) { strip.querySelectorAll('img').forEach((i) => i.removeAttribute('loading')); fill(); wake(); }
    }, { rootMargin: '200px 0px' }).observe(root);
  });
}
