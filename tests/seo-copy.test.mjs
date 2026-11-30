import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import data from '../src/data/vendors.json' with { type: 'json' };
import { costAnswer, marketFindings } from '../src/lib/quotable.mjs';
import { money } from '../src/lib/starting-price.mjs';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const BRAND = ' | aiphonecompare';

test('Keragon, Arini, Peerlogic and Rondah titles and metas lead with pricing', () => {
  const src = read('src/pages/vendors/[slug].astro');
  const pages = [
    {
      title: 'Keragon Pricing (2026): Plans & Reviews',
      description: "Keragon pricing starts at $99 a month on a yearly plan, or $149 a month paid monthly, on Keragon's pricing page. See plans, reviews and alternatives.",
    },
    {
      title: 'Arini Pricing (2026): Plans & Reviews',
      description: "Arini pricing is not listed on Arini's website. See what we could check, plus reviews and alternatives for dental offices.",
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
    assert.match(page.title, /Pricing/);
    assert.match(page.description, /pricing/);
    assert.match(page.description, /reviews and alternatives|reviews and dental alternatives/);
  }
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
  assert.match(answer, /\$99 to \$523 a month/);
  assert.match(answer, /150 calls of 3 minutes/);
});

test('the calculator links in the page body to the live-receptionist comparison', () => {
  const page = read('src/pages/cost/calculator.astro');
  const lead = page.slice(page.indexOf('<p class="lead">'), page.indexOf('</p>', page.indexOf('<p class="lead">')));
  assert.match(lead, /<a href="\/cost\/ai-vs-live-receptionist\/">AI vs live receptionist cost comparison<\/a>/);
});

test('the homepage cost blurb links to /cost/ and the title, heading and meta do not target that query', () => {
  const home = read('src/pages/index.astro');
  const title = home.match(/<Base title="([^"]+)"/)[1];
  const h1 = home.match(/<h1>([^<]+)<\/h1>/)[1];
  const description = home.match(/description=\{`([^`]+)`\}/)[1];
  for (const phrase of ['AI receptionist cost', 'AI receptionist pricing']) {
    assert.equal(title.includes(phrase), false, `title: ${title}`);
    assert.equal(h1.includes(phrase), false, `h1: ${h1}`);
    assert.equal(description.includes(phrase), false, `meta: ${description}`);
  }
  assert.match(home, /<a href="\/cost\/">AI receptionist pricing<\/a>/);
  const rendered = `Compare ${data.length} AI phone answering services for small businesses. Half start at ${money(marketFindings().median)}/mo or less. Prices come from each company's own website.`;
  assert.equal(description.includes('Prices come from each company'), true);
  assert.ok(rendered.length <= 155, `${rendered.length}: ${rendered}`);
});
