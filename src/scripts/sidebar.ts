const STORAGE_KEY = 'advegen:sidebar';

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'collapsed';
  } catch (error) {
    return false;
  }
}

function persistCollapsed(collapsed: boolean): void {
  try {
    if (collapsed) localStorage.setItem(STORAGE_KEY, 'collapsed');
    else localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* storage unavailable: state applies to the current page only */
  }
}

function syncWindowControls(collapsed: boolean): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-win-action]')) {
    button.hidden = false;
    const action = button.dataset.winAction;
    if (action === 'minimize') {
      button.setAttribute('aria-pressed', String(collapsed));
      button.disabled = collapsed;
    } else if (action === 'restore') {
      button.setAttribute('aria-pressed', String(!collapsed));
      button.disabled = !collapsed;
    }
  }
}

function syncMaximize(): void {
  const active = Boolean(document.fullscreenElement);
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-win-action="maximize"]',
  )) {
    const supported = typeof document.documentElement.requestFullscreen === 'function';
    if (!supported) {
      button.disabled = true;
      button.setAttribute('aria-label', 'Full screen unavailable');
      continue;
    }
    const label = active ? 'Exit full screen' : 'Maximize window';
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', label);
  }
}

async function toggleMaximize(): Promise<void> {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    /* full screen was blocked: keep the current view */
  }
  syncMaximize();
}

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
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-win-action]'));
  if (buttons.length === 0) return;

  const collapsed = readCollapsed();
  if (collapsed) root.dataset.side = 'collapsed';
  else delete root.dataset.side;

  syncWindowControls(collapsed);
  syncMaximize();

  for (const button of buttons) {
    if (button.dataset.sideBound === 'true') continue;
    button.dataset.sideBound = 'true';
    button.addEventListener('click', () => {
      const action = button.dataset.winAction;
      if (action === 'maximize') {
        void toggleMaximize();
        return;
      }
      const next = action === 'minimize';
      if (next) root.dataset.side = 'collapsed';
      else delete root.dataset.side;
      persistCollapsed(next);
      syncWindowControls(next);
      if (!next) window.requestAnimationFrame(revealActiveNav);
    });
  }

  if (root.dataset.fullscreenBound !== 'true') {
    root.dataset.fullscreenBound = 'true';
    document.addEventListener('fullscreenchange', syncMaximize);
  }

  bindNavReveal();
  window.requestAnimationFrame(revealActiveNav);
}
