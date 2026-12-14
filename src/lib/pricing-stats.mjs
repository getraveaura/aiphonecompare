// Evergreen pricing statistics. Every figure is counted at build time from
// vendors.json, price-plans.json, and the same cheapest-plan engine as /cost/.
// Nothing here estimates a price a company does not publish.
import { countedPrices, latestVerifiedDate, citeText } from './quotable.mjs';
import { latestChecked, money, publishedOnOwnSite } from './starting-price.mjs';
import { cheapestVolumes } from './cheapest-volume.mjs';
import { formatDate } from './stories.mjs';
import vendors from '../data/vendors.json' with { type: 'json' };
import models from '../data/cost-models.json' with { type: 'json' };

export const STATS_PATH = '/reports/ai-receptionist-pricing-statistics/';
export const STATS_TITLE = 'AI receptionist pricing statistics';
export const STATS_URL = `https://aiphonecompare.com${STATS_PATH}`;

function share(count, total) {
  if (!total) return { count: 0, total: 0, percent: 0, label: '0 of 0' };
  const percent = Math.round((count / total) * 100);
  return { count, total, percent, label: `${count} of ${total} (${percent}%)` };
}

function hasTrial(vendor) {
  const text = String(vendor.free_trial || '').trim();
  if (!text || /^no\b/i.test(text)) return false;
  return /free|trial|\b\d+\s*days?\b/i.test(text);
}

function hasHandoff(vendor) {
  return Boolean(String(vendor.human_handoff || '').trim());
}

// "Says they sign a BAA" is a sentence on the vendor record, not a guess from
// a HIPAA badge. A record that says the page does not state a BAA does not count.
function saysSignedBaa(vendor) {
  const text = String(vendor.hipaa_baa || '');
  if (!text.trim()) return false;
  if (/do not say|does not say|not stated|is not stated|not say|ask [\w .]+ in writing/i.test(text)) return false;
  return /\bBAA\b|business associate/i.test(text);
}

// One bucket per vendor, first match wins, using the billing_model text.
function billingBucket(vendor) {
  const model = String(vendor.billing_model || '');
  const text = `${model} ${vendor.starting_price || ''}`;
  if (!model.trim()) return 'No billing model stated';
  if (/credit/i.test(model)) return 'Credits';
  if (/add-on/i.test(text)) return 'Add-on to another plan';
  if (/\/\s*user\b|per user|per seat|\/\s*seat\b/i.test(model)) return 'Per user or seat';
  if (/\bcalls?\b/i.test(model) && !/minute/i.test(model)) return 'Per call';
  if (/minute/i.test(model)) return 'Per minute';
  if (/flat/i.test(model)) return 'Flat monthly';
  if (/enterprise|custom|quoted|not published/i.test(model)) return 'Custom or not published';
  return 'Other';
}

// A real published price at the quartile, not an average. For a sorted list,
// the index is floor((count - 1) * fraction).
function atFraction(sorted, fraction) {
  if (!sorted.length) return null;
  return sorted[Math.floor((sorted.length - 1) * fraction)];
}

export function buildPricingStats(list = vendors, costModels = models) {
  const tracked = list.length;
  const withDollar = list.filter((vendor) => publishedOnOwnSite(vendor));
  const counted = countedPrices(list);
  const amounts = counted.map((row) => row.status.amount);
  const lowest = counted[0] || null;
  const highest = counted.at(-1) || null;
  const median = amounts.length ? amounts[Math.floor((amounts.length - 1) / 2)] : null;
  const lowQuartile = atFraction(amounts, 0.25);
  const highQuartile = atFraction(amounts, 0.75);
  const buckets = new Map();
  for (const vendor of list) {
    const name = billingBucket(vendor);
    buckets.set(name, (buckets.get(name) || 0) + 1);
  }
  const billing = [...buckets.entries()]
    .map(([name, count]) => ({ name, ...share(count, tracked) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const volumes = cheapestVolumes(costModels).map((volume) => ({
    calls: volume.calls,
    minutes: volume.minutes,
    bill: volume.bill,
    names: volume.ties.map((tie) => `${tie.name} ${tie.plan}`),
    checked: volume.ties[0]?.checkedLabel || '',
    source: volume.ties[0]?.sourceHref || '',
    sourceLabel: volume.ties[0]?.sourceLabel || '',
  }));
  const asOf = latestChecked(list);
  return {
    tracked,
    pricedOnOwnSite: withDollar.length,
    monthlyComparable: counted.length,
    lowest,
    highest,
    median,
    lowQuartile,
    highQuartile,
    trial: share(list.filter(hasTrial).length, tracked),
    handoff: share(list.filter(hasHandoff).length, tracked),
    baa: share(list.filter(saysSignedBaa).length, tracked),
    billing,
    volumes,
    asOf,
    verified: latestVerifiedDate(list, costModels),
  };
}

export function statsCitation(stats = buildPricingStats()) {
  return citeText({ title: STATS_TITLE, url: STATS_URL, date: stats.asOf });
}

export function statsDescription(stats = buildPricingStats()) {
  const median = stats.median != null ? ` Median monthly start ${money(stats.median)}/mo.` : '';
  const date = stats.asOf ? ` As of ${formatDate(stats.asOf)}.` : '';
  const text = `${stats.tracked} AI receptionists tracked. ${stats.pricedOnOwnSite} publish a price on their own site.${median}${date}`;
  return text.length <= 155 ? text : `${stats.tracked} AI receptionists tracked. ${stats.pricedOnOwnSite} publish a price.${median}${date}`;
}

export function statsFaqs(stats = buildPricingStats()) {
  const date = stats.asOf ? ` As of ${formatDate(stats.asOf)}.` : '';
  const low = stats.lowest;
  const high = stats.highest;
  const range = low && high && stats.median != null
    ? `${stats.monthlyComparable} publish a standalone monthly starting price, from ${low.status.display} (${low.vendor.name}) to ${high.status.display} (${high.vendor.name}). The middle price is ${money(stats.median)} a month. The typical band, the 25th to 75th published price in that sorted list, is ${money(stats.lowQuartile)} to ${money(stats.highQuartile)} a month.`
    : 'Not enough standalone monthly prices are published to give a range.';
  const volume = stats.volumes.length
    ? stats.volumes.map((row) => `${row.bill} a month at ${row.calls} calls (${row.names.join(', ')})`).join('; ')
    : '';
  return [
    {
      q: 'How much does an AI receptionist cost per month?',
      a: `${range}${date} A starting price is not the bill once extra calls or minutes are added.`,
    },
    {
      q: 'How many AI receptionists publish a price?',
      a: `This site tracks ${stats.tracked} services. ${stats.pricedOnOwnSite} print a dollar price on their own website. ${stats.monthlyComparable} of those are a standalone monthly plan we can line up with the others. The rest are add-ons, per-seat prices, or prices with no monthly fee.${date}`,
    },
    {
      q: 'What is the cheapest plan at 50, 150 and 300 calls?',
      a: volume
        ? `Among ready-made services with a full public price, the lowest bill for 3-minute calls is ${volume}. A company whose website was unavailable is left out. These are the same picks as the cost page.`
        : 'The cost page does not have a full public price to compare at those call counts.',
    },
    {
      q: 'How many say they sign a HIPAA business associate agreement?',
      a: `${stats.baa.label} of the tracked services have a record that says they sign a BAA. A line that only says HIPAA compliant, or that says a BAA is not stated, is not counted.${date}`,
    },
    {
      q: 'How should I cite these statistics?',
      a: statsCitation(stats),
    },
  ];
}

export function statsKeyFacts(stats = buildPricingStats()) {
  const date = stats.asOf ? formatDate(stats.asOf) : 'the latest check date';
  const lines = [
    `As of ${date}, aiphonecompare tracks ${stats.tracked} AI receptionists and answering services.`,
    `${stats.pricedOnOwnSite} publish a dollar price on their own website. ${stats.monthlyComparable} of those are a standalone monthly starting price.`,
  ];
  if (stats.lowest && stats.highest && stats.median != null) {
    lines.push(`Published monthly starting prices run from ${stats.lowest.status.display} (${stats.lowest.vendor.name}) to ${stats.highest.status.display} (${stats.highest.vendor.name}). The middle price is ${money(stats.median)}/mo. The 25th to 75th prices in that sorted list are ${money(stats.lowQuartile)}/mo to ${money(stats.highQuartile)}/mo.`);
  }
  lines.push(`${stats.trial.label} mention a free trial, free calls, or a free period.`);
  lines.push(`${stats.handoff.label} say they can hand the caller to a person.`);
  lines.push(`${stats.baa.label} say they sign a HIPAA business associate agreement.`);
  if (stats.volumes.length) {
    lines.push(`Lowest ready-made bill at 3-minute calls: ${stats.volumes.map((row) => `${row.bill}/mo at ${row.calls} calls (${row.names.join(', ')})`).join('; ')}.`);
  }
  lines.push(`Source: ${STATS_URL}`);
  return lines;
}
