// Hand-written page copy for the vendor pages Google shows most (brief:
// 2026-12-12 top 10 vendor differentiation). Every price and feature below was
// read on the vendor's own pages on the date in "checked". Third-party figures
// are attributed by name; anything we could not confirm is left out.
// The FAQ text here is also the FAQPage schema, so the two always match.

export const PROFILE_CHECKED = '2026-12-12';

export const vendorProfiles = {
  keragon: {
    intro: 'Keragon is a healthcare workflow platform with AI agents. Read this before you compare it with a flat-price phone answering plan.',
    summary: [
      'Keragon connects a practice’s records system and tools, then runs **AI agents and workflows** on top. You pay by plan, with a monthly pool of **workflow runs** and **agent credits**.',
      'It suits a practice or digital health team that is happy to build workflows. An owner who just wants calls answered for one flat price will find a simpler fit elsewhere.',
    ],
    bestFor: ['Practices that want their EHR and other tools to work together', 'Digital health teams building their own AI agents', 'Teams that want a BAA included on every plan'],
    notFor: ['An owner who only wants the phone answered', 'A practice with nobody to set up and look after workflows'],
    plans: {
      source: 'https://www.keragon.com/pricing',
      head: ['Plan', 'Monthly billing', 'Annual billing', 'Each month'],
      rows: [
        ['Starter', '$149/mo', '$99/mo ($1,188 a year)', '200 workflow runs, 5,000 agent credits, 3 published agents or workflows, self-help support'],
        ['Professional', '$399/mo', '$269/mo ($3,228 a year)', '2,000 workflow runs, 15,000 agent credits'],
        ['Scale Up', '$1,499/mo', '$995/mo ($11,940 a year)', '20,000 workflow runs, 100 published agents or workflows'],
        ['Enterprise', 'Custom', 'Custom', 'Custom run pool, dedicated success manager and SLA'],
      ],
    },
    included: [
      'Keragon defines a run as one execution of a published workflow. Test runs are free; failed runs count.',
      'Agent credits are a separate meter: each agent action uses a few credits, depending on the task.',
      'The pricing page offers a 14-day free trial with no credit card.',
      'A “human checkpoints” setting makes a person review and approve a sensitive agent action before it happens.',
    ],
    privacy: [
      'Pricing page wording: “HIPAA-compliant · SOC 2 Type II · BAA included on all plans”.',
      'The integrations page says 400+ tools and 50+ EHRs, naming Athenahealth, Healthie, DrChrono, Tebra, Elation, eClinicalWorks, ModMed, Open Dental and Epic Systems, among others.',
    ],
    historyNote: 'Annual and monthly Starter prices have read $99 and $149 since our first check in November 2026.',
    faqs: [
      { q: 'How much does Keragon cost per month?', a: 'Starter is $149 a month billed monthly, or $99 a month billed annually ($1,188 a year). Professional is $399 monthly or $269 a month annually, and Scale Up is $1,499 monthly or $995 a month annually, per keragon.com/pricing on 12 December 2026.' },
      { q: 'What counts as a run in Keragon pricing?', a: 'Keragon counts one run each time a published workflow executes. Test runs are free and failed runs still count. AI agent work is metered separately in agent credits.' },
      { q: 'Is Keragon an AI receptionist?', a: 'Not on its own. It is a workflow and AI agent platform for healthcare. Answering calls depends on how you build it and which voice tools you connect.' },
    ],
    questions: ['Which of my systems does Keragon connect to today?', 'How many workflow runs and agent credits will a normal month use?', 'Who builds the workflows, and who fixes them when something changes?'],
    alternatives: [
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'a ready-made dental phone answerer at one flat monthly price.' },
      { slug: 'viva-ai', name: 'Viva AI', why: 'dental call answering with published credit and unlimited plans.' },
      { slug: 'nexhealth', name: 'NexHealth', why: 'patient scheduling, forms and reminders rather than custom workflows.' },
    ],
    related: [['/best/dentists/', 'AI receptionists for dentists'], ['/cost/dental/', 'What a dental office pays'], ['/cost/billing-models/', 'How answering tools bill']],
    offer: 'Not sure a workflow platform is what your front desk needs? We’ll check it against your phone setup.',
  },

  nexhealth: {
    intro: 'NexHealth is patient scheduling and communication software for dental and medical practices. It does not print a price.',
    summary: [
      'NexHealth sells **online booking, patient communication, payments and insurance tools**, plus an integration platform for developers. We did not find an AI phone receptionist on the pages we read.',
      'It suits a practice that wants scheduling, forms and reminders in one system. A practice that wants calls answered by AI should look at a dedicated answering tool.',
    ],
    bestFor: ['Dental and medical practices that want online booking and reminders', 'Practices that want to read and write data in their records system', 'Offices stuck in a contract with another vendor'],
    notFor: ['A practice that wants AI to answer phone calls', 'Anyone who wants to see a price before talking to sales'],
    plans: {
      source: 'https://www.nexhealth.com/pricing',
      head: ['What the page says', 'Details'],
      rows: [
        ['Price', '“Get pricing for your practice.” No plan price is printed.'],
        ['In every package', 'EHR integration through the NexHealth Synchronizer, HIPAA compliance and security, white-glove support'],
        ['Cancelling', 'No cancellation fees'],
        ['Monthly contract', 'Give notice before your next full billing cycle; that cycle is your last'],
        ['Annual contract', '90 days’ notice not to renew'],
      ],
    },
    included: [
      'The Synchronizer reads and writes data in your health record system automatically.',
      'NexHealth says it will buy out your contract with your current vendor so you can switch.',
      'Its homepage lists four product areas: scheduling, communications, payments and insurance.',
    ],
    privacy: [
      'Pricing page: patient data is encrypted at rest, and HIPAA compliance is part of every package.',
      'A Keragon blog article reports NexHealth at about $350 a month and names practice systems it connects to. NexHealth does not publish either, so we do not treat them as confirmed.',
    ],
    historyNote: 'NexHealth has never printed a plan price during our tracking, so there is no price change to log.',
    faqs: [
      { q: 'How much does NexHealth cost?', a: 'NexHealth does not publish a price. Its pricing page asks you to describe your practice to get a quote. A Keragon article reports about $350 a month, which we could not confirm on NexHealth’s own site.' },
      { q: 'What are the alternatives to NexHealth?', a: 'For AI phone answering in a dental office, Rondah AI and Viva AI publish their prices. Weave combines a phone system with texting and payments. Arini focuses on dental groups and does not print a price.' },
      { q: 'Can I cancel NexHealth, and how much notice do I need?', a: 'NexHealth says there are no cancellation fees. On a monthly contract you give notice before the next full billing cycle. On an annual contract you give 90 days’ notice not to renew.' },
    ],
    questions: ['What will my practice pay each month, in writing?', 'Does any part of the package answer phone calls, or only booking and texting?', 'Which records system will the Synchronizer connect to in my office?'],
    alternatives: [
      { slug: 'weave', name: 'Weave', why: 'a phone system with texting, payments and scheduling tools, from $199 a month.' },
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'an AI phone answerer for dental offices with a published monthly price.' },
      { slug: 'viva-ai', name: 'Viva AI', why: 'dental AI answering with credit or unlimited plans on the page.' },
    ],
    related: [['/best/dentists/', 'AI receptionists for dentists'], ['/cost/medical/', 'What a medical office pays'], ['/pricing/', 'Starting prices side by side']],
    offer: 'Weighing booking software against an AI answerer? We’ll look at your calls and tell you which gap is bigger.',
  },

  'rondah-ai': {
    intro: 'Rondah AI answers phone calls for dental offices. It prints one price for a single location, with the first month at $0.',
    summary: [
      'Rondah answers and books dental calls around the clock. A single location pays **$0 for the first month, then $750 a month**, month to month, with no setup fee.',
      'It suits one dental office that wants a flat monthly price and no contract. Groups and DSOs get a custom quote.',
    ],
    bestFor: ['A single dental office that wants one flat monthly price', 'Practices with English, Spanish or French speaking patients', 'Offices on Dentrix, Open Dental, Eaglesoft and other listed systems'],
    notFor: ['Businesses outside dentistry', 'A practice that needs outbound calling right now'],
    plans: {
      source: 'https://www.rondah.ai/pricing',
      head: ['Option', 'Price', 'Notes'],
      rows: [
        ['Single Location', '$0 first month, then $750 a month', 'Month to month, cancel anytime, no contract or setup fee'],
        ['Online scheduling', '+$150/mo', 'Can be added later from the console'],
        ['Outbound calling', 'Coming soon', 'Patient recall texts are available for configured practices'],
        ['Multi-location and DSOs', 'Custom', 'Enterprise single sign-on and role-based access included'],
      ],
    },
    included: [
      'Billing starts when your practice goes live, not when you sign up.',
      'Each caller gets a separate conversation, so several calls can be answered at once.',
      'Rondah shows outcomes, summaries and transcripts for each call, and flags the ones that need another look.',
      'Canadian practices are billed in CAD; no CAD amount is printed. No call cap or extra-use rate is printed.',
    ],
    privacy: [
      'Pricing FAQ: “Every practice signs a BAA with us.”',
      'Its integrations directory lists ABELDent, athenahealth, Carestream Dental, Cloud 9, Curve, Denticon, Dentitek, Dentrix, Dolphin, Eaglesoft, Open Dental, Sensei, TDO and Tracker.',
    ],
    historyNote: 'On 13 November 2026 Rondah printed no price and its pricing page returned 404. By 30 November it showed $750 a month. On 12 December the page added “$0 first month”.',
    faqs: [
      { q: 'What is Rondah AI?', a: 'Rondah AI is an AI receptionist built for dental practices. It answers calls day and night, books into the practice’s scheduling system, and replies in English, Spanish or French.' },
      { q: 'How much does Rondah AI cost?', a: 'One location pays $0 for the first month, then $750 a month, month to month with no setup fee. Online scheduling adds $150 a month. Groups and DSOs are quoted separately.' },
      { q: 'Does Rondah work with Dentrix, Open Dental or Eaglesoft?', a: 'Yes, all three are in Rondah’s integrations list, along with athenahealth, Curve, Denticon and others. Custom connections are scoped separately.' },
    ],
    questions: ['Which scheduling actions are switched on for my practice software?', 'What happens to calls the AI flags for a person after hours?', 'Will I need the $150 online scheduling add-on?'],
    alternatives: [
      { slug: 'viva-ai', name: 'Viva AI', why: 'dental answering from $349 a month on credits, or $350 per provider unlimited.' },
      { slug: 'arini', name: 'Arini', why: 'aimed at dental groups, with outbound reactivation; no published price.' },
      { slug: 'peerlogic', name: 'Peerlogic', why: 'a phone system with call insights; its AI voice assistant starts at $699.' },
    ],
    related: [['/best/dentists/', 'AI receptionists for dentists'], ['/cost/dental/', 'What a dental office pays'], ['/best/multilingual/', 'Spanish and multilingual answering']],
    offer: 'Thinking about Rondah for your office? We’ll test your call flow before you commit.',
  },

  arini: {
    intro: 'Arini builds AI agents for healthcare groups, with dental practices as its main examples. It does not list a price.',
    summary: [
      'Arini calls itself “Healthcare Agents at Scale” and sells three things: **AI Patient Engagement**, an **Enterprise AI Partner** service, and **Watchtower** reporting.',
      'Its homepage speaks to groups of 1–20, 20–100 and 100+ locations. A solo office that wants to see a price and sign up online may prefer a vendor that prints one.',
    ],
    bestFor: ['Dental groups and DSOs with several locations', 'Practices that want outbound reactivation as well as inbound calls', 'Groups that want reporting across every location'],
    notFor: ['A solo office that wants a published price', 'Anyone who wants to sign up without a sales call'],
    plans: {
      source: 'https://www.arini.ai/',
      head: ['Product', 'What Arini says it does'],
      rows: [
        ['AI Patient Engagement', 'Answer every call and bring inactive patients back into care'],
        ['Enterprise AI Partner', 'Its engineers build and launch custom AI systems with your team'],
        ['Watchtower', 'Tracks how every AI agent, workflow and location performs'],
        ['Price', 'Not printed. Keragon’s blog reports a starting point around $249 a month; Arini does not confirm it'],
      ],
    },
    included: [
      'Inbound voice AI for calls you would otherwise miss, including after hours.',
      'Outbound reactivation campaigns and automated appointment confirmations.',
      'Online scheduling, and agents that Arini says can be deployed “in days”.',
    ],
    privacy: [
      'We could not open arini.ai/pricing on 12 December 2026, and the homepage text we read lists no compliance badges or named integrations. We leave those out until Arini publishes them.',
    ],
    historyNote: 'Arini has not printed a price at any check since we started tracking. Its /pricing address returned 404 on 7 December 2026.',
    faqs: [
      { q: 'How much does Arini cost?', a: 'Arini does not publish a price on its website. A Keragon blog article reports a starting point around $249 a month, which we could not confirm with Arini.' },
      { q: 'Who is Arini built for?', a: 'Healthcare groups, with dental practices as the main examples. The homepage is organized around groups of 1–20, 20–100 and 100+ locations.' },
      { q: 'Does Arini make outbound calls?', a: 'Yes. The homepage describes outbound reactivation campaigns to bring inactive patients back, and automated confirmations to reduce no-shows.' },
    ],
    questions: ['What will a group of our size pay per location?', 'Which practice systems does Arini book into for us?', 'Will you sign a BAA before go-live, and can we see it?'],
    alternatives: [
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'dental call answering with a printed single-location price.' },
      { slug: 'viva-ai', name: 'Viva AI', why: 'dental answering with published credit and per-provider plans.' },
      { slug: 'weave', name: 'Weave', why: 'a full phone and patient-messaging platform with an AI receptionist in early access.' },
    ],
    related: [['/best/dentists/', 'AI receptionists for dentists'], ['/cost/dental/', 'What a dental office pays'], ['/price-index/', 'The AI receptionist price index']],
    offer: 'Comparing Arini with vendors that print a price? We’ll run the numbers for your locations.',
  },

  'smith-ai': {
    intro: 'Smith.ai sells an AI receptionist priced per call, with live receptionists available when a call needs a person.',
    summary: [
      'Smith.ai’s AI receptionist starts at **$50 a month for 25 calls**, then moves to call bands on its Pro and Custom plans.',
      'It suits law firms and service businesses that want AI first, with a live person a transfer away. The live receptionists cost extra, per call.',
    ],
    bestFor: ['Law firms and service businesses doing intake by phone', 'Owners who want to test with a small call bundle first', 'Callers who speak English or Spanish'],
    notFor: ['A practice that needs a signed BAA, unless Smith.ai confirms one in writing', 'Very high volumes where a per-call price adds up quickly'],
    plans: {
      source: 'https://smith.ai/pricing/ai-receptionist',
      head: ['Plan', 'Monthly price', 'Rate per call', 'Extra calls'],
      rows: [
        ['Basic', '$50 for 25 calls', '$2.00', '$3.00 each'],
        ['Pro', '$150 (75 calls), $270 (150), $500 (300)', '$2.00, $1.80, $1.67', '$2.50, $2.30, $2.17 each'],
        ['Custom', '$500 (300 calls), $800 (500), $1,000+ (1,000+)', '$1.67, $1.60, custom', '$2.17, $2.10, custom'],
      ],
    },
    included: [
      'Basic comes with a 30-day money-back guarantee.',
      'Every plan includes 24/7 call handling, lead qualification and intake, booking and routing, recordings, transcripts and summaries.',
      'Pro adds dedicated onboarding, an account manager and live phone, email and chat support. Custom adds full-service setup, custom AI prompting and multi-location support.',
      'Smith.ai says set-up takes about 15 minutes, and its Quality Studio runs simulated calls before you go live.',
    ],
    privacy: [
      'The AI receptionist pages we read on 12 December 2026 do not mention HIPAA or a BAA. Ask Smith.ai directly before patient details are spoken.',
      'Its integrations page lists tools such as 8am MyCase and Calendly; check your own software there.',
    ],
    historyNote: 'On 22 November 2026 Smith.ai began printing monthly totals for Pro. On 5 December 2026 its free 25-call plan was replaced by the $50 Basic plan.',
    faqs: [
      { q: 'How much does Smith.ai cost?', a: 'The AI receptionist starts at $50 a month for 25 calls on Basic. Pro runs $150 for 75 calls up to $500 for 300, and Custom goes from $500 to $1,000 or more, per smith.ai on 12 December 2026.' },
      { q: 'Is Smith.ai an AI or a live answering service?', a: 'Both. The AI receptionist answers first. When a call needs a person, Smith.ai’s North America-based receptionists can take it as a per-call add-on.' },
      { q: 'What happens if I go over my calls?', a: 'Each extra call is billed at the plan’s extra rate: $3.00 on Basic, and $2.10 to $2.50 on Pro and Custom, depending on the band.' },
    ],
    questions: ['Which band fits my real monthly call count, including spam?', 'What does a live transfer cost per call on my plan?', 'Can intake answers go straight into my case or practice software?'],
    alternatives: [
      { slug: 'ruby', name: 'Ruby', why: 'live human receptionists billed by the minute.' },
      { slug: 'goodcall', name: 'Goodcall', why: 'AI answering billed per unique caller rather than per call.' },
      { slug: 'justcall', name: 'JustCall', why: 'a business phone system with a per-minute AI voice agent.' },
    ],
    related: [['/cost/smith-ai/', 'Smith.ai cost at your call volume'], ['/compare/smith-ai-vs-ruby/', 'Smith.ai vs Ruby'], ['/best/law-firms/', 'AI receptionists for law firms']],
    offer: 'Want to know which Smith.ai band you’d really land in? We’ll count your calls with you.',
  },

  peerlogic: {
    intro: 'Peerlogic is a phone system with AI call insights for dental and veterinary practices. Its AI voice assistant is on the higher plan only.',
    summary: [
      'Peerlogic’s **$399 Professional** plan is a phone system with AI transcription and call insights, without the Aimee voice assistant. **Aimee starts on the $699 Premium** plan.',
      'It suits a dental or vet practice replacing its phones and wanting insight into every call. A practice keeping its current phones may want a separate AI answerer.',
    ],
    bestFor: ['Dental and veterinary practices replacing their phone system', 'Offices that want call transcripts and missed-lead alerts', 'Multi-location groups (Enterprise plan)'],
    notFor: ['A practice that only wants an AI answering add-on', 'Anyone expecting AI voice answering on the $399 plan'],
    plans: {
      source: 'https://www.peerlogic.com/pricing-page',
      head: ['Plan', 'Price', 'Includes'],
      rows: [
        ['Professional', '$399/month', 'VoIP phone with one voice line, eFax, AI call transcription and summaries, practice-management sync, opportunity alerts, missed-call-to-text. No Aimee voice assistant.'],
        ['Premium', '$699/month', 'Everything in Professional, plus Aimee voice, text and chat, AI actions and tasks, website chat, unified analytics, priority support'],
        ['Enterprise', 'Custom, no price printed', 'Multi-location analytics, dedicated account manager, API access, custom voice models'],
      ],
    },
    included: [
      'Extra voice lines are $35 a month each and extra fax lines $20 a month each.',
      'Number porting is included. Yealink desk phones are priced by model.',
      'The page prints no call cap and no extra-use rate.',
    ],
    privacy: [
      'Pricing page: HIPAA-compliant infrastructure and SOC 2 certified. The page does not mention a BAA.',
      'The pricing page says “practice management sync” without naming systems, so ask which one you use is supported.',
    ],
    historyNote: 'Professional at $399 and Premium at $699 have not moved since our 30 November 2026 check.',
    faqs: [
      { q: 'Does the $399 Peerlogic plan include the AI voice assistant?', a: 'No. Peerlogic’s comparison table shows the Aimee voice assistant on Premium at $699 a month and Enterprise, not on the $399 Professional plan.' },
      { q: 'Does Peerlogic work for veterinary clinics?', a: 'Yes. Its pricing page is titled for dental and vet practices, and its homepage has a section on Aimee as a receptionist for veterinary clinics.' },
      { q: 'What do extra phone lines cost?', a: 'Extra voice lines are $35 a month each and extra fax lines are $20 a month each. Porting your existing number is included.' },
    ],
    questions: ['Does Premium’s Aimee answer every call, or only overflow and after hours?', 'Which practice software does your sync support in my office?', 'Will you sign a BAA, and when?'],
    alternatives: [
      { slug: 'weave', name: 'Weave', why: 'a healthcare phone platform from $199 a month with texting and payments.' },
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'AI answering for dental offices that keeps your current phones.' },
      { slug: 'viva-ai', name: 'Viva AI', why: 'dental AI answering with a 30-day trial and published plans.' },
    ],
    related: [['/best/veterinarians/', 'AI receptionists for veterinarians'], ['/best/dentists/', 'AI receptionists for dentists'], ['/cost/dental/', 'What a dental office pays']],
    offer: 'Deciding between Professional and Premium? We’ll look at how many calls you miss today.',
  },

  ruby: {
    intro: 'Ruby is a live human receptionist service, not an AI. You buy a monthly bundle of receptionist minutes.',
    summary: [
      'Ruby’s receptionists are **real people**. Call plans run from **$255 for 50 minutes** to $8,075 for 2,500 minutes a month, per Ruby’s help center.',
      'It suits a small business that wants a person on every call and can plan around minutes. An owner chasing the lowest price per call will usually pay less with AI.',
    ],
    bestFor: ['Businesses that want a live person on every call', 'Firms that also want website chat answered', 'Callers who need bilingual answering'],
    notFor: ['Owners looking for the lowest cost per call', 'Anyone who wants an AI voice'],
    plans: {
      source: 'https://rubyhelpcenter.helpjuice.com/billing-plans/am-i-on-the-right-billing-plan',
      head: ['Plan', 'Minutes', 'Monthly price', 'Extra minute'],
      rows: [
        ['Call Ruby 50', '50', '$255', '$5.55'],
        ['Call Ruby 100', '100', '$405', '$4.60'],
        ['Call Ruby 200', '200', '$740', '$4.50'],
        ['Call Ruby 350', '350', '$1,245', '$4.35'],
        ['Call Ruby 500', '500', '$1,770', '$4.10'],
        ['Call Ruby 750', '750', '$2,625', '$3.95'],
        ['Call Ruby 1,000', '1,000', '$3,445', '$3.75'],
        ['Call Ruby 1,500', '1,500', '$5,045', '$3.60'],
        ['Call Ruby 2,000', '2,000', '$6,575', '$3.50'],
        ['Call Ruby 2,500', '2,500', '$8,075', '$3.40'],
      ],
    },
    included: [
      'Chat bundles on ruby.com: 10 chats for $115, 30 for $268 and 50 for $416.',
      'Plans page: 24/7 phone and website coverage, custom greetings, payment collection, scheduling and outbound call help.',
      'Ruby says there are no extra fees for activation, onboarding or setup.',
      'After a three-billing-cycle calibration window you can upgrade any time; downgrades need three billing periods on the same plan.',
    ],
    privacy: [
      'Plans page wording: “HIPAA-compliant services available” and “24/7 bilingual call answering available”.',
    ],
    historyNote: 'Ruby’s help center raised every call bundle on 1 December 2026. The call prices above come from the help-center article dated 9 December 2026; the ruby.com plans page we read on 12 December showed chat bundles only.',
    faqs: [
      { q: 'How much does Ruby cost?', a: 'Ruby’s help center lists call plans from $255 a month for 50 receptionist minutes up to $8,075 for 2,500 minutes. Chat bundles start at $115 for 10 chats.' },
      { q: 'Is Ruby an AI answering service or live people?', a: 'Live people. Ruby’s plans page describes trained virtual receptionists and 100% live communication on calls and website chat.' },
      { q: 'What happens if I go over my minutes?', a: 'Extra minutes are billed at your plan’s rate, from $5.55 a minute on the 50-minute plan down to $3.40 on the 2,500-minute plan.' },
    ],
    questions: ['How long is my average call, so I can pick the right minute bundle?', 'Which plan does my first three months of calibration start on?', 'Is bilingual answering included in my plan or an add-on?'],
    alternatives: [
      { slug: 'smith-ai', name: 'Smith.ai', why: 'AI first, with live receptionists as a per-call add-on.' },
      { slug: 'goodcall', name: 'Goodcall', why: 'an AI answerer with low published monthly prices.' },
      { slug: 'justcall', name: 'JustCall', why: 'a phone system where AI answering is billed by the minute.' },
    ],
    related: [['/alternatives/ruby/', 'Ruby alternatives'], ['/compare/smith-ai-vs-ruby/', 'Smith.ai vs Ruby'], ['/cost/ai-vs-live-receptionist/', 'AI vs live receptionist cost']],
    offer: 'Not sure how many Ruby minutes you’d use? We’ll estimate it from your call log.',
  },

  'viva-ai': {
    intro: 'Viva AI is an AI receptionist for dental offices with two ways to pay: monthly credits or an unlimited plan per provider.',
    summary: [
      'Viva publishes **credit plans from $349 a month** and an **Unlimited plan at $350 a month** for the first provider, plus $150 for each added provider.',
      'It suits a dental office that wants published prices and a 30-day trial. It is built for dentistry only.',
    ],
    bestFor: ['Dental offices that want to see prices up front', 'Practices on Dentrix, Open Dental, Eaglesoft or CareStack', 'Offices that want to keep their phone number'],
    notFor: ['Businesses outside dentistry', 'Anyone who wants a plan with no AI usage meter, but has many providers'],
    plans: {
      source: 'https://www.getviva.ai/',
      head: ['Plan', 'Price', 'Included', 'Extra credits'],
      rows: [
        ['Gold', '$349/mo', '4,000 credits', '$0.10 each'],
        ['Platinum', '$899/mo', '7,000 credits', '$0.09 each'],
        ['Diamond', '$1,199/mo', '12,000 credits', '$0.08 each'],
        ['Unlimited', '$350/mo first provider, +$150/mo each added provider', 'Unlimited AI credits', 'None'],
      ],
    },
    included: [
      'Viva says staff calls, texting, reminders, form sending and campaigns are always unlimited and free; credits only meter AI work.',
      'Diamond has the same features as Platinum, with more credits and a lower extra-credit rate.',
      'The pricing section offers a “30-day risk-free trial — cancel anytime”.',
      'It runs on Twilio, so you can keep your current number or port it in.',
    ],
    privacy: [
      'Homepage: “SOC 2 Type II Certified” and “HIPAA Compliant · BAA Signed”. The integrations page says “BAA available”.',
      'Integrations page: Dentrix and Dentrix Ascend, Open Dental, Eaglesoft, CareStack, Cloud9, SoftDent and Curve Dental, plus HubSpot and lead-form connections. Viva also says it handles 100+ languages.',
    ],
    historyNote: 'Viva added the Unlimited per-provider plan on 13 November 2026. The credit plans have kept the same prices since.',
    faqs: [
      { q: 'What is Viva AI?', a: 'Viva AI is an AI receptionist for dental practices. It answers calls and texts 24/7 and connects to dental practice software such as Dentrix and Open Dental.' },
      { q: 'How much does Viva AI cost?', a: 'Credit plans are $349, $899 or $1,199 a month with 4,000, 7,000 or 12,000 credits. The Unlimited plan is $350 a month for the first provider and $150 for each added provider. Viva offers a 30-day risk-free trial.' },
      { q: 'Does Viva AI work with Dentrix and Open Dental?', a: 'Yes. Viva’s integrations page lists Dentrix, Dentrix Ascend and Open Dental, along with Eaglesoft, CareStack, Cloud9, SoftDent and Curve Dental.' },
    ],
    questions: ['How many credits does a typical week of my calls use?', 'Is Unlimited cheaper than credits for my number of providers?', 'What happens at the end of the 30-day trial if I do nothing?'],
    alternatives: [
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'one flat price per location, with the first month at $0.' },
      { slug: 'dentina', name: 'Dentina', why: 'dental answering from $299 a month, billed annually per location.' },
      { slug: 'peerlogic', name: 'Peerlogic', why: 'a phone system with call insights for dental and vet offices.' },
    ],
    related: [['/best/dentists/', 'AI receptionists for dentists'], ['/cost/dental/', 'What a dental office pays'], ['/best/multilingual/', 'Spanish and multilingual answering']],
    offer: 'Credits or Unlimited? We’ll work out which Viva plan fits your call volume.',
  },

  weave: {
    intro: 'Weave is a phone and patient communication platform for healthcare offices. Its AI Receptionist is still in early access.',
    summary: [
      'Weave starts with a **base plan from $199 a month**: phones, texting, payments and team chat. Its **AI Receptionist is labeled early access** and has no printed price.',
      'It suits a dental or medical office replacing its phone system that wants texting and payments in one place. An office that only wants AI answering at a clear price may look elsewhere.',
    ],
    bestFor: ['Healthcare offices replacing their phone system', 'Practices that want texting, payments and reviews in one place', 'Dental offices on a qualified practice system for AI booking'],
    notFor: ['An office that only wants an AI answering add-on', 'Anyone who needs a published AI Receptionist price today'],
    plans: {
      source: 'https://www.getweave.com/pricing/',
      head: ['Plan', 'Price', 'Includes'],
      rows: [
        ['Base plan', 'From $199/mo', 'Call Pop, two-way texting, missed-call text, text to pay, mobile app, team chat, call analytics, fax, integration, essential AI features; with or without 2 Yealink phones'],
        ['Coordinate Bundle', '$149/mo', 'Online scheduling, digital forms, reminders, confirmations, recall and reactivation'],
        ['Attract Bundle', '$149/mo', 'Reviews, Text Connect, email marketing (10,000 emails), bulk texting (5,000 texts)'],
        ['AI Receptionist', 'Early access, no price printed', 'Messaging only, or voice plus messaging'],
      ],
    },
    included: [
      'The AI Receptionist answers calls and texts 24/7 and captures appointment requests.',
      'It books and reschedules automatically for qualified dental practice systems only.',
      'It can collect payments over the phone and switch languages during a call.',
    ],
    privacy: [
      'Weave says it integrates with practice and EHR systems across dental, medical, optometry and veterinary offices.',
      'Our 30 November 2026 record notes that Weave publishes a BAA on its legal pages; we did not re-read it on 12 December.',
    ],
    historyNote: 'The base plan has started at $199 a month at every check since November 2026, and the AI Receptionist has stayed unpriced.',
    faqs: [
      { q: 'How much does Weave cost?', a: 'Weave’s base plan starts at $199 a month. The Coordinate and Attract bundles are $149 a month each. The AI Receptionist is in early access with no printed price.' },
      { q: 'Does Weave have an AI receptionist?', a: 'Yes, in early access. It answers calls and texts around the clock, and books appointments automatically only for qualified dental practice systems.' },
      { q: 'Is Weave a phone system?', a: 'Yes. Weave starts as a cloud phone system for healthcare offices, with texting, payments and call analytics in the base plan, and optional Yealink desk phones.' },
    ],
    questions: ['What will the AI Receptionist cost once early access ends?', 'Is my practice software on the qualified list for automatic booking?', 'Do I need the phones option, or can I keep my desk phones?'],
    alternatives: [
      { slug: 'peerlogic', name: 'Peerlogic', why: 'a dental and vet phone system with a priced AI voice plan at $699.' },
      { slug: 'nexhealth', name: 'NexHealth', why: 'scheduling and patient messaging without a phone system.' },
      { slug: 'rondah-ai', name: 'Rondah AI', why: 'a priced AI answerer for dental offices that keeps your phones.' },
    ],
    related: [['/best/veterinarians/', 'AI receptionists for veterinarians'], ['/best/dentists/', 'AI receptionists for dentists'], ['/cost/medical/', 'What a medical office pays']],
    offer: 'Replacing phones, or just adding AI? We’ll help you see which one your office needs first.',
  },

  justcall: {
    intro: 'JustCall is a business phone system with texting and CRM links. Its AI Voice Agent is an add-on billed by the minute.',
    summary: [
      'JustCall plans start at **$29 per user a month, billed annually**, with a two-license minimum. The **AI Voice Agent** is priced by usage, with volume discounts down to $0.15 a minute.',
      'It suits a team that wants a phone system and texting and may add an AI agent later. A healthcare office should note that HIPAA coverage is tied to the Business plan.',
    ],
    bestFor: ['Sales and support teams that live in a CRM', 'Teams that want a phone system first and AI answering second', 'Businesses with callers in many languages'],
    notFor: ['A healthcare office that needs HIPAA on a low-cost plan', 'A solo owner who needs only one license'],
    plans: {
      source: 'https://justcall.io/pricing/',
      head: ['Plan', 'Price (billed annually)', 'Minimum'],
      rows: [
        ['Team', '$29 per user/month', '2 licenses'],
        ['Pro', '$49 per user/month', '2 licenses'],
        ['Pro Plus', '$89 per user/month', 'Not stated in the text we read'],
        ['Business', 'Custom', '10 licenses'],
        ['AI Voice Agent', 'Usage-based; first 100 minutes on JustCall; volume discounts down to $0.15', 'Add-on'],
      ],
    },
    included: [
      'The AI Voice Agent covers receptionist, outbound, lead qualifying and support use cases.',
      'JustCall says the agent speaks 14 languages and can switch languages mid-call, with your team one transfer away.',
      'The pricing page offers “14 days of JustCall AI on us” with no credit card.',
      'A standalone monthly price for the AI agent alone is not published.',
    ],
    privacy: [
      'The healthcare page is titled “HIPAA-Compliant Healthcare Communication on the Business Plan” and lists signed BAAs and SOC 2 controls. Business is custom-priced.',
      'JustCall lists native CRM and helpdesk integrations, APIs and webhooks.',
    ],
    historyNote: 'Team at $29 per user, billed annually, has not changed since we started tracking.',
    faqs: [
      { q: 'How much does JustCall cost?', a: 'Team is $29, Pro $49 and Pro Plus $89 per user a month, billed annually, and Business is custom. The AI Voice Agent is billed by usage, with the first 100 minutes free and volume pricing down to $0.15.' },
      { q: 'Is JustCall a cloud phone system?', a: 'Yes. JustCall is a cloud business phone system with texting and CRM integrations. The AI Voice Agent is an optional add-on for answering calls.' },
      { q: 'Is JustCall HIPAA-compliant?', a: 'JustCall’s healthcare page ties HIPAA compliance and signed BAAs to the Business plan, which is custom-priced with a 10-license minimum.' },
    ],
    questions: ['How many AI minutes will my monthly call volume use?', 'Does my plan cover the integrations I need, or only Business?', 'If we handle patient details, what does the Business plan cost for our team?'],
    alternatives: [
      { slug: 'smith-ai', name: 'Smith.ai', why: 'an AI receptionist priced per call, with live people as backup.' },
      { slug: 'goodcall', name: 'Goodcall', why: 'a standalone AI answerer with low published monthly plans.' },
      { slug: 'weave', name: 'Weave', why: 'a phone platform built for healthcare offices.' },
    ],
    related: [['/cost/billing-models/', 'Per-minute vs per-call billing'], ['/best/ai-phone-receptionists/', 'AI phone receptionists compared'], ['/cost/calculator/', 'Cost calculator']],
    offer: 'Adding AI to a phone system you already like? We’ll check how many minutes you’d really use.',
  },
};

export function profileFor(slug) {
  return vendorProfiles[slug] || null;
}
