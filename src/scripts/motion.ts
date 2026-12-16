const REVEAL_TARGETS = [
  'main > section',
  'main > article',
  '.svc-row',
  '.ondemand',
  '.demand-quote',
  '.roadmap-stop',
  '.list-row',
  '.team-card',
  '.reason-card',
  '.fit-card',
  '.resource-card',
  '.partner-row',
  '.status-tile',
  '.project-scroll',
].join(',');

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>(REVEAL_TARGETS);
  if (elements.length === 0 || prefersReducedMotion()) return;

  for (const element of elements) {
    if (!element.hasAttribute('data-reveal')) element.setAttribute('data-reveal', '');
  }
  document.documentElement.classList.add('motion-ready');
}

function initMotion(): void {
  initReveal();
}

document.addEventListener('astro:page-load', initMotion);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
