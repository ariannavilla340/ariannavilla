/* Visor giratorio: arrastre horizontal con inercia, flechas, y alternancia frente/dorso del envase. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOME = -28; // posición inicial: el frente, con un lateral a la vista

export function initTurns() {
  document.querySelectorAll<HTMLElement>('[data-turn]').forEach((root) => {
    const stage = root.querySelector<HTMLElement>('.turn__stage')!;
    const views = [...root.querySelectorAll<HTMLButtonElement>('[data-turn-view]')];
    let angle = HOME, goal = HOME, speed = 0, raf = 0, back = false;
    let drag: { x: number; a: number; f: number; last: number; t: number } | null = null;

    /* cada cara se oscurece según cuánto se aparta del frente: da volumen sin tocar el arte */
    /* envase en 3D (se carga la primera vez que se mira) */
    let env: import('./envase3d').Envase3D | null = null, envLoading = false;
    const envHost = root.querySelector<HTMLElement>('[data-env-host]');
    const loadEnv = async () => {
      if (env || envLoading || !envHost || !root.dataset.env) return;
      envLoading = true;
      try {
        const { mountEnvase } = await import('./envase3d');
        env = await mountEnvase(envHost, root.dataset.env, Number(getComputedStyle(root).getPropertyValue('--ph')) * 1.1);
        root.classList.add('has-env'); env.set(angle);
        new ResizeObserver(() => env?.resize()).observe(envHost);
      } catch { envLoading = false; /* sin WebGL: queda el frente y dorso */ }
    };
    const draw = () => {
      if (root.dataset.view === 'pack' && env) { env.set(angle); return; }
      root.style.setProperty('--ry', `${angle}deg`);
      [0, 90, 180, 270].forEach((face, i) => {
        const facing = Math.cos(((angle + face + 20) * Math.PI) / 180);
        root.style.setProperty(`--s${i}`, (0.3 * (1 - Math.max(0, facing))).toFixed(3));
      });
    };
    const tick = () => {
      if (drag) { raf = 0; return; }
      if (Math.abs(speed) > 0.08) { goal += speed; speed *= 0.93; }
      angle += (goal - angle) * (calm ? 1 : 0.16);
      const done = Math.abs(goal - angle) < 0.05 && Math.abs(speed) <= 0.08;
      if (done) angle = goal;
      draw();
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const side = (on: boolean) => { back = on; root.classList.toggle('is-back', on); };

    /* giro por vistas reales: cada posición muestra una foto o render distinto */
    const spinBox = root.querySelector<HTMLElement>('.turn__spin');
    const frames: string[] = spinBox ? JSON.parse(spinBox.dataset.frames!) : [];
    const shot = spinBox?.querySelector('img');
    let pos = 0;
    const show = (to: number) => {
      pos = to;
      const i = ((Math.round(pos) % frames.length) + frames.length) % frames.length;
      if (shot && shot.getAttribute('src') !== frames[i]) shot.src = frames[i];
      root.dataset.frame = String(i);
    };

    const step = (dir: number) => {
      speed = 0;
      if (root.dataset.view === 'spin') { show(Math.round(pos) + dir * Math.max(1, Math.round(frames.length / 12))); return; }
      if (root.dataset.view === 'pack' && !env) { side(!back); return; }
      goal = Math.round((goal - HOME) / 90) * 90 + HOME + dir * 90;
      go();
    };
    root.querySelectorAll<HTMLButtonElement>('[data-turn-step]').forEach((b) => b.addEventListener('click', () => step(Number(b.dataset.turnStep))));
    root.querySelector('[data-turn-reset]')!.addEventListener('click', () => {
      speed = 0; side(false);
      if (frames.length) show(0);
      const home = root.dataset.view === 'pack' ? 0 : HOME;
      goal = home + Math.round((angle - home) / 360) * 360; // por el camino más corto
      go();
    });
    views.forEach((v) => v.addEventListener('click', () => {
      root.dataset.view = v.dataset.turnView;
      speed = 0; angle = goal = v.dataset.turnView === 'pack' ? 0 : HOME; if (v.dataset.turnView === 'pack') loadEnv();
      draw();
      views.forEach((o) => o.setAttribute('aria-pressed', String(o === v)));
      side(false);
    }));

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      speed = 0; goal = angle;
      drag = { x: e.clientX, a: angle, f: pos, last: e.clientX, t: e.timeStamp };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-drag');
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      /* arrastrar el ancho del visor equivale a una vuelta completa */
      if (root.dataset.view === 'spin') { show(drag.f + ((e.clientX - drag.x) / stage.clientWidth) * frames.length); return; }
      if (root.dataset.view === 'pack' && !env) {
        if (Math.abs(e.clientX - drag.x) > 45) { side(!back); drag.x = e.clientX; }
        return;
      }
      angle = goal = drag.a + (e.clientX - drag.x) * 0.7;
      const dt = Math.max(8, e.timeStamp - drag.t);
      speed = ((e.clientX - drag.last) * 0.7 * 16) / dt;
      drag.last = e.clientX; drag.t = e.timeStamp;
      draw();
    });
    const end = (e: PointerEvent) => {
      if (!drag) return;
      if (root.dataset.view === 'pack' && !env && e.type === 'pointerup' && Math.abs(e.clientX - drag.last) < 6 && Math.abs(e.clientX - drag.x) < 6) side(!back);
      if (e.timeStamp - drag.t > 90 || calm) speed = 0;
      speed = Math.max(-14, Math.min(14, speed));
      drag = null; stage.classList.remove('is-drag'); go();
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
      if (e.key === 'Home') { e.preventDefault(); root.querySelector<HTMLButtonElement>('[data-turn-reset]')!.click(); }
    });
    new IntersectionObserver(([entry], o) => {
      if (entry.isIntersecting) { if (root.dataset.view === 'pack') loadEnv(); root.querySelectorAll('img').forEach((i) => i.removeAttribute('loading'));
        frames.forEach((src) => { new Image().src = src; });
        o.disconnect(); }
    }, { rootMargin: '500px' }).observe(root);
    draw();
  });
}
