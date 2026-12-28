// Sourced copy for the echowin vendor page.
// Figures were read on echo.win/pricing on 28 December 2026.
// FAQ answers are the same sentences shown in the body.
// Worked bills are this site's calculation, not a vendor quote.

export const ECHOWIN_SLUG = 'echowin';

export const ECHOWIN_TITLE = 'echowin pricing: the real monthly bill';

export const ECHOWIN_DESCRIPTION = "echowin plans start at $45 a month, plus $10 for a number. See what you'd actually pay at 50, 150, and 300 calls, and how it compares with Goodcall.";

export const ECHOWIN_INTRO = 'What echowin costs, what the $10 number and started-minute billing add to the bill, and how it stacks up against Goodcall, all from each company\'s own pricing page. Sold at echo.win.';

export const ECHOWIN_LEAD = [
  'On its own pricing page, checked December 28, 2026, echowin has four plans: Launch $45 a month, Steady $80, Busy $150, and Volume $350, plus $10 a month for a phone number.',
  'With no plan, calls are $0.20 a started minute.',
  'Building and testing is free. The pricing page says there is no setup fee and no minimum term.',
];

export const ECHOWIN_VERDICT = [
  'Plans: Launch $45, Steady $80, Busy $150, Volume $350 a month. Or no plan, at $0.20 a started minute.',
  'Add $10 a month for your phone number.',
  'Calls round up to the next started minute.',
  'Lowest bill in our calculation: $40 at 50 calls (no plan), $90 at 150 calls (Steady), $154 at 300 calls (Steady), number included.',
  'Checked December 28, 2026, on echo.win/pricing.',
];

const cost = 'On echo.win/pricing, checked December 28, 2026, echowin has four plans: Launch at $45 a month, Steady at $80, Busy at $150, and Volume at $350. A phone number is $10 a month on top. With no plan, calls are $0.20 a started minute. Building and testing is free, and there is no setup fee and no minimum term.';

const numberFee = 'The $10 a month is for a local or toll-free number in the US and Canada. It is not included in the plan price. The pricing page says plus $10 a month for your number. Toll-free calls are 3¢ a minute more. The page does not say that forwarding your existing number removes the fee, so ask before you sign.';

const billing = 'echowin bills each call per started minute. A 40-second call is one minute, and a 2-minute-40 call is three. Past the plan, the agent keeps answering at the plan\'s call rate, and the extra comes out of a prepaid dollar balance. The monthly balance resets and does not carry over. Chat and texts draw from the same balance.';

const trial = 'Building and testing is free, and no card is needed. When a card is added to go live, you get $5 to spend within 30 days. There is no setup fee, no seats, and no minimum term. Pay monthly and cancel anytime, or pay for 12 months at once at the same price.';

const bills = 'Our calculation, using exact 3-minute calls and including the $10 number, from prices checked December 28, 2026: at 50 calls, no plan is $40.00, less than Launch at $55. At 150 calls, Steady is $90.00. At 300 calls, Steady is $154.00. If a call is not an exact number of minutes, it rounds up, so the bill can be higher.';

const vsGoodcall = 'There is no simple yes, because the two charge in different ways. echowin bills per started minute from a monthly balance, and adds $10 a month for a phone number. Goodcall charges per different caller, starting at $79 a month for 100 unique customers, with no per-minute charges, and every Goodcall plan includes a local number. Compare your own calls.';

const languages = 'The official pages checked December 28, 2026, do not publish a language count. The AI phone agent page says the agent answers in the caller\'s language, or sticks to the ones you choose. The language-support docs tell you to test the languages your callers use. Ask echowin which languages your agent will handle before you sign.';

const baa = 'Not verified. The pricing page, homepage, privacy policy, and terms checked December 28, 2026, do not say whether echowin signs a BAA. A November 6, 2026 news post says echowin partnered with Sythe Labs to build a HIPAA compliance program, and that BAA questions should go to echowin. Ask in writing.';

export const ECHOWIN_ANSWERS = { cost, numberFee, billing, trial, bills, vsGoodcall, languages, baa };

export const ECHOWIN_FAQS = [
  { q: 'How much does echowin cost?', a: cost },
  { q: 'What does the $10 phone number fee cover, and is it included in the plan?', a: numberFee },
  { q: 'How does echowin bill a call, and what happens when the plan balance runs out?', a: billing },
  { q: 'Is there a free trial, setup fee, or contract?', a: trial },
  { q: 'What does echowin cost at 50, 150, and 300 calls a month?', a: bills },
  { q: 'echowin vs Goodcall: which costs less?', a: vsGoodcall },
  { q: 'How many languages does echowin support?', a: languages },
  { q: 'Does echowin sign a HIPAA privacy agreement (BAA)?', a: baa },
];

export const ECHOWIN_PLANS = [
  { plan: 'Launch', monthly: '$45', minutes: 'About 250', rate: '18¢ a minute', chat: '3¢ a reply' },
  { plan: 'Steady', monthly: '$80', minutes: 'About 500', rate: '16¢ a minute', chat: '3¢ a reply' },
  { plan: 'Busy', monthly: '$150', minutes: 'About 1,000', rate: '15¢ a minute', chat: '2¢ a reply' },
  { plan: 'Volume', monthly: '$350', minutes: 'About 2,500', rate: '14¢ a minute', chat: '2¢ a reply' },
  { plan: 'No plan (pay as you go)', monthly: '$0', minutes: '—', rate: '$0.20 a started minute', chat: '$0.03 a reply' },
];

export const ECHOWIN_BILL_CARDS = [
  {
    calls: '50 calls',
    bill: '$40.00',
    choice: 'No plan',
    math: '150 × $0.20 = $30, plus $10 number.',
    highlight: 'Pay as you go beats Launch here. Launch would be $55.',
  },
  {
    calls: '150 calls',
    bill: '$90.00',
    choice: 'Steady',
    math: '$80 + $10 number.',
    highlight: 'Launch would be $91. No plan would be $100.',
  },
  {
    calls: '300 calls',
    bill: '$154.00',
    choice: 'Steady',
    math: '$80 + 400 extra minutes × $0.16 = $64, plus $10 number.',
    highlight: 'Busy would be $160. No plan would be $190.',
  },
];

export const ECHOWIN_BILL_TABLE = [
  { calls: '50', minutes: '150', noPlan: '$40.00', launch: '$55.00', steady: '$90.00', busy: '$160.00', volume: '$360.00' },
  { calls: '150', minutes: '450', noPlan: '$100.00', launch: '$91.00', steady: '$90.00', busy: '$160.00', volume: '$360.00' },
  { calls: '300', minutes: '900', noPlan: '$190.00', launch: '$172.00', steady: '$154.00', busy: '$160.00', volume: '$360.00' },
];

export const ECHOWIN_COMPARE = [
  {
    name: 'echowin',
    href: '',
    bills: 'Pays by the minute. Each call rounds up to the next started minute. Adds $10 a month for a number.',
    start: 'Launch $45 a month, plus $10 for a number. Or no plan, at $0.20 a started minute.',
    included: 'A plan is a monthly balance at that plan\'s call rate. About 250 minutes on Launch. Every feature is in every plan.',
    extra: 'Past the balance, extra use stays at the plan\'s call rate and comes out of a prepaid balance.',
    number: '$10 a month. Local or toll-free, US and Canada.',
    trial: 'Building and testing free. $5 of usage when a card is added to go live.',
  },
  {
    name: 'Goodcall',
    href: '/vendors/goodcall/',
    bills: 'Pays by the different caller. The same person calling five times counts once. No per-minute charges. Every plan includes a local number.',
    start: 'Starter $79 a month for 100 unique customers, then 79¢ each.',
    included: 'Every plan includes a local number. Goodcall\'s Starter example is about 150 calls a month.',
    extra: '79¢ each extra unique customer on Starter. 26¢ on Growth. 15¢ on Scale.',
    number: 'Every plan includes a local number. You can keep your existing one by forwarding it.',
    trial: 'Free demo agent. Paying starts when a number is connected.',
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

export const ECHOWIN_SOURCES = {
  pricing: 'https://echo.win/pricing',
  home: 'https://echo.win/',
  faq: 'https://echo.win/faq',
  receptionist: 'https://echo.win/use-cases/ai-receptionist',
  virtual: 'https://echo.win/use-cases/virtual-receptionist',
  phone: 'https://echo.win/products/ai-phone-agent',
  languages: 'https://echo.win/docs/language-support',
  hipaa: 'https://echo.win/news/sythe-labs-echowin-compliance-case-study',
  goodcall: 'https://www.goodcall.com/pricing',
  air: 'https://ai-receptionist.com/pricing/',
};

export const ECHOWIN_ASK = [
  'Does the $10 number fee still apply if I forward my current number?',
  'Will you sign a HIPAA privacy agreement (BAA) in writing before any patient detail is spoken?',
];
