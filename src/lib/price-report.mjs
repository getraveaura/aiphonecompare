// November 2026 price report. Every figure is counted from the directory,
// the starting-price rule, and the price-change log. A missing figure is
// left out. Nothing here estimates a price a company does not publish.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { countedPrices, lowerMedian, citeText } from './quotable.mjs';
import { latestChecked, money } from './starting-price.mjs';
import { formatDate } from './stories.mjs';
import { firstSentence } from './schema.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, 'src/data', file), 'utf8'));

export const REPORT_MONTH = '2026-11';
export const REPORT_PATH = '/reports/ai-receptionist-pricing-november-2026/';
export const REPORT_TITLE = 'AI receptionist prices, November 2026';
export const REPORT_URL = `https://aiphonecompare.com${REPORT_PATH}`;

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function loadDefaults() {
  return {
    vendors: read('vendors.json'),
    plans: read('price-plans.json'),
    log: read('price-changes.json'),
  };
}

// The five lowest counted starting prices, plus any later row tied with the
// last of those five, so a tie is not dropped.
export function cheapestCounted(counted, limit = 5) {
  if (!counted.length) return [];
  const index = Math.min(limit, counted.length) - 1;
  const floor = counted[index].status.amount;
  return counted.filter((row) => row.status.amount <= floor);
}

export function buildPriceReport({ vendors, plans, log, month = REPORT_MONTH } = {}) {
  if (!vendors || !plans || !log) {
    const defaults = loadDefaults();
    vendors = vendors || defaults.vendors;
    plans = plans || defaults.plans;
    log = log || defaults.log;
  }
  const counted = countedPrices(vendors, plans);
  const amounts = counted.map((row) => row.status.amount);
  const names = Object.fromEntries(vendors.map((vendor) => [vendor.slug, vendor.name]));
  const changes = (log.changes || [])
    .filter((change) => String(change.observed || '').startsWith(month))
    .map((change) => ({
      id: change.id,
      vendorSlug: change.vendorSlug,
      name: names[change.vendorSlug] || change.vendorSlug,
      observed: change.observed,
      summary: change.summary,
      headline: firstSentence(change.summary),
    }))
    .sort((a, b) => String(b.observed).localeCompare(String(a.observed)) || a.vendorSlug.localeCompare(b.vendorSlug));
  const checked = vendors.map((vendor) => vendor.last_checked).filter(Boolean).sort();
  const lowest = counted[0] || null;
  const highest = counted.at(-1) || null;
  const median = lowerMedian(amounts);
  return {
    month,
    monthLabel: 'November 2026',
    tracked: vendors.length,
    counted: counted.length,
    lowest,
    highest,
    median,
    cheapest: cheapestCounted(counted),
    changes,
    changeCount: changes.length,
    asOf: latestChecked(vendors),
    checkedFrom: checked[0] || '',
    checkedTo: checked.at(-1) || '',
    roundupPath: '/price-changes/november-2026/',
  };
}

export function reportAnswer(report = buildPriceReport()) {
  const date = formatDate(report.asOf);
  const sentences = [];
  if (date) sentences.push(`As of ${date}, aiphonecompare tracks **${report.tracked}** AI receptionists and answering services.`);
  else sentences.push(`aiphonecompare tracks **${report.tracked}** AI receptionists and answering services.`);
  if (report.lowest && report.highest && report.median != null && report.counted) {
    sentences.push(`**${report.counted}** publish a standalone monthly starting price on their own website, from **${report.lowest.status.display}** (${report.lowest.vendor.name}) to **${report.highest.status.display}** (${report.highest.vendor.name}).`);
    sentences.push(`The middle starting price is **${money(report.median)}/mo**.`);
  }
  sentences.push(`**${report.changeCount}** logged price ${plural(report.changeCount, 'change').replace(/^\d+ /, '')} in ${report.monthLabel}.`);
  return sentences.join(' ');
}

export function reportDescription(report = buildPriceReport()) {
  const range = report.lowest && report.highest && report.median != null
    ? ` Median start ${money(report.median)}/mo, from ${report.lowest.status.display} to ${report.highest.status.display}.`
    : '';
  return `${report.tracked} AI receptionists tracked.${range} ${report.changeCount} price ${report.changeCount === 1 ? 'change' : 'changes'} in November 2026.`;
}

export function reportFaqs(report = buildPriceReport()) {
  const date = formatDate(report.asOf);
  const asOf = date ? ` As of ${date}.` : '';
  const items = [
    {
      q: 'How many AI receptionists does aiphonecompare track?',
      a: `The directory lists ${report.tracked} AI receptionists and answering services.${asOf}`,
    },
  ];
  if (report.lowest && report.highest && report.median != null) {
    items.push({
      q: 'What is the starting price range and the median?',
      a: `${report.counted} services publish a standalone monthly starting price on their own website, from ${report.lowest.status.display} (${report.lowest.vendor.name}) to ${report.highest.status.display} (${report.highest.vendor.name}). The middle starting price is ${money(report.median)} a month.${asOf}`,
    });
  }
  items.push({
    q: 'How many prices changed in November 2026?',
    a: report.changeCount
      ? `${report.changeCount} price ${plural(report.changeCount, 'change').replace(/^\d+ /, '')} ${report.changeCount === 1 ? 'is' : 'are'} logged with an observed date in November 2026. The list matches the November price-changes roundup.`
      : 'No price change with an observed date in November 2026 is logged.',
  });
  if (report.cheapest[0]) {
    const top = report.cheapest[0];
    items.push({
      q: 'What is the cheapest published starting price?',
      a: `${top.vendor.name} has the lowest counted starting price, ${top.status.display}, checked ${formatDate(top.vendor.last_checked)}.`,
    });
  }
  items.push({
    q: 'How should I cite this report?',
    a: citeText({ title: REPORT_TITLE, url: REPORT_URL, date: report.asOf }),
  });
  return items;
}

export function reportMethodology(report = buildPriceReport()) {
  const from = report.checkedFrom ? formatDate(report.checkedFrom) : '';
  const to = report.checkedTo ? formatDate(report.checkedTo) : '';
  const span = from && to ? (from === to ? from : `${from} to ${to}`) : '';
  return [
    `We count every service in the public directory. That count is ${report.tracked}.`,
    'The price range and the median use only a standalone monthly plan whose price we read on the company’s own website. Add-ons, per-seat prices, and prices seen only on another website are left out. The median is a real published price: when the count is even, it is the lower of the two middle prices, not an average.',
    span
      ? `Each starting price keeps the date we checked it. Those dates run from ${span}. The “as of” date on this page is the newest of them.`
      : 'Each starting price keeps the date we checked it.',
    `A November price change is a log entry whose observed date falls in November 2026. This page lists the same ${report.changeCount} ${report.changeCount === 1 ? 'entry' : 'entries'} as the November roundup. It is not a ranking, and a company cannot pay to be left out or moved.`,
    'If a company does not publish a number, this page does not estimate one.',
  ];
}

export function reportCitation(report = buildPriceReport()) {
  return citeText({ title: REPORT_TITLE, url: REPORT_URL, date: report.asOf });
}

// Dollars the report is allowed to print: counted displays, the median, and
// amounts already written in a November change summary.
export function reportDollars(report = buildPriceReport()) {
  const out = [];
  if (report.lowest) out.push(report.lowest.status.display, money(report.lowest.status.amount), report.lowest.vendor.starting_price);
  if (report.highest) out.push(report.highest.status.display, money(report.highest.status.amount), report.highest.vendor.starting_price);
  for (const row of report.cheapest) out.push(row.status.display, money(row.status.amount), row.vendor.starting_price);
  if (report.median != null) out.push(money(report.median), `${money(report.median)}/mo`);
  for (const change of report.changes) out.push(change.summary);
  return out.join(' ');
}
