import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import { lowestMonthly, lowestMonthlyListing } from '../src/lib/price.mjs';
import { NOINDEX_STORY_SLUGS } from '../src/lib/thin-pages.mjs';
import { MERGED_CHANGES } from '../src/lib/price-changes.mjs';

const BRAND = ' | aiphonecompare';
const vendorPage = fs.readFileSync('src/pages/vendors/[slug].astro', 'utf8');
const small = fs.readFileSync('src/pages/small-business.astro', 'utf8');

test('Ruby, Viva AI and small-business snippets lead with a price already on the page', () => {
  const pages = [
    ['Ruby live receptionist from $255/mo', 'A live person answers from $255/mo for 50 minutes, then $5.55 a minute. Checked 2 Dec 2026.'],
    ['Viva AI for dental offices from $349/mo', 'Dental AI receptionist from $349/mo (Gold, 4,000 credits). Signs a BAA. Checked 30 Nov 2026.'],
  ];
  for (const [title, description] of pages) {
    assert.match(vendorPage, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.match(vendorPage, new RegExp(description.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.ok((title + BRAND).length <= 60, title);
    assert.ok(description.length <= 155, description);
  }
  const ruby = vendors.find((vendor) => vendor.slug === 'ruby');
  const viva = vendors.find((vendor) => vendor.slug === 'viva-ai');
  assert.match(ruby.starting_price, /\$255\/mo/);
  assert.equal(ruby.last_checked, '2026-12-02');
  assert.match(viva.starting_price, /\$349\/mo/);
  assert.match(viva.hipaa_baa, /BAA/);
  const low = lowestMonthlyListing(vendors);
  const amount = lowestMonthly(low.starting_price);
  const lowText = `$${amount}`;
  assert.match(small, /Small-business AI receptionist from \$\{lowText\}\/mo/);
  const title = `Small-business AI receptionist from ${lowText}/mo`;
  assert.ok((title + BRAND).length <= 60, title);
  const checkedShort = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${low.last_checked}T00:00:00Z`));
  const description = `For a small business, the lowest published monthly price here is ${lowText}/mo (${low.name}), checked ${checkedShort}. Unknown prices say Not verified.`;
  assert.ok(description.length <= 155, `${description.length} ${description}`);
});

test('thin stories are noindex,follow and folded price notes redirect', () => {
  const storyPage = fs.readFileSync('src/pages/stories/[slug].astro', 'utf8');
  assert.match(storyPage, /noindex,follow/);
  assert.equal(NOINDEX_STORY_SLUGS.size, 17);
  for (const slug of NOINDEX_STORY_SLUGS) {
    assert.ok(vendors || slug);
    assert.match(fs.readFileSync('src/data/stories.json', 'utf8'), new RegExp(`"slug": "${slug}"`));
  }
  assert.ok(MERGED_CHANGES.has('justcall-monthly-39'));
  assert.ok(MERGED_CHANGES.has('oncrew-business-2500-minutes'));
  const november = fs.readFileSync('src/pages/price-changes/november-2026.astro', 'utf8');
  assert.match(november, /RedirectStub/);
  assert.match(november, /to="\/price-changes\/"/);
  const alt = fs.readFileSync('src/pages/alternatives/index.astro', 'utf8');
  assert.match(alt, /noindex,follow/);
});
