import { serviceResourceIndex } from '../content/search';
import { searchUi } from '../content/tools';

function matchesQuery(text: string, tokens: string[]): boolean {
  return tokens.every((token) => text.includes(token));
}

export function initSearch(): void {
  const root = document.querySelector<HTMLElement>('[data-quick-search]');
  if (!root || root.dataset.ready === 'true') return;
  root.dataset.ready = 'true';

  const input = root.querySelector<HTMLInputElement>('[data-search-input]');
  const results = root.querySelector<HTMLElement>('[data-search-results]');
  const status = root.querySelector<HTMLElement>('[data-search-status]');
  if (!input || !results) return;

  function close(): void {
    results!.hidden = true;
    input!.setAttribute('aria-expanded', 'false');
    if (status) status.textContent = '';
  }

  function render(): void {
    const raw = input!.value.trim().toLowerCase();
    if (!raw) {
      results!.replaceChildren();
      close();
      return;
    }
    const tokens = raw.split(/\s+/).filter(Boolean);
    const matches = serviceResourceIndex.filter((entry) =>
      matchesQuery(`${entry.title} ${entry.type} ${entry.description} ${entry.keywords}`.toLowerCase(), tokens),
    );
    results!.replaceChildren();
    if (matches.length === 0) {
      const item = document.createElement('li');
      item.className = 'search-empty';
      item.textContent = searchUi.empty;
      results!.append(item);
      results!.hidden = false;
      input!.setAttribute('aria-expanded', 'true');
      if (status) status.textContent = searchUi.empty;
      return;
    }
    for (const entry of matches.slice(0, 6)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = entry.title;
      const meta = document.createElement('span');
      meta.className = 'search-result-meta';
      meta.textContent = entry.type;
      link.href = entry.href;
      link.append(title, meta);
      item.append(link);
      results!.append(item);
    }
    results!.hidden = false;
    input!.setAttribute('aria-expanded', 'true');
    if (status) {
      status.textContent = searchUi.resultCount.replace('{count}', String(matches.length));
    }
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      input.value = '';
      close();
    } else if (event.key === 'Enter') {
      const first = results.querySelector<HTMLAnchorElement>('a');
      if (first) {
        event.preventDefault();
        window.location.href = first.href;
      }
    }
  });
  results.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) close();
  });
  close();
}
