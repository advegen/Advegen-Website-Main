import { osConfig } from '../content/os';

type OsPayload = {
  name?: string;
  version?: string;
  boot?: string[];
  tips?: string[];
};

const FALLBACK: OsPayload = {
  name: osConfig.name,
  version: osConfig.version,
  boot: [...osConfig.boot],
  tips: [...osConfig.tips],
};

let cached: OsPayload | null = null;

async function loadOsData(): Promise<OsPayload> {
  if (cached) return cached;
  try {
    const res = await fetch('/api/os', {
      headers: { accept: 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('OS status unavailable');
    const data = (await res.json()) as OsPayload;
    if (Array.isArray(data.boot) && Array.isArray(data.tips)) {
      cached = data;
      return data;
    }
  } catch (error) {
    /* fall back to bundled OS data */
  }
  cached = FALLBACK;
  return cached;
}

function finishBoot(): void {
  const root = document.documentElement;
  if (root.dataset.osBootFinished === 'true') return;
  root.dataset.osBootFinished = 'true';
  const overlay = document.querySelector<HTMLElement>('[data-os-boot]');
  root.dataset.osBoot = 'done';
  root.dataset.bootState = 'done';
  overlay?.classList.add('is-leaving');
  window.setTimeout(() => {
    root.removeAttribute('data-os-boot');
    overlay?.classList.remove('is-leaving');
  }, 160);
}

function startBoot(): void {
  const root = document.documentElement;
  if (root.dataset.osBoot !== 'show' || root.dataset.bootState !== 'show') return;
  const statusEl = document.querySelector<HTMLElement>('[data-os-boot-status]');
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    finishBoot();
  };
  window.setTimeout(done, 900);
  loadOsData().then((data) => {
    const steps = data.boot?.length ? data.boot : FALLBACK.boot ?? [];
    const label = steps[0] ?? osConfig.boot[0];
    if (statusEl) statusEl.textContent = label;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (statusEl && steps[step]) statusEl.textContent = steps[step];
    }, 190);
    window.setTimeout(
      () => {
        window.clearInterval(timer);
        if (statusEl && steps.length > 0) statusEl.textContent = steps[steps.length - 1];
        done();
      },
      Math.max(600, steps.length * 190),
    );
  });
}

export function initOs(): void {
  startBoot();
}
