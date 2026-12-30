import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceView } from '../src/lib/plans.mjs';
import { getBudgets } from '../src/lib/alternatives.mjs';
import { estimatePlan } from '../src/lib/cost.mjs';
import { orderForIndustry } from '../src/lib/spotlight.mjs';
import {
  VANTAWEB_ANSWERS,
  VANTAWEB_BILL_CARDS,
  VANTAWEB_BILL_TABLE,
  VANTAWEB_DESCRIPTION,
  VANTAWEB_FAQS,
  VANTAWEB_LEAD,
  VANTAWEB_SLUG,
  VANTAWEB_SOURCES,
  VANTAWEB_TITLE,
  billedMinutes,
  vantawebMonthly,
} from '../src/lib/vantaweb.mjs';

const words = (text) => text.trim().split(/\s+/).length;
const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const bill = fs.readFileSync(new URL('../src/components/VantawebBill.astro', import.meta.url), 'utf8');
const autoPage = fs.readFileSync(new URL('../src/pages/industries/auto-repair.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === VANTAWEB_SLUG);

test('VantaWeb is a vendor with the prices read on vantaweb.io on 30 December 2026', () => {
  assert.ok(vendor);
  assert.equal(vendor.name, 'VantaWeb');
  assert.equal(vendor.website, 'https://vantaweb.io');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-30');
  assert.equal(vendor.price_check.result, 'confirmed');
  assert.match(vendor.starting_price, /\$0\.41\/min/);
  assert.match(vendor.starting_price, /\$45\/mo/);
  assert.match(vendor.starting_price, /\$99/);
  assert.match(vendor.billing_model, /rounded up/);
  assert.match(vendor.free_trial, /No free trial/);
  assert.match(vendor.hipaa_baa, /Not verified/);
  assert.deepEqual(vendor.industries, ['auto']);
  assert.ok(vendor.sources[0] === 'https://vantaweb.io/pricing/');
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.equal(view.plans[0].price, '$45/mo');
});

test('VantaWeb monthly bills match started-minute calculator math', () => {
  assert.equal(billedMinutes(150, 3), 450);
  assert.equal(billedMinutes(150, 3.5), 600);
  assert.equal(vantawebMonthly({ calls: 50, minutesEach: 3 }).monthly, 106.5);
  assert.equal(vantawebMonthly({ calls: 150, minutesEach: 3 }).monthly, 229.5);
  assert.equal(vantawebMonthly({ calls: 300, minutesEach: 3 }).monthly, 414);
  const calculator = estimatePlan({
    unit: 'minute',
    publishedMonthly: 45,
    included: 0,
    overage: 0.41,
    setupFee: 99,
    roundUpMinutes: true,
  }, { calls: 150, durationMinutes: 3 });
  assert.equal(calculator.status, 'estimate');
  assert.equal(calculator.scenarioCents, 22950);
  assert.equal(calculator.oneTimeCents, 9900);
  assert.equal(VANTAWEB_BILL_CARDS[1].bill, '$229.50');
  assert.equal(VANTAWEB_BILL_TABLE[1].monthly, '$229.50');
  assert.equal(VANTAWEB_BILL_TABLE[1].withSetup, '$328.50');
});

test('the VantaWeb page keeps the vendor template and the sourced answers', () => {
  assert.match(page, /VANTAWEB_TITLE/);
  assert.match(page, /<VantawebBill/);
  assert.match(page, /data-quick-verdict/);
  assert.ok((VANTAWEB_TITLE + ' | aiphonecompare').length <= 60);
  assert.ok(VANTAWEB_DESCRIPTION.length <= 155, VANTAWEB_DESCRIPTION.length);
  assert.equal(VANTAWEB_FAQS.length, 8);
  const leadWords = words(VANTAWEB_LEAD.join(' '));
  assert.ok(leadWords >= 40 && leadWords <= 60, leadWords);
  for (const item of VANTAWEB_FAQS) {
    const count = words(item.a);
    assert.ok(count >= 40 && count <= 60, `${item.q} ${count}`);
  }
  assert.equal(VANTAWEB_FAQS[0].a, VANTAWEB_ANSWERS.cost);
  assert.equal(VANTAWEB_FAQS[4].a, VANTAWEB_ANSWERS.bills);
  const copy = fs.readFileSync(new URL('../src/lib/vantaweb.mjs', import.meta.url), 'utf8');
  assert.match(copy, /\$106\.50/);
  assert.match(copy, /\$229\.50/);
  assert.match(copy, /\$414\.00/);
  assert.match(bill, /our calculation/i);
  assert.match(bill, /vantaweb\.io\/pricing/);
  assert.match(bill, /checked December 30, 2026/);
  assert.match(bill, /\/vendors\/echowin\//);
  assert.equal(VANTAWEB_SOURCES.pricing, 'https://vantaweb.io/pricing/');
});

test('VantaWeb is listed on auto repair because it has its own auto repair page, and the auto repair title stays frozen', () => {
  const listed = orderForIndustry(vendors, 'auto');
  assert.ok(listed.some((item) => item.slug === 'vantaweb'));
  assert.match(autoPage, /title="AI receptionist for auto repair shops"/);
  const budgets = Object.fromEntries(getBudgets().map((item) => [item.path, item]));
  assert.equal(budgets['/best/under-50/'].title, 'Cheapest AI answering service under $50');
  assert.equal(budgets['/best/under-100/'].title, 'AI receptionists under $100/mo: 22 with published prices (2026)');
  assert.equal(budgets['/best/under-200/'].title, 'AI receptionists under $200/mo: 28 with published prices (2026)');
  assert.ok(budgets['/best/under-50/'].listed.some((row) => row.vendor.slug === 'vantaweb'));
});
