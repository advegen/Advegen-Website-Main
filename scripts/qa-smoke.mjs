import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC_DIR = join(ROOT, 'public');
const PORT = Number(process.env.QA_TEST_PORT ?? 4398);
const BASE = `http://127.0.0.1:${PORT}`;

const PRERENDERED_ROUTES = [
  { path: '/', status: 200 },
  { path: '/404', status: 404 },
  { path: '/500', status: 500 },
  { path: '/brand-analyzer/', status: 200 },
  { path: '/brands-built-on-strategy/', status: 200 },
  { path: '/brandvegen/', status: 200 },
  { path: '/easter-egg/', status: 200 },
  { path: '/partners/', status: 200 },
  { path: '/privacy/', status: 200 },
  { path: '/process/', status: 200 },
  { path: '/resources/', status: 200 },
  { path: '/services/', status: 200 },
  { path: '/team/', status: 200 },
  { path: '/team/abdul-hadi/', status: 200 },
  { path: '/team/awais-fahad/', status: 200 },
  { path: '/team/fatima/', status: 200 },
  { path: '/team/kanza/', status: 200 },
  { path: '/team/muhammad-ali/', status: 200 },
  { path: '/team/syed-imad-alam/', status: 200 },
  { path: '/team/tooba-sheikh/', status: 200 },
  { path: '/team/uzair-ahmad/', status: 200 },
  { path: '/terms/', status: 200 },
  { path: '/thanks/', status: 200 },
  { path: '/who-we-work-with/', status: 200 },
  { path: '/why-work-with-us/', status: 200 },
];

const SERVER_ROUTES = ['/contact/', '/waitlist/'];
const STATIC_ENDPOINTS = ['/sitemap.xml', '/robots.txt'];
const API_ENDPOINTS = ['/api/design', '/api/nav', '/api/os'];

const RETIRED_FONTS = /league\s+spartan|manrope|playwrite/i;
const V1_HEX = /#(?:43225e|2d133d|4f2b62|c1a4d2|f3f0f6|1c1a1f|e4dfea|5f5866)\b/i;
const PLACEHOLDERS = /\b(?:TODO(?!\(RG-03\))|FIXME)\b|lorem ipsum/i;
const MOCKUP_STATS = /(?:\b73%|\+42%|\b94%)/i;
const TEXT_EXTENSIONS = new Set([
  '.astro',
  '.css',
  '.html',
  '.js',
  '.json',
  '.mjs',
  '.svg',
  '.ts',
  '.txt',
  '.xml',
]);

let devLogs = '';
const dev = spawn(
  process.execPath,
  ['node_modules/astro/astro.js', 'dev', '--host', '127.0.0.1', '--port', String(PORT)],
  {
    cwd: ROOT,
    env: {
      ...process.env,
      ASTRO_TELEMETRY_DISABLED: '1',
      FORM_SIGNING_SECRET: 'qa-smoke-signing-secret-not-for-production',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  },
);
dev.stdout.on('data', (chunk) => {
  devLogs += chunk;
});
dev.stderr.on('data', (chunk) => {
  devLogs += chunk;
});

async function waitForServer(timeoutMs = 90_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (dev.exitCode !== null) {
      throw new Error(`Dev server exited early with code ${dev.exitCode}\n${devLogs}`);
    }
    try {
      const res = await fetch(`${BASE}/`);
      if (res.status === 200) return;
    } catch {
      /* server still starting */
    }
    await delay(300);
  }
  throw new Error(`Dev server did not become ready\n${devLogs}`);
}

function parseAttrs(tag) {
  const attrs = Object.create(null);
  const pattern = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = pattern.exec(tag)) !== null) {
    attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? '';
  }
  return attrs;
}

function stripTags(value) {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function collectTags(html, tagName) {
  const pattern = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  return html.match(pattern) ?? [];
}

async function walkFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else if (entry.isFile() && TEXT_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

function findPatternIssues(label, text, source) {
  const issues = [];
  if (RETIRED_FONTS.test(text)) issues.push(`${label}: retired font reference in ${source}`);
  if (V1_HEX.test(text)) issues.push(`${label}: v1 hex code in ${source}`);
  if (PLACEHOLDERS.test(text)) issues.push(`${label}: placeholder text in ${source}`);
  if (MOCKUP_STATS.test(text)) issues.push(`${label}: mockup statistic in ${source}`);
  return issues;
}

function assetExists(pathname) {
  const relativePath = pathname.replace(/^\/+/, '');
  if (!relativePath.startsWith('assets/')) return false;
  const target = resolve(PUBLIC_DIR, relativePath);
  const publicRoot = resolve(PUBLIC_DIR);
  if (!target.startsWith(`${publicRoot}/`) && target !== publicRoot) return false;
  return existsSync(target);
}

function hasFile(pathname) {
  const relativePath = pathname.replace(/^\/+/, '');
  const target = resolve(PUBLIC_DIR, relativePath);
  const publicRoot = resolve(PUBLIC_DIR);
  if (!target.startsWith(`${publicRoot}/`) && target !== publicRoot) return false;
  return existsSync(target);
}

let exitCode = 0;
try {
  await waitForServer();

  const pages = new Map();
  const reachable = new Set();
  let prerenderedCount = 0;

  for (const route of PRERENDERED_ROUTES) {
    const res = await fetch(`${BASE}${route.path}`, { redirect: 'manual' });
    assert.equal(
      res.status,
      route.status,
      `${route.path} expected HTTP ${route.status}, got ${res.status}`,
    );
    prerenderedCount += 1;
    if (route.status === 200) reachable.add(route.path);
    if (route.status === 200 || route.path === '/404' || route.path === '/500') {
      pages.set(route.path, await res.text());
    }
  }
  assert.equal(prerenderedCount, 25, 'twenty-five prerendered HTML routes checked');

  for (const route of SERVER_ROUTES) {
    const res = await fetch(`${BASE}${route}`, { redirect: 'manual' });
    assert.equal(res.status, 200, `${route} expected HTTP 200, got ${res.status}`);
    reachable.add(route);
    pages.set(route, await res.text());
  }

  for (const endpoint of [...STATIC_ENDPOINTS, ...API_ENDPOINTS]) {
    const res = await fetch(`${BASE}${endpoint}`, { redirect: 'manual' });
    assert.equal(res.status, 200, `${endpoint} expected HTTP 200, got ${res.status}`);
    reachable.add(endpoint);
  }

  for (const adminPath of ['/admin', '/admin/', '/admin/anything']) {
    const res = await fetch(`${BASE}${adminPath}`, { redirect: 'manual' });
    assert.equal(res.status, 410, `${adminPath} expected HTTP 410, got ${res.status}`);
  }

  const sourceFiles = [
    ...(await walkFiles(join(ROOT, 'src'))),
    ...(await walkFiles(PUBLIC_DIR)),
  ];
  const sourceIssues = [];

  for (const file of sourceFiles) {
    const text = await readFile(file, 'utf8');
    const source = relative(ROOT, file);
    sourceIssues.push(...findPatternIssues('source', text, source));
    for (const match of text.matchAll(/\/assets\/[A-Za-z0-9._/-]+/g)) {
      const pathname = match[0].split(/[?#]/, 1)[0];
      assert.ok(assetExists(pathname), `asset reference missing in public/: ${pathname} (${source})`);
    }
  }
  assert.deepEqual(sourceIssues, [], sourceIssues.join('\n'));

  const pageIssues = [];
  const assetRefs = new Set();
  const internalLinks = new Set();

  for (const [route, html] of pages) {
    pageIssues.push(...findPatternIssues(`page ${route}`, html, `page ${route}`));

    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    if (h1Count !== 1) pageIssues.push(`${route}: expected one h1, found ${h1Count}`);

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? stripTags(titleMatch[1]) : '';
    if (!title) pageIssues.push(`${route}: empty or missing title`);

    const metas = collectTags(html, 'meta');
    let description = '';
    for (const tag of metas) {
      const attrs = parseAttrs(tag);
      if ((attrs.name ?? '').toLowerCase() === 'description') description = attrs.content ?? '';
    }
    if (!description.trim()) pageIssues.push(`${route}: empty or missing meta description`);

    for (const tag of collectTags(html, 'img')) {
      const attrs = parseAttrs(tag);
      if (!Object.hasOwn(attrs, 'alt')) pageIssues.push(`${route}: img missing alt attribute`);
    }

    const buttonPattern = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi;
    let buttonMatch;
    while ((buttonMatch = buttonPattern.exec(html)) !== null) {
      const attrs = parseAttrs(`<button ${buttonMatch[1]}>`);
      const text = stripTags(buttonMatch[2]);
      const labelled =
        Boolean(attrs['aria-label']?.trim()) ||
        Boolean(attrs['aria-labelledby']?.trim()) ||
        Boolean(attrs.title?.trim());
      if (!text && !labelled) {
        pageIssues.push(`${route}: icon-only button missing aria-label`);
      }
    }

    for (const match of html.matchAll(/\/assets\/[A-Za-z0-9._/-]+/g)) {
      const pathname = match[0].split(/[?#]/, 1)[0];
      assetRefs.add(pathname);
    }

    const anchorPattern = /<a\b[^>]*>/gi;
    let anchorMatch;
    while ((anchorMatch = anchorPattern.exec(html)) !== null) {
      const attrs = parseAttrs(anchorMatch[0]);
      const href = (attrs.href ?? '').trim();
      if (!href || href.startsWith('#') || href.startsWith('//')) continue;
      if (/^(?:mailto:|tel:|javascript:|data:)/i.test(href)) continue;
      let url;
      try {
        url = new URL(href, `${BASE}${route === '/404' || route === '/500' ? '/' : route}`);
      } catch {
        pageIssues.push(`${route}: invalid href ${href}`);
        continue;
      }
      if (url.origin !== BASE) continue;
      internalLinks.add(url.pathname);
    }
  }

  assert.deepEqual(pageIssues, [], pageIssues.join('\n'));

  for (const pathname of assetRefs) {
    assert.ok(assetExists(pathname), `rendered asset reference missing in public/: ${pathname}`);
  }

  for (const pathname of internalLinks) {
    if (reachable.has(pathname)) continue;
    if (hasFile(pathname)) {
      const res = await fetch(`${BASE}${pathname}`, { redirect: 'manual' });
      assert.equal(res.status, 200, `internal link asset ${pathname} returns ${res.status}`);
      continue;
    }
    const res = await fetch(`${BASE}${pathname}`, { redirect: 'manual' });
    assert.equal(res.status, 200, `internal link ${pathname} returns ${res.status}`);
  }

  const vercelConfig = JSON.parse(await readFile(join(ROOT, 'vercel.json'), 'utf8'));
  const globalHeaders = Object.fromEntries(
    (vercelConfig.headers?.[0]?.headers ?? []).map((header) => [
      header.key.toLowerCase(),
      header.value,
    ]),
  );
  const csp = globalHeaders['content-security-policy'] ?? '';
  assert.match(csp, /default-src 'self'/, 'CSP default-src');
  assert.match(csp, /script-src 'self'/, 'CSP script-src');
  assert.match(csp, /frame-ancestors 'none'/, 'CSP frame-ancestors');
  assert.match(globalHeaders['strict-transport-security'] ?? '', /max-age=\d+/, 'HSTS max-age');
  assert.equal(globalHeaders['x-content-type-options'], 'nosniff', 'nosniff header');
  assert.equal(globalHeaders['x-frame-options'], 'DENY', 'X-Frame-Options');
  assert.ok(
    (globalHeaders['referrer-policy'] ?? '').trim().length > 0,
    'Referrer-Policy header present',
  );

  console.log(
    `QA smoke checks passed: ${prerenderedCount} prerendered routes, ${SERVER_ROUTES.length} server routes, ${API_ENDPOINTS.length} APIs, sitemap, robots, metadata, assets, internal links and security headers.`,
  );
} catch (error) {
  console.error(error);
  console.error(devLogs.slice(-2000));
  exitCode = 1;
} finally {
  dev.kill('SIGTERM');
  await Promise.race([
    new Promise((resolve) => dev.once('exit', resolve)),
    delay(2000),
  ]);
  if (dev.exitCode === null) dev.kill('SIGKILL');
}

process.exit(exitCode);
