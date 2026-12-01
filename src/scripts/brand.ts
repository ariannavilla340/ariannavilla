/* Isologo ⇄ isotipo: las letras viajan hacia el símbolo y el símbolo se acomoda en el centro. */
document.querySelectorAll<HTMLElement>('[data-brandm]').forEach((root) => {
  const stage = root.querySelector<HTMLElement>('[data-brandm-stage]')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-brandm-set]')];
  const letters = [...root.querySelectorAll<SVGPathElement>('.brandm__word path')];
  let pinned = false;

  const aim = () => letters.forEach((l) => {
    const b = l.getBBox();
    if (!b.width) return;
    l.style.setProperty('--dx', `${271 - (b.x + b.width / 2)}px`);
    l.style.setProperty('--dy', `${90 - (b.y + b.height / 2)}px`);
  });
  const show = (mark: boolean) => {
    root.classList.toggle('is-mark', mark);
    tabs.forEach((t) => t.setAttribute('aria-pressed', String((t.dataset.brandmSet === 'mark') === mark)));
  };

  tabs.forEach((t) => t.addEventListener('click', () => { aim(); pinned = t.dataset.brandmSet === 'mark'; show(pinned); }));
  stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { aim(); show(!pinned); } });
  stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(pinned); });
  stage.addEventListener('click', (e) => {
    aim();
    // con mouse, el clic deja fija la versión que se está viendo
    pinned = (e as PointerEvent).pointerType === 'mouse' ? root.classList.contains('is-mark') : !root.classList.contains('is-mark');
    show(pinned);
  });

  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { aim(); root.classList.add('is-built'); o.disconnect(); }
  }, { threshold: 0.45 }).observe(stage);
});
