// Shareable cost calculator. A missing fee stays missing. After-hours share is
// recorded and never turned into a rate the pricing pages do not print.
import { estimatePlan, formatUsd } from './cost.mjs';
import { isSponsored } from './spotlight.mjs';
import { formatDate } from './stories.mjs';

export const INDUSTRY_OPTIONS = [
  ['all', 'All industries'],
  ['dental', 'Dental'],
  ['legal', 'Legal'],
  ['plumbing', 'Home services'],
  ['medical', 'Medical'],
  ['property', 'Property management'],
  ['chiropractic', 'Chiropractic'],
  ['auto', 'Auto repair'],
];

export const DEFAULT_INPUT = {
  industry: 'all',
  calls: 150,
  minutes: 3,
  afterHours: null,
};

function whole(value, min, max) {
  if (value == null || value === '') return null;
  const number = Number(value);
  if (!Number.isInteger(number) || number < min || number > max) return null;
  return number;
}

function decimal(value, min, max) {
  if (value == null || value === '') return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max) return null;
  return number;
}

export function parseCalculatorQuery(query = {}) {
  const industry = INDUSTRY_OPTIONS.some(([id]) => id === query.industry)
    ? query.industry
    : DEFAULT_INPUT.industry;
  return {
    industry,
    calls: whole(query.calls, 0, 100000) ?? DEFAULT_INPUT.calls,
    minutes: decimal(query.minutes ?? query.mins, 0, 240) ?? DEFAULT_INPUT.minutes,
    afterHours: whole(query.after, 0, 100),
  };
}

export function calculatorPath(input) {
  const params = new URLSearchParams();
  if (input.industry && input.industry !== 'all') params.set('industry', input.industry);
  params.set('calls', String(input.calls));
  params.set('minutes', String(input.minutes));
  if (input.afterHours != null) params.set('after', String(input.afterHours));
  return `/cost/calculator/?${params.toString()}`;
}

function setupLabel(plan) {
  if (plan.setupFee == null) return 'Not verified';
  if (plan.setupFee === 0) return 'No setup fee on the pricing page';
  return `${formatUsd(Math.round(plan.setupFee * 100))} one time`;
}

function sourceOf(model, vendor) {
  const source = model?.sources?.[0] || null;
  const vendorSource = vendor.sources?.[0] || '';
  return {
    href: source?.href || vendorSource || '',
    label: source?.label || (vendorSource ? 'Price source' : 'No source URL'),
    checked: model ? null : vendor.last_checked || '',
  };
}

function kindLabel(model) {
  if (model?.productKind === 'live') return 'Live receptionist';
  if (model?.productKind === 'platform') return 'Platform you build';
  if (model?.productKind === 'addon' || model?.addonOnly) return 'Add-on, not a standalone plan';
  if (model) return 'Ready-made AI';
  return '';
}

function excludedRow(vendor, reason, model, checked) {
  const source = sourceOf(model, vendor);
  const checkedOn = model ? checked : (vendor.last_checked || '');
  return {
    slug: vendor.slug,
    name: vendor.name,
    sponsored: isSponsored(vendor),
    included: false,
    reason,
    planName: '',
    monthlyCents: null,
    yearCents: null,
    monthly: 'Not enough public pricing',
    year: 'Not enough public pricing',
    setup: '',
    formula: '',
    unknowns: [],
    sourceHref: source.href,
    sourceLabel: source.label,
    checked: checkedOn,
    checkedLabel: checkedOn ? formatDate(checkedOn) : '',
    productKind: model?.productKind || '',
    kindLabel: kindLabel(model),
    worked: false,
    lowest: false,
  };
}

function priceVendor(vendor, model, input, checked) {
  if (!model) {
    return excludedRow(vendor, 'Not enough public pricing. The company does not publish how much is included or what extra use costs.', null, checked);
  }
  if (model.unit === 'customer') {
    return excludedRow(
      vendor,
      'Not enough public pricing. This company charges per different caller, not per call.',
      model,
      checked,
    );
  }
  const planInput = {
    calls: input.calls,
    durationMinutes: model.unit === 'minute' ? input.minutes : '',
  };
  const complete = (model.plans || [])
    .map((plan) => ({
      plan,
      estimate: estimatePlan({ ...plan, unit: plan.unit || model.unit }, planInput),
    }))
    .filter((row) => row.estimate.status === 'estimate' && row.estimate.scenarioCents != null);
  if (!complete.length) {
    return excludedRow(
      vendor,
      'Not enough public pricing. The published cards do not give a complete monthly total at this call count.',
      model,
      checked,
    );
  }
  complete.sort((a, b) => a.estimate.scenarioCents - b.estimate.scenarioCents || a.plan.name.localeCompare(b.plan.name));
  const chosen = complete[0];
  const monthlyCents = chosen.estimate.scenarioCents;
  const yearKnown = chosen.estimate.oneTimeKnown === true && chosen.estimate.oneTimeCents != null;
  const yearCents = yearKnown ? monthlyCents * 12 + chosen.estimate.oneTimeCents : null;
  const source = model.sources?.[0];
  return {
    slug: vendor.slug,
    name: vendor.name,
    sponsored: isSponsored(vendor),
    included: true,
    reason: yearKnown ? '' : 'The setup fee is not published, so the first-year total is not enough public pricing. It is not treated as zero.',
    planName: chosen.plan.name,
    published: chosen.plan.publishedLabel,
    monthlyCents,
    yearCents,
    monthly: formatUsd(monthlyCents),
    year: yearKnown ? formatUsd(yearCents) : 'Not enough public pricing',
    setup: setupLabel(chosen.plan),
    formula: chosen.estimate.formula,
    unknowns: model.caveats || [],
    sourceHref: source?.href || '',
    sourceLabel: source?.label || 'Pricing page',
    checked,
    checkedLabel: formatDate(checked),
    productKind: model.productKind || '',
    kindLabel: kindLabel(model),
    worked: (chosen.estimate.overageUnits || 0) > 0,
    lowest: false,
  };
}

// The monthly cell on /cost/ marks a total that adds a printed extra-use rate.
export function shownBill(amount, worked) {
  if (!worked || amount == null || amount === 'Not enough public pricing') return amount;
  return `${amount} (our calculation)`;
}

// Services with no complete public monthly bill at a call count. Computed from
// the directory and the cost model, so the cost page, calculator, best-of page
// and llms.txt stay on the same number.
export function servicesWithoutFullBill(vendors, models, input = DEFAULT_INPUT) {
  const quote = quoteDirectory(vendors, models, input);
  return {
    count: quote.missing.length,
    calls: quote.input.calls,
    minutes: quote.input.minutes,
  };
}

export function unpricedBillSentence(info) {
  const n = info.count;
  const services = n === 1 ? 'service does' : 'services do';
  return `${n} ${services} not publish enough to finish a monthly bill at ${info.calls} calls of ${info.minutes} minutes.`;
}

export function quoteDirectory(vendors, models, input) {
  const pool = input.industry === 'all'
    ? vendors
    : vendors.filter((vendor) => (vendor.industries || []).includes(input.industry));
  const rows = pool.map((vendor) => {
    const model = (models.providers || []).find((provider) => provider.slug === vendor.slug) || null;
    return priceVendor(vendor, model, input, model?.checked || models.checked);
  });
  const priced = rows.filter((row) => row.included);
  const missing = rows.filter((row) => !row.included).sort((a, b) => a.name.localeCompare(b.name));
  priced.sort((a, b) => {
    const rank = (row) => (row.yearCents == null ? 1 : 0);
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    if (a.yearCents != null && b.yearCents != null && a.yearCents !== b.yearCents) return a.yearCents - b.yearCents;
    return a.name.localeCompare(b.name);
  });
  if (priced[0]?.yearCents != null) priced[0].lowest = true;
  const assumptions = [
    `For plans that charge by the minute, we use ${input.minutes} minutes per call. We don't round up partial minutes.`,
    'Plans that charge by the call or by the conversation ignore call length.',
    input.afterHours == null
      ? 'After-hours share is blank. No pricing page in this directory publishes a separate after-hours rate, so none is added.'
      : `After-hours share is ${input.afterHours}% of calls. No pricing page in this directory publishes a separate after-hours rate, so that share is not priced.`,
    'The first-year cost is 12 months plus any published setup fee. A setup fee that is not printed is not treated as zero. Annual discounts that are mentioned but not printed are not applied.',
    'Each company shows its cheapest plan that fits your calls. Paid ads do not change the order.',
    'Each row shows the date that company\'s prices were checked.',
    'Where the calls fit inside a printed plan, the monthly figure is that printed plan price. Where they do not, it is our calculation from the printed plan price, included use, and printed extra-use rate. A fee that is not printed is not treated as zero.',
    'Ruby is a live receptionist plan, not a ready-made AI plan. Bland AI and ElevenLabs are platforms you build. Jobber is an add-on. Those rows are labeled and are not part of the ready-made AI price range.',
  ];
  return { input, priced, missing, assumptions, checked: models.checked };
}

const VENDOR_LINKS = [
  ['ElevenLabs', '/vendors/elevenlabs-ai-receptionist/'],
  ['Bland AI', '/vendors/bland-ai/'],
  ['NextPhone', '/vendors/nextphone/'],
  ['OnCrew', '/vendors/oncrew/'],
  ['Jobber', '/vendors/jobber-ai-receptionist/'],
  ['Rosie', '/vendors/rosie/'],
  ['Ruby', '/vendors/ruby/'],
];

export function linkVendorNames(text) {
  let html = String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  for (const [name, href] of VENDOR_LINKS) {
    html = html.replaceAll(name, `<a href="${href}">${name}</a>`);
  }
  return html;
}

export function quoteSummary(quote) {
  const withYear = quote.priced.filter((row) => row.yearCents != null).length;
  const monthlyOnly = quote.priced.length - withYear;
  const gap = unpricedBillSentence({
    count: quote.missing.length,
    calls: quote.input.calls,
    minutes: quote.input.minutes,
  });
  return `${withYear} ${withYear === 1 ? 'vendor has' : 'vendors have'} a monthly estimate and a published setup fee. ${monthlyOnly} ${monthlyOnly === 1 ? 'has' : 'have'} a monthly estimate, and the setup fee is not published. ${gap}`;
}

export function readyRows(quote) {
  return (quote.priced || [])
    .filter((row) => row.productKind === 'ready')
    .slice()
    .sort((a, b) => a.monthlyCents - b.monthlyCents || a.name.localeCompare(b.name));
}

export function calculatorAnswer(quote) {
  const ready = readyRows(quote);
  const date = formatDate(quote.checked);
  if (!ready.length || !date) return '';
  const low = ready[0];
  const high = ready.at(-1);
  const calls = quote.input.calls;
  const minutes = quote.input.minutes;
  const lowText = shownBill(low.monthly, low.worked);
  if (ready.length === 1) {
    return `As of ${date}, at ${calls} calls of ${minutes} minutes, the ready-made AI plan with a complete published price is **${lowText}** (${low.name}, ${low.planName}).`;
  }
  const highText = shownBill(high.monthly, high.worked);
  return `As of ${date}, at ${calls} calls of ${minutes} minutes, ready-made AI plans with a complete published price run **${lowText}** (${low.name}, ${low.planName}) to **${highText}** (${high.name}, ${high.planName}).`;
}

export function calculatorFaqs(quote) {
  const answer = calculatorAnswer(quote).replace(/\*\*/g, '');
  const assumptions = quote.assumptions || [];
  const find = (pattern) => assumptions.find((line) => pattern.test(line)) || '';
  return [
    { q: `What will an AI receptionist cost at ${quote.input.calls} calls a month?`, a: answer },
    { q: 'What does "our calculation" mean on a bill?', a: find(/our calculation/i) },
    { q: 'Is a missing setup fee treated as zero?', a: find(/setup fee/i) },
    {
      q: 'Why is a company missing from the priced table?',
      a: unpricedBillSentence({ count: quote.missing.length, calls: quote.input.calls, minutes: quote.input.minutes }),
    },
    { q: 'Is Ruby included in the AI price range?', a: find(/Ruby is a live/i) },
  ].filter((item) => item.a);
}
