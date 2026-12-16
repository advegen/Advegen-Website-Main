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
    } else if (action === 'restore') {
      button.setAttribute('aria-pressed', String(!collapsed));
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
      button.dataset.balloon = 'Full screen unavailable';
      continue;
    }
    const label = active ? 'Exit full screen' : 'Maximize window';
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', label);
    button.dataset.balloon = label;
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

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target instanceof HTMLElement && target.isContentEditable) return true;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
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

function initJumpMenu(): void {
  const jump = document.querySelector<HTMLDetailsElement>('details[data-jump]');
  if (jump) {
    const summary = jump.querySelector<HTMLElement>('summary');
    if (jump.dataset.jumpBound !== 'true') {
      jump.dataset.jumpBound = 'true';
      for (const link of jump.querySelectorAll<HTMLAnchorElement>('.jump-menu a')) {
        link.addEventListener('click', () => {
          jump.open = false;
        });
      }
      jump.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !jump.open) return;
        event.preventDefault();
        jump.open = false;
        summary?.focus();
      });
    }
  }

  if (document.documentElement.dataset.jumpShortcutBound === 'true') return;
  document.documentElement.dataset.jumpShortcutBound = 'true';
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (isEditableTarget(event.target)) return;
    const currentJump = document.querySelector<HTMLDetailsElement>('details[data-jump]');
    if (!currentJump || currentJump.getClientRects().length === 0) return;
    event.preventDefault();
    currentJump.open = true;
    const firstLink = currentJump.querySelector<HTMLAnchorElement>('.jump-menu a');
    if (firstLink) firstLink.focus();
    else currentJump.querySelector<HTMLElement>('summary')?.focus();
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
  initJumpMenu();
}
