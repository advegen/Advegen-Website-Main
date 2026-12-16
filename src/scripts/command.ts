import { copyText } from './share';
import { toggleAppearance } from './appearance';

type Controller = { open: () => void; close: () => void };

let activeController: Controller | null = null;
let shortcutBound = false;

function bindShortcut(): void {
  if (shortcutBound) return;
  shortcutBound = true;
  document.addEventListener('keydown', (event) => {
    if (!((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) return;
    event.preventDefault();
    const layer = document.querySelector<HTMLElement>('[data-command-layer]');
    if (!layer || !activeController) return;
    if (layer.hidden) activeController.open();
    else activeController.close();
  });
}

export function initCommand(): void {
  const layer = document.querySelector<HTMLElement>('[data-command-layer]');
  if (!layer) return;
  const input = layer.querySelector<HTMLInputElement>('[data-command-input]');
  const list = layer.querySelector<HTMLElement>('[data-command-list]');
  const empty = layer.querySelector<HTMLElement>('[data-command-empty]');
  const status = layer.querySelector<HTMLElement>('[data-command-status]');
  if (!input || !list || !empty) return;

  const items = Array.from(layer.querySelectorAll<HTMLElement>('[data-command-item]'));
  let lastFocus: HTMLElement | null = null;

  function visibleItems(): HTMLElement[] {
    return items.filter((item) => !item.hidden);
  }

  function filter(): void {
    const raw = input!.value.trim().toLowerCase();
    const tokens = raw.split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const item of items) {
      const text = (item.dataset.commandText ?? '').toLowerCase();
      const match = tokens.every((token) => text.includes(token));
      item.hidden = !match;
      if (match) shown += 1;
    }
    empty!.hidden = tokens.length === 0 || shown > 0;
  }

  function open(): void {
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    layer!.hidden = false;
    input!.value = '';
    filter();
    if (status) status.textContent = '';
    window.requestAnimationFrame(() => input!.focus());
  }

  function close(): void {
    layer!.hidden = true;
    lastFocus?.focus();
  }

  function runAction(action: string, button: HTMLButtonElement): void {
    if (action === 'copy') {
      copyText(window.location.href).then((ok) => {
        if (status) {
          status.textContent = ok
            ? button.dataset.copyDone ?? 'Link copied.'
            : 'Could not copy the link.';
        }
      });
    } else if (action === 'print') {
      close();
      window.print();
    } else if (action === 'theme') {
      toggleAppearance();
      if (status) status.textContent = 'Appearance updated.';
    }
  }

  input.addEventListener('input', filter);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'Enter') {
      const first = visibleItems()[0];
      if (!first) return;
      event.preventDefault();
      const link = first.querySelector<HTMLAnchorElement>('a');
      const button = first.querySelector<HTMLButtonElement>('button');
      if (link) {
        close();
        window.location.href = link.href;
      } else if (button) {
        button.click();
      }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const first = visibleItems()[0]?.querySelector<HTMLElement>('a, button');
      if (first) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      layer.querySelectorAll<HTMLElement>('input, button, a[href]'),
    ).filter((element) => !element.closest('[hidden]'));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  layer.querySelector<HTMLButtonElement>('[data-command-close]')?.addEventListener('click', close);
  layer.addEventListener('click', (event) => {
    if (event.target === layer) close();
  });
  list.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('a')) {
      close();
      return;
    }
    const action = target.closest<HTMLButtonElement>('[data-command-action]');
    if (action) runAction(action.dataset.commandAction ?? '', action);
  });

  for (const trigger of document.querySelectorAll<HTMLButtonElement>('[data-command-open]')) {
    if (trigger.dataset.ready === 'true') continue;
    trigger.dataset.ready = 'true';
    trigger.addEventListener('click', open);
  }

  layer.hidden = true;
  activeController = { open, close };
  bindShortcut();
}
