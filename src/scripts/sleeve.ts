/* Faja 3D: giro con arrastre o botones, y apertura por los hendidos con la barra. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const VIEWS: Record<string, [number, number]> = { front: [-14, -26], back: [-14, 154], top: [-72, -8], bottom: [72, -8] };

document.querySelectorAll<HTMLElement>('[data-sleeve]').forEach((root) => {
  const stage = root.querySelector<HTMLElement>('.slv__stage')!;
  const range = root.querySelector<HTMLInputElement>('[data-open]')!;
  const views = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const rh = Number(root.style.getPropertyValue('--rh')), rd = Number(root.style.getPropertyValue('--rd'));
  let [rx, ry] = VIEWS.front;
  let tx = rx, ty = ry, u = 0, tu = 0, raf = 0;

  const draw = () => {
    if (!stage.clientWidth) return;
    const W = stage.clientWidth, H = stage.clientHeight;
    const w = Math.min(W * 0.58, H * 0.66, 460);
    // abierta mide 2 caras grandes + 2 laterales de alto: se achica para que entre entera
    const flat = Math.min(1, (H * 0.96) / (w * 2 * (rh + rd)));
    const s = 1 + (flat - 1) * u;
    root.style.setProperty('--w', `${w}px`);
    root.style.setProperty('--a', `${90 * (1 - u)}deg`);
    root.style.setProperty('--z', `${(w * rd) / 2 * (1 - u)}px`);
    root.style.setProperty('--y', `${-(w * rh) / 2 * u}px`);
    root.style.setProperty('--s', String(s));
    root.style.setProperty('--rx', `${rx * (1 - u)}deg`);
    root.style.setProperty('--ry', `${ry * (1 - u)}deg`);
  };
  const tick = () => {
    const k = calm ? 1 : 0.14;
    rx += (tx - rx) * k; ry += (ty - ry) * k; u += (tu - u) * (calm ? 1 : 0.22);
    const done = Math.abs(tx - rx) < 0.05 && Math.abs(ty - ry) < 0.05 && Math.abs(tu - u) < 0.001;
    if (done) { rx = tx; ry = ty; u = tu; }
    draw();
    raf = done ? 0 : requestAnimationFrame(tick);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const close = () => { tu = 0; range.value = '0'; };
  const mark = (name = '') => views.forEach((v) => v.setAttribute('aria-pressed', String(v.dataset.view === name)));

  views.forEach((v) => v.addEventListener('click', () => {
    const [x, y] = VIEWS[v.dataset.view!];
    tx = x; ty = y + Math.round((ry - y) / 360) * 360; // por el camino más corto
    close(); mark(v.dataset.view); go();
  }));
  range.addEventListener('input', () => { tu = Number(range.value) / 100; go(); });

  let from: { x: number; y: number; rx: number; ry: number } | null = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || tu > 0.5) return;
    from = { x: e.clientX, y: e.clientY, rx: tx, ry: ty };
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('is-drag');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!from) return;
    ty = from.ry + (e.clientX - from.x) * 0.45;
    if (e.pointerType === 'mouse') tx = Math.max(-80, Math.min(80, from.rx - (e.clientY - from.y) * 0.35));
    mark(); go();
  });
  const end = () => { from = null; stage.classList.remove('is-drag'); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', (e) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [0, -25], ArrowRight: [0, 25], ArrowUp: [-20, 0], ArrowDown: [20, 0] };
    if (!d[e.key]) return;
    e.preventDefault();
    close(); tx = Math.max(-80, Math.min(80, tx + d[e.key][0])); ty += d[e.key][1]; mark(); go();
  });

  // las dos vistas: la pieza en 3D y la faja puesta sobre el neceser
  const modes = [...root.querySelectorAll<HTMLButtonElement>('[data-mode]')];
  modes.forEach((m) => m.addEventListener('click', () => {
    modes.forEach((o) => o.setAttribute('aria-pressed', String(o === m)));
    root.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== m.dataset.mode; });
    draw();
  }));

  new ResizeObserver(draw).observe(stage);
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { root.querySelectorAll('img').forEach((i) => i.removeAttribute('loading')); o.disconnect(); }
  }, { rootMargin: '400px' }).observe(root);
  draw();
});
