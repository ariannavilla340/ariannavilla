/**
 * Cursor: un punto. Toma blanco o negro según lo que tenga debajo (también sobre imágenes).
 * Solo con mouse. En campos de texto, controles deslizantes y contenido embebido vuelve el cursor del sistema.
 */
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const adaptive = CSS.supports('backdrop-filter', 'invert(1)') || CSS.supports('-webkit-backdrop-filter', 'invert(1)');
const NATIVE = 'input, textarea, select, [contenteditable="true"], iframe';
const CLICKABLE = 'a[href], button, [role="button"], [role="tab"], label, summary, [data-drag]';
const root = document.documentElement;

if (fine.matches) {
  const dot = document.createElement('div');
  dot.className = 'cursor'; dot.setAttribute('aria-hidden', 'true');
  if (!adaptive) dot.classList.add('cursor--blend');
  document.body.append(dot);
  let x = 0, y = 0, frame = 0;
  const hide = () => dot.classList.remove('is-on');
  const draw = () => { frame = 0; dot.style.translate = `${x}px ${y}px`; };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') { hide(); root.classList.remove('dot-cursor'); return; }
    x = e.clientX; y = e.clientY;
    const target = e.target as Element;
    /* las ventanas modales se dibujan por encima de todo: el punto entra con ellas */
    const host = document.querySelector('dialog[open]') ?? document.body;
    if (dot.parentNode !== host) host.append(dot);
    root.classList.add('dot-cursor');
    dot.classList.toggle('is-on', !target.closest?.(NATIVE));
    dot.classList.toggle('is-over', !!target.closest?.(CLICKABLE));
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  addEventListener('pointerdown', () => dot.classList.add('is-down'));
  addEventListener('pointerup', () => dot.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', hide);
  addEventListener('blur', hide);
}
