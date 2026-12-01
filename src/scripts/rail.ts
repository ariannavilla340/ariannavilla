/* Riel horizontal: flechas, arrastre con el mouse y barra de avance (el dedo usa el scroll nativo). */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initRails() {
  document.querySelectorAll<HTMLElement>('[data-rail]:not([data-ready])').forEach((root) => {
    root.dataset.ready = '';
    const track = root.querySelector<HTMLElement>('[data-rail-track]')!;
    const prev = root.querySelector<HTMLButtonElement>('[data-rail-prev]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-rail-next]')!;
    const thumb = root.querySelector<HTMLElement>('[data-rail-thumb]')!;
    const max = () => track.scrollWidth - track.clientWidth;

    const sync = () => {
      const m = max();
      root.classList.toggle('is-still', m <= 2);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= m - 2;
      const size = Math.min(1, track.clientWidth / track.scrollWidth);
      thumb.style.width = `${size * 100}%`;
      thumb.style.left = `${m > 0 ? (track.scrollLeft / m) * (1 - size) * 100 : 0}%`;
    };
    // avanza hasta la siguiente tarjeta que no se ve entera
    const go = (dir: 1 | -1) => {
      const items = [...track.children] as HTMLElement[];
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const box = track.getBoundingClientRect();
      const lefts = items.map((li) => li.getBoundingClientRect().left - box.left + track.scrollLeft - pad);
      const now = track.scrollLeft, page = track.clientWidth * 0.8;
      const ahead = lefts.filter((x) => (dir === 1 ? x > now + 8 && x <= now + page : x < now - 8 && x >= now - page));
      const target = ahead.length ? (dir === 1 ? Math.max(...ahead) : Math.min(...ahead))
        : (dir === 1 ? lefts.find((x) => x > now + 8) : [...lefts].reverse().find((x) => x < now - 8)) ?? now + dir * page;
      track.scrollTo({ left: target, behavior: calm ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', sync, { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1);
    });

    let from: { x: number; left: number } | null = null, moved = false;
    track.addEventListener('pointerdown', (e) => {
      moved = false;
      if (e.pointerType !== 'mouse' || e.button !== 0 || max() <= 2) return;
      from = { x: e.clientX, left: track.scrollLeft };
    });
    addEventListener('pointermove', (e) => {
      if (!from) return;
      const dx = e.clientX - from.x;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      track.classList.add('is-drag');
      track.scrollLeft = from.left - dx;
    });
    addEventListener('pointerup', () => {
      if (!from) return;
      from = null;
      if (!moved) return;
      const left = track.scrollLeft;
      track.classList.remove('is-drag');
      track.scrollLeft = left;
    });
    // un arrastre no abre la foto ni navega
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener('dragstart', (e) => e.preventDefault());

    new ResizeObserver(sync).observe(track);
    track.querySelectorAll('img').forEach((i) => i.addEventListener('load', sync));
    sync();
  });
}
