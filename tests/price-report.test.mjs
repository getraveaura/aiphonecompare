import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import log from '../src/data/price-changes.json' with { type: 'json' };
import { countedPrices, lowerMedian } from '../src/lib/quotable.mjs';
import { latestChecked, money } from '../src/lib/starting-price.mjs';
import { firstSentence } from '../src/lib/schema.mjs';
import {
  REPORT_MONTH,
  REPORT_PATH,
  REPORT_TITLE,
  buildPriceReport,
  cheapestCounted,
  reportAnswer,
  reportDescription,
  reportDollars,
  reportFaqs,
  reportMethodology,
} from '../src/lib/price-report.mjs';

const dollars = (text) => text.match(/\$\d[\d,]*(?:\.\d{2})?/g) || [];
const report = buildPriceReport();
const counted = countedPrices(vendors, plans);
const november = log.changes.filter((change) => String(change.observed || '').startsWith(REPORT_MONTH));

test('headline counts come from the directory, the counted prices, and the November log', () => {
  assert.equal(report.tracked, vendors.length);
  assert.equal(report.counted, counted.length);
  assert.equal(report.median, lowerMedian(counted.map((row) => row.status.amount)));
  assert.equal(report.lowest.vendor.slug, counted[0].vendor.slug);
  assert.equal(report.highest.vendor.slug, counted.at(-1).vendor.slug);
  assert.equal(report.lowest.status.display, counted[0].status.display);
  assert.equal(report.highest.status.display, counted.at(-1).status.display);
  assert.equal(report.changeCount, november.length);
  assert.deepEqual(report.changes.map((change) => change.id), [...november].sort((a, b) => String(b.observed).localeCompare(String(a.observed)) || a.vendorSlug.localeCompare(b.vendorSlug)).map((change) => change.id));
  assert.equal(report.asOf, latestChecked(vendors));
  assert.ok(counted.map((row) => row.status.amount).includes(report.median));
});

test('the cheapest list is the lowest counted starting prices, including a tie at the cutoff', () => {
  const rows = cheapestCounted(counted, 5);
  assert.deepEqual(report.cheapest.map((row) => row.vendor.slug), rows.map((row) => row.vendor.slug));
  assert.ok(rows.length >= Math.min(5, counted.length));
  assert.ok(rows.every((row, index) => index === 0 || row.status.amount >= rows[index - 1].status.amount));
  if (counted.length > rows.length) assert.ok(counted[rows.length].status.amount > rows.at(-1).status.amount);
  for (const row of rows) {
    assert.equal(row.status.counted, true);
    assert.ok(row.vendor.starting_price.includes(money(row.status.amount)), row.vendor.slug);
  }
});

test('November change headlines are the first sentence of the logged summary', () => {
  for (const change of report.changes) {
    const source = log.changes.find((item) => item.id === change.id);
    assert.equal(change.headline, firstSentence(source.summary));
    assert.equal(change.name, vendors.find((vendor) => vendor.slug === change.vendorSlug).name);
    assert.ok(change.observed.startsWith(REPORT_MONTH));
  }
});

test('report copy uses only counted prices and dollars already in the November log', () => {
  const allowed = reportDollars(report);
  const copy = [
    reportAnswer(report),
    reportDescription(report),
    reportMethodology(report).join(' '),
    reportFaqs(report).map((item) => `${item.q} ${item.a}`).join(' '),
    report.cheapest.map((row) => `${row.status.display} ${row.vendor.starting_price}`).join(' '),
  ].join(' ');
  for (const amount of dollars(copy)) assert.ok(allowed.includes(amount), amount);
  assert.match(reportAnswer(report), /^As of \d{1,2} \w+ 20\d\d, /);
  assert.ok(reportFaqs(report).length >= 3 && reportFaqs(report).length <= 5);
  assert.ok(reportDescription(report).length <= 155, reportDescription(report).length);
  assert.ok((REPORT_TITLE + ' | aiphonecompare').length <= 60);
  const home = fs.readFileSync('src/pages/index.astro', 'utf8');
  const homeTitle = home.match(/<Base title="([^"]+)"/)[1];
  assert.ok((homeTitle + ' | aiphonecompare').length <= 60, homeTitle);
  assert.ok(('Missed-call cost, from real stories | aiphonecompare').length <= 60);
});

test('the report page is linked from the homepage, the price-change log, llms.txt, and the sitemap check', () => {
  const home = fs.readFileSync('src/pages/index.astro', 'utf8');
  const logPage = fs.readFileSync('src/pages/price-changes/index.astro', 'utf8');
  const postbuild = fs.readFileSync('postbuild.mjs', 'utf8');
  const page = fs.readFileSync('src/pages/reports/ai-receptionist-pricing-november-2026.astro', 'utf8');
  assert.match(home, /REPORT_PATH/);
  assert.ok(logPage.includes(REPORT_PATH));
  assert.ok(postbuild.includes(REPORT_PATH));
  assert.match(page, /'@type': 'Dataset'/);
  assert.match(page, /'@type': 'FAQPage'/);
  assert.match(page, /How to cite this/);
  assert.match(page, /Last updated/);
});
