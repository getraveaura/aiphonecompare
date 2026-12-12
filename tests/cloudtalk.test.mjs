import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceView } from '../src/lib/plans.mjs';
import {
  CLOUDTALK_ANSWERS,
  CLOUDTALK_BUNDLES,
  CLOUDTALK_DESCRIPTION,
  CLOUDTALK_FAQS,
  CLOUDTALK_LEAD,
  CLOUDTALK_SLUG,
  CLOUDTALK_TITLE,
} from '../src/lib/cloudtalk.mjs';

const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const bundles = fs.readFileSync(new URL('../src/components/CloudtalkBundles.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === CLOUDTALK_SLUG);

test('CloudTalk AI Receptionist is a vendor with the dollar prices read on 12 December 2026', () => {
  assert.ok(vendor);
  assert.equal(vendor.website, 'https://www.cloudtalk.io/pricing');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-12');
  assert.equal(vendor.price_check.result, 'confirmed');
  for (const price of ['$79/mo', '$99/mo', '$159/mo', '$199/mo', '$239/mo', '$299/mo', '$559/mo', '$699/mo', '$0.50/min', '$0.35/min']) {
    assert.ok(vendor.starting_price.includes(price), price);
  }
  assert.ok(vendor.sources.includes('https://www.cloudtalk.io/pricing'));
  assert.ok(vendor.sources.includes('https://www.cloudtalk.io/ai-receptionist'));
  assert.equal(vendor.hipaa_baa, CLOUDTALK_ANSWERS.baa);
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.deepEqual(view.plans.map((plan) => plan.price), ['Free', '$79/mo', '$159/mo', '$239/mo', '$559/mo']);
});

test('the bundle table matches the sourced prices and the vendor text', () => {
  assert.equal(CLOUDTALK_BUNDLES.length, 5);
  for (const row of CLOUDTALK_BUNDLES.slice(1)) {
    assert.ok(vendor.starting_price.includes(row.annual), row.annual);
    assert.ok(vendor.starting_price.includes(row.monthly), row.monthly);
  }
  assert.match(bundles, /<table class="compare paths">/);
  assert.match(bundles, /December 12, 2026/);
});

test('the page keeps the shared vendor template and carries its own copy', () => {
  assert.match(page, /<PlainIntro\b/);
  assert.match(page, /<PricePlans\b/);
  assert.match(page, /<Faq items=\{faqs\}/);
  assert.match(page, /CLOUDTALK_TITLE/);
  assert.ok((CLOUDTALK_TITLE + ' | aiphonecompare').length <= 60, CLOUDTALK_TITLE.length);
  assert.ok(CLOUDTALK_DESCRIPTION.length <= 155, CLOUDTALK_DESCRIPTION.length);
  assert.match(CLOUDTALK_TITLE, /CloudTalk AI receptionist pricing/);
  assert.equal(CLOUDTALK_FAQS.length, 7);
  assert.equal(CLOUDTALK_LEAD.length, 3);
  assert.equal(CLOUDTALK_FAQS[0].a, CLOUDTALK_ANSWERS.cost);
  for (const item of CLOUDTALK_FAQS) assert.ok(item.a.split(/\s+/).length >= 35, item.q);
  assert.match(CLOUDTALK_ANSWERS.baa, /ask CloudTalk in writing/);
  assert.doesNotMatch(CLOUDTALK_ANSWERS.baa, /signs a HIPAA business associate agreement\./);
});
