import { access, readdir, readFile } from 'node:fs/promises';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const failures = [];

const read = (path) => readFile(join(ROOT, path), 'utf8');
const exists = async (path) => {
  try {
    await access(join(ROOT, path));
    return true;
  } catch {
    return false;
  }
};

async function walk(dir, filter = () => true) {
  const out = [];
  const entries = await readdir(join(ROOT, dir), { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path, filter)));
    else if (filter(path)) out.push(path.split('\\').join('/'));
  }
  return out;
}

const design = JSON.parse(await read('src/content/design.json'));
const css = await read('src/styles/global.css');
const layout = await read('src/layouts/BaseLayout.astro');
const packageJson = JSON.parse(await read('package.json'));
const astroConfig = await read('astro.config.mjs');
const navIcon = await read('src/components/NavIcon.astro');
const siteContent = await read('src/content/site.ts');

function expectedVars() {
  const vars = {};
  for (const [key, value] of Object.entries(design.colors)) vars[`--${key}`] = value;
  const themeMap = design.themes;
  const defaultTheme = themeMap[themeMap.default];
  for (const [key, value] of Object.entries(defaultTheme)) vars[`--${key}`] = value;
  vars[design.fonts.display.var] = design.fonts.display.stack;
  vars[design.fonts.body.var] = design.fonts.body.stack;
  for (const [key, value] of Object.entries(design.radii)) vars[`--radius-${key}`] = value;
  for (const [key, value] of Object.entries(design.spacing)) vars[`--${key}`] = value;
  vars['--shell-max'] = design.layout.shellMax;
  vars['--shell-pad'] = design.layout.shellPad;
  vars['--shell-gap'] = design.layout.shellGap;
  vars['--side-w'] = design.layout.sidebarWidth;
  vars['--side-top'] = design.layout.sidebarTop;
  vars['--side-h'] = design.layout.sidebarHeight;
  vars['--motion-reveal'] = `${design.motion.reveal.duration} ${design.motion.reveal.easing}`;
  vars['--motion-hover'] = design.motion.hover;
  vars['--motion-fast'] = design.motion.fast;
  return vars;
}

const vars = expectedVars();

// Identity values and variable allocation.
for (const [name, value] of Object.entries(design.colors)) {
  if (!/^#[0-9a-f]{6}$/i.test(value)) failures.push(`design.json: colour ${name} is not a 6-digit hex`);
}
if (Object.hasOwn(design.colors, 'teal')) {
  failures.push('design.json: retired colour token teal remains');
}
for (const name of ['cream', 'gray-muted', 'gray-dark', 'ink-black']) {
  if (!Object.hasOwn(design.colors, name)) failures.push(`design.json: missing colour token ${name}`);
}
const themeNames = design.themes.order;
if (design.themes.default !== themeNames[0] || themeNames.length !== 3) {
  failures.push('design.json: themes must list three names with the default first');
}
for (const name of themeNames) {
  const theme = design.themes[name];
  if (!theme) {
    failures.push(`design.json: missing theme ${name}`);
    continue;
  }
  for (const key of ['bg', 'surface', 'ink', 'muted', 'accent', 'accent-ink', 'accent-2', 'line']) {
    const value = theme[key];
    if (!value || !/^#[0-9a-f]{6}$/i.test(value)) {
      failures.push(`design.json: theme ${name} colour ${key} is not a 6-digit hex`);
      continue;
    }
    const selector = `html[data-theme="${name}"]`;
    let search = 0;
    let block = '';
    let found = false;
    while (true) {
      const start = css.indexOf(selector, search);
      if (start === -1) break;
      const open = css.indexOf('{', start);
      const close = css.indexOf('}', open);
      const candidate = css.slice(open, close);
      if (candidate.includes('--bg:')) {
        block = candidate;
        found = true;
        break;
      }
      search = close + 1;
    }
    if (!found) {
      failures.push(`global.css: missing theme variable block for ${selector}`);
      break;
    }
    if (!new RegExp(`--${key}\\s*:\\s*${value}\\s*;`, 'i').test(block)) {
      failures.push(`global.css: theme ${name} does not map --${key} to ${value}`);
    }
  }
}

for (const [name, value] of Object.entries(vars)) {
  if (!value || typeof value !== 'string') failures.push(`design.json: variable ${name} has no value`);
}
if (/:root\s*\{/.test(css)) failures.push('global.css: :root token block duplicates src/content/design.json');

const localVars = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const definedVars = new Set([...Object.keys(vars), ...localVars]);
for (const match of css.matchAll(/var\((--[a-z0-9-]+)/g)) {
  if (!definedVars.has(match[1])) failures.push(`global.css: undefined variable ${match[1]}`);
}
const reservedColorVars = new Set(['--cream', '--gray-muted', '--ink-black']);
for (const name of Object.keys(vars)) {
  if (reservedColorVars.has(name)) continue;
  if (!new RegExp(`var\\(${name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\)`).test(css)) {
    failures.push(`global.css: design variable ${name} is not used`);
  }
}
if (!layout.includes("from '../content/design'") || !layout.includes('designRootCss()')) {
  failures.push('BaseLayout.astro: does not generate root variables from src/content/design.json');
}

// Fonts: declared faces, shipped files, preloads and retired names.
const cssFaces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((match) => {
  const block = match[1];
  const family = block.match(/font-family:\s*"([^"]+)"/)?.[1] ?? '';
  const weight = block.match(/font-weight:\s*([^;]+);/)?.[1]?.trim() ?? '';
  const file = block.match(/url\("([^"]+)"\)/)?.[1] ?? '';
  return { family, weight, file };
});
const designFaces = design.fonts.faces;
const faceKey = (face) => `${face.family}|${face.weight}|${face.file}`;
const cssFaceKeys = new Set(cssFaces.map(faceKey));
const designFaceKeys = new Set(designFaces.map(faceKey));
for (const key of designFaceKeys) {
  if (!cssFaceKeys.has(key)) failures.push(`global.css: missing @font-face ${key}`);
}
for (const key of cssFaceKeys) {
  if (!designFaceKeys.has(key)) failures.push(`global.css: undeclared @font-face ${key}`);
}
for (const face of designFaces) {
  if (!face.file.startsWith('/assets/fonts/')) failures.push(`design.json: font path ${face.file} is outside /assets/fonts/`);
  const publicPath = `public${face.file}`;
  if (!(await exists(publicPath))) failures.push(`public: missing font ${publicPath}`);
  if (!face.file.endsWith('.woff2')) failures.push(`design.json: font ${face.file} is not WOFF2`);
}
const shippedFonts = (await readdir(join(ROOT, 'public/assets/fonts'))).sort();
const designFontFiles = designFaces.map((face) => face.file.replace('/assets/fonts/', '')).sort();
if (JSON.stringify(shippedFonts) !== JSON.stringify(designFontFiles)) {
  failures.push(`public/assets/fonts: shipped files ${shippedFonts.join(', ')} do not match design faces ${designFontFiles.join(', ')}`);
}
const preloadHrefs = [...layout.matchAll(/href="(\/assets\/fonts\/[^"]+\.woff2)"/g)].map((m) => m[1]);
const expectedPreloads = designFaces.filter((face) => face.preload).map((face) => face.file);
for (const href of expectedPreloads) {
  if (!preloadHrefs.includes(href)) failures.push(`BaseLayout.astro: missing preload for ${href}`);
}
for (const href of preloadHrefs) {
  if (!expectedPreloads.includes(href)) failures.push(`BaseLayout.astro: unexpected font preload ${href}`);
}

// Motion: keyframes defined and referenced, reduced motion guard present.
const keyframes = new Set([...css.matchAll(/@keyframes\s+([a-z0-9-]+)/g)].map((m) => m[1]));
const animationNames = new Set(
  [...css.matchAll(/\banimation\s*:\s*([a-z0-9-]+)/g)].map((m) => m[1]).filter((name) => name !== 'none'),
);
for (const name of animationNames) {
  if (!keyframes.has(name)) failures.push(`global.css: animation ${name} has no @keyframes`);
}
for (const name of keyframes) {
  if (!animationNames.has(name)) failures.push(`global.css: @keyframes ${name} is not used`);
}
for (const name of [design.motion.reveal.name, design.motion.float.name, ...design.motion.boot]) {
  if (!keyframes.has(name)) failures.push(`design.json: motion ${name} has no @keyframes`);
}
for (const name of keyframes) {
  const start = css.indexOf(`@keyframes ${name}`);
  const open = css.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (let index = open; index < css.length; index += 1) {
    if (css[index] === '{') depth += 1;
    else if (css[index] === '}') {
      depth -= 1;
      if (depth === 0) {
        end = index;
        break;
      }
    }
  }
  const body = css.slice(open + 1, end);
  for (const line of body.split('\n')) {
    const prop = line.match(/^\s*([a-z-]+)\s*:/)?.[1];
    if (prop && !['transform', 'opacity', 'color', 'background-color', 'border-color'].includes(prop)) {
      failures.push(`global.css: @keyframes ${name} animates ${prop}`);
    }
  }
}
if (!css.includes(design.motion.reducedMotionQuery)) {
  failures.push('global.css: missing reduced motion media query');
}
if (!/prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?animation-duration:\s*0\.01ms/.test(css)) {
  failures.push('global.css: reduced motion fallback does not stop animations');
}

// Controls: button classes, button types, links and forms.
const srcFiles = await walk('src', (path) => /\.(astro|css|ts|tsx|js|json)$/.test(path));
const srcText = new Map();
for (const file of srcFiles) srcText.set(file, await read(file));
const allSrc = [...srcText.values()].join('\n');
const astroSrc = [...srcText.entries()].filter(([file]) => file.endsWith('.astro')).map(([, text]) => text).join('\n');
for (const name of design.sharedClasses ?? []) {
  if (!new RegExp(`\\.${name}\\b`).test(css)) failures.push(`global.css: shared class .${name} is not defined`);
  if (!new RegExp(`\\b${name}\\b`).test(allSrc)) failures.push(`src: shared class .${name} is not used`);
}

const definedClasses = new Set([...css.matchAll(/\.([a-z0-9-]+)/gi)].map((m) => m[1]));
const btnClasses = new Set([...allSrc.matchAll(/\b(btn(?:-[a-z]+)?)\b/g)].map((m) => m[1]));
for (const name of [design.controls.base, ...design.controls.variants, ...design.controls.iconOnly]) {
  if (!definedClasses.has(name)) failures.push(`global.css: control class .${name} is not defined`);
  if (!new RegExp(`\\b${name}\\b`).test(allSrc)) failures.push(`src: control class .${name} is not used`);
}
for (const name of btnClasses) {
  if (!design.controls.variants?.includes(name) && name !== design.controls.base) {
    failures.push(`src: button class .${name} is not declared in design.json`);
  }
}
for (const tag of astroSrc.match(/<button\b[^>]*>/g) ?? []) {
  if (!/\btype=/.test(tag)) failures.push(`src: button without type attribute: ${tag.replace(/\s+/g, ' ').slice(0, 80)}`);
}
for (const tag of astroSrc.match(/<a\b[^>]*>/g) ?? []) {
  if (!/\bhref=/.test(tag)) failures.push(`src: link without href: ${tag.replace(/\s+/g, ' ').slice(0, 80)}`);
}
for (const tag of astroSrc.match(/<form\b[^>]*>/g) ?? []) {
  if (!/\baction=|\bdata-analyzer\b/.test(tag)) failures.push(`src: form without action: ${tag.replace(/\s+/g, ' ').slice(0, 80)}`);
}

// Regions, layouts and icons.
for (const [name, selector] of Object.entries(design.regions)) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!new RegExp(`${escaped}\\s*\\{`).test(css)) failures.push(`global.css: region ${name} (${selector}) is not styled`);
}
if (!layout.includes('class="skip-link"') || !layout.includes('class="shell"') || !layout.includes('<main')) {
  failures.push('BaseLayout.astro: missing skip link, shell or main region');
}
for (const page of await walk('src/pages', (path) => path.endsWith('.astro'))) {
  if (!srcText.get(page)?.includes('BaseLayout')) failures.push(`${page}: does not use BaseLayout`);
}
const iconUnionMatch = siteContent.match(/export type SideNavIcon\s*=([\s\S]*?);/);
const iconUnion = new Set([...(iconUnionMatch?.[1].matchAll(/'([a-z]+)'/g) ?? [])].map((m) => m[1]));
const iconCases = new Set([...navIcon.matchAll(/name === '([a-z]+)'/g)].map((m) => m[1]));
const designIcons = new Set(design.icons);
for (const set of [iconUnion, iconCases, designIcons]) {
  for (const icon of designIcons) {
    if (!set.has(icon)) failures.push(`icons: ${icon} is missing from ${set === iconUnion ? 'SideNavIcon' : set === iconCases ? 'NavIcon' : 'design.json'}`);
  }
  for (const icon of set) {
    if (!designIcons.has(icon)) failures.push(`icons: extra icon ${icon}`);
  }
}

// Allocation: components, scripts, libs and content modules are imported.
const importsBy = new Map();
for (const [file, text] of srcText) {
  const targets = new Set();
  for (const match of text.matchAll(/(?:from|import)\s*['"]([^'"]+)['"]/g)) {
    const spec = match[1];
    if (!spec.startsWith('.')) continue;
    const base = normalize(join(dirname(join(ROOT, file)), spec)).split('\\').join('/');
    const rel = relative(ROOT, base);
    for (const candidate of [rel, `${rel}.ts`, `${rel}.astro`, `${rel}.json`, `${rel}.css`, `${rel}/index.ts`]) {
      if (srcText.has(candidate)) targets.add(candidate);
    }
  }
  importsBy.set(file, targets);
}
const deferredComponents = new Set(['src/components/VideoShowcase.astro']);
for (const dir of ['src/components', 'src/scripts', 'src/lib', 'src/content']) {
  for (const file of srcFiles.filter((path) => path.startsWith(`${dir}/`))) {
    if (file.endsWith('.json') || deferredComponents.has(file)) continue;
    let imported = false;
    for (const [owner, targets] of importsBy) {
      if (owner !== file && targets.has(file)) imported = true;
    }
    if (!imported) failures.push(`${file}: not imported anywhere`);
  }
}

// Dependencies: every package has an active allocation.
const depEvidence = {
  astro: astroConfig.includes("from 'astro/config'") && packageJson.scripts.check.includes('astro check'),
  '@astrojs/vercel': astroConfig.includes("from '@astrojs/vercel'"),
  '@tailwindcss/vite': astroConfig.includes("from '@tailwindcss/vite'"),
  tailwindcss: css.includes('@import "tailwindcss"'),
  zod: allSrc.includes("from 'zod'"),
  '@astrojs/check': packageJson.scripts.check.includes('astro check'),
  typescript: (await exists('tsconfig.json')) && packageJson.scripts.check.includes('astro check'),
};
for (const name of Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies })) {
  if (!depEvidence[name]) failures.push(`package.json: ${name} has no allocation evidence`);
}

// Assets and scripts referenced by source exist in public.
const publicRefs = new Set();
for (const text of [...srcText.values(), ...(await Promise.all(
  (await walk('public', (path) => path.endsWith('.js'))).map((file) => read(file)),
))]) {
  for (const match of text.matchAll(/["'`(]\/((?:assets|scripts)\/[A-Za-z0-9._/-]+)/g)) publicRefs.add(`/${match[1]}`);
}
for (const ref of publicRefs) {
  if (!(await exists(`public${ref}`))) failures.push(`public: missing referenced asset ${ref}`);
}
for (const text of srcText.values()) {
  if (/playwrite/i.test(text)) failures.push('src: retired Playwrite font reference remains');
}

if (failures.length > 0) {
  console.error(`Design identity check failed (${failures.length}):\n${failures.join('\n')}`);
  process.exit(1);
}

console.log('Design identity check passed: tokens, fonts, motion, controls, regions, imports, libraries and assets.');
