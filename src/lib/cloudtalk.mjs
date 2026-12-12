// Sourced copy for the CloudTalk AI Receptionist vendor page.
// Figures were read on CloudTalk's own US pricing page and AI receptionist page
// on 12 December 2026, with the currency set to dollars (the page's USD view).
// FAQ answers are the same sentences shown in the body.

export const CLOUDTALK_SLUG = 'cloudtalk-ai-receptionist';

export const CLOUDTALK_TITLE = 'CloudTalk AI receptionist pricing: $79/mo';

export const CLOUDTALK_DESCRIPTION = "CloudTalk's AI Receptionist is $79/mo billed annually or $99/mo billed monthly for 200 minutes, after 50 free minutes. Checked December 12, 2026.";

export const CLOUDTALK_INTRO = "What CloudTalk's AI Receptionist costs at 200 to 2,500 minutes a month, what counts as a minute, and what happens when you go over, read from CloudTalk's own public pages.";

export const CLOUDTALK_LEAD = [
  "On CloudTalk's US pricing page, checked December 12, 2026, the AI Receptionist starts with 50 free minutes, once.",
  'After that, 200 minutes cost $79 a month billed annually, or $99 a month billed monthly.',
  'Bigger bundles go up to 2,500 minutes, and you can buy it without a CloudTalk phone plan.',
];

const cost = "CloudTalk's US pricing page, checked December 12, 2026, gives you 50 free minutes once. After that, 200 minutes cost $79 a month billed annually or $99 billed monthly. Larger bundles are 500 minutes ($159 or $199), 1,000 minutes ($239 or $299) and 2,500 minutes ($559 or $699). Prices exclude tax.";

const phonePlan = "No. CloudTalk's pricing page says you can buy an AI voice agent on its own, without paying for phone system seats, and that the phone line and AI models are included in the price. If your team already uses CloudTalk phones, the agent works in the same account and appears in your call flow.";

const minutes = "CloudTalk counts a minute whenever the agent is on a live call, inbound or outbound, and when you place a test call. Each call is billed per started minute, so 2 minutes 10 seconds counts as 3. You are not charged when a human answers instead, or while you build or edit the agent without calling.";

const overage = "Your agent keeps answering. Extra minutes bill from prepaid credit at your bundle's rate: $0.50 a minute on the 200, 500 and 1,000 bundles, and $0.35 on the 2,500 bundle. If your credit balance empties, CloudTalk says the agent stops answering, so it suggests turning on automatic top-up. Unused minutes reset on your billing date.";

const contract = "On the AI Receptionist plan, CloudTalk's pricing page shows a 12-month commitment on annual billing and a rolling monthly term, cancel any time, on monthly billing. The 50 free minutes have no minimum term. Moving to a bigger bundle applies immediately and is prorated, and moving down applies from your next billing cycle.";

const setup = "You set it up yourself, with no consultant. CloudTalk says you upload your information, pick a voice, test a call and go live. It can book into Google Calendar, Outlook, Calendly or Cal.com, detects the caller's language across 70+ languages, and logs calls to CRMs such as HubSpot, Salesforce, Pipedrive and Zoho.";

const baa = "CloudTalk's AI receptionist page says its controls support standards such as SOC 2, HIPAA, GDPR, CCPA and ISO 27001. The pages we checked do not say whether CloudTalk signs a HIPAA business associate agreement for this product, so ask CloudTalk in writing before you use it for patient calls.";

export const CLOUDTALK_ANSWERS = { cost, phonePlan, minutes, overage, contract, setup, baa };

export const CLOUDTALK_FAQS = [
  { q: 'How much does CloudTalk AI Receptionist cost?', a: cost },
  { q: 'Do I need a CloudTalk phone plan to use the AI Receptionist?', a: phonePlan },
  { q: 'What counts as a minute on CloudTalk?', a: minutes },
  { q: 'What happens when I use more minutes than my bundle?', a: overage },
  { q: 'Is there a contract, and can I change bundles?', a: contract },
  { q: 'How do I set up the CloudTalk AI Receptionist?', a: setup },
  { q: 'Will CloudTalk sign a HIPAA business associate agreement?', a: baa },
];

// CloudTalk's own "full rate ladder" (monthly price and over-the-bundle rate)
// and the annual price from the plan card, all read on 12 December 2026.
export const CLOUDTALK_BUNDLES = [
  { minutes: '50, once', annual: 'Free', monthly: 'Free', extra: '$0.50 a minute, pay as you go', rate: 'Not applicable' },
  { minutes: '200', annual: '$79/mo', monthly: '$99/mo', extra: '$0.50 a minute', rate: '$0.50' },
  { minutes: '500', annual: '$159/mo', monthly: '$199/mo', extra: '$0.50 a minute', rate: '$0.40' },
  { minutes: '1,000', annual: '$239/mo', monthly: '$299/mo', extra: '$0.50 a minute', rate: '$0.30' },
  { minutes: '2,500', annual: '$559/mo', monthly: '$699/mo', extra: '$0.35 a minute', rate: '$0.28' },
];

export const CLOUDTALK_SOURCES = {
  pricing: 'https://www.cloudtalk.io/pricing',
  receptionist: 'https://www.cloudtalk.io/ai-receptionist',
};
