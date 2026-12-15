const STORAGE_KEY = 'advegen:theme';

type Theme = 'light' | 'dark';

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncButtons(theme: Theme): void {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-set]').forEach((button) => {
    button.setAttribute(
      'aria-pressed',
      button.dataset.themeSet === theme ? 'true' : 'false',
    );
  });
}

function syncMeta(theme: Theme): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) return;
  const isLanding = document.body.classList.contains('is-landing');
  meta.content = isLanding && theme === 'light' ? '#FAF8FC' : '#240E33';
}

function setTheme(theme: Theme, persist: boolean): void {
  document.documentElement.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable: keep the in-memory choice */
    }
  }
  syncButtons(theme);
  syncMeta(theme);
}

function initTheme(): void {
  const rootTheme = document.documentElement.dataset.theme;
  const theme =
    storedTheme() ??
    (rootTheme === 'light' || rootTheme === 'dark' ? rootTheme : systemTheme());
  setTheme(theme, false);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest<HTMLButtonElement>('[data-theme-set]');
  if (!button) return;
  setTheme(button.dataset.themeSet === 'dark' ? 'dark' : 'light', true);
});

const media = window.matchMedia('(prefers-color-scheme: dark)');
media.addEventListener('change', () => {
  if (!storedTheme()) setTheme(media.matches ? 'dark' : 'light', false);
});

document.addEventListener('astro:page-load', initTheme);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme, { once: true });
} else {
  initTheme();
}
