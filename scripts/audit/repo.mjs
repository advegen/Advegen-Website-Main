import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = path.join(ROOT, 'src');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const RULES = [
  { id: 'SC-19', severity: 'P0', task: 'T1.1', name: 'hard-coded advegen.com', pattern: /https?:\/\/advegen\.com/i },
  { id: 'SC-19', severity: 'P0', task: 'T1.6', name: 'Advegen OS text', pattern: /Advegen OS/i },
  { id: 'SC-19', severity: 'P0', task: 'T1.7', name: 'stray Fax label', pattern: /\bFax\b/ },
  { id: 'SC-19', severity: 'P0', task: 'T1.2', name: 'policy copy', pattern: /Publication rule|Status terms|No invented proof|Nothing is shown before permission|No client names, logos or results|No numbers or fixed frequency|Fixed packages and prices are not published/i },
  { id: 'SC-44', severity: 'P1', task: 'T6.7', name: 'under legal review', pattern: /under legal review/i },
  { id: 'SC-36', severity: 'P0', task: 'T6.9', name: 'network call in brand-analyzer', pattern: /\b(fetch|axios|XMLHttpRequest)\b/, fileFilter: /brand-analyzer\.ts$/ },
  { id: 'SC-19', severity: 'P1', task: 'T1.2', name: 'banned gradient/blur/shadow', pattern: /linear-gradient|radial-gradient|backdrop-filter|box-shadow|text-shadow/, fileFilter: /\.(css|astro)$/ },
  { id: 'SC-19', severity: 'P1', task: 'T1.2', name: 'banned color (#1E6B6B / #FF9900 / #9A6B00)', pattern: /#1e6b6b|#ff9900|#9a6b00/i },
  { id: 'SC-19', severity: 'P1', task: 'T1.2', name: 'banned font name', pattern: /League Spartan|Manrope|Playwrite US Trad/i },
];

async function run() {
  const files = (await walk(SRC)).filter((f) => /\.(astro|ts|tsx|js|mjs|css|json)$/.test(f));
  const extraFiles = [path.join(ROOT, 'astro.config.mjs')];
  const allFiles = [...files, ...extraFiles];
  const issues = [];
  let seq = 1;

  for (const file of allFiles) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const text = await readFile(file, 'utf8');
    const lines = text.split(/\r?\n/);

    for (const rule of RULES) {
      if (rule.fileFilter && !rule.fileFilter.test(rel)) continue;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (rule.pattern.test(line)) {
          issues.push({
            id: `ADV-${String(seq++).padStart(3, '0')}`,
            checkId: rule.id,
            severity: rule.severity,
            page: rel,
            selector: `line:${i + 1}`,
            evidence: `${rule.name}: ${line.trim().slice(0, 120)}`,
            auditTask: rule.task,
            status: 'open',
          });
        }
      }
    }
  }

  const outDir = path.join(ROOT, 'audit', 'scans', 'baseline');
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'repo.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: issues.length, issues }, null, 2));
  await writeFile(path.join(ROOT, 'audit', 'issues.json'), JSON.stringify(issues, null, 2));

  const bySeverity = issues.reduce((acc, i) => {
    acc[i.severity] = (acc[i.severity] ?? 0) + 1;
    return acc;
  }, {});
  console.log(`Repo scan complete: ${issues.length} findings`, bySeverity);
  for (const [sev, count] of Object.entries(bySeverity)) {
    console.log(`  ${sev}: ${count}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
