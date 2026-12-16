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

function syncToggle(button: HTMLButtonElement, collapsed: boolean): void {
  button.hidden = false;
  button.setAttribute('aria-expanded', String(!collapsed));
  button.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
}

export function initSidebar(): void {
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-side-toggle]'));
  if (buttons.length === 0) return;

  const collapsed = readCollapsed();
  if (collapsed) root.dataset.side = 'collapsed';
  else delete root.dataset.side;

  for (const button of buttons) {
    syncToggle(button, collapsed);
    if (button.dataset.sideBound === 'true') continue;
    button.dataset.sideBound = 'true';
    button.addEventListener('click', () => {
      const next = root.dataset.side !== 'collapsed';
      if (next) root.dataset.side = 'collapsed';
      else delete root.dataset.side;
      persistCollapsed(next);
      for (const item of document.querySelectorAll<HTMLButtonElement>('[data-side-toggle]')) {
        syncToggle(item, next);
      }
    });
  }
}
