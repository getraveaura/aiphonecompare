// Language rows for /best/multilingual/. Every sentence and price was read on
// the company's own page on 5 December 2026. A blank price means that page did
// not print one price we could confirm. Nothing here is estimated.

export const MULTILINGUAL_CHECKED = '2026-12-05';

export const multilingualShortAnswer = 'On official pages checked 5 December 2026, several AI receptionists include Spanish on the same plan, with no separate language fee. Dialzara starts at **$29** a month for 60 minutes (10 languages, including Spanish). Rosie starts at **$49** a month for 250 minutes. Smith.ai’s AI plans include English and Spanish and start at **$50** a month for 25 calls.';

export const multilingualLlms = 'On official pages checked 5 December 2026, Dialzara starts at $29 a month for 60 minutes, Rosie at $49 a month for 250 minutes, and Smith.ai’s AI plans at $50 a month for 25 calls, with Spanish included on those plans. A starting price is not the monthly bill.';

const cost = 'On official pages checked 5 December 2026, published starting prices include Dialzara at $29 a month for 60 minutes, Rosie at $49 a month for 250 minutes, Zinng at $49 a month for 300 minutes, and Smith.ai’s AI Basic plan at $50 a month for 25 calls. A starting price is not your monthly bill. Use the cost calculator.';
const extra = 'Many AI plans checked on 5 December 2026 include Spanish or a stated language set with no separate language fee, including Dialzara, Rosie, Smith.ai’s AI plans, Abby Connect, Goodcall, and others in the table. That is not a universal rule. Smith.ai’s live plans list a Dedicated Spanish line add-on at $1.00 per call. Always read the company’s own pricing page.';
const difference = 'A bilingual AI receptionist is software that can talk with the caller in English or Spanish. A live bilingual receptionist is a person who speaks both languages. Abby Connect includes both on one plan. Ruby is a live service and includes bilingual answering at no extra plan cost. Those live prices do not belong in the AI price range.';
const which = 'This site does not pick a winner. A company is listed only when its own website, on the check date, says it handles Spanish or lists the languages it supports. Use the table for the sourced wording and price, and place a test call in Spanish before you buy.';
const switching = 'Some companies say the AI can change language during the call, including Dentina’s Premium plan, Lexidesk, Viva AI, JustCall, and Reception.ai, as read on 5 December 2026. Rondah hears English, Spanish, or French in the caller’s first words. Others do not describe a mid-call change. Ask them, and test a Spanish call with a full name and a street address.';
const fit = 'It can be, if the company’s own page includes Spanish or the languages your callers use, the plan covers your call volume, and you can transfer to a person when needed. For plumbing, Avec Peanut says Spanish is not available yet. Clinics should also read any sourced privacy-agreement note on the vendor page.';

export const multilingualAnswers = { cost, extra, difference, which, switching, fit };

export const multilingualFaqs = [
  { q: 'How much does a multilingual or Spanish-speaking AI receptionist cost?', a: cost },
  { q: 'Do AI receptionists charge extra for Spanish?', a: extra },
  { q: 'What is the difference between a bilingual AI receptionist and a live bilingual receptionist?', a: difference },
  { q: 'Which AI receptionists speak Spanish?', a: which },
  { q: 'Can an AI receptionist switch languages during a call?', a: switching },
  { q: 'Is a Spanish-speaking AI receptionist a good fit for a plumber, auto shop, or clinic?', a: fit },
];

export const multilingualRows = [
  {
    name: 'Abby Connect',
    slug: 'abby-connect',
    languages: 'Bilingual support: English and Spanish answering.',
    handled: 'Both. You can choose a human receptionist, the AI, or both.',
    price: '$164/month for 50 Abby Minutes. AI time uses half an Abby Minute. Also $329 for 100, $599 for 200, and $1,380 for 500.',
    sources: [{ href: 'https://www.abby.com/pricing/', label: 'abby.com/pricing' }],
  },
  {
    name: 'Avec Peanut',
    slug: 'avec-peanut',
    languages: '“Does it handle Spanish-speaking callers? Not yet. Spanish is the next thing I’m adding.”',
    handled: 'Not available yet',
    price: '$523 a month, unlimited calls up to 1,000 a month, plus $385 one-time setup.',
    sources: [{ href: 'https://www.avecpeanut.com/ai-answering-service', label: 'avecpeanut.com/ai-answering-service' }],
  },
  {
    name: 'Dental Intelligence',
    slug: 'dental-intelligence',
    languages: '“Instant, clear answers in almost any language.” The page also says the AI uses multiple languages and auto-detects them. It does not name Spanish.',
    handled: 'AI. Spanish is not named.',
    price: '',
    priceNote: 'No price is printed on the AI receptionist page.',
    sources: [{ href: 'https://www.dentalintel.com/ai-receptionist', label: 'dentalintel.com/ai-receptionist' }],
  },
  {
    name: 'Dentina',
    slug: 'dentina',
    languages: 'Standard: English + Spanish. Premium: up to 57 languages. Premium detects the caller’s language and can switch mid-call.',
    handled: 'AI',
    price: 'Standard from $299/month, billed annually, per location, up to 3 providers. Premium from $399/month, billed annually, on the same basis.',
    sources: [{ href: 'https://dentina.ai/', label: 'dentina.ai' }],
  },
  {
    name: 'Dialzara',
    slug: 'dialzara',
    languages: '10 languages, including English and Spanish, on the inbound plans.',
    handled: 'AI',
    price: '$29/month for 60 minutes, then $0.48/min. Also $99 for 220 minutes, $199 for 500, and $349 for 1,000.',
    sources: [{ href: 'https://dialzara.com/pricing', label: 'dialzara.com/pricing' }],
  },
  {
    name: 'Futuro AI',
    slug: 'futuro-ai',
    languages: '“No extra charge for additional languages: all 53 languages are included.” Spanish is not named on its own.',
    handled: 'AI',
    price: 'Small business $200–$1,000/month for unlimited inbound calls. Mid-market and enterprise $0.10–$0.30 per call.',
    sources: [{ href: 'https://www.futurocorp.com/pricing', label: 'futurocorp.com/pricing' }],
  },
  {
    name: 'Goodcall',
    slug: 'goodcall',
    languages: '“Goodcall is an AI phone agent that answers business calls 24/7 in English and Spanish.”',
    handled: 'AI',
    price: 'Starter $79/month for 100 unique customers, then 79¢ each. Growth $129/month. Scale $299/month. No per-minute charges.',
    sources: [
      { href: 'https://www.goodcall.com/answering-services/bilingual-answering-service', label: 'goodcall.com bilingual page' },
      { href: 'https://www.goodcall.com/pricing', label: 'goodcall.com/pricing' },
    ],
  },
  {
    name: 'Hona Voice AI',
    slug: 'hona-voice-ai',
    languages: '“Voice AI currently detects and supports 31 languages.” Spanish is not named.',
    handled: 'AI',
    price: '$200/month for 100 minutes, plus a $249 one-time implementation fee. Month to month. Built for law firms.',
    sources: [{ href: 'https://www.hona.com/hona-voice-ai-pricing', label: 'hona.com/hona-voice-ai-pricing' }],
  },
  {
    name: 'JustCall',
    slug: 'justcall',
    languages: '“Speaks 14 languages: Answers in the caller’s language and switches languages mid-call.” Spanish is not named in that sentence.',
    handled: 'AI, as an add-on to JustCall phone plans',
    price: 'Phone plans from $29/user/month, billed annually, with a 2-user minimum. The AI Voice Agent add-on includes the first 100 minutes, then volume discounts down to $0.15/min. A standalone monthly price for the agent alone is not printed.',
    sources: [
      { href: 'https://justcall.io/product/ai-voice-agent/multilingual-support/', label: 'justcall.io multilingual support' },
      { href: 'https://justcall.io/pricing/', label: 'justcall.io/pricing' },
    ],
  },
  {
    name: 'Lexidesk',
    slug: 'lexidesk',
    languages: '60+ languages on phone and chat, including Spanish and Portuguese. It detects the caller’s language and switches mid-conversation.',
    handled: 'AI',
    price: '',
    priceNote: 'One flat monthly fee. The pricing page does not print a dollar amount.',
    sources: [{ href: 'https://lexidesk.ai/pricing', label: 'lexidesk.ai/pricing' }],
  },
  {
    name: 'Mango Voice (Margo)',
    slug: 'mango-voice-margo',
    languages: '“Margo speaks 13+ languages.” The Complete plan on the dental page also lists 13+ languages.',
    handled: 'AI',
    price: 'AI Suite $419/month on the pricing page, including the AI receptionist. On the dental practices page, Margo is on the Complete plan at $449/month.',
    sources: [
      { href: 'https://mangovoice.com/pricing', label: 'mangovoice.com/pricing' },
      { href: 'https://mangovoice.com/dental/practices', label: 'mangovoice.com/dental/practices' },
    ],
  },
  {
    name: 'My AI Front Desk',
    slug: 'my-ai-front-desk',
    languages: '“20+ languages.” Spanish is not named.',
    handled: 'AI',
    price: '$99/month, or $79/month billed annually, including 200 voice minutes.',
    sources: [{ href: 'https://www.myaifrontdesk.com/pricing', label: 'myaifrontdesk.com/pricing' }],
  },
  {
    name: 'Phonely',
    slug: 'phonely',
    languages: '“1,000+ voice options across 50+ languages.” Spanish is not named.',
    handled: 'AI',
    price: 'Starter $50/month, billed monthly, for 200 minutes. The page also shows $33/month billed annually.',
    sources: [{ href: 'https://www.phonely.ai/pricing', label: 'phonely.ai/pricing' }],
  },
  {
    name: 'Reception.ai',
    slug: '',
    languages: '90+ languages on all plans. The comparison table says it detects the caller’s language and switches mid-call. Spanish is not named.',
    handled: 'AI. This is not the ElevenLabs Agents price list.',
    price: 'Basic is $1 for the first month, then $29/month for 75 phone minutes, then $0.40/min. Plus is $79/month for 275 minutes, then $0.32/min. Premium is $199/month for 1,000 minutes, then $0.22/min.',
    sources: [{ href: 'https://www.reception.ai/pricing', label: 'reception.ai/pricing' }],
  },
  {
    name: 'Rondah AI',
    slug: 'rondah-ai',
    languages: '“Rondah hears English, Spanish or French in the caller’s first words, and answers and books in it.”',
    handled: 'AI. The page describes the first words of the call, not a mid-call switch.',
    price: 'Single Location $750/month, month to month, no setup fee. Online scheduling +$150/month. Multi-location and DSO pricing is custom.',
    sources: [
      { href: 'https://www.rondah.ai/', label: 'rondah.ai' },
      { href: 'https://rondah.ai/pricing', label: 'rondah.ai/pricing' },
    ],
  },
  {
    name: 'Rosie',
    slug: 'rosie',
    languages: '“English & Spanish on every call.” The page does not describe a mid-call switch.',
    handled: 'AI',
    price: 'Professional $49/month for 250 minutes. Scale $149/month for 1,000 minutes. Growth $299/month for 2,000 minutes.',
    sources: [{ href: 'https://heyrosie.com/pricing', label: 'heyrosie.com/pricing' }],
  },
  {
    name: 'Ruby',
    slug: 'ruby',
    languages: '“Bilingual answering is included in all Ruby plans at no additional cost.” A receptionist who speaks only English can transfer a Spanish call to a bilingual coworker. The pricing page also says “24/7 Spanish and bilingual call handling available.”',
    handled: 'Live bilingual staff, not an AI receptionist',
    price: '',
    priceNote: 'Not confirmed as one price. The pricing page prints a 50-minute plan at both $255/month and $250/month, and it does not print the extra-minute rate.',
    sources: [
      { href: 'https://www.ruby.com/bilingual-answering-service/', label: 'ruby.com/bilingual-answering-service' },
      { href: 'https://www.ruby.com/plans-and-pricing/', label: 'ruby.com/plans-and-pricing' },
    ],
  },
  {
    name: 'Sameday AI',
    slug: 'sameday-ai',
    languages: '“English and Spanish” on the Launch and Scale plans.',
    handled: 'AI',
    price: 'Launch starts at $449/month for 500 minutes. Scale starts at $789/month for 1,000 minutes.',
    sources: [{ href: 'https://sameday.ai/pricing', label: 'sameday.ai/pricing' }],
  },
  {
    name: 'Smith.ai, AI plans',
    slug: 'smith-ai',
    languages: '“Bilingual call handling. Conversational fluency in English and Spanish.” The product page says “EN + ES fluency” is included on every plan.',
    handled: 'AI, with a transfer to a live agent when needed',
    price: 'Basic $50/month for 25 calls, then $3.00/call. Pro from $150/month. The pricing page also prints $270 and $500 monthly bands. Custom from $500/month.',
    sources: [
      { href: 'https://smith.ai/pricing/ai-receptionist', label: 'smith.ai/pricing/ai-receptionist' },
      { href: 'https://smith.ai/ai-receptionist', label: 'smith.ai/ai-receptionist' },
    ],
  },
  {
    name: 'Smith.ai, live receptionist plans',
    slug: 'smith-ai',
    languages: 'Dedicated Spanish line: “Every call answered in Spanish by a fluent Spanish-speaking agent.” The bilingual page also says live plans can answer in English or Spanish.',
    handled: 'Live bilingual staff',
    price: 'Starter $300/month for 30 calls. Basic $810/month for 90 calls. Pro $2,100/month for 300 calls. Dedicated Spanish line +$1.00 per call.',
    sources: [
      { href: 'https://smith.ai/pricing/receptionists', label: 'smith.ai/pricing/receptionists' },
      { href: 'https://smith.ai/features/bilingual-answering-service', label: 'smith.ai bilingual feature' },
    ],
  },
  {
    name: 'Viva AI',
    slug: 'viva-ai',
    languages: '“100+ languages” and “Viva switches mid-call.”',
    handled: 'AI',
    price: 'Gold $349/month for 4,000 credits. Platinum $899/month for 7,000. Diamond $1,199/month for 12,000. Unlimited is $350/month for the first provider, plus $150 per added provider.',
    sources: [{ href: 'https://www.getviva.ai/', label: 'getviva.ai' }],
  },
  {
    name: 'Zinng.ai',
    slug: 'zinng-ai',
    languages: '“Speaks fluent English, Spanish, and many other languages.” The FAQ says 63 languages and dialects, and the list includes Spanish and Spanish (Latin America).',
    handled: 'AI. The page does not describe a mid-call switch.',
    price: 'Essentials $49/month for 300 minutes. Pro $99/month for 700. Growth $149/month for 1,000. Scale $249/month for 2,000. Done-for-you setup is included. 7-day trial.',
    sources: [{ href: 'https://zinng.ai/', label: 'zinng.ai' }],
  },
];

export const multilingualSlugs = new Set(multilingualRows.map((row) => row.slug).filter(Boolean));
