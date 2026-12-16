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
let tipIndex = 0;
let balloon: HTMLDivElement | null = null;
let activeTarget: HTMLElement | null = null;
let hideTimer = 0;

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
  overlay?.classList.add('is-leaving');
  window.setTimeout(() => {
    root.removeAttribute('data-os-boot');
    overlay?.classList.remove('is-leaving');
  }, 240);
}

function startBoot(): void {
  const root = document.documentElement;
  if (root.dataset.osBoot !== 'show') return;
  const statusEl = document.querySelector<HTMLElement>('[data-os-boot-status]');
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    finishBoot();
  };
  window.setTimeout(done, 2400);
  loadOsData().then((data) => {
    const steps = data.boot?.length ? data.boot : FALLBACK.boot ?? [];
    const label = steps[0] ?? osConfig.boot[0];
    if (statusEl) statusEl.textContent = label;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (statusEl && steps[step]) statusEl.textContent = steps[step];
    }, 320);
    window.setTimeout(
      () => {
        window.clearInterval(timer);
        if (statusEl && steps.length > 0) statusEl.textContent = steps[steps.length - 1];
        done();
      },
      Math.max(960, steps.length * 320),
    );
  });
}

function ensureBalloon(): HTMLDivElement {
  if (balloon) return balloon;
  balloon = document.createElement('div');
  balloon.className = 'os-tooltip';
  balloon.id = 'os-tooltip';
  balloon.setAttribute('role', 'tooltip');
  balloon.setAttribute('aria-hidden', 'true');
  document.body.appendChild(balloon);
  return balloon;
}

function positionBalloon(target: HTMLElement, tip: HTMLElement): void {
  const rect = target.getBoundingClientRect();
  const width = tip.offsetWidth;
  const height = tip.offsetHeight;
  let top = rect.top - height - 10;
  if (top < 8) top = rect.bottom + 10;
  const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 8));
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

function showBalloon(target: HTMLElement): void {
  const text = target.dataset.balloon;
  if (!text) return;
  const tip = ensureBalloon();
  if (activeTarget && activeTarget !== target) activeTarget.removeAttribute('aria-describedby');
  activeTarget = target;
  target.setAttribute('aria-describedby', 'os-tooltip');
  tip.textContent = text;
  tip.classList.add('is-visible');
  tip.setAttribute('aria-hidden', 'false');
  positionBalloon(target, tip);
  window.clearTimeout(hideTimer);
  if (window.matchMedia('(hover: none)').matches) {
    hideTimer = window.setTimeout(hideBalloon, 2200);
  }
}

function hideBalloon(): void {
  window.clearTimeout(hideTimer);
  if (activeTarget) activeTarget.removeAttribute('aria-describedby');
  activeTarget = null;
  if (!balloon) return;
  balloon.classList.remove('is-visible');
  balloon.setAttribute('aria-hidden', 'true');
}

function bindOsUi(): void {
  const root = document.documentElement;
  if (root.dataset.osUiBound === 'true') return;
  root.dataset.osUiBound = 'true';

  const targetFrom = (event: Event): HTMLElement | null => {
    if (!(event.target instanceof Element)) return null;
    return event.target.closest<HTMLElement>('[data-balloon]');
  };

  document.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch') return;
    const target = targetFrom(event);
    if (target) showBalloon(target);
  });
  document.addEventListener('pointerout', (event) => {
    const target = targetFrom(event);
    if (target && target === activeTarget) hideBalloon();
  });
  document.addEventListener('focusin', (event) => {
    const target = targetFrom(event);
    if (target) showBalloon(target);
  });
  document.addEventListener('focusout', (event) => {
    const target = targetFrom(event);
    if (target && target === activeTarget) hideBalloon();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideBalloon();
  });
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const next = event.target.closest<HTMLButtonElement>('[data-os-tip-next]');
    if (!next) return;
    const wrap = next.closest('[data-os-info]');
    const textEl = wrap?.querySelector<HTMLElement>('[data-os-tip-text]');
    const tips = cached?.tips?.length ? cached.tips : [...osConfig.tips];
    tipIndex = (tipIndex + 1) % tips.length;
    if (textEl) textEl.textContent = tips[tipIndex] ?? tips[0];
  });
  window.addEventListener('scroll', hideBalloon, { passive: true });
  window.addEventListener('resize', hideBalloon);
}

function syncTip(): void {
  const textEl = document.querySelector<HTMLElement>('[data-os-tip-text]');
  if (!textEl) return;
  const tips = cached?.tips?.length ? cached.tips : [...osConfig.tips];
  textEl.textContent = tips[tipIndex] ?? tips[0];
}

export function initOs(): void {
  bindOsUi();
  startBoot();
  loadOsData().then(syncTip);
}
