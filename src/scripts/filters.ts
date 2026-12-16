export function initFilters(): void {
  const roots = document.querySelectorAll<HTMLElement>('[data-filter-root]');
  for (const root of roots) {
    if (root.dataset.ready === 'true') continue;
    root.dataset.ready = 'true';

    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
    const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-project-status]'));
    const status = root.querySelector<HTMLElement>('[data-filter-status]');
    const template = root.dataset.statusTemplate ?? 'Showing {shown} of {total} projects.';

    function apply(filter: string): void {
      let shown = 0;
      for (const row of rows) {
        const match = filter === 'all' || row.dataset.projectStatus === filter;
        row.hidden = !match;
        if (match) shown += 1;
      }
      for (const button of buttons) {
        const active = button.dataset.filter === filter;
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      if (status) {
        status.textContent = template
          .replace('{shown}', String(shown))
          .replace('{total}', String(rows.length));
      }
    }

    for (const button of buttons) {
      button.addEventListener('click', () => apply(button.dataset.filter ?? 'all'));
    }
    apply('all');
  }
}
