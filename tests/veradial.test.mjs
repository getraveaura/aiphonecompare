import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceView } from '../src/lib/plans.mjs';
import { getAlternatives, getBudgets } from '../src/lib/alternatives.mjs';
import {
  VERADIAL_ANSWERS,
  VERADIAL_BILL_CARDS,
  VERADIAL_BILL_TABLE,
  VERADIAL_DESCRIPTION,
  VERADIAL_FAQS,
  VERADIAL_LEAD,
  VERADIAL_SLUG,
  VERADIAL_SOURCES,
  VERADIAL_TITLE,
  veradialBill,
} from '../src/lib/veradial.mjs';

const words = (text) => text.trim().split(/\s+/).length;
const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const bill = fs.readFileSync(new URL('../src/components/VeradialBill.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === VERADIAL_SLUG);

test('VeraDial is a vendor with the prices read on veradial.com on 30 December 2026', () => {
  assert.ok(vendor);
  assert.equal(vendor.name, 'VeraDial');
  assert.equal(vendor.website, 'https://veradial.com');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-30');
  assert.equal(vendor.price_check.result, 'confirmed');
  assert.match(vendor.starting_price, /\$19\.99\/mo/);
  assert.match(vendor.starting_price, /\$29\.99\/mo/);
  assert.match(vendor.starting_price, /\$59\.99\/mo/);
  assert.match(vendor.billing_model, /per answered call/);
  assert.match(vendor.hipaa_baa, /Not verified/);
  assert.deepEqual(vendor.industries, []);
  assert.ok(vendor.sources.every((href) => href.startsWith('https://veradial.com')));
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.deepEqual(view.plans.map((plan) => plan.price), ['$19.99/mo', '$29.99/mo', '$59.99/mo']);
});

test('VeraDial AI answering is modeled per call, not per minute', () => {
  assert.equal(veradialBill(50).label, '$19.99');
  assert.equal(veradialBill(150).label, '$19.99');
  assert.equal(veradialBill(200).plan, 'Vera Lite');
  assert.equal(veradialBill(201).plan, 'Vera Plus');
  assert.equal(veradialBill(300).label, '$29.99');
  assert.equal(veradialBill(400).plan, 'Vera Plus');
  assert.equal(veradialBill(401).plan, 'Vera Business');
  assert.equal(veradialBill(401).label, '$59.99');
  assert.equal(VERADIAL_BILL_CARDS[0].bill, '$19.99');
  assert.equal(VERADIAL_BILL_CARDS[1].bill, '$19.99');
  assert.equal(VERADIAL_BILL_CARDS[2].bill, '$29.99');
  assert.equal(VERADIAL_BILL_TABLE[2].plus, '$29.99');
});

test('the VeraDial page keeps the vendor template and the sourced answers', () => {
  assert.match(page, /VERADIAL_TITLE/);
  assert.match(page, /<VeradialBill/);
  assert.match(page, /data-quick-verdict/);
  assert.ok((VERADIAL_TITLE + ' | aiphonecompare').length <= 60);
  assert.ok(VERADIAL_DESCRIPTION.length <= 155, VERADIAL_DESCRIPTION.length);
  assert.equal(VERADIAL_FAQS.length, 8);
  const leadWords = words(VERADIAL_LEAD.join(' '));
  assert.ok(leadWords >= 40 && leadWords <= 60, leadWords);
  for (const item of VERADIAL_FAQS) {
    const count = words(item.a);
    assert.ok(count >= 40 && count <= 60, `${item.q} ${count}`);
  }
  assert.equal(VERADIAL_FAQS[0].a, VERADIAL_ANSWERS.cost);
  assert.equal(VERADIAL_FAQS[4].a, VERADIAL_ANSWERS.bills);
  const copy = fs.readFileSync(new URL('../src/lib/veradial.mjs', import.meta.url), 'utf8');
  assert.match(copy, /\$19\.99/);
  assert.match(copy, /\$29\.99/);
  assert.match(copy, /per call, not per minute/);
  assert.match(bill, /our calculation/i);
  assert.match(bill, /veradial\.com\/pricing/);
  assert.match(bill, /checked December 30, 2026/);
  assert.match(bill, /\/vendors\/skipcalls\//);
  assert.equal(VERADIAL_SOURCES.pricing, 'https://veradial.com/pricing');
});

test('existing budget page titles stay frozen after VeraDial is listed', () => {
  const budgets = Object.fromEntries(getBudgets().map((page) => [page.path, page]));
  assert.equal(budgets['/best/under-50/'].title, 'Cheapest AI answering service under $50');
  assert.equal(budgets['/best/under-100/'].title, 'AI receptionists under $100/mo: 22 with published prices (2026)');
  assert.equal(budgets['/best/under-200/'].title, 'AI receptionists under $200/mo: 28 with published prices (2026)');
  assert.ok(budgets['/best/under-50/'].listed.some((row) => row.vendor.slug === 'veradial'));
  const alternatives = Object.fromEntries(getAlternatives().map((page) => [page.path, page]));
  assert.equal(alternatives['/alternatives/smith-ai/'].title, 'Smith.ai alternatives: 47 AI receptionists compared (2026)');
  assert.equal(alternatives['/alternatives/rosie/'].title, 'Rosie alternatives: 37 AI receptionists compared (2026)');
  assert.equal(alternatives['/alternatives/my-ai-front-desk/'].title, 'My AI Front Desk alternatives: 30 AI receptionists compared (2026)');
});
