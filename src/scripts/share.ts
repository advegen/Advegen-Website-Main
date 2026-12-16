export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the selection fallback */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.append(area);
    area.select();
    const legacy = document as unknown as { execCommand(commandId: string): boolean };
    const done = legacy.execCommand('copy');
    area.remove();
    return done;
  } catch {
    return false;
  }
}

function setStatus(root: HTMLElement, message: string): void {
  const status = root.querySelector<HTMLElement>('[data-action-status]');
  if (!status) return;
  status.textContent = message;
  const existing = Number(root.dataset.timer ?? '0');
  if (existing) window.clearTimeout(existing);
  const timer = window.setTimeout(() => {
    status.textContent = '';
    delete root.dataset.timer;
  }, 4000);
  root.dataset.timer = String(timer);
}

export function initShareActions(): void {
  const roots = document.querySelectorAll<HTMLElement>('[data-share-actions]');
  for (const root of roots) {
    if (root.dataset.ready === 'true') continue;
    root.dataset.ready = 'true';

    root.querySelector<HTMLButtonElement>('[data-copy-link]')?.addEventListener('click', async (event) => {
      const button = event.currentTarget as HTMLButtonElement;
      const ok = await copyText(window.location.href);
      setStatus(root, ok ? button.dataset.copied ?? 'Link copied.' : button.dataset.copyFail ?? 'Could not copy.');
    });

    root.querySelector<HTMLButtonElement>('[data-share-page]')?.addEventListener('click', async (event) => {
      const button = event.currentTarget as HTMLButtonElement;
      const data = {
        title: document.title,
        text: button.dataset.shareTitle ?? document.title,
        url: window.location.href,
      };
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share(data);
          return;
        } catch {
          if ((event as Event).defaultPrevented) return;
        }
      }
      const ok = await copyText(window.location.href);
      setStatus(root, ok ? button.dataset.copied ?? 'Link copied.' : button.dataset.copyFail ?? 'Could not copy.');
    });
  }
}
