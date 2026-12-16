const REVEAL_TARGETS = [
  'main > section',
  'main > article',
  '.svc-card',
  '.service-band',
  '.list-row',
  '.team-card',
  '.reason-card',
  '.fit-card',
  '.resource-card',
  '.partner-row',
  '.status-tile',
  '.ondemand',
  '.project-scroll',
  '.stage-slide',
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

function initStageScroll(): void {
  const track = document.querySelector<HTMLElement>('.stage-scroll');
  if (!track || track.dataset.stageBound === 'true') return;
  track.dataset.stageBound = 'true';

  const slides = Array.from(track.querySelectorAll<HTMLElement>('.stage-slide'));
  if (slides.length === 0) return;
  const chapters = Array.from(document.querySelectorAll<HTMLAnchorElement>('.player .chapters a'));
  const fill = document.querySelector<HTMLElement>('.player .progress-fill');

  const setActive = (index: number): void => {
    chapters.forEach((link, linkIndex) => {
      const active = linkIndex === index;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    if (fill) fill.style.width = `${((index + 1) / slides.length) * 100}%`;
  };

  let frame = 0;
  track.addEventListener('scroll', () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const width = track.clientWidth || 1;
      const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / width)));
      setActive(index);
    });
  });

  chapters.forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href')?.slice(1);
      const target = id ? document.getElementById(id) : null;
      const index = target ? slides.indexOf(target as HTMLElement) : -1;
      if (index < 0) return;
      event.preventDefault();
      track.scrollTo({
        left: index * track.clientWidth,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      setActive(index);
    });
  });

  setActive(0);
}

function initMotion(): void {
  initReveal();
  initStageScroll();
}

document.addEventListener('astro:page-load', initMotion);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
