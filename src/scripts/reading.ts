function updateProgress(): void {
  const bar = document.querySelector<HTMLElement>('[data-read-progress]');
  if (!bar) return;
  const fill = bar.querySelector<HTMLElement>('span');
  if (!fill) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
}

function bindScroll(): void {
  if (document.documentElement.dataset.readBound === 'true') return;
  document.documentElement.dataset.readBound = 'true';
  let frame = 0;
  window.addEventListener(
    'scroll',
    () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateProgress);
    },
    { passive: true },
  );
  window.addEventListener('resize', () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(updateProgress);
  });
}

export function initReading(): void {
  bindScroll();
  window.requestAnimationFrame(updateProgress);
}
