import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PORT = Number(process.env.BACKEND_TEST_PORT ?? 4399);
const BASE = `http://127.0.0.1:${PORT}`;
const NO_PROVIDER_PORT = PORT + 1;
const NO_PROVIDER_BASE = `http://127.0.0.1:${NO_PROVIDER_PORT}`;
const providerRequests = [];

const provider = createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
  });
  req.on('end', () => {
    let parsed = null;
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = null;
    }
    providerRequests.push({ headers: req.headers, body: parsed });
    if (parsed?.data?.business === 'PROVIDER_FAIL') {
      res.writeHead(500, { 'content-type': 'application/json' });
      res.end('{"ok":false}');
      return;
    }
    if (parsed?.data?.business === 'PROVIDER_BAD') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end('{"ok":false}');
      return;
    }
    if (parsed?.data?.business === 'PROVIDER_REDIRECT') {
      res.writeHead(302, { location: 'http://127.0.0.1:1/redirected' });
      res.end();
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end('{"ok":true}');
  });
});

await new Promise((resolve) => provider.listen(0, '127.0.0.1', resolve));
const providerPort = provider.address().port;

let devLogs = '';
const dev = spawn(
  process.execPath,
  ['node_modules/astro/astro.js', 'dev', '--host', '127.0.0.1', '--port', String(PORT)],
  {
    cwd: ROOT,
    env: {
      ...process.env,
      ASTRO_TELEMETRY_DISABLED: '1',
      FORM_PROVIDER_URL: `http://127.0.0.1:${providerPort}/hook`,
      FORM_PROVIDER_TOKEN: 'test-provider-token',
      FORM_SIGNING_SECRET: 'test-signing-secret-not-for-production',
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

let ipCounter = 20;
function nextIp() {
  ipCounter += 1;
  return `10.20.0.${ipCounter}`;
}

function contactFields(overrides = {}) {
  return {
    name: 'Ayesha Khan',
    email: 'ayesha@example.com',
    business: 'Khan Studio',
    website: 'https://khan.example',
    painPoints: 'The brand message is unclear across channels and markets.',
    deliverables: 'Brand strategy and a visual identity refresh.',
    budget: 'PKR 200,000',
    consent: 'yes',
    ...overrides,
  };
}

function waitlistFields(overrides = {}) {
  return {
    name: 'Bilal Ahmed',
    email: 'bilal@example.com',
    business: 'Ahmed Foods',
    consent: 'yes',
    ...overrides,
  };
}

async function waitForServer(base = BASE, proc = dev, logs = devLogs, timeoutMs = 90_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (proc.exitCode !== null) {
      throw new Error(`Dev server exited early with code ${proc.exitCode}\n${logs}`);
    }
    try {
      const res = await fetch(`${base}/contact/`);
      if (res.status === 200) return;
    } catch {
      /* server still starting */
    }
    await delay(300);
  }
  throw new Error(`Dev server did not become ready\n${logs}`);
}

async function formToken(path, base = BASE) {
  const res = await fetch(`${base}${path}`);
  assert.equal(res.status, 200, `GET ${path} status`);
  assert.match(res.headers.get('cache-control') ?? '', /no-store/i, `${path} cache header`);
  const html = await res.text();
  const match =
    html.match(/name="startedAt"[^>]*value="([^"]*)"/) ??
    html.match(/value="([^"]*)"[^>]*name="startedAt"/);
  assert.ok(match, `startedAt token rendered on ${path}`);
  return match[1];
}

async function post(path, fields, options = {}, base = BASE) {
  const headers = {
    accept: options.accept ?? 'application/json',
    'x-forwarded-for': options.ip ?? nextIp(),
    ...(options.headers ?? {}),
  };
  if (options.contentType !== null) {
    headers['content-type'] = options.contentType ?? 'application/x-www-form-urlencoded';
  }
  if (options.origin !== null) {
    headers.origin = options.origin ?? base;
  }
  return fetch(`${base}${path}`, {
    method: options.method ?? 'POST',
    redirect: 'manual',
    headers,
    body:
      options.rawBody !== undefined
        ? options.rawBody
        : new URLSearchParams(fields).toString(),
  });
}

async function expectJson(res, status, error) {
  const text = await res.text();
  let body = null;
  try {
    body = JSON.parse(text);
  } catch {
    body = null;
  }
  assert.equal(res.status, status, `expected ${status}, got ${res.status}: ${text.slice(0, 200)}`);
  if (error) assert.equal(body?.error, error, `expected error ${error}, got ${body?.error}`);
  return body;
}

let exitCode = 0;
try {
  await waitForServer();

  const contactToken = await formToken('/contact/');
  const waitlistToken = await formToken('/waitlist/');
  assert.ok(contactToken.startsWith('v2.'), 'contact token is signed');
  assert.ok(waitlistToken.startsWith('v2.'), 'waitlist token is signed');
  assert.equal(contactToken.split('.').length, 4, 'contact token carries nonce and signature');
  const contactTokens = [contactToken];
  for (let index = 0; index < 5; index += 1) {
    contactTokens.push(await formToken('/contact/'));
  }

  const contactPage = await fetch(`${BASE}/contact/`);
  assert.equal(contactPage.status, 200);
  assert.match(contactPage.headers.get('cache-control') ?? '', /no-store/i);

  for (const method of ['GET', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']) {
    const res = await fetch(`${BASE}/api/contact`, {
      method,
      headers: { 'x-forwarded-for': nextIp() },
    });
    if (method === 'OPTIONS') {
      assert.ok([204, 405].includes(res.status), 'OPTIONS returns 204 or 405');
      continue;
    }
    assert.equal(res.status, 405, `${method} /api/contact returns 405`);
    assert.equal(res.headers.get('allow'), 'POST', `${method} Allow header`);
    if (method !== 'HEAD') {
      const body = await res.json();
      assert.equal(body.error, 'method_not_allowed');
    }
  }

  let res = await post('/api/contact', contactFields(), {
    contentType: 'application/json',
    rawBody: '{}',
  });
  await expectJson(res, 415, 'validation');

  res = await post('/api/contact', contactFields(), {
    contentType: 'application/x-www-form-urlencodedevil',
  });
  await expectJson(res, 415, 'validation');

  const cleanIp = '10.99.0.2';
  for (let i = 0; i < 6; i += 1) {
    res = await post('/api/contact', contactFields(), {
      ip: cleanIp,
      contentType: 'application/json',
      rawBody: '{}',
    });
    await expectJson(res, 415, 'validation');
  }
  res = await post('/api/contact', contactFields(), { ip: cleanIp });
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', contactFields(), { origin: 'https://evil.example' });
  await expectJson(res, 403, 'origin');

  res = await post('/api/contact', contactFields(), { origin: null });
  await expectJson(res, 403, 'origin');

  res = await post('/api/contact', contactFields(), {
    headers: { 'sec-fetch-site': 'cross-site' },
  });
  await expectJson(res, 403, 'origin');

  res = await post('/api/contact', contactFields(), {
    origin: null,
    accept: 'text/html',
  });
  assert.equal(res.status, 403);
  assert.match(res.headers.get('content-security-policy') ?? '', /default-src 'none'/);
  assert.match(res.headers.get('x-robots-tag') ?? '', /noindex/);

  res = await post('/api/contact', contactFields({ painPoints: 'x'.repeat(40_000) }));
  await expectJson(res, 413, 'validation');

  const noToken = contactFields();
  res = await post('/api/contact', noToken);
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', { ...contactFields(), startedAt: `${contactToken.slice(0, -1)}${contactToken.endsWith('a') ? 'b' : 'a'}` });
  await expectJson(res, 400, 'spam');

  res = await post('/api/waitlist', { ...waitlistFields(), startedAt: contactToken });
  await expectJson(res, 400, 'spam');

  const freshToken = await formToken('/contact/');
  res = await post('/api/contact', { ...contactFields(), startedAt: freshToken });
  await expectJson(res, 400, 'spam');

  await delay(1300);

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields({ name: 'A' }),
    startedAt: contactTokens[5],
  });
  const zodBody = await expectJson(res, 400, 'validation');
  assert.equal(zodBody.errors?.name, 'Enter your name.', 'invalid Zod input returns field error');
  assert.equal(providerRequests.length, 0, 'invalid Zod input rejected before provider');

  res = await post('/api/contact', { ...contactFields(), startedAt: contactToken, companyFax: 'bot' });
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', {
    ...contactFields({ name: 'Bad\r\nBcc: evil@example.com' }),
    startedAt: contactToken,
  });
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', {
    ...contactFields({ name: 'Bad\u202Ename' }),
    startedAt: contactToken,
  });
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', {
    ...contactFields({ name: 'Bad\u200Bname' }),
    startedAt: contactToken,
  });
  await expectJson(res, 400, 'spam');

  const duplicateBody = new URLSearchParams([
    ['name', 'Ayesha Khan'],
    ['name', 'Other Name'],
    ['startedAt', contactToken],
  ]).toString();
  res = await post('/api/contact', {}, { rawBody: duplicateBody });
  await expectJson(res, 400, 'spam');

  res = await post('/api/contact', {
    ...contactFields({
      painPoints:
        'https://a.example https://b.example https://c.example https://d.example https://e.example https://f.example',
    }),
    startedAt: contactToken,
  });
  await expectJson(res, 400, 'spam');

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields(),
    startedAt: contactTokens[0],
  });
  const contactBody = await expectJson(res, 200);
  assert.equal(contactBody.ok, true);
  assert.ok(String(contactBody.token ?? '').startsWith('v2.'), 'success returns a fresh token');
  assert.notEqual(contactBody.token, contactTokens[0], 'success rotates the form token');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('cache-control'), 'no-store');
  assert.equal(res.headers.get('x-robots-tag'), 'noindex');
  assert.equal(providerRequests.length, 1);
  const providerCall = providerRequests[0];
  assert.equal(providerCall.headers.authorization, 'Bearer test-provider-token');
  assert.equal(providerCall.headers['idempotency-key'], `contact:${contactTokens[0].split('.')[1]}:${contactTokens[0].split('.')[2]}`);
  assert.equal(providerCall.body.form, 'contact');
  assert.equal(providerCall.body.data.email, 'ayesha@example.com');
  assert.equal(providerCall.body.data.startedAt, undefined);
  assert.equal(providerCall.body.data.companyFax, undefined);

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields(),
    startedAt: contactTokens[0],
  });
  await expectJson(res, 400, 'spam');
  assert.equal(providerRequests.length, 0, 'replayed token rejected before provider');

  res = await post('/api/contact', {
    ...contactFields(),
    startedAt: contactTokens[1],
  }, {
    accept: 'text/html,application/xhtml+xml',
  });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/thanks/');
  assert.equal(res.headers.get('cache-control'), 'no-store');

  providerRequests.length = 0;
  res = await post('/api/waitlist', { ...waitlistFields(), startedAt: waitlistToken });
  const waitlistBody = await expectJson(res, 200);
  assert.equal(waitlistBody.ok, true);
  assert.equal(providerRequests.length, 1);
  assert.equal(providerRequests[0].body.form, 'waitlist');
  assert.equal(providerRequests[0].body.data.email, 'bilal@example.com');
  assert.ok(
    String(providerRequests[0].headers['idempotency-key'] ?? '').startsWith('waitlist:'),
    'waitlist idempotency key bound to form kind',
  );

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields({ business: 'PROVIDER_FAIL' }),
    startedAt: contactTokens[2],
  });
  await expectJson(res, 502, 'provider');
  assert.equal(providerRequests.length, 2, 'provider 5xx retried once');

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields({ business: 'PROVIDER_FAIL' }),
    startedAt: contactTokens[2],
  });
  await expectJson(res, 502, 'provider');
  assert.equal(providerRequests.length, 2, 'failed submission releases token for retry');

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields({ business: 'PROVIDER_BAD' }),
    startedAt: contactTokens[3],
  });
  await expectJson(res, 502, 'provider');
  assert.equal(providerRequests.length, 1, 'provider payload mismatch is not accepted');

  providerRequests.length = 0;
  res = await post('/api/contact', {
    ...contactFields({ business: 'PROVIDER_REDIRECT' }),
    startedAt: contactTokens[4],
  });
  await expectJson(res, 502, 'provider');
  assert.equal(providerRequests.length, 2, 'provider redirect is rejected');

  const limitIp = '10.99.0.1';
  for (let i = 0; i < 5; i += 1) {
    res = await post('/api/contact', contactFields(), { ip: limitIp });
    await expectJson(res, 400, 'spam');
  }
  res = await post('/api/contact', { ...contactFields(), startedAt: contactToken }, { ip: limitIp });
  await expectJson(res, 429, 'rate_limit');
  const retryAfter = Number(res.headers.get('retry-after'));
  assert.ok(Number.isInteger(retryAfter) && retryAfter >= 1, 'retry-after header set');

  const osRes = await fetch(`${BASE}/api/os`);
  assert.equal(osRes.status, 200, 'GET /api/os status');
  assert.match(osRes.headers.get('content-type') ?? '', /application\/json/);
  assert.equal(osRes.headers.get('cache-control'), 'no-store');
  assert.equal(osRes.headers.get('x-robots-tag'), 'noindex');
  const osBody = await osRes.json();
  assert.equal(osBody.ok, true);
  assert.equal(osBody.name, 'Advegen OS');
  assert.ok(Array.isArray(osBody.boot) && osBody.boot.length >= 2, 'OS boot steps returned');
  assert.ok(Array.isArray(osBody.tips) && osBody.tips.length >= 2, 'OS tips returned');
  const osHead = await fetch(`${BASE}/api/os`, { method: 'HEAD' });
  assert.equal(osHead.status, 200, 'HEAD /api/os status');
  assert.equal(osHead.headers.get('cache-control'), 'no-store');
  assert.equal(osHead.headers.get('content-type'), 'application/json; charset=utf-8');
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    const methodRes = await fetch(`${BASE}/api/os`, { method });
    if (method === 'OPTIONS') {
      assert.ok([204, 405].includes(methodRes.status), 'OPTIONS /api/os returns 204 or 405');
      continue;
    }
    assert.equal(methodRes.status, 405, `${method} /api/os returns 405`);
    assert.equal(methodRes.headers.get('allow'), 'GET, HEAD', `${method} /api/os Allow header`);
  }

  const navRes = await fetch(`${BASE}/api/nav`);
  assert.equal(navRes.status, 200, 'GET /api/nav status');
  assert.match(navRes.headers.get('content-type') ?? '', /application\/json/);
  assert.equal(navRes.headers.get('cache-control'), 'no-store');
  assert.equal(navRes.headers.get('x-robots-tag'), 'noindex');
  const navBody = await navRes.json();
  assert.equal(navBody.ok, true);
  assert.equal(navBody.primary.length, 7, 'seven primary sidebar links returned');
  assert.equal(navBody.secondary.length, 2, 'two secondary footer groups returned');
  const secondaryHrefs = navBody.secondary.flatMap((group) => group.items.map((item) => item.href));
  assert.deepEqual(
    secondaryHrefs,
    ['/why-work-with-us/', '/process/', '/who-we-work-with/', '/partners/', '/resources/'],
    'secondary pages returned',
  );
  const navHead = await fetch(`${BASE}/api/nav`, { method: 'HEAD' });
  assert.equal(navHead.status, 200, 'HEAD /api/nav status');
  assert.equal(navHead.headers.get('cache-control'), 'no-store');
  assert.equal(navHead.headers.get('content-type'), 'application/json; charset=utf-8');
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    const methodRes = await fetch(`${BASE}/api/nav`, { method });
    if (method === 'OPTIONS') {
      assert.ok([204, 405].includes(methodRes.status), 'OPTIONS /api/nav returns 204 or 405');
      continue;
    }
    assert.equal(methodRes.status, 405, `${method} /api/nav returns 405`);
    assert.equal(methodRes.headers.get('allow'), 'GET, HEAD', `${method} /api/nav Allow header`);
  }

  const designRes = await fetch(`${BASE}/api/design`);
  assert.equal(designRes.status, 200, 'GET /api/design status');
  assert.match(designRes.headers.get('content-type') ?? '', /application\/json/);
  assert.equal(designRes.headers.get('cache-control'), 'no-store');
  assert.equal(designRes.headers.get('x-robots-tag'), 'noindex');
  assert.equal(designRes.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(designRes.headers.get('referrer-policy'), 'no-referrer');
  const designBody = await designRes.json();
  assert.equal(designBody.ok, true);
  assert.equal(designBody.identity.name, 'Advegen Decision Ledger');
  assert.equal(designBody.identity.version, 'v2.0.0-advegen');
  assert.equal(designBody.identity.fonts.display.family, 'Boldonse');
  assert.equal(designBody.identity.fonts.body.family, 'Plus Jakarta Sans');
  assert.equal(designBody.identity.fonts.faces.length, 4, 'four font faces declared');
  assert.ok(
    designBody.identity.fonts.faces.every((face) => face.file.startsWith('/assets/fonts/')),
    'font faces point to shipped assets',
  );
  assert.equal(designBody.variables['--royal'], '#3d1a54');
  assert.equal(designBody.variables['--saffron'], '#f5b82e');
  assert.equal(designBody.variables['--display'], '"Boldonse", "Plus Jakarta Sans", sans-serif');
  assert.equal(designBody.variables['--body'], '"Plus Jakarta Sans", system-ui, sans-serif');
  assert.equal(designBody.variables['--shell-max'], '1680px');
  assert.equal(designBody.variables['--side-w'], 'clamp(192px, 14.5vw, 216px)');
  assert.equal(designBody.variables['--radius-lg'], '18px');
  assert.ok(designBody.variables['--motion-reveal'].includes('360ms'), 'reveal motion token exposed');
  const designHead = await fetch(`${BASE}/api/design`, { method: 'HEAD' });
  assert.equal(designHead.status, 200, 'HEAD /api/design status');
  assert.equal(designHead.headers.get('cache-control'), 'no-store');
  assert.equal(designHead.headers.get('content-type'), 'application/json; charset=utf-8');
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    const methodRes = await fetch(`${BASE}/api/design`, { method });
    if (method === 'OPTIONS') {
      assert.ok([204, 405].includes(methodRes.status), 'OPTIONS /api/design returns 204 or 405');
      continue;
    }
    assert.equal(methodRes.status, 405, `${method} /api/design returns 405`);
    assert.equal(methodRes.headers.get('allow'), 'GET, HEAD', `${method} /api/design Allow header`);
  }

  const securityTxt = await fetch(`${BASE}/.well-known/security.txt`);
  assert.equal(securityTxt.status, 200);
  const securityBody = await securityTxt.text();
  assert.match(securityBody, /^Contact: https:\/\/advegen\.com\/contact\/$/m);
  assert.match(securityBody, /^Expires: \d{4}-\d{2}-\d{2}T/m);

  const robots = await fetch(`${BASE}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow: \/api\//);

  const vercelConfig = JSON.parse(
    await readFile(new URL('../vercel.json', import.meta.url), 'utf8'),
  );
  const globalHeaders = Object.fromEntries(
    vercelConfig.headers[0].headers.map((header) => [header.key.toLowerCase(), header.value]),
  );
  assert.match(globalHeaders['content-security-policy'], /upgrade-insecure-requests/);
  assert.match(globalHeaders['content-security-policy'], /frame-ancestors 'none'/);
  assert.equal(globalHeaders['cross-origin-opener-policy'], 'same-origin');
  assert.equal(globalHeaders['cross-origin-resource-policy'], 'same-origin');
  assert.equal(globalHeaders['x-permitted-cross-domain-policies'], 'none');

  let noProviderLogs = '';
  const noProviderDev = spawn(
    process.execPath,
    ['node_modules/astro/astro.js', 'dev', '--host', '127.0.0.1', '--port', String(NO_PROVIDER_PORT)],
    {
      cwd: ROOT,
      env: (() => {
        const env = {
          ...process.env,
          ASTRO_TELEMETRY_DISABLED: '1',
          FORM_SIGNING_SECRET: 'test-signing-secret-not-for-production',
        };
        delete env.FORM_PROVIDER_URL;
        delete env.FORM_PROVIDER_TOKEN;
        return env;
      })(),
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  noProviderDev.stdout.on('data', (chunk) => {
    noProviderLogs += chunk;
  });
  noProviderDev.stderr.on('data', (chunk) => {
    noProviderLogs += chunk;
  });
  try {
    await waitForServer(NO_PROVIDER_BASE, noProviderDev, noProviderLogs);
    const noProviderToken = await formToken('/contact/', NO_PROVIDER_BASE);
    await delay(1300);
    res = await post('/api/contact', {
      ...contactFields(),
      startedAt: noProviderToken,
    }, {}, NO_PROVIDER_BASE);
    const providerUnsetBody = await expectJson(res, 503, 'provider');
    assert.match(String(providerUnsetBody.message ?? ''), /Contact Advegen directly/);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  } finally {
    noProviderDev.kill('SIGTERM');
    await Promise.race([
      new Promise((resolve) => noProviderDev.once('exit', resolve)),
      delay(2000),
    ]);
    if (noProviderDev.exitCode === null) noProviderDev.kill('SIGKILL');
  }

  assert.equal(devLogs.includes('ayesha@example.com'), false, 'no email in server logs');
  assert.equal(devLogs.includes('Khan Studio'), false, 'no business name in server logs');
  assert.equal(devLogs.includes('test-provider-token'), false, 'no provider token in server logs');
  assert.equal(devLogs.includes('test-signing-secret-not-for-production'), false, 'no signing secret in server logs');

  console.log('Backend checks passed: forms, security, OS status, navigation, design identity and rate limits.');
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
  provider.close();
}

process.exit(exitCode);
