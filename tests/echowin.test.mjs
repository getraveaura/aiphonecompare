import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceView } from '../src/lib/plans.mjs';
import { getBudgets } from '../src/lib/alternatives.mjs';
import {
  ECHOWIN_ANSWERS,
  ECHOWIN_BILL_CARDS,
  ECHOWIN_BILL_TABLE,
  ECHOWIN_DESCRIPTION,
  ECHOWIN_FAQS,
  ECHOWIN_LEAD,
  ECHOWIN_SLUG,
  ECHOWIN_SOURCES,
  ECHOWIN_TITLE,
} from '../src/lib/echowin.mjs';

const words = (text) => text.trim().split(/\s+/).length;
const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const bill = fs.readFileSync(new URL('../src/components/EchowinBill.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === ECHOWIN_SLUG);

test('echowin is a vendor with the prices read on echo.win on 28 December 2026', () => {
  assert.ok(vendor);
  assert.equal(vendor.name, 'echowin');
  assert.equal(vendor.website, 'https://echo.win');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-28');
  assert.equal(vendor.price_check.result, 'confirmed');
  assert.match(vendor.starting_price, /\$45\/mo/);
  assert.match(vendor.starting_price, /\$80\/mo/);
  assert.match(vendor.starting_price, /\$150\/mo/);
  assert.match(vendor.starting_price, /\$350\/mo/);
  assert.match(vendor.starting_price, /\$0\.20 a started minute/);
  assert.doesNotMatch(vendor.starting_price, /\$10/);
  assert.match(vendor.billing_model, /\$10 a month/);
  assert.match(vendor.hipaa_baa, /Not verified/);
  assert.deepEqual(vendor.industries, []);
  assert.ok(vendor.sources.every((href) => href.startsWith('https://echo.win')));
  assert.ok(!vendor.sources.some((href) => /echowin\.ai|echowin\.com/.test(href)));
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.deepEqual(view.plans.map((plan) => plan.price), ['$45/mo', '$80/mo', '$150/mo', '$350/mo']);
});

test('the echowin page keeps the vendor template and the sourced answers', () => {
  assert.match(page, /ECHOWIN_TITLE/);
  assert.match(page, /<EchowinBill/);
  assert.match(page, /data-quick-verdict/);
  assert.equal((ECHOWIN_TITLE + ' | aiphonecompare').length, 55);
  assert.ok(ECHOWIN_DESCRIPTION.length <= 155, ECHOWIN_DESCRIPTION.length);
  assert.equal(ECHOWIN_FAQS.length, 8);
  const leadWords = words(ECHOWIN_LEAD.join(' '));
  assert.ok(leadWords >= 40 && leadWords <= 60, leadWords);
  for (const item of ECHOWIN_FAQS) {
    const count = words(item.a);
    assert.ok(count >= 40 && count <= 60, `${item.q} ${count}`);
  }
  assert.equal(ECHOWIN_FAQS[0].a, ECHOWIN_ANSWERS.cost);
  assert.equal(ECHOWIN_FAQS[4].a, ECHOWIN_ANSWERS.bills);
  const copy = fs.readFileSync(new URL('../src/lib/echowin.mjs', import.meta.url), 'utf8');
  assert.match(copy, /\$40\.00/);
  assert.match(copy, /\$90\.00/);
  assert.match(copy, /\$154\.00/);
  assert.match(bill, /our calculation/i);
  assert.match(bill, /\/vendors\/goodcall\//);
  assert.match(bill, /\/vendors\/ai-receptionist\//);
  assert.doesNotMatch(page + bill, /echowin\.ai|echowin\.com|echo-janitorial-jobber/);
  assert.equal(ECHOWIN_BILL_CARDS[0].bill, '$40.00');
  assert.equal(ECHOWIN_BILL_TABLE[2].steady, '$154.00');
  assert.equal(ECHOWIN_SOURCES.pricing, 'https://echo.win/pricing');
});

test('existing budget page titles stay frozen after echowin is listed', () => {
  const budgets = Object.fromEntries(getBudgets().map((page) => [page.path, page]));
  assert.equal(budgets['/best/under-50/'].title, 'Cheapest AI answering service under $50');
  assert.equal(budgets['/best/under-100/'].title, 'AI receptionists under $100/mo: 22 with published prices (2026)');
  assert.equal(budgets['/best/under-200/'].title, 'AI receptionists under $200/mo: 28 with published prices (2026)');
  assert.ok(budgets['/best/under-50/'].listed.some((row) => row.vendor.slug === 'echowin'));
});
