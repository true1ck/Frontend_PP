// scripts/check-products.mjs
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const products = JSON.parse(readFileSync(at('lib/products.data.json'), 'utf8'));
const STATUSES = ['Live', 'Closed testing', 'In development', 'Prototype', 'Demo'];
const REQUIRED_NOTES = { pandapaste: /Maccy/, quantboard: /not investment advice/i };
const errors = [];
const seen = new Set();

for (const p of products) {
  const fail = (m) => errors.push(`${p.slug}: ${m}`);
  if (seen.has(p.slug)) fail('duplicate slug');
  seen.add(p.slug);
  if (!STATUSES.includes(p.status)) fail(`unknown status "${p.status}"`);
  const text = JSON.stringify(p);
  if (/localhost|127\.0\.0\.1|apps\/testing|groups\.google/i.test(text)) fail('local or tester link');
  if (/trusted by|testimonial|\b\d[\d,]*\+? (users|downloads|customers|clients)\b/i.test(text)) fail('unproven traction claim');
  for (const l of p.links) if (!l.href.startsWith('https://')) fail(`link is not https: ${l.href}`);
  if (REQUIRED_NOTES[p.slug] && !REQUIRED_NOTES[p.slug].test(p.note)) fail('required note missing');
  if (!p.published) continue;
  if (!p.cover) fail('published without a cover');
  if (!p.shots.length) fail('published without screenshots');
  for (const s of [p.cover, p.coverLight, p.heroImage, p.heroImageLight, ...p.shots].filter(Boolean)) {
    for (const rel of [s.src, s.srcLight].filter(Boolean)) {
      const file = at(`public${rel}`);
      if (!existsSync(file)) { fail(`missing ${rel}`); continue; }
      if (statSync(file).size > 300 * 1024) fail(`${rel} is over 300 KB`);
    }
    if (!(s.width > 0 && s.height > 0)) fail(`${s.src} has no size`);
    if (!s.alt || s.alt.length < 15) fail(`${s.src} needs descriptive alt text`);
  }
}

const live = products.filter((p) => p.published);
if (live.length < 4) errors.push(`only ${live.length} products published, need at least 4`);
if (process.argv.includes('--require-out')) {
  for (const p of live) if (!existsSync(at(`out/products/${p.slug}.html`))) errors.push(`${p.slug}: page not exported`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`PASS: ${live.length} products published`);
