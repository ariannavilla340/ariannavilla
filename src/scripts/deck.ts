/* Pilas de tarjetas (.deck3): la de adelante se va hacia un lado y las demás avanzan. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-deck3]').forEach((root) => {
  const stage = root.querySelector<HTMLElement>('.deck3__stage')!;
  const cards = [...root.querySelectorAll<HTMLElement>('.deck3__card')];
  const names = [...root.querySelectorAll<HTMLElement>('[data-deck3-name]')];
  const count = root.querySelector<HTMLElement>('[data-deck3-n]')!;
  const n = cards.length;
  let at = 0, busy = false;

  const place = () => {
    cards.forEach((c, i) => {
      const pos = (i - at + n) % n;
      c.dataset.pos = String(pos);
      c.toggleAttribute('aria-hidden', pos !== 0);
    });
    names.forEach((el, i) => (el.hidden = i !== at));
    count.textContent = String(at + 1);
  };

  const go = (dir: 1 | -1) => {
    if (busy) return;
    const leaving = cards[at];
    at = (at + dir + n) % n;
    if (reduce) return place();
    busy = true;
    if (dir === 1) {
      // sale hacia la izquierda y vuelve al fondo de la pila
      leaving.classList.add('is-leaving');
      cards.forEach((c, i) => { if (c !== leaving) c.dataset.pos = String((i - at + n) % n); });
      setTimeout(() => { leaving.classList.remove('is-leaving'); place(); busy = false; }, 360);
      names.forEach((el, i) => (el.hidden = i !== at));
      count.textContent = String(at + 1);
    } else {
      // la anterior entra desde la izquierda
      const coming = cards[at];
      coming.classList.add('is-leaving', 'no-anim');
      void coming.offsetWidth;
      coming.classList.remove('no-anim');
      place();
      requestAnimationFrame(() => coming.classList.remove('is-leaving'));
      setTimeout(() => (busy = false), 420);
    }
  };

  root.querySelector('[data-deck3-next]')!.addEventListener('click', () => go(1));
  root.querySelector('[data-deck3-prev]')!.addEventListener('click', () => go(-1));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(1); }
  });

  /* deslizar o tocar: la tarjeta de adelante acompaña el dedo */
  let x0: number | null = null, dx = 0;
  const reset = () => { x0 = null; cards.forEach((c) => c.style.removeProperty('--dx')); stage.classList.remove('is-drag'); };
  stage.addEventListener('pointerdown', (e) => { if (e.button === 0) { x0 = e.clientX; dx = 0; } });
  stage.addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if (Math.abs(dx) > 8) {
      if (!stage.hasPointerCapture(e.pointerId)) stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-drag');
      cards[at].style.setProperty('--dx', `${dx}px`);
    }
  });
  stage.addEventListener('pointerup', () => {
    if (x0 === null) return;
    const d = dx;
    reset();
    if (Math.abs(d) > 50) go(d < 0 ? 1 : -1);
    else if (Math.abs(d) <= 8) go(1);
  });
  stage.addEventListener('pointercancel', reset);

  /* al verse por primera vez, carga todas las imágenes */
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { cards.forEach((c) => c.querySelector('img')!.removeAttribute('loading')); o.disconnect(); }
  }, { rootMargin: '300px' }).observe(root);
  place();
});
