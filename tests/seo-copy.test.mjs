import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import data from '../src/data/vendors.json' with { type: 'json' };
import { costAnswer, marketFindings, sbRangeText } from '../src/lib/quotable.mjs';
import { money } from '../src/lib/starting-price.mjs';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const BRAND = ' | aiphonecompare';

test('Keragon, Arini, Peerlogic and Rondah titles and metas lead with pricing', () => {
  const src = read('src/pages/vendors/[slug].astro');
  const pages = [
    {
      title: 'Keragon pricing: $99/mo or $149/mo',
      description: "Keragon's Starter plan is $99/mo billed annually or $149/mo billed monthly, with a two-week free trial and a BAA on every paid plan. Checked 30 Nov 2026.",
      updated: true,
    },
    {
      title: 'Arini pricing & review (2026)',
      description: "Arini doesn't list a price on its own website. See what we could check for this dental AI receptionist, plus the dental software it books into.",
      updated: true,
    },
    {
      title: 'Peerlogic Pricing (2026): Plans & Reviews',
      description: 'Peerlogic pricing is $399 or $699 a month on its own pricing page. See the plans, reviews and dental alternatives.',
    },
    {
      title: 'Rondah AI Pricing (2026): $750/mo',
      description: 'Rondah AI pricing starts at $750 a month for one location, month to month, with no setup fee. See plans, reviews and dental alternatives.',
    },
  ];
  for (const page of pages) {
    assert.ok(src.includes(page.title), page.title);
    assert.ok(src.includes(page.description), page.description);
    assert.ok((page.title + BRAND).length <= 60, `${page.title + BRAND} is ${(page.title + BRAND).length}`);
    assert.ok(page.description.length <= 155, `${page.description.length}: ${page.description}`);
    assert.match(page.title, /pricing/i);
    if (page.updated) {
      assert.ok(page.description.length <= 160, page.description.length + ': ' + page.description);
    } else {
      assert.match(page.description, /pricing/);
      assert.match(page.description, /reviews and alternatives|reviews and dental alternatives/);
    }
  }
  assert.match(pages[0].title, /^Keragon pricing/);
  assert.match(pages[0].description, /^Keragon's Starter plan/);
  assert.match(pages[0].description, /\$99\/mo/);
  assert.match(pages[0].description, /\$149\/mo/);
  assert.doesNotMatch(pages[1].description, /\$/);
  assert.match(pages[3].description, /\$750/);
  assert.doesNotMatch(pages[3].description, /Custom quote/);
  assert.match(src, /getStaticPaths\(\)\{ return data\.map\(\(v\) => \(\{ params: \{ slug: v\.slug \}/);
});

test('the cost page title, heading and opening answer name cost and pricing', () => {
  const cost = read('src/pages/cost.astro');
  assert.match(cost, /const title = 'AI receptionist cost and pricing'/);
  assert.match(cost, /const pageTitle = 'AI receptionist cost and pricing \(2026\)'/);
  assert.ok(('AI receptionist cost and pricing (2026)' + BRAND).length <= 60);
  const answer = costAnswer().replace(/\*\*/g, '');
  assert.match(answer, /AI receptionist pricing/);
  assert.match(answer, /AI receptionist cost/);
  assert.match(answer, /\$29\.99 to \$523 a month/);
  assert.match(answer, /150 calls of 3 minutes/);
});

test('the calculator title, heading and meta match receptionist cost queries', () => {
  const page = read('src/pages/cost/calculator.astro');
  const title = page.match(/const pageTitle = '([^']+)'/)[1];
  const heading = page.match(/const heading = '([^']+)'/)[1];
  const description = page.match(/const description = '([^']+)'/)[1];
  assert.equal(title, 'AI receptionist cost calculator');
  assert.equal(heading, 'AI receptionist cost and pricing');
  assert.match(description, /AI receptionist pricing/);
  assert.match(description, /AI answering service cost/);
  assert.match(description, /AI receptionist cost/);
  assert.ok((title + BRAND).length <= 60, `${title + BRAND} is ${(title + BRAND).length}`);
  assert.ok(description.length <= 155, `${description.length}: ${description}`);
  assert.match(page, /<h1>\{heading\}<\/h1>/);
  assert.match(page, /title=\{pageTitle\}/);
  const lead = page.slice(page.indexOf('<p class="lead">'), page.indexOf('</p>', page.indexOf('<p class="lead">')));
  assert.match(lead, /How much does an AI receptionist cost\?/);
  assert.match(lead, /<a href="\/cost\/">cost page<\/a>/);
  assert.match(lead, /<a href="\/cost\/ai-vs-live-receptionist\/">AI vs live receptionist cost comparison<\/a>/);
  assert.match(lead, /<a href="\/cost\/billing-models\/">answering service cost per month by billing model<\/a>/);
  assert.match(lead, /\{costRange\}/);
  assert.match(lead, /\{liveRange\}/);
  assert.equal(sbRangeText(marketFindings()), '$29.99 to $523 a month');
  assert.match(page, /const liveRange = '\$1,347\.75 to \$1,680'/);
  assert.match(read('src/pages/cost/ai-vs-live-receptionist.astro'), /\$1,347\.75–\$1,680/);
});

test('the homepage says it is a price comparison and links cost tools above the fold', () => {
  const home = read('src/pages/index.astro');
  const title = home.match(/<Base title="([^"]+)"/)[1];
  const h1 = home.match(/<h1>([^<]+)<\/h1>/)[1];
  const description = home.match(/description=\{`([^`]+)`\}/)[1];
  assert.equal(title, 'AI receptionist price comparison');
  assert.match(h1, /AI receptionists and answering services/);
  assert.match(description, /price comparison of \$\{data\.length\} AI receptionists and AI answering services/);
  const hero = home.slice(home.indexOf('class="hero hero-home"'), home.indexOf('trust-band'));
  assert.match(hero, /href="\/cost\/"/);
  assert.match(hero, /href="\/cost\/calculator\/"/);
  assert.match(home, /getBudgets\(\)/);
  assert.match(home, /Phone answering service cost/);
  const rendered = `Independent price comparison of ${data.length} AI receptionists and AI answering services. Half start at ${money(marketFindings().median)}/mo or less. Prices come from each company's own website.`;
  assert.equal(description.includes('Prices come from each company'), true);
  assert.ok(rendered.length <= 155, `${rendered.length}: ${rendered}`);
  assert.ok((title + BRAND).length <= 60, `${title + BRAND} is ${(title + BRAND).length}`);
});
