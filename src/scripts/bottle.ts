/* Envuelve la etiqueta plana sobre un cilindro, columna por columna, encima de la foto de la botella. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initBottles() {
  document.querySelectorAll<HTMLElement>('[data-bottle]').forEach((root) => {
    const stage = root.querySelector<HTMLElement>('.btl__stage')!;
    const canvas = root.querySelector('canvas')!;
    const ctx = canvas.getContext('2d')!;
    const labels = [...root.querySelectorAll<HTMLImageElement>('.btl__label')];
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-flavor]')];
    const sides = [...root.querySelectorAll<HTMLButtonElement>('[data-angle]')];
    const front = Number(root.dataset.front); // posición del frente en la etiqueta (0 a 1)
    const rad = Number(root.dataset.radius), bottom = Number(root.dataset.bottom);
    let flavor = 0, angle = 0, goal = 0, speed = 0, raf = 0;
    let drag: { x: number; a: number; last: number; t: number } | null = null;

    const draw = () => {
      const W = canvas.clientWidth, H = canvas.clientHeight;
      if (!W) return;
      const dpr = 2; // se dibuja al doble para que el texto de los bordes no se serruche
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const img = labels[flavor];
      if (!img.complete || !img.naturalWidth) return;
      const R = rad * w, cx = w / 2;
      const lh = (2 * Math.PI * R * img.naturalHeight) / img.naturalWidth;
      const y = bottom * h - lh;
      const curve = R * 0.045; // la cámara mira apenas desde arriba
      const x0 = Math.round(cx - R), x1 = Math.round(cx + R);
      ctx.imageSmoothingQuality = 'high';
      for (let x = x0; x < x1; x++) {
        const n = Math.max(-1, Math.min(1, (x + 0.5 - cx) / R));
        const t = Math.asin(n);
        let u = (front + t / (2 * Math.PI) - angle / 360) % 1;
        if (u < 0) u += 1;
        const du = Math.max(1, (img.naturalWidth / (2 * Math.PI * R)) / Math.max(0.22, Math.cos(t)));
        const sx = Math.min(img.naturalWidth - du, u * img.naturalWidth);
        ctx.drawImage(img, sx, 0, du, img.naturalHeight, x, y + curve * (Math.cos(t) - 1) + curve, 1.6, lh);
      }
      /* luz de la foto sobre el papel: bordes más oscuros y dos reflejos suaves */
      ctx.globalCompositeOperation = 'source-atop';
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      [[0, 'rgb(14 0 20 / .62)'], [0.07, 'rgb(14 0 20 / .3)'], [0.2, 'rgb(255 255 255 / .12)'], [0.27, 'rgb(255 255 255 / .02)'], [0.55, 'rgb(14 0 20 / 0)'], [0.78, 'rgb(255 255 255 / .08)'], [0.86, 'rgb(14 0 20 / .12)'], [1, 'rgb(14 0 20 / .6)']]
        .forEach(([p, c]) => g.addColorStop(p as number, c as string));
      ctx.fillStyle = g;
      ctx.fillRect(x0, 0, x1 - x0, h);
      ctx.globalCompositeOperation = 'source-over';
    };
    const tick = () => {
      if (drag) { raf = 0; return; }
      if (Math.abs(speed) > 0.08) { goal += speed; speed *= 0.93; }
      angle += (goal - angle) * (calm ? 1 : 0.14);
      const done = Math.abs(goal - angle) < 0.05 && Math.abs(speed) <= 0.08;
      if (done) angle = goal;
      draw();
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const mark = () => {
      const a = ((Math.round(goal) % 360) + 360) % 360;
      sides.forEach((s) => s.setAttribute('aria-pressed', String(Number(s.dataset.angle) === a)));
    };
    const turnTo = (a: number) => { speed = 0; goal = a + Math.round((angle - a) / 360) * 360; mark(); go(); };

    tabs.forEach((tab, i) => tab.addEventListener('click', () => {
      if (i === flavor) return;
      tabs.forEach((o) => o.setAttribute('aria-pressed', String(o === tab)));
      root.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => { c.hidden = Number(c.dataset.card) !== i; });
      root.style.setProperty('--c', tab.dataset.color!);
      flavor = i;
      if (!calm) { angle = goal - 120; go(); } // la nueva etiqueta entra girando
      draw();
    }));
    sides.forEach((s) => s.addEventListener('click', () => turnTo(Number(s.dataset.angle))));

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      speed = 0; goal = angle;
      drag = { x: e.clientX, a: angle, last: e.clientX, t: e.timeStamp };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-drag');
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      angle = goal = drag.a + (e.clientX - drag.x) * 0.7;
      const dt = Math.max(8, e.timeStamp - drag.t);
      speed = ((e.clientX - drag.last) * 0.7 * 16) / dt;
      drag.last = e.clientX; drag.t = e.timeStamp;
      draw();
    });
    const end = (e: PointerEvent) => {
      if (!drag) return;
      if (e.timeStamp - drag.t > 90 || calm) speed = 0;
      speed = Math.max(-12, Math.min(12, speed));
      drag = null; stage.classList.remove('is-drag'); mark(); go();
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); speed = 0; goal += e.key === 'ArrowLeft' ? -30 : 30; mark(); go(); }
      if (e.key === 'Home') { e.preventDefault(); turnTo(0); }
    });
    labels.forEach((l) => l.addEventListener('load', draw));
    new ResizeObserver(draw).observe(canvas);
    new IntersectionObserver(([entry], o) => {
      if (entry.isIntersecting) { root.querySelectorAll('img').forEach((i) => i.removeAttribute('loading')); draw(); o.disconnect(); }
    }, { rootMargin: '600px' }).observe(root);
  });
}
