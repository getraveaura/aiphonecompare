#!/usr/bin/env node
// Measures how much of each vendor page's text is shared word for word with
// other vendor pages, in the built HTML (run after npm run build).
//
//   node scripts/vendor-overlap.mjs                 # top 10 pages, dist/
//   node scripts/vendor-overlap.mjs --all           # every vendor page
//   node scripts/vendor-overlap.mjs --dir other-dist --json
//   node scripts/vendor-overlap.mjs --slugs keragon,arini --max 20   # exit 1 if any page is above 20%
//
// A "sentence" is a run of 5+ words inside <main>, split at . ? ! and at block
// tags (p, li, h1-h6, td, dt, dd, summary ...). Scripts, styles, SVG, nav and
// footer are ignored. A sentence is "shared" when the exact same text appears
// on at least one other vendor page. "Template" counts sentences found on 5 or
// more vendor pages.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const TOP10 = ['keragon', 'nexhealth', 'rondah-ai', 'arini', 'smith-ai', 'peerlogic', 'ruby', 'viva-ai', 'weave', 'justcall'];

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', middot: '·', rarr: '→' };
const decode = (t) => t
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);

export function sentences(htmlText) {
  let t = htmlText;
  const m = t.match(/<main[\s\S]*?<\/main>/);
  if (m) t = m[0];
  t = t.replace(/<(script|style|svg|nav|footer|template)\b[^>]*>[\s\S]*?<\/\1>/g, ' ');
  t = t.replace(/<(h[1-6]|li|p|tr|div|section|aside|td|th|dt|dd|summary|br)\b[^>]*>/g, '\n');
  t = decode(t.replace(/<[^>]+>/g, ' '));
  const out = [];
  for (const raw of t.split('\n')) {
    const line = raw.replace(/\s+/g, ' ').trim();
    for (const s of line.split(/(?<=[.?!])\s+/)) {
      const x = s.trim();
      if (x.split(' ').length >= 5) out.push(x);
    }
  }
  return out;
}

export function overlap(pages) {
  const count = new Map();
  for (const list of Object.values(pages)) for (const s of new Set(list)) count.set(s, (count.get(s) || 0) + 1);
  const rows = {};
  for (const [slug, list] of Object.entries(pages)) {
    const total = list.length;
    const shared = list.filter((s) => count.get(s) >= 2).length;
    const template = list.filter((s) => count.get(s) >= 5).length;
    rows[slug] = {
      sentences: total,
      shared,
      sharedPct: total ? Math.round((shared / total) * 1000) / 10 : 0,
      template,
      templatePct: total ? Math.round((template / total) * 1000) / 10 : 0,
      sharedList: [...new Set(list.filter((s) => count.get(s) >= 2))].map((s) => [count.get(s), s]),
    };
  }
  return rows;
}

export function loadVendorPages(dir) {
  const base = join(dir, 'vendors');
  const pages = {};
  for (const slug of readdirSync(base)) {
    const f = join(base, slug, 'index.html');
    if (existsSync(f)) pages[slug] = sentences(readFileSync(f, 'utf8'));
  }
  return pages;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop());
if (isMain) {
  const args = process.argv.slice(2);
  const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
  const dir = opt('--dir', 'dist');
  const max = Number(opt('--max', 'NaN'));
  const pages = loadVendorPages(dir);
  const rows = overlap(pages);
  const slugs = args.includes('--all') ? Object.keys(rows).sort() : (opt('--slugs', '') ? opt('--slugs', '').split(',') : TOP10);
  if (args.includes('--json')) {
    console.log(JSON.stringify(Object.fromEntries(slugs.map((s) => [s, rows[s]])), null, 2));
  } else {
    console.log(['page', 'sentences', 'shared', 'shared %', 'on 5+ pages %'].join('\t'));
    for (const s of slugs) {
      const r = rows[s];
      if (!r) { console.log(s + '\tmissing'); continue; }
      console.log([s, r.sentences, r.shared, r.sharedPct, r.templatePct].join('\t'));
    }
    if (args.includes('--verbose')) for (const s of slugs) { console.log('\n## ' + s); for (const [n, x] of rows[s]?.sharedList || []) console.log(n + '\t' + x); }
    const all = Object.values(rows).map((r) => r.sharedPct).sort((a, b) => a - b);
    console.log('\nall ' + all.length + ' vendor pages, median shared %: ' + all[Math.floor(all.length / 2)]);
  }
  if (Number.isFinite(max)) {
    const over = slugs.filter((s) => rows[s] && rows[s].sharedPct > max);
    if (over.length) { console.error('Above ' + max + '%: ' + over.join(', ')); process.exit(1); }
  }
}
