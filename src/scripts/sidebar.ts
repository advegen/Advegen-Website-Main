function revealActiveNav(): void {
  const nav = document.querySelector<HTMLElement>('.side .nav');
  const active = nav?.querySelector<HTMLElement>('a.active');
  if (!nav || !active) return;
  if (getComputedStyle(nav).flexDirection !== 'row') return;
  if (nav.scrollWidth <= nav.clientWidth) return;
  const navRect = nav.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  const offset = activeRect.left - navRect.left + nav.scrollLeft;
  const target = offset - (nav.clientWidth - activeRect.width) / 2;
  nav.scrollLeft = Math.max(0, Math.min(target, nav.scrollWidth - nav.clientWidth));
}

function bindNavReveal(): void {
  if (document.documentElement.dataset.navRevealBound === 'true') return;
  document.documentElement.dataset.navRevealBound = 'true';
  let frame = 0;
  window.addEventListener('resize', () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(revealActiveNav);
  });
}

export function initSidebar(): void {
  bindNavReveal();
  window.requestAnimationFrame(revealActiveNav);
}
