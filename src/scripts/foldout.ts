/** Desplegable interactivo: plegado, frente y dorso, y la ficha de cada cara. */
import { Fold3D, calm } from './fold3d';

document.querySelectorAll<HTMLElement>('[data-fold]').forEach((fold) => {
  const stage = fold.querySelector<HTMLElement>('.fold__stage')!;
  const model = new Fold3D(stage.querySelector<HTMLElement>('[data-f3d]')!);
  const range = fold.querySelector<HTMLInputElement>('input[type="range"]')!;
  const go = fold.querySelector<HTMLButtonElement>('[data-foldgo]')!;
  const turns = [...fold.querySelectorAll<HTMLButtonElement>('[data-turn]')];
  const thumbs = [...fold.querySelectorAll<HTMLElement>('[data-thumbs]')];
  const sheets = [...fold.querySelectorAll<HTMLElement>('[data-sheet]')];
  const picks = [...fold.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  let side = 0, current = '', touched = false;

  model.onchange = () => {
    range.value = String(Math.round(model.p * 1000));
    /* las zonas para tocar solo existen con la tira abierta y quieta: no pisan el plegado */
    fold.classList.toggle('is-flat', model.p < 0.005 && Math.abs(model.turn - side) < 0.005);
    fold.classList.toggle('is-folded', model.p > 0.5);
    stage.style.setProperty('--w', `${model.w}px`);
  };
  model.draw();

  const select = (id: string) => {
    current = id;
    sheets.forEach((s) => (s.hidden = s.dataset.sheet !== id));
    picks.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.pick === id)));
    fold.classList.toggle('has-pick', !!id);
  };
  const setSide = (n: number) => {
    side = n; fold.dataset.side = String(n);
    turns.forEach((t, i) => t.setAttribute('aria-pressed', String(i === n)));
    thumbs.forEach((t, i) => (t.hidden = i !== n));
  };
  turns.forEach((t, i) => t.addEventListener('click', () => {
    touched = true;
    if (i === side) return;
    select(''); setSide(i);
    model.to({ turn: i }, 1100);
  }));
  go.addEventListener('click', () => {
    touched = true;
    const close = model.p < 0.5;
    if (close) select('');
    model.to({ p: close ? 1 : 0 }, close ? 3200 : 2600);
  });
  range.addEventListener('input', () => {
    touched = true; model.stop();
    model.p = +range.value / 1000; model.turn = side;
    if (model.p > 0.01) select('');
    model.draw();
  });
  picks.forEach((b) => b.addEventListener('click', async () => {
    touched = true;
    const id = b.dataset.pick!;
    if (id === current) return select('');
    setSide(+id.split('-')[0]);
    select(id);
    await model.to({ p: 0, turn: side }, model.p > 0.01 ? 1800 : 900);
    if (current !== id) return;
    const sheet = sheets.find((s) => s.dataset.sheet === id)!;
    const r = sheet.getBoundingClientRect();
    if (r.top > innerHeight * 0.72) scrollBy({ top: Math.min(r.top - innerHeight * 0.3, r.height), behavior: calm ? 'auto' : 'smooth' });
  }));
  fold.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const [s, i] = current.split('-').map(Number);
    const total = sheets.filter((x) => x.dataset.sheet!.startsWith(`${s}-`)).length;
    const next = `${s}-${(i + Number(b.dataset.step) + total) % total}`;
    select(next);
    sheets.find((x) => x.dataset.sheet === next)!.querySelector<HTMLButtonElement>(`[data-step="${b.dataset.step}"]`)!.focus({ preventScroll: true });
  }));
  fold.querySelectorAll('[data-unpick]').forEach((b) => b.addEventListener('click', () => {
    select('');
    stage.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  }));
  fold.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) select(''); });

  /* la primera vez que se ve, se abre solo desde la tapa */
  if (!calm) {
    model.p = 1; model.draw();
    new IntersectionObserver((entries, io) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      if (!touched) setTimeout(() => { if (!touched) model.to({ p: 0 }, 2600); }, 350);
    }, { threshold: 0.6 }).observe(stage);
  }
});
