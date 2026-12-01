/** Filtros de la galería: sin recargar, con transición y la categoría en la dirección (?categoria=…). */
import { tr } from './i18n';

const bar = document.querySelector<HTMLElement>('[data-filters]')!;
const buttons = [...bar.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const cards = [...document.querySelectorAll<HTMLElement>('[data-grid] > li')];
const status = document.querySelector<HTMLElement>('[data-filter-status]')!;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = 'todos';

const render = (id: string) => {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
  let n = 0;
  cards.forEach((li) => {
    const show = id === 'todos' || li.dataset.tags!.split(' ').includes(id);
    li.hidden = !show;
    if (show) li.style.setProperty('--delay', `${(n++ % 6) * 0.05}s`);
  });
  status.textContent = tr(`${n} proyectos`, `${n} projects`);
};

const apply = (id: string, animate = true) => {
  if (!buttons.some((b) => b.dataset.filter === id)) id = 'todos';
  const changed = id !== current;
  current = id;
  const url = new URL(location.href);
  if (id === 'todos') url.searchParams.delete('categoria');
  else url.searchParams.set('categoria', id);
  history.replaceState(history.state, '', url);
  if (!changed) return render(id);
  const update = () => {
    cards.forEach((li) => { li.classList.add('is-in'); li.classList.remove('is-entering'); });
    render(id);
  };
  if (!animate || reduce) return update();
  if (document.startViewTransition) {
    document.startViewTransition(update);
  } else {
    update();
    cards.forEach((li) => { if (!li.hidden) { void li.offsetWidth; li.classList.add('is-entering'); } });
  }
};

const anchor = document.querySelector<HTMLElement>('[data-filters-anchor]')!;
buttons.forEach((b) => b.addEventListener('click', () => {
  apply(b.dataset.filter!);
  /* si se filtra desde más abajo, se vuelve al comienzo de la grilla: así no queda un salto en blanco */
  if (anchor.getBoundingClientRect().top < 0) anchor.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}));

/* Categorías del menú de celular: si ya estamos en la galería, se filtra en el lugar */
document.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement).closest<HTMLElement>('[data-cat-link]');
  if (!link) return;
  e.preventDefault();
  apply(link.dataset.catLink!);
  setTimeout(() => bar.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 80);
});

addEventListener('langchange', () => render(current));

const initial = new URLSearchParams(location.search).get('categoria');
if (initial) {
  apply(initial, false);
  if (initial !== 'todos') requestAnimationFrame(() => bar.scrollIntoView());
}
