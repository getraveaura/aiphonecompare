import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceView } from '../src/lib/plans.mjs';
import {
  AI_RECEPTIONIST_ANSWERS,
  AI_RECEPTIONIST_BILLING,
  AI_RECEPTIONIST_BILLS,
  AI_RECEPTIONIST_FAQS,
  AI_RECEPTIONIST_H1,
  AI_RECEPTIONIST_LEAD,
  AI_RECEPTIONIST_SLUG,
  AI_RECEPTIONIST_TITLE,
} from '../src/lib/ai-receptionist.mjs';

const words = (text) => text.trim().split(/\s+/).length;
const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const details = fs.readFileSync(new URL('../src/components/AiReceptionistDetails.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === AI_RECEPTIONIST_SLUG);

test('AI-Receptionist.com stays on the existing slug with the frozen title and the December 28 prices', () => {
  assert.ok(vendor);
  assert.equal(vendor.name, 'AI Receptionist');
  assert.equal(vendor.website, 'https://ai-receptionist.com');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-28');
  assert.equal(vendor.price_check.result, 'confirmed');
  assert.match(vendor.starting_price, /\$14\/mo/);
  assert.match(vendor.starting_price, /\$39\/mo/);
  assert.match(vendor.starting_price, /\$99\/mo/);
  assert.match(vendor.starting_price, /\$199\/mo/);
  assert.match(vendor.starting_price, /\$0\.25\/min/);
  assert.equal(vendor.hipaa_baa, '');
  assert.ok(vendor.sources.includes('https://ai-receptionist.com/pricing'));
  assert.equal(AI_RECEPTIONIST_TITLE, 'AI Receptionist pricing & review (2026)');
  assert.equal(AI_RECEPTIONIST_H1, 'AI-Receptionist.com');
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.deepEqual(view.plans.map((plan) => plan.price), ['$14/mo', '$39/mo', '$99/mo', '$199/mo']);
});

test('the vendor page keeps the shared template, frozen title, and sourced answers', () => {
  assert.match(page, /<PlainIntro\b/);
  assert.match(page, /<PricePlans\b/);
  assert.match(page, /<Faq items=\{faqs\}/);
  assert.match(page, /AI_RECEPTIONIST_TITLE/);
  assert.match(page, /isAiCom \? AI_RECEPTIONIST_TITLE/);
  assert.equal(AI_RECEPTIONIST_FAQS.length, 8);
  const leadWords = words(AI_RECEPTIONIST_LEAD.join(' '));
  assert.ok(leadWords >= 40 && leadWords <= 60, leadWords);
  for (const item of AI_RECEPTIONIST_FAQS) {
    const count = words(item.a);
    assert.ok(count >= 40 && count <= 60, `${item.q} ${count}`);
  }
  assert.equal(AI_RECEPTIONIST_FAQS[0].a, AI_RECEPTIONIST_ANSWERS.cost);
  assert.equal(AI_RECEPTIONIST_FAQS[1].a, AI_RECEPTIONIST_ANSWERS.minutes);
  assert.deepEqual(AI_RECEPTIONIST_BILLS.map((row) => row.bill), ['$32.75', '$101.50', '$199.00']);
  assert.match(details, /our calculation/);
  assert.match(details, /\/vendors\/goodcall\//);
  assert.match(details, /row\.href/);
  assert.equal(AI_RECEPTIONIST_BILLING.find((row) => row.name === 'echowin').href, 'https://echo.win/pricing');
  assert.doesNotMatch(page + details, /\/vendors\/echowin\//);
  assert.doesNotMatch(details, /best|#1|cheapest ever/i);
  assert.equal(AI_RECEPTIONIST_BILLING.length, 3);
});
