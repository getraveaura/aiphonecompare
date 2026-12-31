// Sourced copy for the VeraDial vendor page.
// Figures were read on veradial.com/pricing on 30 December 2026.
// FAQ answers are the same sentences shown in the body.
// Worked bills are this site's calculation, not a vendor quote.
// AI answering is billed per answered call, not per minute.

export const VERADIAL_SLUG = 'veradial';

export const VERADIAL_TITLE = 'VeraDial pricing: billed per answered call';

export const VERADIAL_DESCRIPTION = 'VeraDial Lite is $19.99 a month for 200 answered calls. See Plus and Business, how a call is counted, and bills at 50, 150, and 300 calls.';

export const VERADIAL_INTRO = 'What VeraDial costs, how an answered call is counted, and what you would pay at 50, 150, and 300 calls, from VeraDial\'s own pricing page.';

export const VERADIAL_LEAD = [
  'On its own pricing page, checked December 30, 2026, VeraDial has three monthly plans: Vera Lite $19.99, Vera Plus $29.99, and Vera Business $59.99.',
  'Lite includes 200 calls answered by Vera. Plus includes 400. Business is unlimited answering under fair use.',
  'A call counts once when the caller speaks. Call length does not add extra answered calls.',
];

export const VERADIAL_VERDICT = [
  'Plans: Vera Lite $19.99, Vera Plus $29.99, Vera Business $59.99 a month.',
  'AI answering is counted per call, not per minute. A two-minute call is one call.',
  'Silent calls and flagged robocalls do not count. Calling minutes are a separate allowance.',
  'Our calculation: $19.99 at 50 calls (Lite), $19.99 at 150 calls (Lite), $29.99 at 300 calls (Plus).',
  'Checked December 30, 2026, on veradial.com/pricing.',
];

const cost = 'On veradial.com/pricing, checked December 30, 2026, VeraDial has three monthly plans: Vera Lite at $19.99, Vera Plus at $29.99, and Vera Business at $59.99. Lite includes 200 calls answered by Vera and 150 calling minutes. Plus includes 400 calls and 300 calling minutes. Business includes unlimited answering under fair use and 900 calling minutes.';

const perCall = 'VeraDial counts AI answering by the call, not by the minute. A call counts once when the caller speaks, so a two-minute call is one call. Silent calls and flagged robocalls do not count. Calling minutes are a separate allowance for calls you make or take yourself, including the owner leg after Vera screens a call.';

const calling = 'Calling minutes cover connected customer legs: manual outbound calls, live-translated calls, direct inbound calls to you, and the owner leg after Vera screens a call. Unanswered calls and pre-answer ringing do not count. Lite includes 150 calling minutes, Plus 300, and Business 900. These minutes are not the AI answering allowance.';

const trial = 'Vera Lite and Vera Plus include a 7-day free trial. A card is required. The trial week includes 50 AI-receptionist minutes, 50 calling minutes, 30 AI-calling minutes, and 10 live-translation minutes. Vera Business has no free trial and is charged at signup. There are no seat fees. Extra lines are $9.99 a month.';

const bills = 'Our calculation, counting each answered call once and ignoring call length, from prices checked December 30, 2026: at 50 calls, Lite is $19.99. At 150 calls, Lite is $19.99. At 300 calls, Plus is $29.99. Business is $59.99 if you need unlimited answering under fair use. Calling minutes are not used up by Vera answering.';

const vsSkip = 'There is no simple yes, because the two include different amounts. VeraDial Lite is $19.99 a month for 200 calls answered by Vera, counted once when the caller speaks. SkipCalls Starter is $29.99 a month for up to 200 calls. Compare the included calls, the calling-minute allowance, and whether you need a second line.';

const languages = 'Lite answers in English or Canadian French, set per line. The homepage says that on English lines, Vera can switch to Spanish during a conversation. Plus and Business add live call translation in 13 languages, with a separate translation-minute allowance. Ask VeraDial which languages your line will handle before you sign.';

const baa = 'Not verified. The pricing page, homepage, fair-use policy, and privacy policy checked December 30, 2026, do not say whether VeraDial signs a HIPAA privacy agreement (BAA). A missing statement is not a yes. Ask VeraDial in writing before any patient detail is spoken.';

export const VERADIAL_ANSWERS = { cost, perCall, calling, trial, bills, vsSkip, languages, baa };

export const VERADIAL_FAQS = [
  { q: 'How much does VeraDial cost?', a: cost },
  { q: 'Does VeraDial bill AI answering by the call or by the minute?', a: perCall },
  { q: 'What are calling minutes, and are they the same as answered calls?', a: calling },
  { q: 'Is there a free trial, setup fee, or contract?', a: trial },
  { q: 'What does VeraDial cost at 50, 150, and 300 calls a month?', a: bills },
  { q: 'VeraDial vs SkipCalls: which costs less?', a: vsSkip },
  { q: 'How many languages does VeraDial support?', a: languages },
  { q: 'Does VeraDial sign a HIPAA privacy agreement (BAA)?', a: baa },
];

export const VERADIAL_PLANS = [
  { plan: 'Vera Lite', monthly: '$19.99', calls: '200 calls answered by Vera', calling: '150 calling minutes', lines: '1 line' },
  { plan: 'Vera Plus', monthly: '$29.99', calls: '400 calls answered by Vera', calling: '300 calling minutes', lines: '1 line' },
  { plan: 'Vera Business', monthly: '$59.99', calls: 'Unlimited answering under fair use', calling: '900 calling minutes', lines: '3 lines' },
];

export const VERADIAL_RATES = {
  lite: 19.99,
  plus: 29.99,
  business: 59.99,
  liteCalls: 200,
  plusCalls: 400,
};

export function veradialBill(calls) {
  if (!Number.isInteger(calls) || calls < 0) return null;
  if (calls <= VERADIAL_RATES.liteCalls) {
    return { plan: 'Vera Lite', monthly: VERADIAL_RATES.lite, label: '$19.99' };
  }
  if (calls <= VERADIAL_RATES.plusCalls) {
    return { plan: 'Vera Plus', monthly: VERADIAL_RATES.plus, label: '$29.99' };
  }
  return { plan: 'Vera Business', monthly: VERADIAL_RATES.business, label: '$59.99' };
}

export const VERADIAL_BILL_CARDS = [
  {
    calls: '50 calls',
    bill: '$19.99',
    choice: 'Vera Lite',
    math: '50 answered calls fit in Lite\'s 200.',
    highlight: 'Call length does not change this bill. Plus would be $29.99.',
  },
  {
    calls: '150 calls',
    bill: '$19.99',
    choice: 'Vera Lite',
    math: '150 answered calls fit in Lite\'s 200.',
    highlight: 'Plus would be $29.99. Business would be $59.99.',
  },
  {
    calls: '300 calls',
    bill: '$29.99',
    choice: 'Vera Plus',
    math: '300 answered calls fit in Plus\'s 400.',
    highlight: 'Lite stops at 200. Business would be $59.99.',
  },
];

export const VERADIAL_BILL_TABLE = [
  { calls: '50', lite: '$19.99', plus: '$29.99', business: '$59.99' },
  { calls: '150', lite: '$19.99', plus: '$29.99', business: '$59.99' },
  { calls: '300', lite: 'Over Lite\'s 200 calls', plus: '$29.99', business: '$59.99' },
];

export const VERADIAL_COMPARE = [
  {
    name: 'VeraDial',
    href: '',
    bills: 'Pays by the answered call. A call counts once when the caller speaks. Calling minutes are a separate allowance.',
    start: 'Vera Lite $19.99 a month for 200 answered calls and 150 calling minutes.',
    included: 'Plus $29.99 for 400 calls and 300 calling minutes. Business $59.99 for unlimited answering under fair use.',
    extra: 'No per-minute overage. When Lite or Plus hits the call cap, Vera stops answering until the reset.',
    number: 'A US or Canadian number is included. Extra lines are $9.99 a month.',
    trial: '7-day free trial on Lite and Plus, card required. Business has no free trial.',
  },
  {
    name: 'SkipCalls',
    href: '/vendors/skipcalls/',
    bills: 'Pays a monthly plan for a set number of calls. Business is a minute plan.',
    start: 'Starter $29.99 a month for up to 200 calls.',
    included: 'PRO $49.99 for up to 350 calls. Business $129 for 1,000 minutes.',
    extra: 'The page says there is no automatic extra-call fee on Starter or PRO.',
    number: 'See the SkipCalls listing for number details.',
    trial: '7-day free trial on monthly plans, card required.',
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

export const VERADIAL_SOURCES = {
  pricing: 'https://veradial.com/pricing',
  home: 'https://veradial.com/',
  fairUse: 'https://veradial.com/fair-use',
  privacy: 'https://veradial.com/privacy',
  skipcalls: 'https://skipcalls.com/pricing',
  air: 'https://ai-receptionist.com/pricing/',
};

export const VERADIAL_ASK = [
  'If Lite or Plus hits the answered-call cap, do callers still reach me, and do those calls use calling minutes?',
  'Will you sign a HIPAA privacy agreement (BAA) in writing before any patient detail is spoken?',
];
