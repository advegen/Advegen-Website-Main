const STORAGE_KEY = 'advegen:appearance';

function currentTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncButtons(): void {
  const theme = currentTheme();
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    const label = theme === 'dark' ? button.dataset.labelLight : button.dataset.labelDark;
    if (label) button.setAttribute('aria-label', label);
  }
}

export function toggleAppearance(): void {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable: keep the in-page choice */
  }
  syncButtons();
}

export function initAppearance(): void {
  if (document.documentElement.dataset.themeBound !== 'true') {
    document.documentElement.dataset.themeBound = 'true';
    for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
      button.addEventListener('click', toggleAppearance);
    }
  }
  syncButtons();
}
