// scripts/check-claims.mjs
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const files = [
  'lib/content.ts', 'lib/seo.ts', 'app/page.tsx', 'app/case-studies/page.tsx',
  'components/FeaturedProjects.tsx', 'components/Footer.tsx', 'public/llms.txt',
];
const banned = [
  /real projects/i,
  /under nda/i,
  /actually shipped/i,
  /what we(&apos;|')ve shipped/i,
  /share of our work/i,
  /work with founders across/i,
  /(D2C brand|B2B SaaS|Logistics startup|Retail group|Fintech|Healthtech|Enterprise|Manufacturing) · /,
];
let bad = 0;
for (const name of files) {
  const file = fileURLToPath(new URL(`../${name}`, import.meta.url));
  if (!existsSync(file)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (banned.some((re) => re.test(line))) {
      console.log(`${name}:${i + 1}: ${line.trim().slice(0, 120)}`);
      bad += 1;
    }
  });
}
if (bad) {
  console.error(`FAIL: ${bad} unproven claim(s)`);
  process.exit(1);
}
console.log('PASS: no unproven client claims');
