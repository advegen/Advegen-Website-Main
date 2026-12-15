export function initBrandAnalyzer(): void {
  const form = document.querySelector<HTMLFormElement>('form[data-analyzer]');
  if (!form || form.dataset.ready === 'true') return;
  form.dataset.ready = 'true';

  const count = form.querySelector<HTMLElement>('[data-analyzer-count]');
  const result = form.querySelector<HTMLElement>('[data-analyzer-result]');
  if (!count || !result) return;

  const checks = Array.from(form.querySelectorAll<HTMLInputElement>('.analyzer-check'));
  const total = checks.length;
  const countTemplate = count.dataset.countTemplate ?? '{covered} of {total} checks covered.';
  const emptyText =
    result.querySelector('.analyzer-result-empty')?.textContent ??
    'All checks are covered. Keep reviewing where the brand can still improve.';
  const titleText =
    result.querySelector('.analyzer-result-title')?.textContent ?? 'What is missing.';

  function render(): void {
    const unchecked = checks.filter((check) => !check.checked).map((check) => check.value);
    const covered = total - unchecked.length;
    count!.textContent = countTemplate
      .replace('{covered}', String(covered))
      .replace('{total}', String(total));

    result!.replaceChildren();
    const title = document.createElement('p');
    title.className = 'analyzer-result-title';
    title.textContent = titleText;
    result!.append(title);

    if (unchecked.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'analyzer-result-empty';
      empty.textContent = emptyText;
      result!.append(empty);
      return;
    }

    const intro = document.createElement('p');
    intro.className = 'analyzer-result-intro';
    intro.textContent = 'Items still to cover:';
    result!.append(intro);

    const list = document.createElement('ul');
    list.className = 'analyzer-result-list';
    for (const item of unchecked) {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    }
    result!.append(list);
  }

  form.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.classList.contains('analyzer-check')) {
      render();
    }
  });

  form.addEventListener('reset', () => {
    window.setTimeout(render, 0);
  });

  render();
}
