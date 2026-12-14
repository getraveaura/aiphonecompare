import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import { countedPrices } from '../src/lib/quotable.mjs';
import { money, publishedOnOwnSite } from '../src/lib/starting-price.mjs';
import {
  STATS_PATH,
  STATS_TITLE,
  buildPricingStats,
  statsDescription,
  statsFaqs,
  statsKeyFacts,
} from '../src/lib/pricing-stats.mjs';

const BRAND = ' | aiphonecompare';

test('pricing statistics are counted from the vendor file', () => {
  const stats = buildPricingStats();
  assert.equal(stats.tracked, vendors.length);
  assert.equal(stats.pricedOnOwnSite, vendors.filter((vendor) => publishedOnOwnSite(vendor)).length);
  assert.equal(stats.monthlyComparable, countedPrices().length);
  assert.equal(stats.median, countedPrices()[Math.floor((countedPrices().length - 1) / 2)].status.amount);
  assert.ok(stats.lowest.status.amount <= stats.lowQuartile);
  assert.ok(stats.lowQuartile <= stats.median);
  assert.ok(stats.median <= stats.highQuartile);
  assert.ok(stats.highQuartile <= stats.highest.status.amount);
  assert.equal(stats.billing.reduce((sum, row) => sum + row.count, 0), stats.tracked);
  assert.deepEqual(stats.volumes.map((row) => row.calls), [50, 150, 300]);
  assert.ok(stats.volumes.every((row) => row.bill && row.names.length));
  assert.ok(!JSON.stringify(stats.volumes).includes('pickupbell'));
  const description = statsDescription(stats);
  assert.ok(description.length <= 155, description.length + ' ' + description);
  assert.ok((STATS_TITLE + BRAND).length <= 60);
  const faqs = statsFaqs(stats);
  assert.ok(faqs.length >= 3 && faqs.length <= 5);
  assert.equal(faqs[0].q, 'How much does an AI receptionist cost per month?');
  assert.match(faqs[0].a, new RegExp(money(stats.median).replace('$', '\\$')));
  const facts = statsKeyFacts(stats).join(' ');
  assert.match(facts, new RegExp(String(stats.tracked)));
  assert.match(facts, /https:\/\/aiphonecompare\.com\/reports\/ai-receptionist-pricing-statistics\//);
  for (const file of ['src/pages/cost.astro', 'src/pages/data.astro', 'src/pages/index.astro', 'src/layouts/Base.astro']) {
    assert.match(fs.readFileSync(file, 'utf8'), /ai-receptionist-pricing-statistics/, file);
  }
  assert.match(fs.readFileSync('postbuild.mjs', 'utf8'), /STATS_PATH/);
  assert.match(fs.readFileSync('postbuild.mjs', 'utf8'), /Key facts/);
});
