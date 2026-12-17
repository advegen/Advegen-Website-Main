const STORAGE_KEY = 'advegen:appearance';

export type AppearanceTheme = 'light-yellow' | 'light-purple' | 'purple-dark';

export const THEME_ORDER: readonly AppearanceTheme[] = [
  'light-yellow',
  'light-purple',
  'purple-dark',
];

function normalizeTheme(value: string | undefined): AppearanceTheme | null {
  if (value === 'light' || value === 'light-yellow') return 'light-yellow';
  if (value === 'dark' || value === 'purple-dark') return 'purple-dark';
  if (value === 'light-purple') return 'light-purple';
  return null;
}

function currentTheme(): AppearanceTheme {
  return normalizeTheme(document.documentElement.dataset.theme) ?? 'light-yellow';
}

function nextTheme(theme: AppearanceTheme): AppearanceTheme {
  const index = THEME_ORDER.indexOf(theme);
  return THEME_ORDER[(index + 1) % THEME_ORDER.length];
}

function labelKey(theme: AppearanceTheme): string {
  return `label${theme
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}`;
}

function syncButtons(): void {
  const theme = currentTheme();
  const next = nextTheme(theme);
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    button.dataset.currentTheme = theme;
    button.setAttribute('aria-pressed', theme === 'purple-dark' ? 'true' : 'false');
    const label = button.dataset[labelKey(next)];
    if (label) button.setAttribute('aria-label', label);
  }
}

export function toggleAppearance(): void {
  const next = nextTheme(currentTheme());
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable: keep the in-page choice */
  }
  syncButtons();
}

export function initAppearance(): void {
  const rootTheme = normalizeTheme(document.documentElement.dataset.theme);
  if (!rootTheme) {
    let stored: AppearanceTheme = 'light-yellow';
    try {
      const value = normalizeTheme(localStorage.getItem(STORAGE_KEY) ?? undefined);
      if (value) stored = value;
    } catch {
      /* storage unavailable: default theme */
    }
    document.documentElement.dataset.theme = stored;
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    if (button.dataset.appearanceBound === 'true') continue;
    button.dataset.appearanceBound = 'true';
    button.addEventListener('click', toggleAppearance);
  }
  syncButtons();
}
