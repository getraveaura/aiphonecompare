import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { vendorProfiles } from '../src/lib/vendor-profiles.mjs';

const vendors = JSON.parse(readFileSync(new URL('../src/data/vendors.json', import.meta.url), 'utf8'));
const slugs = new Set(vendors.map((v) => v.slug));

test('each top-10 vendor profile has its own summary, plans, 3 FAQs, 3 questions and 3 related links', () => {
  assert.equal(Object.keys(vendorProfiles).length, 10);
  for (const [slug, p] of Object.entries(vendorProfiles)) {
    assert.ok(slugs.has(slug), slug);
    assert.equal(p.summary.length, 2, slug);
    assert.ok(p.plans.source.startsWith('https://'), slug);
    assert.ok(p.plans.rows.every((row) => row.length === p.plans.head.length), slug);
    assert.equal(p.faqs.length, 3, slug);
    assert.equal(p.questions.length, 3, slug);
    assert.equal(p.related.length, 3, slug);
    assert.ok(p.alternatives.every((alt) => slugs.has(alt.slug) && alt.slug !== slug), slug);
    const text = JSON.stringify(p);
    assert.doesNotMatch(text, /No free trial is verified|Prices change; confirm/, slug);
  }
});

test('profile pages drop the shared template blocks but keep the shared parts that tests rely on', () => {
  const page = readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
  assert.match(page, /profile \? profile\.faqs : vendorFaqs/);
  assert.match(page, /<VendorProfile vendor=\{v\}/);
});
