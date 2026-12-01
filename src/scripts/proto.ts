/* El prototipo de Figma se carga recién cuando se pide: la página queda liviana.
   En celular se abre la versión móvil del prototipo, en una pantalla vertical.
   Si el sitio donde se está viendo bloquea el contenido externo, nunca queda la pantalla vacía:
   vuelve la captura con un botón para abrir el original en Figma. */
import { tr } from './i18n';
const phone = matchMedia('(max-width: 767px)');

document.querySelectorAll<HTMLElement>('[data-proto]').forEach((screen) => {
  const laptop = screen.closest('.laptop')!;
  const play = screen.querySelector<HTMLButtonElement>('[data-proto-load]')!;
  const fail = screen.querySelector<HTMLElement>('.laptop__fail')!;
  const link = fail.querySelector('a')!;
  let frame: HTMLIFrameElement | null = null;
  let timer = 0;

  const blocked = () => {
    clearTimeout(timer);
    frame?.remove();
    frame = null;
    screen.classList.remove('is-live', 'is-loading');
    laptop.classList.remove('is-phone');
    play.hidden = true;
    if (phone.matches) link.href = link.dataset.hrefMobile!;
    fail.hidden = false;
  };
  document.addEventListener('securitypolicyviolation', (e) => {
    if (frame && /frame|child|default/.test(e.effectiveDirective) && e.blockedURI.includes('figma.com')) blocked();
  });

  play.addEventListener('click', () => {
    // la vista previa privada no admite contenido externo: va directo al botón
    if (screen.hasAttribute('data-no-embed')) return blocked();
    const mobile = phone.matches;
    frame = document.createElement('iframe');
    frame.title = tr('Prototipo navegable en Figma', 'Clickable Figma prototype');
    frame.allowFullscreen = true;
    frame.addEventListener('load', () => {
      clearTimeout(timer);
      // un pequeño margen: si hubo un bloqueo, el aviso llega antes de mostrar nada
      setTimeout(() => { if (frame) screen.classList.add('is-live'); }, 250);
    });
    laptop.classList.toggle('is-phone', mobile);
    screen.classList.add('is-loading');
    timer = window.setTimeout(blocked, 20000);
    frame.src = mobile ? screen.dataset.srcMobile! : screen.dataset.src!;
    screen.append(frame);
    frame.focus({ preventScroll: true });
  });
});
