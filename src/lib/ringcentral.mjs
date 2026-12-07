// Sourced copy for the RingCentral AI Receptionist vendor page.
// Figures were re-read on official US pages on 7 December 2026.
// FAQ answers are the same sentences shown in the body.

export const RINGCENTRAL_SLUG = 'ringcentral-ai-receptionist';

export const RINGCENTRAL_TITLE = 'RingCentral AIR pricing: $49/mo or $39/mo';

export const RINGCENTRAL_DESCRIPTION = 'RingCentral AIR is $49/mo standalone or $39/mo with RingEX, each with 100 minutes. Spectrum lists $39 per 100-minute bundle. Checked December 7, 2026.';

export const RINGCENTRAL_INTRO = 'What RingCentral AI Receptionist (AIR) costs, what 100 minutes include, and how the three ways to buy it differ, taken from RingCentral\'s and Spectrum\'s own public pages.';

export const RINGCENTRAL_LEAD = [
  'On official US pages checked December 7, 2026, RingCentral AI Receptionist starts at $49 a month standalone, or $39 a month as a RingEX add-on, each with 100 minutes, then $0.50 a minute.',
  'Spectrum Business Connect lists $39 per 100-minute bundle.',
  'The $39 prices are not the same deal; see the table below.',
];

const cost = 'On official US pages checked December 7, 2026, it starts at $49 a month standalone, or $39 a month as a RingEX add-on, each with 100 minutes, then $0.50 a minute. Spectrum Business Connect lists $39 per 100-minute bundle. Those $39 offers are not the same deal.';

const difference = 'The $49 plan is standalone AIR with 100 minutes, then $0.50 a minute. The $39 RingEX add-on has the same minutes and the same overage, plus a RingEX seat (Core is $20 a user a month billed annually, or $30 billed monthly). Spectrum\'s $39 price is per 100-minute bundle. RingCentral\'s blog says that time does not become overage.';

const minutes = 'On RingCentral\'s own standalone and RingEX plans, AIR keeps answering and you pay $0.50 a minute, billed in 30-second increments, unless you buy more minutes. Extra bundle prices are not published. On the Spectrum path, RingCentral\'s December 2, 2026 blog says there is no overage and calls fall back to a default auto-attendant.';

const withoutPlan = 'Yes, as a standalone plan, on official US pages checked December 7, 2026. That plan starts at $49 a month with 100 minutes and is described as working with any business phone system, through call forwarding or SIP. You can keep your number or get a new local number.';

const languages = 'The official US pricing page, checked December 7, 2026, lists English (US, UK, AUS), French (Canadian and European), Spanish, Latin American Spanish, Italian, German, and Portuguese, with automatic language switching included. A RingCentral blog updated October 2, 2026, says 10+ languages and a shorter list. This page follows the pricing-page list.';

const baa = 'RingCentral\'s March 2026 HIPAA overview lists RingCentral AI Receptionist among the services covered by its business associate agreement for paying Covered Entity customers. Support pages say the customer must request RingCentral\'s BAA. RingCentral does not accept a customer\'s own BAA. A HIPAA compliant badge is not the signed agreement.';

export const RINGCENTRAL_ANSWERS = { cost, difference, minutes, withoutPlan, languages, baa };

export const RINGCENTRAL_FAQS = [
  { q: 'How much does RingCentral AI Receptionist cost?', a: cost },
  { q: 'What is the difference between the $49 plan, the $39 RingEX add-on, and the $39 Spectrum bundle?', a: difference },
  { q: 'What happens when the 100 minutes run out?', a: minutes },
  { q: 'Does RingCentral AI Receptionist work without a RingCentral phone plan?', a: withoutPlan },
  { q: 'Which languages does it speak?', a: languages },
  { q: 'Will RingCentral sign a HIPAA business associate agreement for AIR?', a: baa },
];

export const RINGCENTRAL_PATHS = [
  {
    name: 'Standalone AIR',
    buy: 'Standalone AIR. It works with any phone system, by call forwarding or SIP.',
    price: 'Starts at $49 a month, with 100 minutes. 14-day free trial.',
    after: '$0.50 a minute, pay as you go. Call time is rounded up and billed in 30-second increments. Extra minute bundles are available. Their sizes and prices are not published. Minutes do not roll over.',
    other: 'No phone-plan fee is printed as required. You keep your number or get a new local number.',
    sourceHref: 'https://www.ringcentral.com/pricing/ai-receptionist',
    sourceLabel: 'ringcentral.com/pricing/ai-receptionist',
    sourceNote: 'Checked December 7, 2026',
  },
  {
    name: 'AIR add-on to RingEX',
    buy: 'AIR add-on to RingEX.',
    price: 'Starts at $39 a month, with 100 minutes. 14-day free trial. The pricing page shows this plan as $39 + $30.',
    after: 'Same as standalone: $0.50 a minute, 30-second rounding, extra bundles available but not priced, and no rollover. AIR minutes are separate from RingEX or toll-free minutes.',
    other: 'RingEX is a separate phone plan, priced per user. US Core is $20 a user a month billed annually, or $30 a user a month billed monthly. Advanced and Ultra cost more. AIR is an add-on, not included, on Core, Advanced, and Ultra.',
    sourceHref: 'https://www.ringcentral.com/pricing/ai-receptionist',
    sourceLabel: 'AIR pricing page',
    sourceNote: 'Checked December 7, 2026.',
    sourceHref2: 'https://www.ringcentral.com/pricing/business-phone',
    sourceLabel2: 'RingEX pricing page',
  },
  {
    name: 'Spectrum Business Connect',
    buy: 'Spectrum Business Connect with RingCentral, AIR add-on.',
    price: '$39 per bundle of 100 minutes of use, as printed in Spectrum\'s Connect terms. RingCentral\'s December 2, 2026 blog states the same $39 figure and says that price was accurate as of the launch date.',
    after: 'RingCentral\'s blog: an alert when minutes run low, no overage charges, and calls fall back to a default auto-attendant. Spectrum\'s Connect terms print the $39-per-bundle price. They do not print the no-overage or fallback sentence.',
    other: 'You must already use, or add, Spectrum Business Connect with RingCentral. The blog also names Spectrum Business UC with RingCentral. Connect seat prices are separate and vary. This page does not flatten them into one number.',
    sourceHref: 'https://www.spectrum.com/policies/spectrum-business-connect-with-ringcentral-terms-of-service',
    sourceLabel: 'Spectrum Connect terms',
    sourceNote: 'Checked December 7, 2026.',
    sourceHref2: 'https://www.ringcentral.com/us/en/blog/spectrum-business-ringcentral-ai-receptionist/',
    sourceLabel2: 'RingCentral Spectrum blog, December 2, 2026',
  },
];
