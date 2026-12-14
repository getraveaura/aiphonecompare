import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { firstSentence } from '../src/lib/schema.mjs';
import { formatDate } from '../src/lib/stories.mjs';
import {
  priceChangeHeadline, summaryRest, mondayOf, sundayOf, weekRangeLabel, changesByWeek,
} from '../src/lib/price-changes.mjs';
import { renderPriceFeed } from '../src/lib/feed.mjs';
import { MERGED_CHANGES, changePath } from '../src/lib/price-changes.mjs';

test('merged price-change notes point at their vendor page and keep a forwarding stub', () => {
  assert.equal(MERGED_CHANGES.size, 15);
  const log = JSON.parse(fs.readFileSync('src/data/price-changes.json', 'utf8'));
  for (const id of MERGED_CHANGES) {
    const change = log.changes.find((c) => c.id === id);
    assert.ok(change, id);
    assert.equal(changePath(change), `/vendors/${change.vendorSlug}/#${id}`);
  }
  const other = log.changes.find((c) => !MERGED_CHANGES.has(c.id));
  assert.equal(changePath(other), `/price-changes/${other.id}/`);
});

const log = JSON.parse(fs.readFileSync('src/data/price-changes.json', 'utf8'));

test('headlines are the first sentence of each logged summary, nothing added', () => {
  assert.equal(log.changes.length, 20);
  for (const change of log.changes) {
    const headline = priceChangeHeadline(change);
    assert.equal(headline, firstSentence(change.summary));
    assert.ok(change.summary.startsWith(headline));
    const rest = summaryRest(change.summary);
    if (rest) assert.equal(`${headline} ${rest}`, change.summary);
  }
});

test('logged changes are grouped by week, with the first four in 9–15 November 2026', () => {
  assert.equal(mondayOf('2026-11-09'), '2026-11-09');
  assert.equal(mondayOf('2026-11-14'), '2026-11-09');
  assert.equal(mondayOf('2026-11-15'), '2026-11-09');
  assert.equal(mondayOf('2026-11-16'), '2026-11-16');
  assert.equal(sundayOf('2026-11-09'), '2026-11-15');
  assert.equal(weekRangeLabel('2026-11-09', formatDate), '9–15 November 2026');
  const weeks = changesByWeek(log, { todayIso: '2026-11-14' });
  assert.equal(weeks.length, 5);
  assert.equal(weeks[0].monday, '2026-12-14');
  assert.deepEqual(weeks[0].changes.map((c) => c.id), ['turnkey-dispatch-solo-plans-dec-2026']);
  assert.equal(weeks[1].monday, '2026-12-07');
  assert.equal(weeks[1].isThisWeek, false);
assert.deepEqual(weeks[1].changes.map((c) => c.id), ['oncrew-business-2500-minutes', 'justcall-monthly-39']);
  assert.equal(weeks[2].monday, '2026-11-30');
  assert.equal(weeks[2].isThisWeek, false);
  assert.deepEqual(weeks[2].changes.map((c) => c.id), [
    'smith-ai-basic-plan-50',
    'upfirst-extra-call-rate',
    'callpad-starting-price-150',
    'callflo-app-subscription-dec-2026',
    'ruby-call-bundles-dec-2026',
    'callpad-starting-price-200',
    'rondah-ai-single-location-price',
    'oncrew-pro-1000-minutes',
    'bland-ai-healthcare-faq-range-removed',
  ]);
  assert.equal(weeks[3].monday, '2026-11-16');
  assert.equal(weeks[3].isThisWeek, false);
  assert.deepEqual(weeks[3].changes.map((c) => c.id), [
    'smith-ai-pro-monthly-totals-printed',
    'oncrew-business-plan-name',
    'jobber-ai-receptionist-addon-99',
    'oncrew-minutes-and-overage-rates',
  ]);
  assert.equal(weeks[4].monday, '2026-11-09');
  assert.equal(weeks[4].isThisWeek, true);
  assert.deepEqual(weeks[4].changes.map((c) => c.id), [
    'abby-connect-ai-plans-merged',
    'viva-ai-unlimited-plan-added',
    'oncrew-per-call-to-per-minute',
    'agentzap-per-call-to-per-minute',
  ]);
  const later = changesByWeek(log, { todayIso: '2026-11-16' });
  assert.equal(later[1].monday, '2026-12-07');
  assert.equal(later[1].isThisWeek, false);
  assert.equal(later[2].monday, '2026-11-30');
  assert.equal(later[2].isThisWeek, false);
  assert.equal(later[3].monday, '2026-11-16');
  assert.equal(later[3].isThisWeek, true);
  assert.equal(later[4].isThisWeek, false);
});

function escXml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&apos;',
    '"': '&quot;',
  }[char]));
}

test('the price-change RSS feed lists each logged change with its summary', () => {
  const xml = renderPriceFeed({
    changes: log,
    site: 'https://aiphonecompare.com',
    updated: '2026-11-14',
  });
  assert.match(xml, /<title>aiphonecompare price changes<\/title>/);
  assert.match(xml, /<link>https:\/\/aiphonecompare\.com\/price-changes\/<\/link>/);
  for (const change of log.changes) {
    assert.ok(xml.includes(`<link>https://aiphonecompare.com${changePath(change)}</link>`));
    assert.ok(xml.includes(`<title>${escXml(priceChangeHeadline(change))}</title>`));
    assert.ok(xml.includes(escXml(change.summary.slice(0, 40))));
  }
});

test('the log page, homepage and footer point to the weekly log and its feed', () => {
  const page = fs.readFileSync('src/pages/price-changes/index.astro', 'utf8');
  const home = fs.readFileSync('src/pages/index.astro', 'utf8');
  const layout = fs.readFileSync('src/layouts/Base.astro', 'utf8');
  assert.match(page, /\/price-changes\/feed\.xml/);
  assert.match(page, /priceChangeHeadline/);
  assert.match(page, /change\.sources/);
  assert.match(home, /\/price-changes\//);
  assert.match(home, /\/price-changes\/feed\.xml/);
  assert.match(layout, /href="\/price-changes\/"/);
  assert.match(layout, /href="\/price-changes\/feed\.xml"/);
});
