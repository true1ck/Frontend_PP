// scripts/blog-cover.mjs
//
// Renders a branded 1200x630 share image for a blog post.
//
//   npm run blog:cover -- <slug>      one post
//   npm run blog:cover -- --all       every post that has no image yet
//
// The image is written to public/images/blog/<slug>.png. Then add this line to
// the post's front matter (the script prints it for you):
//
//   cover: /images/blog/<slug>.png
//
// Without a cover the post uses the site-wide /images/og-cover.png.
//
// It uses `sharp`, which Next.js installs with the project. Text is set in
// whatever sans-serif the machine has, so run it on the same computer each time
// if you want the covers to look identical. Look at the image before you publish.

import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = `${ROOT}content/blog`;
const OUT = `${ROOT}public/images/blog`;

const CATEGORY_LABELS = {
  'whatsapp-automation': 'WhatsApp & chat automation',
  'ai-for-business': 'AI for business',
  'ai-engineering': 'AI engineering',
  'system-design': 'System design',
  'marketing-growth': 'Marketing for small businesses',
  'hiring-and-buying': 'Hiring & buying software',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy word wrap using an average glyph width of 0.52em. */
function wrap(text, fontSize, maxWidth) {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.52));
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function svgFor({ title, category }) {
  let size = 68;
  let lines = wrap(title, size, 1056);
  while (lines.length > 4 && size > 44) {
    size -= 4;
    lines = wrap(title, size, 1056);
  }
  const lineHeight = Math.round(size * 1.18);
  const top = 282;
  const tspans = lines
    .map((l, i) => `<tspan x="72" y="${top + i * lineHeight}">${esc(l)}</tspan>`)
    .join('');
  const label = esc(CATEGORY_LABELS[category] ?? 'PandaPath blog');
  const labelWidth = Math.round(label.length * 12.4 + 44);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#05070d"/>
      <stop offset="0.6" stop-color="#0b1022"/>
      <stop offset="1" stop-color="#150f31"/>
    </linearGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#60a5fa"/>
      <stop offset="0.5" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#c084fc"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="98" cy="98" r="26" fill="url(#dot)"/>
  <text x="141" y="109" font-family="Inter, 'Noto Sans', 'Helvetica Neue', Arial, sans-serif" font-size="34" fill="#f2f5fa">Panda<tspan fill="#22d3ee">Path</tspan></text>
  <rect x="72" y="156" rx="17" ry="17" width="${labelWidth}" height="34" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.16"/>
  <text x="94" y="179" font-family="Inter, 'Noto Sans', 'Helvetica Neue', Arial, sans-serif" font-size="19" fill="#22d3ee">${label}</text>
  <text font-family="Space Grotesk, Inter, 'Noto Sans', 'Helvetica Neue', Arial, sans-serif" font-size="${size}" font-weight="700" fill="#f2f5fa">${tspans}</text>
  <rect x="72" y="548" width="140" height="5" rx="2.5" fill="url(#bar)"/>
  <text x="72" y="590" font-family="Inter, 'Noto Sans', 'Helvetica Neue', Arial, sans-serif" font-size="24" fill="#a9b4c7">pandapath.in/blog</text>
</svg>`;
}

async function render(file) {
  const { data } = matter(readFileSync(`${DIR}/${file}`, 'utf8'));
  const slug = (typeof data.slug === 'string' && data.slug.trim()) || file.replace(/\.md$/, '');
  mkdirSync(OUT, { recursive: true });
  const target = `${OUT}/${slug}.png`;
  await sharp(Buffer.from(svgFor({ title: String(data.title), category: String(data.category) })))
    .png({ compressionLevel: 9 })
    .toFile(target);
  console.log(`wrote public/images/blog/${slug}.png`);
  console.log(`   add to ${file}:  cover: /images/blog/${slug}.png`);
}

const args = process.argv.slice(2);
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_')) : [];

if (args.length === 0) {
  console.error('Usage: npm run blog:cover -- <slug>   or   npm run blog:cover -- --all');
  process.exit(1);
}
const wanted = args.includes('--all')
  ? files.filter((f) => !existsSync(`${OUT}/${f.replace(/\.md$/, '')}.png`))
  : files.filter((f) => args.includes(f.replace(/\.md$/, '')));
if (wanted.length === 0) {
  console.error('No matching post (or every post already has a cover).');
  process.exit(1);
}
for (const f of wanted) await render(f);
