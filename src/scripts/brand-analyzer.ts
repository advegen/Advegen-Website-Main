type Gap = { group: string; text: string };

type GroupResult = { covered: number; total: number; gaps: Gap[] };

type LogoInfo = {
  present: boolean;
  fileName: string;
  kind: 'svg' | 'raster' | 'unknown';
  readable: boolean;
  width: number;
  height: number;
  svgHasDims: boolean;
  transparent: boolean;
};

type KitCategory = {
  id: string;
  test: (file: { name: string; ext: string }) => boolean;
  gap: string;
};

const LINK_TOTAL = 4;
const LOGO_TOTAL = 3;
const KIT_TOTAL = 5;

const KIT_CATEGORIES: KitCategory[] = [
  {
    id: 'guidelines',
    test: (file) =>
      ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'md', 'txt'].includes(file.ext) ||
      /guideline|brand[\s-]?book|manual|handbook|style[\s-]?guide/.test(file.name),
    gap: 'No guidelines document in the brand kit.',
  },
  {
    id: 'logo',
    test: (file) =>
      /logo|wordmark|mark|icon/.test(file.name) || ['ai', 'eps', 'fig', 'sketch'].includes(file.ext),
    gap: 'No logo file in the brand kit.',
  },
  {
    id: 'colour',
    test: (file) => /colou?r|palette|swatch/.test(file.name),
    gap: 'No colour reference in the brand kit.',
  },
  {
    id: 'typography',
    test: (file) =>
      ['ttf', 'otf', 'woff', 'woff2'].includes(file.ext) ||
      /font|typeface|typography|type[\s-]?specimen/.test(file.name),
    gap: 'No font or typography file in the brand kit.',
  },
  {
    id: 'templates',
    test: (file) => /template|social|post|banner|story|stationery|deck|preset/.test(file.name),
    gap: 'No templates or social files in the brand kit.',
  },
];

function parseLink(raw: string): URL | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url;
  } catch (error) {
    return null;
  }
}

function extensionOf(name: string): string {
  const index = name.lastIndexOf('.');
  return index === -1 ? '' : name.slice(index + 1).toLowerCase();
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function emptyLogo(): LogoInfo {
  return {
    present: false,
    fileName: '',
    kind: 'unknown',
    readable: false,
    width: 0,
    height: 0,
    svgHasDims: false,
    transparent: false,
  };
}

async function inspectLogo(file: File): Promise<LogoInfo> {
  const name = file.name.toLowerCase();
  const isSvg = file.type === 'image/svg+xml' || name.endsWith('.svg');
  const base: LogoInfo = {
    present: true,
    fileName: file.name,
    kind: 'unknown',
    readable: false,
    width: 0,
    height: 0,
    svgHasDims: false,
    transparent: false,
  };

  if (isSvg) {
    try {
      const text = await file.text();
      const svgHasDims = /(viewBox|width|height)\s*=/i.test(text);
      return { ...base, kind: 'svg', readable: true, svgHasDims, transparent: true };
    } catch (error) {
      return base;
    }
  }

  if (!file.type.startsWith('image/')) return base;

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Logo image failed to load'));
      image.src = objectUrl;
    });
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    let transparent = false;
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    if (context) {
      context.clearRect(0, 0, 64, 64);
      context.drawImage(image, 0, 0, 64, 64);
      try {
        const data = context.getImageData(0, 0, 64, 64).data;
        for (let index = 3; index < data.length; index += 4) {
          if (data[index] < 250) {
            transparent = true;
            break;
          }
        }
      } catch (error) {
        transparent = false;
      }
    }
    return { ...base, kind: 'raster', readable: true, width, height, transparent };
  } catch (error) {
    return base;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function evaluateLinks(websiteRaw: string, socialsRaw: string): GroupResult {
  const gaps: Gap[] = [];
  let covered = 0;
  const website = websiteRaw.trim();
  const websiteUrl = parseLink(website);

  if (website) covered += 1;
  else gaps.push({ group: 'Links', text: 'No website link added.' });

  if (website && websiteUrl && websiteUrl.protocol === 'https:') covered += 1;
  else if (website) {
    gaps.push({
      group: 'Links',
      text: websiteUrl ? 'Website link uses http. Use an https address.' : 'Website link is not a valid web address.',
    });
  }

  const socials = socialsRaw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (socials.length > 0) covered += 1;
  else gaps.push({ group: 'Links', text: 'No social profile link added.' });

  if (socials.length > 0 && socials.every((line) => parseLink(line))) covered += 1;
  else if (socials.length > 0) {
    gaps.push({ group: 'Links', text: 'A social profile link is not a valid web address.' });
  }

  return { covered, total: LINK_TOTAL, gaps };
}

function evaluateLogo(logo: LogoInfo): GroupResult {
  const gaps: Gap[] = [];
  let covered = 0;
  if (!logo.present) {
    gaps.push({ group: 'Logo', text: 'No logo file added.' });
    return { covered, total: LOGO_TOTAL, gaps };
  }
  covered += 1;

  if (logo.kind === 'svg' && logo.readable) {
    if (logo.svgHasDims) covered += 1;
    else gaps.push({ group: 'Logo', text: 'SVG logo has no viewBox or width and height.' });
  } else if (logo.kind === 'raster' && logo.readable) {
    const shortSide = Math.min(logo.width, logo.height);
    if (shortSide >= 512) covered += 1;
    else {
      gaps.push({
        group: 'Logo',
        text: `Logo is ${logo.width} x ${logo.height} px. Use an SVG or at least 512 px on the short side.`,
      });
    }
  } else {
    gaps.push({ group: 'Logo', text: 'Logo file could not be read as an image.' });
    return { covered, total: LOGO_TOTAL, gaps };
  }

  if (logo.transparent) covered += 1;
  else gaps.push({ group: 'Logo', text: 'Logo file has no transparent background.' });

  return { covered, total: LOGO_TOTAL, gaps };
}

function evaluateKit(files: File[]): GroupResult {
  const gaps: Gap[] = [];
  let covered = 0;
  if (files.length === 0) {
    gaps.push({ group: 'Brand kit', text: 'No brand kit files added.' });
    return { covered, total: KIT_TOTAL, gaps };
  }
  const parsed = files.map((file) => ({ name: file.name.toLowerCase(), ext: extensionOf(file.name) }));
  for (const category of KIT_CATEGORIES) {
    if (parsed.some(category.test)) covered += 1;
    else gaps.push({ group: 'Brand kit', text: category.gap });
  }
  return { covered, total: KIT_TOTAL, gaps };
}

function describeLogo(logo: LogoInfo): string {
  if (!logo.present) return '';
  if (logo.kind === 'svg' && logo.readable) {
    return `${logo.fileName}, SVG vector${logo.svgHasDims ? '' : ', no viewBox or dimensions'}`;
  }
  if (logo.kind === 'raster' && logo.readable) {
    const alpha = logo.transparent ? 'transparent background' : 'no transparent background';
    return `${logo.fileName}, ${logo.width} x ${logo.height} px, ${alpha}`;
  }
  return `${logo.fileName}, could not be read as an image`;
}

export function initBrandAnalyzer(): void {
  const form = document.querySelector<HTMLFormElement>('form[data-analyzer]');
  if (!form || form.dataset.ready === 'true') return;
  form.dataset.ready = 'true';

  const count = form.querySelector<HTMLElement>('[data-analyzer-count]');
  const result = form.querySelector<HTMLElement>('[data-analyzer-result]');
  const empty = form.querySelector<HTMLElement>('[data-analyzer-empty]');
  const intro = form.querySelector<HTMLElement>('[data-analyzer-intro]');
  if (!count || !result || !empty) return;

  const progress = form.querySelector<HTMLElement>('[data-analyzer-progress]');
  const pct = form.querySelector<HTMLElement>('[data-analyzer-pct]');
  const gaugeTotal = document.querySelector<HTMLElement>('[data-analyzer-gauge-total]');
  const websiteInput = form.querySelector<HTMLInputElement>('[data-analyzer-link="website"]');
  const socialsInput = form.querySelector<HTMLTextAreaElement>('[data-analyzer-link="socials"]');
  const logoInput = form.querySelector<HTMLInputElement>('[data-analyzer-logo]');
  const kitInput = form.querySelector<HTMLInputElement>('[data-analyzer-kit]');
  const logoMeta = form.querySelector<HTMLElement>('[data-analyzer-logo-meta]');
  const kitList = form.querySelector<HTMLElement>('[data-analyzer-kit-list]');
  const copyButton = form.querySelector<HTMLButtonElement>('[data-analyzer-copy]');
  const exportButton = form.querySelector<HTMLButtonElement>('[data-analyzer-export]');
  const copyStatus = form.querySelector<HTMLElement>('[data-analyzer-copy-status]');
  if (!websiteInput || !socialsInput || !logoInput || !kitInput) return;

  const total = LINK_TOTAL + LOGO_TOTAL + KIT_TOTAL;
  const countTemplate = count.dataset.countTemplate ?? '{covered} of {total} checks covered.';
  let logoInfo: LogoInfo = emptyLogo();
  let kitFiles: File[] = [];
  let inspectSeq = 0;
  let lastGapText = '';
  let lastExportText = '';
  let copyStatusTimer = 0;

  function clearChildren(element: HTMLElement): void {
    element.replaceChildren();
  }

  function clearCopyStatus(): void {
    window.clearTimeout(copyStatusTimer);
    if (copyStatus) copyStatus.textContent = '';
  }

  function setCopyStatus(message: string): void {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    window.clearTimeout(copyStatusTimer);
    copyStatusTimer = window.setTimeout(() => {
      copyStatus.textContent = '';
    }, 4000);
  }

  function renderLogoMeta(): void {
    if (!logoMeta) return;
    if (!logoInfo.present) {
      logoMeta.hidden = true;
      logoMeta.textContent = '';
      return;
    }
    logoMeta.hidden = false;
    logoMeta.textContent = describeLogo(logoInfo);
  }

  function renderKitList(): void {
    if (!kitList) return;
    clearChildren(kitList);
    for (const file of kitFiles) {
      const item = document.createElement('li');
      item.textContent = `${file.name} (${formatSize(file.size)})`;
      kitList.append(item);
    }
  }

  function render(): void {
    const hasInput =
      websiteInput!.value.trim().length > 0 ||
      socialsInput!.value.trim().length > 0 ||
      logoInfo.present ||
      kitFiles.length > 0;

    const groups = {
      links: evaluateLinks(websiteInput!.value, socialsInput!.value),
      logo: evaluateLogo(logoInfo),
      kit: evaluateKit(kitFiles),
    };
    const covered = groups.links.covered + groups.logo.covered + groups.kit.covered;
    const percentage = total === 0 ? 0 : Math.round((covered / total) * 100);

    count!.textContent = countTemplate
      .replace('{covered}', String(covered))
      .replace('{total}', String(total));
    if (progress) progress.style.width = `${percentage}%`;
    if (pct) pct.textContent = `${percentage}%`;
    if (gaugeTotal) gaugeTotal.textContent = `${covered}/${total}`;

    for (const [id, group] of Object.entries(groups)) {
      const groupLabel = form!.querySelector<HTMLElement>(`[data-analyzer-group-count="${id}"]`);
      if (groupLabel) groupLabel.textContent = `${group.covered} of ${group.total}`;
      const gaugeLabel = document.querySelector<HTMLElement>(`[data-analyzer-gauge-group="${id}"]`);
      if (gaugeLabel) gaugeLabel.textContent = `${group.covered} of ${group.total}`;
      const gaugeFill = document.querySelector<HTMLElement>(`[data-analyzer-gauge-fill="${id}"]`);
      if (gaugeFill) {
        const groupPct = group.total === 0 ? 0 : Math.round((group.covered / group.total) * 100);
        gaugeFill.style.width = `${groupPct}%`;
      }
    }

    renderLogoMeta();
    renderKitList();

    const gaps = [...groups.links.gaps, ...groups.logo.gaps, ...groups.kit.gaps];
    lastGapText = gaps.map((gap) => `- ${gap.group}: ${gap.text}`).join('\n');
    const exportTitle = exportButton?.dataset.exportTitle ?? 'Brand gap check';
    const exportBody = gaps.length > 0
      ? `Gaps:\n${lastGapText}`
      : 'No gaps found in the supplied materials.';
    lastExportText = `${exportTitle}\nCovered: ${covered} of ${total} checks covered.\n\n${exportBody}\n`;
    clearCopyStatus();
    if (copyButton) copyButton.hidden = !hasInput || gaps.length === 0;
    if (exportButton) exportButton.hidden = !hasInput;
    clearChildren(result!);
    if (!hasInput) {
      result!.hidden = true;
      if (intro) intro.hidden = true;
      empty!.hidden = false;
      empty!.textContent = empty!.dataset.start ?? '';
      return;
    }

    for (const gap of gaps) {
      const item = document.createElement('li');
      const tag = document.createElement('span');
      tag.className = 'gap-tag';
      tag.textContent = gap.group;
      item.append(tag, document.createTextNode(gap.text));
      result!.append(item);
    }
    const allDone = gaps.length === 0;
    result!.hidden = allDone;
    if (intro) intro.hidden = allDone;
    empty!.hidden = !allDone;
    empty!.textContent = allDone ? (empty!.dataset.empty ?? '') : '';
  }

  form.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target === websiteInput) {
      render();
    } else if (target instanceof HTMLTextAreaElement && target === socialsInput) {
      render();
    }
  });

  logoInput.addEventListener('change', async () => {
    const file = logoInput.files?.[0] ?? null;
    const seq = ++inspectSeq;
    if (!file) {
      logoInfo = emptyLogo();
      render();
      return;
    }
    logoInfo = { ...emptyLogo(), present: true, fileName: file.name };
    const info = await inspectLogo(file);
    if (seq !== inspectSeq) return;
    logoInfo = info;
    render();
  });

  kitInput.addEventListener('change', () => {
    kitFiles = Array.from(kitInput.files ?? []);
    render();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    render();
  });

  form.addEventListener('reset', () => {
    inspectSeq += 1;
    window.setTimeout(() => {
      logoInfo = emptyLogo();
      kitFiles = [];
      render();
    }, 0);
  });

  exportButton?.addEventListener('click', () => {
    if (!lastExportText) return;
    try {
      const blob = new Blob([lastExportText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'advegen-brand-gap-check.txt';
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setCopyStatus(exportButton.dataset.exportDone ?? 'Gap list downloaded.');
    } catch {
      setCopyStatus(exportButton.dataset.exportFail ?? 'Could not download the list.');
    }
  });

  copyButton?.addEventListener('click', async () => {
    if (!lastGapText) return;
    const title = copyButton.dataset.copyTitle ?? 'Brand gap check';
    const text = `${title}\n\n${lastGapText}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      setCopyStatus(copyButton.dataset.copyDone ?? 'Gaps copied.');
    } catch {
      setCopyStatus(copyButton.dataset.copyFail ?? 'Could not copy.');
    }
  });

  render();
}
