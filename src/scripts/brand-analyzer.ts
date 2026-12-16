export function initBrandAnalyzer(): void {
  const form = document.querySelector<HTMLFormElement>('form[data-analyzer]');
  if (!form || form.dataset.ready === 'true') return;
  form.dataset.ready = 'true';

  const count = form.querySelector<HTMLElement>('[data-analyzer-count]');
  const result = form.querySelector<HTMLElement>('[data-analyzer-result]');
  const empty = form.querySelector<HTMLElement>('[data-analyzer-empty]');
  const intro = form.querySelector<HTMLElement>('[data-analyzer-intro]');
  if (!count || !result) return;

  const progress = form.querySelector<HTMLElement>('[data-analyzer-progress]');
  const pct = form.querySelector<HTMLElement>('[data-analyzer-pct]');
  const gaugeTotal = document.querySelector<HTMLElement>('[data-analyzer-gauge-total]');
  const checks = Array.from(form.querySelectorAll<HTMLInputElement>('.analyzer-check'));
  const total = checks.length;
  const countTemplate = count.dataset.countTemplate ?? '{covered} of {total} checks covered.';

  function groupStats(groupId: string): { covered: number; total: number } {
    const groupChecks = checks.filter((check) => check.name === groupId);
    return {
      covered: groupChecks.filter((check) => check.checked).length,
      total: groupChecks.length,
    };
  }

  function render(): void {
    const unchecked = checks.filter((check) => !check.checked).map((check) => check.value);
    const covered = total - unchecked.length;
    const percentage = total === 0 ? 0 : Math.round((covered / total) * 100);

    count!.textContent = countTemplate
      .replace('{covered}', String(covered))
      .replace('{total}', String(total));
    if (progress) progress.style.width = `${percentage}%`;
    if (pct) pct.textContent = `${percentage}%`;
    if (gaugeTotal) gaugeTotal.textContent = `${covered}/${total}`;

    for (const check of checks) {
      const row = check.closest<HTMLElement>('.check-item');
      if (row) row.classList.toggle('done', check.checked);
    }

    for (const group of Array.from(form!.querySelectorAll<HTMLElement>('.check-group'))) {
      const groupId = group.querySelector<HTMLElement>('[data-analyzer-group-count]')?.dataset
        .analyzerGroupCount;
      if (!groupId) continue;
      const stats = groupStats(groupId);
      const groupLabel = group.querySelector<HTMLElement>('[data-analyzer-group-count]');
      if (groupLabel) groupLabel.textContent = `${stats.covered} of ${stats.total}`;
      const gaugeLabel = document.querySelector<HTMLElement>(
        `[data-analyzer-gauge-group="${groupId}"]`,
      );
      if (gaugeLabel) gaugeLabel.textContent = `${stats.covered} of ${stats.total}`;
      const gaugeFill = document.querySelector<HTMLElement>(
        `[data-analyzer-gauge-fill="${groupId}"]`,
      );
      if (gaugeFill) {
        const groupPct = stats.total === 0 ? 0 : Math.round((stats.covered / stats.total) * 100);
        gaugeFill.style.width = `${groupPct}%`;
      }
    }

    result!.replaceChildren();
    for (const item of unchecked) {
      const li = document.createElement('li');
      li.textContent = item;
      result!.append(li);
    }
    const allDone = unchecked.length === 0;
    result!.hidden = allDone;
    if (intro) intro.hidden = allDone;
    if (empty) empty.hidden = !allDone;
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
