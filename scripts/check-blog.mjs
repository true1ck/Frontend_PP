// scripts/check-blog.mjs
//
// Pre-publish checks for content/blog/*.md. Run it with `npm run check:blog`.
//
//   Errors  (exit code 1)  things that must be fixed before a post can go live.
//   Warnings               things a person should look at. `--strict` makes them fail too.
//
// It checks what a program can check. It cannot tell whether a number is true:
// every price, rate and policy still needs a person to open the source.
//
// The publishing rule below is a copy of lib/blog.ts (`parseDate`, `unpublished`).
// Keep the two in step: a post is public when draft is not true and its date,
// read as 00:00 IST, is today or earlier.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = `${ROOT}content/blog`;
const strict = process.argv.includes('--strict');

const CATEGORIES = [
  'whatsapp-automation',
  'ai-for-business',
  'ai-engineering',
  'system-design',
  'marketing-growth',
  'hiring-and-buying',
];

// ── routes an internal link may point to ───────────────────────────────────
const contentTs = existsSync(`${ROOT}lib/content.ts`) ? readFileSync(`${ROOT}lib/content.ts`, 'utf8') : '';
const serviceIds = new Set([...contentTs.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));
let productSlugs = new Set();
try {
  const data = JSON.parse(readFileSync(`${ROOT}lib/products.data.json`, 'utf8'));
  productSlugs = new Set((Array.isArray(data) ? data : data.products ?? []).map((p) => p.slug));
} catch {
  /* products file missing: skip product link checks */
}
const staticRoutes = new Set([
  '/', '/services', '/products', '/process-tech', '/about', '/contact', '/co-founder',
  '/case-studies', '/careers', '/blog',
]);

// ── publishing rule (mirror of lib/blog.ts) ────────────────────────────────
const parseDate = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v.trim()) ? new Date(`${v.trim()}T00:00:00+05:30`) : new Date(v));
const dateString = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null || v === '' ? undefined : String(v));

// ── style patterns ─────────────────────────────────────────────────────────
const STOCK = [
  /\bin today['’]s (fast-paced|digital|ever-changing)/i,
  /\bgame[- ]changer\b/i,
  /\bdelve\b/i,
  /\bunlock the (power|potential)\b/i,
  /\bit is important to note\b/i,
  /\bin the world of\b/i,
  /\bseamless(ly)?\b/i,
  /\bcutting-edge\b/i,
  /\brevolutioni[sz]e\b/i,
];
const CONTRAST = /\b(it['’]s|this is|that['’]s|this isn['’]t|it isn['’]t)\s+not\s+(just\s+)?[^.,;:\n]{3,60}[,;:]\s*(it['’]s|it is|but|this is)\b/i;
const OVERCLAIM = [
  /\bguaranteed? (ranking|rankings|results|traffic|revenue|roi)\b/i,
  /\b(rank|ranks|ranking) (#|number )?1\b/i,
  /\btrusted by\b/i,
  /\bas seen (in|on)\b/i,
  /\bour clients (saw|achieved|increased|grew|doubled|tripled)\b/i,
  /\bwe(['’]ve| have) (helped|served|worked with) \d/i,
  /\b(testimonial|case study) from\b/i,
];
const PRODUCT_LAUNCHED = /(PandaPay|Flockivo|Chain Room|PandaPal|QuantBoard)[^.\n]{0,70}\b(launched|now live|available on the (App Store|Play Store)|generally available)\b/i;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CALLOUTS = new Set(['NOTE', 'TIP', 'WARNING', 'EXAMPLE', 'CHECKED']);

// ── run ────────────────────────────────────────────────────────────────────
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort() : [];
const slugs = new Map();
const parsed = files.map((file) => {
  const { data, content } = matter(readFileSync(`${DIR}/${file}`, 'utf8'));
  const slug = (typeof data.slug === 'string' && data.slug.trim()) || file.replace(/\.md$/, '');
  return { file, data, content, slug };
});
for (const p of parsed) slugs.set(p.slug, (slugs.get(p.slug) ?? 0) + 1);

let errors = 0;
let warnings = 0;
const today = new Date();

for (const p of parsed) {
  const { file, data, content, slug } = p;
  const errs = [];
  const warns = [];
  const err = (m) => errs.push(m);
  const warn = (m) => warns.push(m);

  // front matter
  for (const k of ['title', 'description', 'date', 'category']) if (!data[k]) err(`front matter is missing "${k}"`);
  if (data.category && !CATEGORIES.includes(String(data.category))) err(`unknown category "${data.category}"`);
  if (slugs.get(slug) > 1) err(`duplicate slug "${slug}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) err(`slug "${slug}" must be lowercase words and hyphens`);
  if (slug !== file.replace(/\.md$/, '')) warn(`slug "${slug}" differs from the file name`);

  const date = dateString(data.date);
  const publishAt = date ? parseDate(date) : null;
  if (date && Number.isNaN(publishAt.getTime())) err(`date "${date}" is not valid`);
  const updated = dateString(data.updated);
  if (updated && date && parseDate(updated) < parseDate(date)) warn('"updated" is earlier than "date"');

  const title = String(data.title ?? '');
  const description = String(data.description ?? '');
  if (title.length > 70) warn(`title is ${title.length} characters; aim for 60 or fewer`);
  if (description && (description.length < 110 || description.length > 170)) warn(`description is ${description.length} characters; aim for 120 to 160`);
  if (data.seoTitle && String(data.seoTitle).length > 70) warn(`seoTitle is ${String(data.seoTitle).length} characters; aim for 65 or fewer`);

  // freshness
  const isDraft = data.draft === true;
  const isPublic = !isDraft && publishAt && publishAt <= today;
  const checked = dateString(data.factChecked);
  if (!checked) err('"factChecked" is missing: add the day you re-opened every source');
  else if (!Number.isNaN(parseDate(checked).getTime())) {
    const age = Math.floor((today - parseDate(checked)) / 86400000);
    if (age > 30) warn(`facts were last checked ${age} days ago; re-open the sources before publishing`);
  }
  if (isPublic && !checked) err('a public post needs "factChecked"');

  // FAQ and sources
  const faq = Array.isArray(data.faq) ? data.faq.filter((f) => (f.q ?? f.question) && (f.a ?? f.answer)) : [];
  if (faq.length < 3) err(`needs 3 to 5 FAQ items (has ${faq.length})`);
  if (faq.length > 6) warn(`has ${faq.length} FAQ items; 3 to 5 reads better`);
  const sources = Array.isArray(data.sources) ? data.sources.filter((s) => s.title && s.url) : [];
  if (sources.length === 0) err('needs at least one source in "sources"');
  for (const s of sources) if (!/^https:\/\//.test(String(s.url))) err(`source "${s.title}" must use https`);

  // body
  const prose = content.replace(/```[\s\S]*?```/g, ' ').replace(/<figure[\s\S]*?<\/figure>/g, ' ');
  const words = prose.split(/\s+/).filter(Boolean).length;
  if (words < 900) warn(`${words} words of prose (outside code and diagrams); the brief asks for 900 to 1,800`);
  if (words > 1800) warn(`${words} words of prose; the brief asks for 900 to 1,800`);

  if (/^# [^\n]+/m.test(content.replace(/```[\s\S]*?```/g, ''))) err('the body has an H1 ("# "); the title is the only H1');

  const firstPara = prose.split(/\n\s*\n/).map((s) => s.trim()).find((s) => s && !s.startsWith('#') && !s.startsWith('>') && !s.startsWith('|'));
  if (firstPara) {
    const n = firstPara.split(/\s+/).length;
    if (n > 100) warn(`the opening paragraph is ${n} words; give the answer in the first 100`);
  }
  const headings = [...prose.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]);
  if (headings.length < 4) warn(`only ${headings.length} "##" headings; use question headings to break it up`);
  const questions = headings.filter((h) => h.trim().endsWith('?')).length;
  if (headings.length && questions / headings.length < 0.4) warn(`only ${questions} of ${headings.length} headings are questions`);

  // images need alt text
  if (/!\[\s*\]\(/.test(content)) err('an image has empty alt text');

  // callouts
  for (const m of content.matchAll(/^>\s*\[!([A-Za-z]+)\]/gm)) if (!CALLOUTS.has(m[1].toUpperCase())) err(`unknown callout [!${m[1]}]`);

  // links
  const links = [...content.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]);
  if (links.length === 0) err('needs at least one internal link (service, product or another post)');
  const postSlugs = new Set(parsed.map((q) => q.slug));
  for (const href of links) {
    const [pathPart, hash] = href.split('#');
    const clean = pathPart.replace(/\/$/, '') || '/';
    if (clean.startsWith('/blog/')) {
      if (!postSlugs.has(clean.slice('/blog/'.length))) err(`link to ${href} does not match any post`);
    } else if (clean.startsWith('/products/')) {
      if (productSlugs.size && !productSlugs.has(clean.slice('/products/'.length))) err(`link to ${href}: no such product`);
    } else if (!staticRoutes.has(clean)) {
      err(`link to ${href}: no such page`);
    } else if (clean === '/services' && hash && serviceIds.size && !serviceIds.has(hash)) {
      err(`link to ${href}: no service with id "${hash}"`);
    }
  }
  for (const rel of Array.isArray(data.related) ? data.related : []) if (!postSlugs.has(String(rel))) err(`related slug "${rel}" does not exist`);

  // privacy and claims
  for (const m of content.matchAll(EMAIL)) if (!/@pandapath\.in$/i.test(m[0]) && !/@example\.(com|org)$/i.test(m[0])) err(`email address in the body (${m[0].replace(/^.{2}/, '**')}); only @pandapath.in addresses may appear`);
  for (const re of OVERCLAIM) if (re.test(prose)) warn(`possible unproven claim: ${re.source}`);
  if (PRODUCT_LAUNCHED.test(prose)) err('a PandaPath product is described as launched or live; use the status on its product page');
  if (/\bPandaPath['’]s? (clients?|customers?)\b/i.test(prose)) warn('mentions PandaPath clients; make sure it is true and agreed');

  // style
  for (const re of STOCK) if (re.test(prose)) warn(`stock phrase: ${re.source}`);
  if (CONTRAST.test(prose)) warn('contrast reveal ("it is not X, it is Y"); say what it is');
  const dashes = (prose.match(/—/g) ?? []).length;
  if (dashes > 3) warn(`${dashes} em dashes; use commas, colons or full stops`);

  // publishing state
  if (isPublic && sources.length === 0) err('a public post needs sources');

  const state = isDraft ? 'draft' : publishAt && publishAt > today ? `scheduled for ${date}` : 'public';
  const tag = errs.length ? 'FAIL' : warns.length ? 'WARN' : 'PASS';
  console.log(`${tag}  ${file}  (${state}, ${words} words)`);
  for (const e of errs) console.log(`      error: ${e}`);
  for (const w of warns) console.log(`      warn:  ${w}`);
  errors += errs.length;
  warnings += warns.length;
}

if (files.length === 0) console.log('No posts found in content/blog.');
console.log(`\n${files.length} post(s), ${errors} error(s), ${warnings} warning(s).`);
if (errors || (strict && warnings)) process.exit(1);
console.log('Reminder: this script cannot check that a fact is true. Open every source before you publish.');
