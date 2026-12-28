// Sourced copy for the AI-Receptionist.com vendor page (/vendors/ai-receptionist/).
// Figures were re-read on official pages on 28 December 2026.
// FAQ answers are the same sentences shown in the body.
// The page <title> stays the frozen listing title; the H1 uses the brand name.

export const AI_RECEPTIONIST_SLUG = 'ai-receptionist';

export const AI_RECEPTIONIST_TITLE = 'AI Receptionist pricing & review (2026)';

export const AI_RECEPTIONIST_H1 = 'AI-Receptionist.com';

export const AI_RECEPTIONIST_INTRO = 'What AI-Receptionist.com costs, what each plan includes, and how it stacks up against Goodcall and echowin, taken from each company\'s own pricing page.';

export const AI_RECEPTIONIST_DISAMBIGUATION = 'Sold at ai-receptionist.com. This is not aireceptionist.com, a different company with different prices.';

export const AI_RECEPTIONIST_CHECKED = '2026-12-28';

export const AI_RECEPTIONIST_LEAD = [
  'On its own pricing page, checked December 28, 2026, AI-Receptionist.com starts at $14 a month for 75 voice minutes.',
  'Starter is $39 for 200 minutes, Solopreneur $99 for 350, and Business $199 for 1,000. Extra minutes are $0.25 each.',
  'There is a 7-day free trial with no card, and the pricing page says there are no setup fees or contracts.',
];

export const AI_RECEPTIONIST_VERDICT = [
  { label: 'Starting price', text: 'Essential $14/mo for 75 voice minutes' },
  { label: 'Extra minutes', text: '$0.25/min via Booster Pack' },
  { label: 'Trial', text: '7-day, no card' },
  { label: 'Good to know', text: 'US and Canada only' },
];

const cost = 'AI-Receptionist.com starts at $14 a month for 75 voice minutes. Checked December 28, 2026, Starter is $39 for 200 minutes, Solopreneur is $99 for 350, and Business is $199 for 1,000. Extra minutes are $0.25 each through a Booster Pack. The pricing page says there are no setup fees or contracts.';

const minutes = 'When the monthly voice minutes run out, extra minutes cost $0.25 each from a Booster Pack. The pricing page says those minutes never expire and are used automatically after the plan minutes are gone. It emails and texts you at 80% of the monthly minutes, and you can upgrade any time. A minimum Booster Pack size is not published.';

const trial = 'Yes. The pricing page offers a 7-day free trial with no credit card and 30 minutes of live calls. You can use a temporary number or forward your own. Nothing is charged unless you add a card; otherwise the trial ends on day 8 with no invoice. The FAQ says there are no setup fees or contracts.';

const volume = 'At 50 calls of 3 minutes, the lowest bill is $32.75: Essential $14 plus 75 extra minutes at $0.25. At 150 calls it is $101.50: Starter $39 plus 250 extra minutes. At 300 calls it is $199.00 on Business, which includes 1,000 minutes. These totals are our calculation, voice minutes only.';

const goodcall = 'It depends on how the calls come in, because the two bill differently. AI-Receptionist.com charges by the minute, from $14 a month for 75 minutes, then $0.25. Goodcall charges per different caller, from $79 a month for 100 unique customers, then 79¢ each, with no per-minute charges. Repeat calls from the same number count once. Prices checked December 28, 2026.';

const echowin = 'They bill differently, so the starting prices are not a straight comparison. AI-Receptionist.com starts at $14 a month for 75 voice minutes, then $0.25. echowin plans start at $45 a month as a balance at 18¢ a minute, plus $10 for a number, and calls bill per started minute. Regular prices checked December 28, 2026, on echo.win/pricing.';

const languages = 'The official homepage and pricing table, checked December 28, 2026, say AI-Receptionist.com supports 30 languages, including Spanish. The company\'s Trustpilot description says 55+ languages. This page follows the official site. Ask the vendor to confirm the languages you need, including names and addresses, before you sign.';

const baa = 'The official homepage, pricing, help, and reviews pages, checked December 28, 2026, do not mention HIPAA or a business associate agreement. This listing keeps that field as Not verified. A missing mention is not a yes or a no. Ask the vendor in writing before any patient detail is spoken on a call.';

export const AI_RECEPTIONIST_ANSWERS = { cost, minutes, trial, volume, goodcall, echowin, languages, baa };

export const AI_RECEPTIONIST_FAQS = [
  { q: 'How much does AI-Receptionist.com cost?', a: cost },
  { q: 'What happens when my AI-Receptionist.com minutes run out?', a: minutes },
  { q: 'Is there a free trial, setup fee, or contract?', a: trial },
  { q: 'What does AI-Receptionist.com cost at 50, 150, and 300 calls a month?', a: volume },
  { q: 'AI-Receptionist.com vs Goodcall: which costs less?', a: goodcall },
  { q: 'How does AI-Receptionist.com compare with echowin?', a: echowin },
  { q: 'How many languages does AI-Receptionist.com support?', a: languages },
  { q: 'Does AI-Receptionist.com sign a HIPAA privacy agreement (BAA)?', a: baa },
];

export const AI_RECEPTIONIST_PLANS = [
  { name: 'Essential', monthly: '$14', yearly: '$140', minutes: '75', extra: '$0.25/min', calls: 'Up to 2' },
  { name: 'Starter', monthly: '$39', yearly: '$399', minutes: '200', extra: '$0.25/min', calls: 'Up to 5' },
  { name: 'Solopreneur', monthly: '$99', yearly: '$999', minutes: '350', extra: '$0.25/min', calls: 'Up to 10' },
  { name: 'Business', monthly: '$199', yearly: '$1,999', minutes: '1,000', extra: '$0.25/min', calls: 'Up to 10' },
  { name: 'Enterprise', monthly: 'Custom, contact us', yearly: '—', minutes: 'Custom', extra: '—', calls: '—' },
];

export const AI_RECEPTIONIST_PLAN_ADDS = [
  { plan: 'Essential', text: 'Transfers to one number, 10 AI instructions, FAQ and text knowledge base, and 3 months of call history.' },
  { plan: 'Starter', text: 'Adds a file and website knowledge base, post-call actions, Zapier and MCP connected apps, personality customization, downloadable call audio, priority support, and free setup of the AI instructions and knowledge base.' },
  { plan: 'Solopreneur', text: 'Adds more transfer contacts, 175 transfer minutes, and 175 texts.' },
  { plan: 'Business', text: 'Adds team accounts for 5 members, transfers to multiple numbers, SIP inbound + REFER, advanced analytics, and 2 years of call history.' },
];

export const AI_RECEPTIONIST_BILLS = [
  { calls: '50', minutes: '150', bill: '$32.75', math: 'Essential $14 + 75 extra min × $0.25' },
  { calls: '150', minutes: '450', bill: '$101.50', math: 'Starter $39 + 250 extra min × $0.25' },
  { calls: '300', minutes: '900', bill: '$199.00', math: 'Business $199, 1,000 minutes included' },
];

export const AI_RECEPTIONIST_BILLING = [
  {
    name: 'AI-Receptionist.com',
    rule: 'Pays by the minute',
    start: 'Essential $14/mo',
    included: '75 voice minutes',
    extra: '$0.25/min via Booster Pack',
    number: 'No separate number fee printed',
    trial: '7-day, no card',
    href: 'https://ai-receptionist.com/pricing/',
    source: 'ai-receptionist.com/pricing',
  },
  {
    name: 'Goodcall',
    rule: 'Pays per different caller',
    start: 'Starter $79/mo',
    included: '100 unique customers a month',
    extra: '79¢ each extra unique customer',
    number: 'Every plan includes a local number',
    trial: 'Free demo agent; paying starts when a number is connected',
    href: 'https://www.goodcall.com/pricing',
    source: 'goodcall.com/pricing',
    internal: '/vendors/goodcall/',
  },
  {
    name: 'echowin',
    rule: 'Pays per started minute from a monthly balance, plus $10 for a number',
    start: 'Launch $45/mo',
    included: 'About 250 minutes of calls, at 18¢ a minute',
    extra: 'Plan call rate after the balance; calls bill per started minute',
    number: '$10 a month',
    trial: 'Building and testing are free; you pay when the agent goes live',
    href: 'https://echo.win/pricing',
    source: 'echo.win/pricing',
  },
];

export const AI_RECEPTIONIST_WATCH = [
  { title: 'Booster Pack size', text: 'The pricing page does not print a minimum pack size, so the real top-up cost depends on the pack you buy. The worked bills on this page use the printed $0.25 per-minute rate.' },
  { title: 'Transfers and texts', text: 'Transfer minutes and texts have their own monthly limits. The pricing page says those rates depend on the destination, typically $0.01 to $0.04 per call or segment.' },
  { title: '80% usage alert', text: 'The pricing page says it emails and texts the account at 80% of the monthly minutes. Treat that as a heads-up before the plan minutes run out.' },
];

export const AI_RECEPTIONIST_SOURCES = {
  pricing: 'https://ai-receptionist.com/pricing/',
  home: 'https://ai-receptionist.com/',
  help: 'https://ai-receptionist.com/help/',
  reviews: 'https://ai-receptionist.com/reviews/',
  goodcall: 'https://www.goodcall.com/pricing',
  echowin: 'https://echo.win/pricing',
};
