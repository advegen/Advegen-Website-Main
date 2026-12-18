import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN = ['src'];

const retired = [
  '#43225E',
  '#2D133D',
  '#4F2B62',
  '#C1A4D2',
  '#F3F0F6',
  '#1C1A1F',
  '#E4DFEA',
  '#5F5866',
  '#1E6B6B',
  '#FF9900',
];

const bannedType = ['League Spartan', 'Manrope', 'Playwrite'];
const bannedEffects = ['linear-gradient', 'radial-gradient', 'box-shadow', 'text-shadow', 'backdrop-filter'];

const failures = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
    } else if (/\.(astro|css|ts|tsx|md|mdx|json|html)$/.test(entry.name)) {
      const text = await readFile(path, 'utf8');
      const lower = text.toLowerCase();
      for (const hex of retired) {
        if (lower.includes(hex.toLowerCase())) failures.push(`${path}: retired colour ${hex}`);
      }
      for (const font of bannedType) {
        if (text.includes(font)) failures.push(`${path}: retired typeface ${font}`);
      }
      for (const effect of bannedEffects) {
        if (lower.includes(effect)) failures.push(`${path}: banned effect ${effect}`);
      }
    }
  }
}

for (const dir of SCAN) {
  await walk(join(ROOT, dir));
}

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('Brand guard passed.');
