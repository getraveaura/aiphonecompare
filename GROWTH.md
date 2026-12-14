# aiphonecompare: 90-day growth plan (Nov 4, 2026 to Feb 2, 2027)

**Position:** the independent, verified price comparison for AI receptionists, by industry.
**Budget:** $0. **Current state:** aiphonecompare.com is bought and live on GitHub Pages. Search Console is verified, with 56 pages.

Rules that don't change: never invent a number, cite every price with a date, label sponsored spots, and get Nataya's OK before any email or post goes out under her name.

---

## 0. Priority matrix (impact ÷ effort)

| # | Move | Impact | Effort | When |
|---|---|---|---|---|
| 1 | Point aiphonecompare.com at Pages, set up Search Console and Bing Webmaster, submit the sitemap | High | Low | Week 1 |
| 2 | Vendor outreach: confirm pricing and offer the badge (30 emails ready) | High: backlinks plus data accuracy | Low | Weeks 1–2 |
| 3 | "AI receptionist pricing 2026" report page plus downloadable CSV | High: linkable, citable | Medium | Weeks 2–3 |
| 4 | Missed-call cost calculator (free, client-side JS) | High: links plus long-tail | Medium | Week 3 |
| 5 | Industry pages for medical, property management and home services, beyond dental/legal/plumbing | High: demand is stable | Medium | Weeks 2–6 |
| 6 | Submit to 20+ directories and launch sites | Medium | Low | Weeks 1–4 |
| 7 | Answer Reddit and community questions with data (no pitching) | Medium | Low, ongoing | From week 2 |
| 8 | Newsletter ("Price changes this month") | Medium, compounding | Low | Launch week 4 |
| 9 | Vendor-claimed profiles (free claim; vendor confirms data) | Medium | Medium | Weeks 5–8 |
| 10 | Quarterly AI Receptionist Price Index | High, recurring PR | Medium | Q1 2027 edition in Jan |
| 11 | Monetization: featured spots and affiliates | Revenue | Low | Gated by milestones (§8) |

---

## 1. SEO keyword targets → pages

**Sources:**
- **[D]** Damaruka, "AI receptionist search demand in 2026": Google Keyword Planner exact-match US data, pulled 2026-10-17 (https://damaruka.com/research/ai-receptionist-search-demand).
- **[V]** VoiceFleet blog, third-party tool figures including KD and CPC (https://voicefleet.ai/blog/virtual-receptionist-for-small-business-2026).
- **[C]** Credminds, trailing-12-month estimates (https://www.credminds.com/ai-receptionist-statistics).

All figures are **estimates**. Google reports them in buckets. Damaruka also flags that the August 2026 spike in "ai receptionist" may not be all buyers.

| Keyword | US monthly volume | Source | Target page | Status |
|---|---|---|---|---|
| ai receptionist | 5,400 usual; 450K Aug / 301K Sep 2026 spike | D | Home | Built; strengthen |
| ai answering service | 1,900 usual; 12,100 Sep | D | /ai-answering-service/ (comparison hub) | **Build wk 2** |
| ai receptionist for small business | 1,300 usual; 12,100 Sep (D) · 880, KD 13, CPC $58.51 (V) | D, V | /small-business/ | **Build wk 2** |
| ai phone answering service | 720 usual; 9,900 Sep | D | Hub above (secondary) | wk 2 |
| medical answering service | 5,400 every month (steadiest in category) | D | /industries/medical/ | Built week of Nov 9, 2026 |
| legal answering service | 480 → 1,300 Sep | D | /industries/legal/ | Built; retitle to include the term |
| property management answering service | 880; 1,600 Sep | D | /industries/property-management/ | Built Nov 23, 2026 |
| after hours answering service | 880 | D | /after-hours/ | Built Nov 23, 2026 |
| virtual receptionist | 2,400 usual | D | /ai-vs-virtual-receptionist/ | Built Nov 23, 2026 |
| answering service cost | 170 | D | /pricing/ plus the report | Built; add the term |
| best ai receptionist | 390 | D | Home and /pricing/ (with "best for" filters, no paid ranks) | wk 4 |
| one party consent states / two party consent states | 4,400 / 3,600 | D | /call-recording-consent-by-state/ (AI-receptionist angle, cited to state law) | Built week of Nov 9, 2026 |
| smith ai / ruby receptionist / my ai front desk | 5,400 / 1,600 / 720 | D | /vendors/{slug}/ plus "X alternatives" pages | wk 5–8 |
| ai answering service for small business | 260, KD 10 | V | /small-business/ | wk 2 |
| ai for law firms | ~15,300 per 12 months (est.) | C | /industries/legal/ guide section | wk 3 |

**Page patterns to build out (one page per real query, no thin spam):**
- **"{Vendor} pricing":** each vendor page gets a dated pricing block with a source.
- **"{Vendor} alternatives":** start with the 10 vendors that get the most searches.
- **"{A} vs {B}":** only for pairs people actually compare (e.g. Smith.ai vs Ruby, Rosie vs My AI Front Desk). Use a sourced side-by-side table.

**On-page:**
- **Title format:** "{Industry} AI receptionists compared: prices checked {Month YYYY}".
- **FAQ block** on each industry page, with FAQPage JSON-LD.
- **Visible "last checked" date** in the page header.

**Technical:**
- Custom domain (fixes canonicals; GitHub Pages URLs move to aiphonecompare.com).
- Google Search Console and Bing Webmaster (Bing feeds ChatGPT search and Copilot).
- IndexNow ping on deploy.
- Internal links from each vendor page to the industry pages it appears on.

---

## 2. Chatbot / AI-answer visibility (GEO)

1. **Bing Webmaster Tools + IndexNow.** Bing's index feeds ChatGPT search, Copilot, and many AI answer engines. Week 1.
2. **llms.txt** is live. **/llms-full.txt**, **/data/vendors.json**, and **/data/vendors.csv** are built (Nov 23, 2026). The full pricing table is plain markdown. The downloads are generated from the vendor file on each build, under CC BY 4.0, with the attribution line "Source: aiphonecompare.com, checked <date>" on /data/. Answer engines and bloggers cite data they can download.
3. **Answer-first copy:** each industry page opens with one plain sentence answering the question, e.g. "Dental AI receptionists we verified start at $X–$Y/month (checked Nov 2026)." The numbers come from the data, never invented.
4. **Structured data:** ItemList and SoftwareApplication already exist. Add `offers` (price, priceCurrency, validFrom = last_checked), FAQPage, Dataset (for the report and CSV), and Organization with `sameAs` links.
5. **robots.txt:** explicitly allow GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot and Google-Extended. This is a deliberate choice: we want to be cited.
6. **Entity consistency:** use the same name and one-line description on every directory, the X profile and GitHub, so models connect them.
7. **Monthly check:** ask ChatGPT, Perplexity, Gemini and Copilot 10 fixed prompts ("best AI receptionist for dentists", "how much does an AI receptionist cost", and so on). Log whether we're cited in `growth/ai-visibility.csv`.

---

## 3. Free directories and launch sites (submit weeks 1–4)

Account requirements below are **from general knowledge and not verified this session**. Re-check each at submission. Some need an account: Nataya must OK creating it, or create it herself. Use a business address, e.g. hello@aiphonecompare.com via free email forwarding (ImprovMX, or Cloudflare Email Routing if DNS is on Cloudflare) once the domain is bought.

| # | Site | Needs account? | Business email works? | Notes |
|---|---|---|---|---|
| 1 | Google Search Console | Google account | n/a | Not a directory, but do it first |
| 2 | Bing Webmaster Tools | MS/Google account | n/a | Feeds ChatGPT search |
| 3 | Google Business Profile | Not applicable | n/a | No physical service; skip |
| 4 | Product Hunt | Yes (personal profile) | Yes | Launch the pricing report or calculator, not the bare directory |
| 5 | Hacker News (Show HN) | Yes (username only) | No email needed | Post the open dataset/calculator; HN dislikes marketing |
| 6 | Indie Hackers | Yes | Yes | Build-in-public post |
| 7 | BetaList | Yes | Yes | Free queue is slow |
| 8 | AlternativeTo | Yes | Yes | List as an alternative to G2/Capterra for this category |
| 9 | SaaSHub | Yes | Yes | Free listing |
| 10 | There's An AI For That | Form; account optional | Yes | Free tier may be limited; verify |
| 11 | Futurepedia | Form | Yes | Paid fast-track exists; use free only |
| 12 | Toolify.ai | Account | Yes | Free tier available (verify) |
| 13 | TopAI.tools | Form | Yes | |
| 14 | AI Tools Directory (aitoolsdirectory.com) | Form | Yes | |
| 15 | Uneed | Account | Yes | Free queue |
| 16 | Microlaunch | Account | Yes | |
| 17 | Fazier | Account | Yes | |
| 18 | DevHunt | GitHub login | n/a | Fits if we open-source the dataset |
| 19 | GitHub: awesome-lists (e.g. awesome-ai-tools, awesome-voice-ai) | Existing GitHub (getraveaura) | n/a | PR adding the dataset; needs Nataya's OK per PR |
| 20 | Crunchbase (company profile) | Yes | Business email preferred | Entity signal for AI models |
| 21 | Wikidata | Account optional | n/a | Only if notability is met later; don't force it |
| 22 | Kaggle / data.world (dataset upload) | Yes | Yes | Dataset backlink plus Dataset entity |
| 23 | Medium / Substack (republish the report) | Yes | Yes | Canonical link back to the site |
| 24 | Reddit r/SideProject, r/InternetIsBeautiful | Account | n/a | One honest post each; follow sub rules |

Log each submission (date, URL, status) in `growth/submissions.csv`.

---

## 4. Backlink plays

1. **Vendor badges** (ready: /badge/, 30 emails found). Expected: some vendors link back. Track links in `growth/links.csv`.
2. **"AI Receptionist Pricing Report, Winter 2026–27":**
   - **Contents:** median and range of verified starting prices by industry and by billing model (flat, per-minute, per-call), and the share of vendors offering a BAA, a free trial or human handoff. All computed from vendors.json, with every input linked.
   - **Packaging:** a downloadable CSV, embeddable charts with attribution, and a "cite this" box.
   - **Pitch:** 15–20 writers who already publish on this (e.g. authors of AI-receptionist roundups, dental/legal/trades trade blogs, small-business newsletters). One short email each, and only with Nataya's OK.
3. **Reporter requests:** answer free journalist-query services (Qwoted, Featured, HARO successor sites) with data from the report. These need an account (Nataya's OK).
4. **Resource pages:** dental associations, state bar practice-management advisors, and trade associations (PHCC chapters) publish vendor and resource lists. Ask to be added as a neutral comparison.
5. **Data corrections as links:** when a third-party roundup's price is outdated, send a friendly note with our dated source. Some will update and cite us.
6. **Open dataset on GitHub:** a public repo with vendors.csv plus a changelog. Developers and bloggers link to datasets.

---

## 5. Community channels (help first, link only when asked or allowed)

| Channel | Who's there | Evidence |
|---|---|---|
| r/smallbusiness | General SMB owners | Active threads in 2026: "Ai Receptionist" (Aug 2026), "What voice AI tools have people actually tried and hated?" (Sep 2026), "Using an AI to answer the phones" (Jan 2026) |
| r/smallbusinessowner | SMB owners | "Anyone using AI call answering… peak hours?" (Feb 2026) |
| r/Dentistry, r/DentalHygiene, Dentaltown forums | Dental offices | Industry fit; confirm rules before posting |
| r/LawFirm, r/Lawyertalk | Solo and small firms | Legal intake questions |
| r/Plumbing, r/HVAC, r/sweatystartup, ContractorTalk | Trades | After-hours calls |
| r/PropertyManagement | PMs | Stable "property management answering service" demand |
| Facebook groups (dental office managers, home-service business owners) | Owners and office managers | Need Nataya's personal FB account; her call |
| X: search "AI receptionist" daily | Mostly vendors plus some buyers | Earlier X scan: mostly vendor posts |
| Quora: "AI receptionist" and "answering service cost" questions | Long-tail searchers | Ranks in Google |

**Playbook:**
- Answer the actual question (what breaks, what to test, typical price range with a source).
- Link to our page only where it directly answers the question and the subreddit's rules allow it.
- Never astroturf, never use multiple accounts, never post without Nataya's account approval.
- Insight to reuse from the Reddit threads: buyers care about **live transfer with context, CRM write-back, and confirmed bookings, not demos**. Add a "What to test in a demo" checklist to every industry page.

---

## 6. Newsletter: "AI Receptionist Price Watch"

- **Promise:** monthly, under 3 minutes to read. It covers every verified price change, new vendors, one buyer tip, and one industry spotlight.
- **Tooling ($0):**
  - Resend is connected (free tier; verify limits) and works for sending once the domain is verified.
  - For signup without a backend: Buttondown's free tier, or a Resend audience plus a tiny form endpoint. Both need an account, so Nataya's OK.
  - Fallback: a "Get updates" link to a Substack.
- **Signup placement:** a footer form, inline on /pricing/ ("Get notified when prices change"), and after the calculator result.
- **Content engine:** monthly re-checks of all vendor prices produce a diff in `data/changes/YYYY-MM.json`. That diff drives both the newsletter and a public /changelog/ page.
- **Cadence:** issue #1 in week 4 (launch alongside the pricing report), then the first Tuesday of each month.
- **Targets:** 100 subscribers by day 60 and 300 by day 90. These are goals, not forecasts.

---

## 7. Fresh ideas (not yet discussed)

1. **Missed-call cost calculator** (/tools/missed-call-cost/):
   - **Inputs:** calls per week, % missed, % of callers who would book, average job value.
   - **Output:** monthly revenue at risk versus verified AI receptionist price ranges. The user supplies the numbers and we show the arithmetic; no invented benchmarks.
   - **Extras:** an embeddable widget with attribution backlink.
2. **Quarterly AI Receptionist Price Index:**
   - **Contents:** median verified starting price by industry, tracked over time. Same methodology each edition, archived snapshots.
   - **Use:** press bait plus newsletter anchor. First edition January 2027.
3. **Vendor-claimed profiles:**
   - **How it works:** a vendor verifies via an email on their own domain and confirms or corrects fields, each with a public source URL. They get a "Vendor-confirmed" tick (not paid).
   - **Purpose:** increases accuracy and gives vendors a reason to link to us.
4. **Call-recording consent by state page:** 4,400 + 3,600 monthly searches per [D]. AI receptionists record calls, so the page is directly relevant and cited to state statutes.
5. **"What to test in a demo" checklist:** printable, per industry. Drawn from real buyer complaints (warm transfer, write-back, confirmed booking, quick escalation to a human).
6. **BAA tracker for dental and medical:** which vendors publicly state they sign a BAA, with source links. High trust value for healthcare buyers.
7. **Price-change alerts:** "Watch this vendor" email when its listed price changes. Doubles as newsletter signup.
8. **Public changelog and corrections log:** shows the "verified" claim in action. Builds trust with journalists.
9. **Open dataset (CC BY):** builds citations and AI-answer inclusion.
10. **"Built-in vs standalone" guides:** e.g. Jobber, Housecall Pro and ServiceTitan built-in AI versus standalone tools. These answer a real trades question.

---

## 8. Monetization milestones (labeled, never for rank)

| Milestone (any 2 of 3) | Unlock |
|---|---|
| 1,000 monthly organic visits, OR 100 subscribers, OR 10 vendor-confirmed profiles | **Affiliate links** where vendors run public programs. Disclosed on-page with "We may earn a commission; it never changes order or data." Never on prices. |
| 3,000 monthly visits, OR 300 subscribers, OR 3 inbound vendor sponsorship asks | **Featured spots** go live: labeled "Sponsored", max 1–2 per industry page, flat monthly fee. Tier prices set from real traffic at that time (current $49/$149/$299 are placeholders). Needs Stripe, a payment link and Nataya's account approval. |
| 500 subscribers | **Newsletter sponsor slot** (one per issue, labeled) |
| Report cited by 5+ external sites | **Paid "vendor data kit"** (pricing benchmarks for vendors' sales teams). Explore only. |

**Guardrails:**
- Sponsored placements never change data and never change order among non-sponsored listings.
- A sponsor's listing is re-verified on the same schedule as every other listing.

---

## 9. First 4 weeks (week by week)

**Week 1 (Nov 4–10): foundations**
- Nataya buys aiphonecompare.com. Add a CNAME file to the repo, set the DNS records, and switch Astro `site` to the custom domain, using `base: '/'`.
- Search Console, Bing Webmaster and IndexNow: submit the sitemap.
- Business email forwarding (hello@).
- Send vendor outreach batch 1 (15 emails), **pending Nataya's approval** of the template.
- Submit to 6 directories with no account (form-only): TopAI.tools, AI Tools Directory, Futurepedia (free), TAAFT (free), and others as verified.
- robots.txt: explicitly allow AI crawlers. Add `offers` to the JSON-LD.

**Week 2 (Nov 11–17): demand pages**
- Build /ai-answering-service/ and /small-business/, each with a filtered table, a guide and FAQ JSON-LD.
- Re-verify the 7 thin vendor records. Try to fill blanks from vendor sites.
- Send outreach batch 2 (remaining 15). Process replies into a corrections log.
- First 3 helpful Reddit answers in existing threads (Nataya's account and her OK).

**Week 3 (Nov 18–24): linkable assets**
- Ship the missed-call cost calculator.
- Build /industries/medical/ (5,400/mo steady demand). Add medical-capable vendors with sources.
- Draft the pricing report from vendors.json. Publish /data/vendors.csv (CC BY).
- Submit to 6 account-based directories (Nataya's OK per account).

**Week 4 (Nov 25–Dec 1): launch**
- Publish the "AI Receptionist Pricing Report" and send newsletter issue #1.
- Product Hunt and Show HN launch of the report plus calculator. Indie Hackers post.
- Pitch 15 writers (drafts for Nataya's approval).
- Build the call-recording consent by state page.
- First AI-visibility check (10 prompts across 4 assistants), logged.

**Weeks 5–8:**
- Vendor-claimed profiles.
- Property management, after-hours, and AI vs virtual receptionist pages shipped in the week of Nov 23, 2026. See the week 4 log.
- "Alternatives" pages for the top 5 searched vendors.
- Second outreach wave (follow-ups only to vendors who replied).

**Weeks 9–12:**
- Q1 2027 Price Index.
- AI vs virtual receptionist page.
- Review milestones in §8 and decide on affiliates and featured spots.
- Refresh every price (monthly check). Second newsletter, then the third.

---

## Week 2 log (Nov 9–15, 2026)

Shipped in this pass:

- `/industries/medical/`, with an answer-first price sentence computed from the vendor file, a demo checklist, FAQPage JSON-LD, a visible last-checked date, and links to home, pricing, vendor pages, and the other industry pages.
- `/call-recording-consent-by-state/`, with each state cited to a statute or marked Verify, plus a not-legal-advice note. Linked from the industry pages and the footer.
- robots.txt allows GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, and Bingbot, and still names the sitemap. `llms.txt` lists the new pages. `llms-full.txt` is generated from the vendor file. IndexNow key file plus a post-deploy ping of the sitemap URLs.
- FAQPage JSON-LD on every industry page.
- Thin vendor records re-checked against the vendor's own pages. Bounced-email contacts recorded in `outreach/bounced-contacts.md`. Nothing was sent.
- `growth/metrics.csv` has the Nov 2–8 row from the PostHog and Stripe counts already in hand. `growth/submissions.csv` has a header only; the repo had no recorded submissions.

Testing:

- Does `/industries/medical/` earn Google impressions within 2–3 weeks?
- Does `/call-recording-consent-by-state/` earn Google impressions within 2–3 weeks?
- Do the AI-crawler allowances and `llms-full.txt` lead to citations in AI assistants?

The Nov 2–8 metrics row uses only the Nov 5–9 snapshot provided with this task: 34 pageviews, of which 29 were direct homepage hits; first organic visits from Google to `/industries/legal/`, `/vendors/smith-ai/`, and `/ai-answering-service/`, plus one from Bing; 0 Stripe charges on the $49 spotlight; 30 listing emails sent Nov 4–5 (6 bounced); 10 featured pitches sent Nov 5; no real vendor replies. Search impressions, clicks, indexed-page changes, and subscribers were not in that snapshot, so those cells are blank.

---

## Week 3 log (Nov 16–22, 2026)

Shipped in this pass:

- **Alternatives pages:** `/alternatives/` plus `/alternatives/smith-ai/` (43 alternatives), `/alternatives/ruby/` (39), `/alternatives/goodcall/` (44), `/alternatives/my-ai-front-desk/` (26), and `/alternatives/rosie/` (33). Each page lists every vendor that shares at least one industry with the named vendor. Groups are built from the data: also offer live people (Smith.ai and Ruby only), lower starting price, about the same (up to 20% more), higher, add-ons, priced another way, and not published. Each page has an answer-first "In short" box, cards showing the recorded price, billing, free trial, human handoff, HIPAA BAA, last-checked date, and source. It also has Next steps (`/match/`, `/cost/`, `/done-for-you/`), FAQPage and BreadcrumbList JSON-LD, and the checked date in the H1.
- **Budget pages:** `/best/under-50/` (10 plans), `/best/under-100/` (14), `/best/under-200/` (21). A plan counts only if the company's own pricing page lists a paid monthly plan at or under the cap, and the latest price check confirmed it there. Plans are sorted by price, ties alphabetical. Add-ons are listed separately. Per-seat prices, prices seen only on third-party sites, and base-plan-only prices appear under "Close, but not counted" with the reason. The rule is written on each page in plain words.
- **One price rule** (`src/lib/starting-price.mjs`) drives both page types. It reads the starting amount from `vendors.json` text, or from its matching `price-plans.json` entry. Free and $0 pay-as-you-go tiers do not count as a starting price. No vendor data or price was changed.
- **Discovery:** vendor pages for the five vendors link to their alternatives page. `/best/` has a "Shop by budget" block and alternatives chips. The footer links `/alternatives/` and `/best/under-100/`. `llms.txt` has new "Best by budget" and "Alternatives" sections with one-line factual summaries, and `llms-full.txt` lists the new URLs. The sitemap and the IndexNow payload pick the pages up automatically. Postbuild now fails if any of them is missing.
- `growth/metrics.csv`: Nov 9–15 row. `growth/submissions.csv`: ToolPilot (submitted) and Dang.ai (pending), both Nov 12.

Testing:

- Do the alternatives pages and the under-$X pages earn Google impressions within 2–3 weeks (Search Console, by page)?
- Do AI assistants start citing them (monthly prompt panel: "Smith.ai alternatives", "Ruby receptionist alternatives", "cheapest AI receptionist under $50")?
- Secondary: do visitors from these pages click through to `/match/`, `/cost/`, or `/done-for-you/` (PostHog)?

Nov 9–15 numbers (PostHog, PT): 111 pageviews, 38 on the homepage; 8 visits from Google, 3 from Bing, 0 from AI assistants. The top referred pages were `/`, `/get-featured/`, `/industries/plumbing/`, `/match/`, and `/cost/calculator/`. `direct_homepage_pageviews` is blank because the homepage count includes referred visits.

---

## Week 4 log (Nov 23–29, 2026)

Shipped in this pass (Nov 23, 2026):

- `/industries/property-management/`, the same shape as the medical directory, using the 10 vendors already tagged property. Opening sentence is the monthly range written in those listings, with check dates. OnCrew's property and after-hours pages were opened on Nov 23 and cited only for sentences printed there. The Visit link stays the existing referral label. Cross-linked with `/best/property-management/`.
- `/after-hours/`: plain explanation, a table of listings whose own page or directory note says after hours or 24/7, prices copied from the vendor file with each check date, and FAQ.
- `/ai-vs-virtual-receptionist/`: which to pick, with per-minute, per-call, and flat examples taken from the vendor file. The 50/150/300 worked totals stay on `/cost/ai-vs-live-receptionist/`.
- `llms-full.txt` and the data downloads are generated on build. `/data/` shows "Source: aiphonecompare.com, checked <date>" and Dataset JSON-LD. `llms.txt` links the new pages and the downloads. `sitemap.xml` and `sitemap-0.xml` both list the new URLs.
- Cost models re-read on Nov 23. Ten plans still printed the same facts, so those rows are dated 2026-11-23: My AI Front Desk, Marlie AI, Zinng.ai, Upfirst, Rosie, OnCrew, NextPhone, LegalClerk.ai, ServiceAgent, Viva AI. AutoLeap AIR still prints the same call prices, and also now prints "$100 Set Up Fee May Apply", so that model was left on 2026-11-22. Turnkey Dispatch returned a bot check and was not re-read, so it stays on 2026-11-22. No new numbers were added. The priced and unpriced counts stay whatever the calculator computes from that file.
- Cost page title and H1 lead with "How much does an AI receptionist cost?" and "AI receptionist cost". The pricing page title and H1 lead with "AI receptionist pricing". No price was changed.

Goals this week:

- Get the three new pages indexed.
- See whether the data downloads are cited.
- Keep the cost-page titles aligned with the queries that already show impressions.

Testing:

- Do the three new pages, and the title and meta of the cost pages, get impressions for "property management answering service", "after hours answering service", and "virtual receptionist" within 2–3 weeks (Search Console, by page)?
- Do the data downloads get cited by AI assistants?

Nov 16–22 numbers, Pacific Time. PostHog: 63 pageviews, 63 visitors. Referrers: direct 51, aiphonecompare.com (internal) 8, bing.com 3, www.google.com 1, AI assistants 0. Top pages: `/vendors/oncrew/` 11, `/vendors/futuro-ai/` 10, `/` 9, `/about/` 6. Search Console Nov 16–22: 0 clicks, 51 impressions, average position 70.8. Top queries: "ai receptionist pricing" 19 impressions (position 73), "ai receptionist cost" 14 (position 78), "how much does an ai receptionist cost" 6 (position 84). Stripe: no charges visible in the connected account. The aiphonecompare Stripe account is not visible to the connector, so revenue is unverified. `direct_homepage_pageviews` is blank because 51 is every direct visit, not only the homepage.

---

## Week 5 log (Nov 30 – Dec 6, 2026)

Shipped in this pass (Nov 30, 2026):

- Price re-check of every vendor whose latest price check was older than Nov 15, 2026. 38 listings still printed the same facts, so those check dates moved to 2026-11-30. Futuro AI was also re-opened (its last check was Nov 16) and the same prices and the 53-language line were still there, so that date moved too. One price text changed: Bland AI. Three pages were blocked and left as-is: PickupBell (HTTP 503), Turnkey Dispatch (HTTP 403), AutoLeap (HTTP 403). Arini and NexHealth were left as-is because their own pages did not clearly print the recorded price. Peerlogic's recorded $399 and $699 prices were left unchanged in this pass. JustCall's phone-plan card showed both $29 and $39 per user during a sale, so the published price was unclear.
- Phonely was already listed. Keragon was already listed. Its pricing page sells workflow runs for a healthcare automation platform, not a standalone AI phone-answering plan, so it was not added again. Two new vendors with prices on their own sites: After Hours AI and CallFlo. After Hours AI, read on afterhai.com/pricing on 30 November 2026: Starter is $19/month with no minutes included, then $0.50 for every answered minute; Business Starter is $49/month for 100 answered minutes, then $0.35 per extra answered minute; Business Team is $149/month for 400 shared minutes on 3 lines, then $0.30 per extra answered minute.
- `/best/multilingual/`: companies whose own sites say they handle Spanish or more than one language, with the recorded price, check date, and the sentence we read. Linked from `/best/`, the homepage guide list, dental, legal, medical, and property pages, the sitemap, `llms.txt`, and `llms-full.txt`.
- Calculator title and description now say it is free and compares real prices. Vendor names in the introduction, the assumptions, and the referral note link to their vendor pages.
- `/best/under-50/` now says "cheapest AI answering service" in the title, heading, introduction, and first question. The homepage links to it.
- `/price-changes/november-2026/`: the November roundup of sourced price changes, linked from `/price-changes/` and the newsletter signup. The signup form was checked in the build. No email was sent.

Goals this week:

- Get `/best/multilingual/`, `/best/under-50/`, and the November roundup indexed.
- See whether the calculator title wins clicks on the queries already near position 8.
- See whether "cheapest AI answering service" moves from position 95.

Testing:

- Do `/best/multilingual/` and `/best/under-50/` get impressions for "compare multilingual ai receptionist pricing plans" and "cheapest ai answering service" within 2–3 weeks (Search Console, by page)?
- Does `/cost/calculator/` get clicks on the vendor-name queries already near the top of the page (Search Console)?
- Does the November roundup get opened from the price-changes page and the signup form (PostHog)?

Nov 23–29 numbers, Pacific Time. Search Console: 1 click, 57 impressions, average position 51.9 (was 70.8 the week before). `/cost/calculator/` averaged position 7.9 on 18 impressions, mostly vendor-name queries ("phonely" position 19, and a keragon.com query position 5.8). Homepage queries: "ai receptionist cost" 12 impressions, position 77; "ai receptionist pricing" 5, position 77; "compare multilingual ai receptionist pricing plans" 6, position 65; "answering service pricing comparison" 3, position 29; "cheapest ai answering service" 1, position 95; "dialzara pricing" 1, position 64. PostHog: 44 pageviews, 44 visitors. Google referrals 4, Bing 0, AI assistants 0. Top pages: `/`, `/done-for-you/`, `/vendors/futuro-ai/`, `/vendors/avec-peanut/`, `/industries/legal/`. Stripe charges, emails, vendor replies, indexed pages, and newsletter subscribers were not in this snapshot, so those cells are blank. `direct_homepage_pageviews` is blank because 44 is every visit, not only the homepage.

---

## Week 6 log (Dec 7–13, 2026)

Shipped in this pass (Dec 7, 2026):

- Internal links, counted from the built HTML as unique pages that link to each URL. Before: every industry page already had 188 inbound links, including the homepage, because the header and footer list them. `/best/under-50/` had 11 and was on the homepage. `/best/under-200/` had 9 and was not on the homepage. After: industry pages have 189. `/best/under-50/` and `/best/under-200/` have 189, and both are on the homepage. Other best-of pages gained links from the vendor pages they actually include. Examples: dentists 16 to 29, HVAC and plumbing 20 to 35, auto repair 13 to 18, chiropractors 12 to 18, law firms 15 to 18, med spas 15 to 22, property management 12 to 22, salons 11 to 13, veterinarians 13 to 14. Multilingual stayed at 43. The homepage guide list now includes the under-$50, under-$100, and under-$200 pages. The footer lists those three budget pages next to the industry links. Each vendor page links to the industry pages already on its record and to one or two best-of guides that list that vendor (a named slug list, or the industry directory when the guide has no shorter list). A counted plan under $50, $100, or $200 fills a spare slot. Industry, vendor, cost, best-index, and story pages now show the same breadcrumb trail their BreadcrumbList schema describes.
- Sitemap `lastmod` is no longer the newest vendor check for a page that has no date of its own, and it is not the build clock. A page uses its own modified date. A story uses the day it was added. Any other undated page uses the last commit that touched its source. The deploy checkout now fetches full git history so that date is real. About stayed 5 December 2026. Privacy stayed 14 November 2026. The Good Guy Plumbing story stayed 9 November 2026, the day it was added.
- Homepage title is now "AI receptionist price comparison". The description says it is an independent price comparison of the AI receptionists and AI answering services in the directory. The heading is "Compare prices for AI receptionists and answering services." Above the fold, the buttons are Find my best match, See what it costs (`/cost/`), and Cost calculator (`/cost/calculator/`).
- `/cost/ai-vs-live-receptionist/` already compared sourced AI prices with sourced live answering prices (Abby Connect, Smith.ai live agents, and Ruby, plus the ready-made AI range). The heading, title, and a new question now say how much a phone answering service costs, using only the figures already on that page. No price on that page was re-read, so its modified date stays 30 November 2026. It is linked from `/cost/`, the homepage guide list (label: Phone answering service cost), `llms.txt`, `llms-full.txt`, and the sitemap.
- Price re-read on 7 December 2026 for the vendors blocked or unclear on 30 November. PickupBell still returned HTTP 503, body "DEPLOYMENT_PAUSED". The $199 listing stays as last reported. Turnkey Dispatch returned HTTP 403, a Cloudflare check, so the $299 plan and the 22 November 2026 cost-model date stay. AutoLeap AIR at autoleap.com/air/ still prints Flexible Calls at $1/call, Starter at $99/month for 200 calls then $0.75/call, Growth at $199/month for 500 calls (the card also says 100 calls free) then $0.75/call, and "$100 Set Up Fee May Apply", plus the limited-time 30 days free line. The check date moved to 2026-12-07. The cost model now says the $100 fee is printed as "may apply" and is not added as a definite fee. Arini's homepage still prints no plan price, and arini.ai/pricing returned HTTP 404. The Keragon figure stays. The recorded check date stays 30 November 2026. NexHealth's homepage and pricing page print no plan price. Dollar figures there are a customer story and product screenshots. The Keragon figure stays, and the check note is dated 2026-12-07. JustCall's pricing page shows $29 per user a month billed annually and $39 per user a month billed monthly, minimum 2 licenses. The AI Voice Agent card says the first 100 minutes are free and volume discounts go down to $0.15/min. Source: https://justcall.io/pricing/ checked 2026-12-07. The 30 November sale is logged at `/price-changes/justcall-monthly-39/`.
- Directory submissions recorded in growth/submissions.csv, not sent from this pass: Launching Next (submitted, free queue, receipt 195835, page says about a 4 month wait, $99 fast-track not bought), Future Tools (submitted, free form, category Customer Support, pending Matt's review), Toolsland.ai (failed, HTTP 402, Vercel "Deployment Paused", second failure), PitchWall (not submitted, free plan needs a Google, GitHub, Microsoft, or Discord login).

Goals this week:

- Get `/industries/dental/` and `/best/under-50/` indexed. URL Inspection on 7 December said both were "Discovered – currently not indexed".
- See whether the homepage moves from about position 76 on "ai receptionist cost".
- See whether "answering service cost" and "phone answering service cost" queries reach `/cost/ai-vs-live-receptionist/` instead of only the homepage.

Testing:

- Do `/industries/dental/` and `/best/under-50/` get indexed within 2 weeks (Search Console URL Inspection)?
- Does the homepage move from about position 76 on "ai receptionist cost" (Search Console, by query)?
- Does `/cost/ai-vs-live-receptionist/` get impressions for "phone answering service cost", "answering service cost per month", or "telephone answering service cost" (Search Console, by page)?

Nov 30–Dec 6 numbers. Search Console: 0 clicks, 52 impressions, average position 72.0. 48 of the 52 impressions were the homepage, about position 76, mostly cost and pricing queries: "ai receptionist cost" 9 impressions, position 76; "ai receptionist pricing" 5, position 69; "ai answering service cost" 4, position 22; "cheap ai receptionist" 4, position 82; plus phone answering service price, pricing, and cost queries, "answering service cost per month", "telephone answering service cost", and "cost of phone answering service" at positions 79–95. PostHog: 129 pageviews, 129 visitors. Google referrals 1, Bing 2, AI assistants 0. Stripe charges, emails, vendor replies, indexed pages, and newsletter subscribers were not in this snapshot, so those cells are blank. `direct_homepage_pageviews` is blank because 129 is every visit, not only the homepage.

---


## Week 7 log (Dec 14–20, 2026)

Shipped in this pass (Dec 14, 2026), pull request #113:

- Merrows is a free listing at /vendors/merrows/. Prices re-read on https://www.merrows.ai/en/pricing on 14 December 2026 and are unchanged (Starter $99/mo or $79/mo billed annually). The starting price is Starter, not the phone-less Free plan. The billing note says channel fees. This is the work from pull request 107, brought onto current main.
- CloudTalk AI Receptionist is at /vendors/cloudtalk-ai-receptionist/. cloudtalk.io/pricing (USD option; the page defaults to euros with the same amounts) and cloudtalk.io/ai-receptionist were re-read on 14 December 2026. Prices are unchanged ($79/mo billed annually or $99/mo billed monthly for 200 minutes, after 50 free minutes). This is the work from pull request 108.
- Jobber AI Receptionist was re-read on help.getjobber.com (article updated 10 December 2026) and getjobber.com/pricing on 14 December 2026. The add-on is still $99/mo for 100 conversations, then $0.79, included on Plus. Check date is 2026-12-14.
- PickupBell still returned HTTP 503, body DEPLOYMENT_PAUSED, on 14 December 2026. The $199 price stays as last reported. The vendor page says the site was unavailable on 30 November, 7 December, and 14 December 2026. It is left out of cheapest-plan and under-$X picks. The page stays up.
- Nine vendors with no comparable price were checked on their own pages on 14 December 2026. None printed a product price, so those records are unchanged: dental-intelligence, lexidesk, avoca, the-dbt-ai, housecall-pro-csr-ai, servicetitan-ai-voice-agent, assort-health, synthflow, parakeet-health.
- Industry, best-of, budget, compare, and alternatives pages now emit an ItemList of vendor URLs. They no longer emit Product or Offer nodes. FAQPage and BreadcrumbList stay. Vendor pages still carry their own price markup. The build fails if a non-vendor page contains a Product, Offer, or AggregateOffer node.
- /reports/ai-receptionist-pricing-statistics/ counts every figure from the vendor file at build time, with the method and the as-of date, a cite box, Article and FAQPage markup, and links from /cost/, /data/, the homepage guide list, the footer, llms.txt, llms-full.txt, the sitemap, and IndexNow.
- Titles and descriptions: /vendors/ruby/ "Ruby live receptionist from $255/mo"; /small-business/ "Small-business AI receptionist from $0/mo"; /vendors/viva-ai/ "Viva AI for dental offices from $349/mo". Prices were already on those pages. No price was changed for the titles.

Thin-page copy was measured on the build of main before this batch. Unique words are words inside `<main>` in sentences that do not also appear on 5 or more pages in /stories/, /price-changes/, /compare/, /alternatives/, and /cost/ (shared blocks). A page under about 300 unique words, or with 70 percent or more of those words also on one other page, was folded with the existing redirect stub or marked noindex,follow and dropped from the sitemap. Core pages (home, /cost/, /cost/calculator/, industries, best-of, budget, vendor pages, /data/, /pricing/) were not removed. Sitemap URLs went from 188 to 166.

| URL | Unique words | Action |
|---|---:|---|
| /price-changes/upfirst-extra-call-rate/ | 15 | Already a redirect stub from #110 |
| /price-changes/oncrew-business-plan-name/ | 15 | Already a redirect stub from #110 |
| /price-changes/oncrew-minutes-and-overage-rates/ | 15 | Already a redirect stub from #110 |
| /price-changes/oncrew-per-call-to-per-minute/ | 15 | Already a redirect stub from #110 |
| /price-changes/smith-ai-basic-plan-50/ | 15 | Already a redirect stub from #110 |
| /price-changes/smith-ai-pro-monthly-totals-printed/ | 15 | Already a redirect stub from #110 |
| /price-changes/rondah-ai-single-location-price/ | 17 | Already a redirect stub from #110 |
| /price-changes/viva-ai-unlimited-plan-added/ | 17 | Already a redirect stub from #110 |
| /price-changes/jobber-ai-receptionist-addon-99/ | 19 | Already a redirect stub from #110 |
| /alternatives/ | 83 | noindex,follow. Link list. Detail pages stay indexed |
| /price-changes/oncrew-business-2500-minutes/ | 159 | Redirect to the OnCrew vendor price history |
| /price-changes/justcall-monthly-39/ | 164 | Redirect to the JustCall vendor price history |
| /stories/opticall-healio-eye-care/ | 184 | noindex,follow |
| /stories/geek-window-zyratalk/ | 191 | noindex,follow |
| /stories/davis-ac-nell/ | 193 | noindex,follow |
| /price-changes/agentzap-per-call-to-per-minute/ | 203 | Redirect to the AgentZap vendor price history |
| /stories/duckworth-after-hours/ | 212 | noindex,follow |
| /price-changes/bland-ai-healthcare-faq-range-removed/ | 220 | Redirect to the Bland AI vendor price history |
| /stories/ghaffari-eve-intake/ | 222 | noindex,follow |
| /stories/bill-joplins-karen/ | 224 | noindex,follow |
| /stories/red-dogs-roofing-stopped-ai/ | 228 | noindex,follow |
| /stories/blissful-clean-removed-ai/ | 232 | noindex,follow |
| /price-changes/abby-connect-ai-plans-merged/ | 232 | Redirect to the Abby Connect vendor price history |
| /stories/carolina-pines-allie/ | 235 | noindex,follow |
| /stories/eagle-creek-soccer-brantheo/ | 238 | noindex,follow |
| /stories/truchoice-roofing-after-hours-ai/ | 256 | noindex,follow |
| /stories/good-guy-plumbing-housecall-pro/ | 265 | noindex,follow |
| /stories/stg-divorce-lexidesk/ | 268 | noindex,follow |
| /stories/neurology-center-new-england-healow-genie/ | 270 | noindex,follow |
| /stories/bluebells-takeaway-mangia-mangia-ai/ | 283 | noindex,follow |
| /stories/tri-city-aria/ | 288 | noindex,follow |
| /stories/plunkett-breezy-after-hours/ | 288 | noindex,follow |
| /cost/smith-ai/ | 291 | Kept. About 300 unique words, 18% overlap, worked bills |
| /price-changes/oncrew-pro-1000-minutes/ | 291 | Redirect to the OnCrew vendor price history |
| /stories/echo-janitorial-jobber/ | 300 | Kept |
| /stories/air-one-jenny-after-hours/ | 311 | Kept |
| /price-changes/turnkey-dispatch-solo-plans-dec-2026/ | 319 | Kept |
| /price-changes/callpad-starting-price-150/ | 337 | Kept |
| /price-changes/callpad-starting-price-200/ | 338 | Kept |
| /price-changes/callflo-app-subscription-dec-2026/ | 340 | Kept |
| /stories/crosby-roofing-callrail-labor-day-storm/ | 344 | Kept |
| /stories/kings-head-tealby-porchlight-thomas/ | 369 | Kept |
| /stories/warner-super-service-podium-replaces-answering-service/ | 381 | Kept |
| /stories/usave-pharmacy-thinkrr/ | 385 | Kept |
| /stories/el-jannah-aircall-elly/ | 405 | Kept |
| /stories/la-dental-call-log/ | 406 | Kept |
| /stories/home-services-review-roundup/ | 414 | Kept |
| /stories/kent-heating-firm-90-day-test/ | 456 | Kept |
| /stories/hearthstone-animal-clinic-upfirst-greeting/ | 467 | Kept |
| /compare/smith-ai-vs-dialzara/ | 472 | Kept |
| /compare/smith-ai-vs-rosie/ | 473 | Kept |
| /compare/goodcall-vs-rosie/ | 479 | Kept |
| /stories/teesside-gp-surgeries-ai-emma-scrutiny/ | 491 | Kept |
| /price-changes/ruby-call-bundles-dec-2026/ | 491 | Kept |
| /stories/pain-specialists-of-america-alice/ | 492 | Kept |
| /stories/american-family-care-flip-urgent-care/ | 497 | Kept |
| /stories/hoffmann-brothers-netic-first-touch/ | 503 | Kept |
| /stories/findlay-automotive-flai-service-calls/ | 505 | Kept |
| /stories/thorpe-practice-sheffield-emma-switched-off/ | 512 | Kept |
| /cost/elevenlabs/ | 536 | Kept |
| /compare/dialzara-vs-upfirst/ | 559 | Kept |
| /compare/smith-ai-vs-goodcall/ | 564 | Kept |
| /compare/rosie-vs-my-ai-front-desk/ | 643 | Kept |
| /compare/jobber-vs-housecall-pro/ | 686 | Kept |
| /compare/jobber-vs-servicetitan/ | 696 | Kept |
| /compare/oncrew-vs-nextphone/ | 751 | Kept |
| /compare/smith-ai-vs-ruby/ | 779 | Kept |
| /alternatives/my-ai-front-desk/ | 897 | Kept |
| /alternatives/rosie/ | 915 | Kept. 66% overlap with the Smith.ai alternatives page, under the 70% line |
| /cost/legal/ | 964 | Kept |
| /compare/bland-ai-vs-elevenlabs/ | 985 | Kept |
| /cost/hvac-shop/ | 1067 | Kept |
| /price-changes/november-2026/ | 1075 | Redirect to /price-changes/. 83% of the copy also sits on the log |
| /cost/missed-call/ | 1107 | Kept |
| /alternatives/goodcall/ | 1181 | Kept |
| /cost/medical/ | 1221 | Kept |
| /cost/dental/ | 1256 | Kept |
| /alternatives/ruby/ | 1268 | Kept |
| /alternatives/smith-ai/ | 1364 | Kept |
| /cost/ai-vs-live-receptionist/ | 1473 | Kept |
| /cost/billing-models/ | 1479 | Kept |
| /cost/home-services/ | 2007 | Kept |
| /price-changes/ | 2234 | Kept |
| /cost/hidden-fees/ | 2585 | Kept |
| /cost/calculator/ | 3691 | Kept |
| /stories/ | 4897 | Kept |
| /cost/ | 9107 | Kept |

Goals this week:

- Get /industries/dental/, /best/ai-phone-receptionists/ and /cost/ai-vs-live-receptionist/ indexed.
- Zero rich-result errors on list pages.
- Get the statistics page cited and indexed.
- Restore daily impressions above the Dec 7–13 levels.

Testing:

- (1) Do list-page rich-result errors clear on re-crawl (URL Inspection)?
- (2) After the thin-page cleanup, do the unknown or discovered core pages get crawled and indexed within 2 weeks?
- (3) Does the statistics page get impressions for "ai receptionist statistics" or "ai receptionist cost per month"?
- (4) Do the retitled Ruby, small-business, and Viva AI pages earn a first click?

Dec 7–13 numbers. Search Console (sc-domain:aiphonecompare.com, data including fresh): 0 clicks, 8 impressions, average position 41.5. Pages: homepage 2 impressions position 49.5; /vendors/arini/ 2 position 42.5; /vendors/weave/ 2 position 63.5; /small-business/ 1 position 4; /vendors/ruby/ 1 position 17; /vendors/viva-ai/ 1 position 2. Queries reported: "weave dental phone system" 1 position 60, "weave salt lake city" 1 position 67. Daily impressions fell from 10–20/day (Nov 30–Dec 3) to 0–3/day from Dec 4. "ai receptionist cost" homepage query: no impressions this week (was about 76). /cost/ai-vs-live-receptionist/: 0 impressions; URL Inspection Dec 14 "Discovered - currently not indexed". URL Inspection Dec 14: /best/under-50/ "Submitted and indexed" (crawled Dec 12), goal met; /industries/dental/ "URL is unknown to Google", goal not met; /best/ai-phone-receptionists/ unknown; /cost/dental/ discovered not indexed; homepage indexed (last crawl Nov 21); /industries/legal/, /industries/plumbing/, /industries/medical/, /cost/, /cost/calculator/, /best/dentists/, /vendors/ruby/ indexed. Sitemap: 186 submitted, last downloaded Dec 14. PostHog (project 713104, test accounts filtered, Dec 7–13): 16 pageviews, 16 visitors, 16 sessions, bounce rate 87.5%, average session 25 s. Referrers: direct 11, internal 5, Google 0, Bing 0, AI assistants 0. Top pages: / 6, /cost/calculator/ 2, /get-featured/ 2, then 1 each for /cost/, /done-for-you/, /price-changes/smith-ai-basic-plan-50/, /stories/red-dogs-roofing-stopped-ai/, /stories/stg-divorce-lexidesk/, /vendors/rosie/. The 129 pageviews logged for Nov 30–Dec 6 were mostly Dec 1–6 spikes of 21–47/day; Dec 7–13 had 0–2/day. Stripe (aiphonecompare account, live): 0 charges. Inbox: FreshBooks (Sal Martorano) approved the affiliate partnership on Dec 6 and asked us to apply via PartnerStack, pending Nataya's decision; Merrows answered Dec 12. Newsletter subscribers, referring domains, and AI citations were not measured this run.

---


## 10. Metrics (weekly, in growth/metrics.csv)

- **Search:** indexed pages, impressions and clicks (Search Console).
- **Links:** referring domains (Bing Webmaster plus a free backlink checker).
- **Audience:** newsletter subscribers.
- **Vendor engagement:** vendor replies, corrections and badges installed.
- **AI visibility:** AI-answer citations (monthly prompt panel).
- **Data freshness:** % of vendors with a price checked in the last 30 days (target 100%).
