// Sourced copy for the VantaWeb vendor page.
// Figures were read on vantaweb.io/pricing on 30 December 2026.
// FAQ answers are the same sentences shown in the body.
// Worked bills are this site's calculation, not a vendor quote.
// Each call rounds up to a whole minute, matching this site's calculator rule.

export const VANTAWEB_SLUG = 'vantaweb';

export const VANTAWEB_TITLE = 'VantaWeb pricing: pay per minute used';

export const VANTAWEB_DESCRIPTION = 'VantaWeb is $0.41 a minute plus $45 a month for a number, and $99 setup. See worked bills at 50, 150, and 300 calls from its pricing page.';

export const VANTAWEB_INTRO = 'What VantaWeb costs, how each call is rounded up to a whole minute, and what you would pay at 50, 150, and 300 calls, from VantaWeb\'s own pricing page.';

export const VANTAWEB_LEAD = [
  'On its own pricing page, checked December 30, 2026, VantaWeb is pay per use: $0.41 a minute for standard voice, plus $45 a month for the receptionist number.',
  'Each call is rounded up to a whole minute. Setup is $99 once. There are no plans or bundles.',
  'New sign-ups are paused on the pricing page. There is no free trial.',
];

export const VANTAWEB_VERDICT = [
  'Standard voice: $0.41 a minute. Premium voice: $0.51 a minute.',
  'Add $45 a month for the receptionist number, and $99 once for setup.',
  'Each call rounds up to a whole minute. Calls under 10 seconds are free.',
  'Our calculation, exact 3-minute calls, number included, setup not included: $106.50 at 50 calls, $229.50 at 150, $414.00 at 300.',
  'Checked December 30, 2026, on vantaweb.io/pricing.',
];

const cost = 'On vantaweb.io/pricing, checked December 30, 2026, VantaWeb is pay per use: $0.41 a minute for standard voice, or $0.51 a minute for premium voice. A receptionist number is $45 a month. Setup is $99 once. There are no plans or bundles. Each call is billed by the minute and rounded up. New sign-ups are paused.';

const rounding = 'VantaWeb bills each call by the minute and rounds that call up to a whole minute. A 3.5-minute call is billed as 4 minutes. Calls under 10 seconds are free. Minutes on a transferred call count too. Our worked bills use exact 3-minute calls, so rounding adds nothing. A shorter or longer call can change the bill.';

const extras = 'Texts are $0.09 per segment, sent or received. Website chat is $0.04 per message. An optional website with hosting and SEO is $24 a month, plus $120 setup. Those extras are not in the worked voice bills below. Prices exclude sales tax. Paying by bank gets a discount; card payments pay the list price.';

const trial = 'The pricing page says there is no free trial, no plans, and no overages. Setup is $99 once for the number. You can cancel before the next renewal. New sign-ups are paused: the page says to leave a name and email, and VantaWeb writes back. That pause is not a price.';

const bills = 'Our calculation, using exact 3-minute calls, standard voice at $0.41 a minute, and the $45 number, from prices checked December 30, 2026: 50 calls is $106.50, 150 calls is $229.50, and 300 calls is $414.00. Setup is $99 once and is not in those monthly figures. Rounding can raise a bill if a call is not an exact minute.';

const features = 'The homepage says Anna answers forwarded calls, asks intake questions, books into Google Calendar or VantaWeb\'s own scheduler, and emails the owner a summary. The pricing page says the number includes online booking and owner alerts by email. You can keep your existing number by forwarding it.';

const missing = 'The homepage comparison table marks Spanish as website chat only. The auto repair page says Anna does not take Spanish-language calls. The pricing page says VantaWeb has no CRM or field-service connection. Live human backup from VantaWeb is not listed. There is no free trial. We found no public reviews to cite.';

const baa = 'Not verified. The pricing page, homepage, and privacy policy checked December 30, 2026, do not say whether VantaWeb signs a HIPAA privacy agreement (BAA). The homepage says VantaWeb is not for healthcare or patient information. A missing statement is not a yes. Ask in writing.';

export const VANTAWEB_ANSWERS = { cost, rounding, extras, trial, bills, features, missing, baa };

export const VANTAWEB_FAQS = [
  { q: 'How much does VantaWeb cost?', a: cost },
  { q: 'How does VantaWeb bill a call, and when does rounding change the bill?', a: rounding },
  { q: 'What extra charges sit beside the per-minute rate?', a: extras },
  { q: 'Is there a free trial, setup fee, or contract?', a: trial },
  { q: 'What does VantaWeb cost at 50, 150, and 300 calls a month?', a: bills },
  { q: 'What does VantaWeb say Anna does on a call?', a: features },
  { q: 'Does VantaWeb offer Spanish on the phone, CRM sync, or a live person?', a: missing },
  { q: 'Does VantaWeb sign a HIPAA privacy agreement (BAA)?', a: baa },
];

export const VANTAWEB_RATES = {
  standardPerMinute: 0.41,
  premiumPerMinute: 0.51,
  numberMonthly: 45,
  setup: 99,
};

export function billedMinutes(calls, minutesEach) {
  if (!Number.isInteger(calls) || calls < 0) return null;
  if (!Number.isFinite(minutesEach) || minutesEach < 0) return null;
  const length = Math.ceil(minutesEach - 1e-9);
  return calls * length;
}

export function vantawebMonthly({ calls, minutesEach = 3, rate = VANTAWEB_RATES.standardPerMinute } = {}) {
  const minutes = billedMinutes(calls, minutesEach);
  if (minutes == null) return null;
  const usage = Math.round(minutes * rate * 100) / 100;
  const monthly = Math.round((usage + VANTAWEB_RATES.numberMonthly) * 100) / 100;
  return { minutes, usage, monthly, setup: VANTAWEB_RATES.setup };
}

export const VANTAWEB_BILL_CARDS = [
  {
    calls: '50 calls',
    bill: '$106.50',
    choice: 'Standard voice',
    math: '150 minutes × $0.41 = $61.50, plus $45 number.',
    highlight: 'Setup is $99 once, not in this monthly figure.',
  },
  {
    calls: '150 calls',
    bill: '$229.50',
    choice: 'Standard voice',
    math: '450 minutes × $0.41 = $184.50, plus $45 number.',
    highlight: 'Same 150 three-minute calls as the auto repair cost model.',
  },
  {
    calls: '300 calls',
    bill: '$414.00',
    choice: 'Standard voice',
    math: '900 minutes × $0.41 = $369.00, plus $45 number.',
    highlight: 'Premium voice at $0.51 a minute would be higher.',
  },
];

export const VANTAWEB_BILL_TABLE = [
  { calls: '50', minutes: '150', monthly: '$106.50', withSetup: '$205.50' },
  { calls: '150', minutes: '450', monthly: '$229.50', withSetup: '$328.50' },
  { calls: '300', minutes: '900', monthly: '$414.00', withSetup: '$513.00' },
];

export const VANTAWEB_COMPARE = [
  {
    name: 'VantaWeb',
    href: '',
    bills: 'Pays by the minute. Each call rounds up to a whole minute. Adds $45 a month for a number and $99 setup once.',
    start: '$0.41 a minute for standard voice, plus $45 a month for the number.',
    included: 'No included minutes. You pay for the minutes used. Calls under 10 seconds are free.',
    extra: 'Premium voice $0.51 a minute. Texts $0.09 a segment. Chat $0.04 a message.',
    number: '$45 a month per location. Required for voice and texts.',
    trial: 'No free trial. New sign-ups are paused on the pricing page.',
  },
  {
    name: 'echowin',
    href: '/vendors/echowin/',
    bills: 'Pays by the minute. Each call rounds up to the next started minute. Adds $10 a month for a number.',
    start: 'Launch $45 a month, plus $10 for a number. Or no plan, at $0.20 a started minute.',
    included: 'A plan is a monthly balance at that plan\'s call rate. About 250 minutes on Launch.',
    extra: 'Past the balance, extra use stays at the plan\'s call rate.',
    number: '$10 a month. Local or toll-free, US and Canada.',
    trial: 'Building and testing free. $5 of usage when a card is added to go live.',
  },
  {
    name: 'AI-Receptionist.com',
    href: '/vendors/ai-receptionist/',
    bills: 'Pays by the minute from a monthly minute plan, then $0.25 a minute.',
    start: 'Essential $14 a month for 75 voice minutes.',
    included: 'Starter $39 for 200 minutes, Solopreneur $99 for 350, Business $199 for 1,000.',
    extra: 'Extra minutes $0.25.',
    number: 'The pricing page lists a dedicated phone number and existing-number forwarding.',
    trial: '7-day free trial, no card. The trial includes 30 minutes of live calls.',
  },
];

export const VANTAWEB_SOURCES = {
  pricing: 'https://vantaweb.io/pricing/',
  home: 'https://vantaweb.io/',
  auto: 'https://vantaweb.io/best-ai-receptionist-auto-repair/',
  privacy: 'https://vantaweb.io/privacy',
  echowin: 'https://echo.win/pricing',
  air: 'https://ai-receptionist.com/pricing/',
};

export const VANTAWEB_ASK = [
  'When will new sign-ups reopen, and does the $45 number fee still apply if I forward my current number?',
  'Will you sign a HIPAA privacy agreement (BAA) in writing before any patient detail is spoken?',
];
