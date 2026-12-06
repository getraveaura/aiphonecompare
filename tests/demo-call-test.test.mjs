import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import baseline from '../src/data/price-baseline.json' with { type: 'json' };
import { DEMO_CALL_TEST, DEMO_CALL_TEST_PATH, demoCallTestFor } from '../src/lib/demo-call-test.mjs';

const page = fs.readFileSync('src/pages/demo-call-test.astro', 'utf8');
const phones = [
  '13803336907', '18665459272', '18646190619', '18335644778', '18669448482',
  '17073368462', '13134747939', '14125690026', '12133195075', '17073097039',
  '12132634777', '19295773301', '18138220280', '18882982556',
];

test('the demo-call page names every vendor we called and no demo-line number', () => {
  assert.match(page, /We called the demo lines: here's what happened/);
  assert.match(page, /one call to each public demo line|one call each|One call to each line/i);
  assert.match(page, /Saturday night, 5 December 2026/);
  assert.match(page, /We said so when we were asked/);
  assert.match(page, /href="\/vendors\/"/);
  assert.match(page, /canonical|Base /);
  for (const row of DEMO_CALL_TEST) {
    assert.ok(vendors.some((vendor) => vendor.slug === row.slug), row.slug);
    assert.match(page, new RegExp(`slug: '${row.slug}'`));
    assert.match(page, /id=\{row\.id\}/);
    assert.match(page, new RegExp(`/vendors/\\$\\{call\\.slug\\}/|hrefFor\\(call\\.slug\\)|/vendors/\\$\\{slug\\}/`));
  }
  assert.match(page, /href=\{hrefFor\(call\.slug\)\}/);
  for (const phone of phones) assert.equal(page.includes(phone), false, phone);
  assert.doesNotMatch(page, /\+1[\s.-]*\d{3}/);
});

test('home, the vendor directory, about, and vendor pages link the write-up', () => {
  assert.match(fs.readFileSync('src/pages/index.astro', 'utf8'), new RegExp(DEMO_CALL_TEST_PATH));
  assert.match(fs.readFileSync('src/pages/vendors/index.astro', 'utf8'), new RegExp(DEMO_CALL_TEST_PATH));
  assert.match(fs.readFileSync('src/pages/about.astro', 'utf8'), new RegExp(DEMO_CALL_TEST_PATH));
  const vendor = fs.readFileSync('src/pages/vendors/[slug].astro', 'utf8');
  assert.match(vendor, /demoCallTestFor/);
  assert.match(vendor, /demo-call-test\/#/);
  assert.equal(demoCallTestFor('smith-ai').id, 'smithai');
  assert.equal(demoCallTestFor('not-a-vendor'), null);
});

test("Upfirst's starting price includes the extra-call rate and the 5 December check", () => {
  const upfirst = vendors.find((vendor) => vendor.slug === 'upfirst');
  const base = baseline.vendors.find((vendor) => vendor.slug === 'upfirst');
  const price = 'Starter $24.95/mo billed monthly for 30 calls ($20/mo billed annually), then $1.50 per extra call';
  assert.equal(upfirst.starting_price, price);
  assert.equal(upfirst.last_checked, '2026-12-05');
  assert.equal(upfirst.price_check.date, '2026-12-05');
  assert.match(upfirst.billing_model, /\$1\.50 per extra call/);
  assert.equal(base.starting_price, price);
  assert.equal(base.last_checked, '2026-12-05');
  const plans = JSON.parse(fs.readFileSync('src/data/price-plans.json', 'utf8'));
  assert.equal(plans.vendors.upfirst.basis, price);
  assert.match(plans.vendors.upfirst.plans[0].extra, /\$1\.50 per extra call/);
  const dialzara = vendors.find((vendor) => vendor.slug === 'dialzara');
  assert.equal(dialzara.starting_price, 'From $29/mo for 60 minutes');
});
