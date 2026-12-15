// Checks every pattern in patterns.json against its own examples.
import { readFileSync } from 'node:fs';

const patterns = JSON.parse(readFileSync(new URL('./patterns.json', import.meta.url)));
const problems = [];
const ids = new Set();

for (const p of patterns) {
  const fail = (text) => problems.push(`${p.id}: ${text}`);
  if (ids.has(p.id)) fail('duplicate id');
  ids.add(p.id);
  if (!p.pattern.startsWith('^') || !p.pattern.endsWith('$')) fail('needs ^ and $');
  if (/\(\?|\\[1-9]/.test(p.pattern)) fail('uses syntax that RE2 may not support');
  if (p.valid.length < 3 || p.invalid.length < 3) fail('needs 3 valid and 3 invalid examples');
  const re = new RegExp(p.pattern);
  for (const v of p.valid) if (!re.test(v)) fail(`should accept "${v}"`);
  for (const v of p.invalid) if (re.test(v)) fail(`should refuse "${v}"`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${patterns.length} patterns passed`);
