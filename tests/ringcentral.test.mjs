import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import plans from '../src/data/price-plans.json' with { type: 'json' };
import { priceStatus } from '../src/lib/starting-price.mjs';
import { priceView } from '../src/lib/plans.mjs';
import {
  RINGCENTRAL_ANSWERS,
  RINGCENTRAL_DESCRIPTION,
  RINGCENTRAL_FAQS,
  RINGCENTRAL_LEAD,
  RINGCENTRAL_PATHS,
  RINGCENTRAL_SLUG,
  RINGCENTRAL_TITLE,
} from '../src/lib/ringcentral.mjs';

const words = (text) => text.trim().split(/\s+/).length;
const page = fs.readFileSync(new URL('../src/pages/vendors/[slug].astro', import.meta.url), 'utf8');
const paths = fs.readFileSync(new URL('../src/components/AirPaths.astro', import.meta.url), 'utf8');
const vendor = vendors.find((item) => item.slug === RINGCENTRAL_SLUG);

test('RingCentral AIR is a vendor with the three sourced starting prices', () => {
  assert.ok(vendor);
  assert.equal(vendor.name, 'RingCentral AI Receptionist');
  assert.equal(vendor.website, 'https://www.ringcentral.com/pricing/ai-receptionist');
  assert.equal(vendor.sponsored, false);
  assert.equal(vendor.last_checked, '2026-12-07');
  assert.equal(vendor.price_check.result, 'confirmed');
  assert.match(vendor.starting_price, /\$49\/mo/);
  assert.match(vendor.starting_price, /\$39\/mo/);
  assert.match(vendor.starting_price, /\$0\.50\/min/);
  assert.match(vendor.starting_price, /\$39 per 100-minute bundle/);
  assert.equal(vendor.hipaa_baa, RINGCENTRAL_ANSWERS.baa);
  assert.deepEqual(vendor.industries, ['legal', 'auto', 'property']);
  assert.ok(!vendor.sources.includes('https://www.ringcentral.com/air'));
  assert.equal(priceStatus(vendor, plans).counted, false);
  const view = priceView(vendor, plans);
  assert.equal(view.kind, 'plans');
  assert.equal(view.headline.text, '$49/mo standalone or $39/mo with RingEX');
  assert.equal(view.headline.prefix, '');
  assert.deepEqual(view.plans.map((plan) => plan.price), ['$49/mo', '$39/mo', '$39 per bundle']);
});

test('the vendor page keeps the shared template and the six sourced answers', () => {
  assert.match(page, /<PlainIntro\b/);
  assert.match(page, /<PricePlans\b/);
  assert.match(page, /<Faq items=\{faqs\}/);
  assert.match(page, /RINGCENTRAL_TITLE/);
  assert.equal((RINGCENTRAL_TITLE + ' | aiphonecompare').length, 58);
  assert.ok(RINGCENTRAL_DESCRIPTION.length <= 155, RINGCENTRAL_DESCRIPTION.length);
  assert.equal(RINGCENTRAL_FAQS.length, 6);
  const leadWords = RINGCENTRAL_LEAD.join(' ').trim().split(/\s+/).length;
  assert.ok(leadWords >= 40 && leadWords <= 60, leadWords);
  for (const item of RINGCENTRAL_FAQS) {
    const count = words(item.a);
    assert.ok(count >= 40 && count <= 60, `${item.q} ${count}`);
  }
  assert.equal(RINGCENTRAL_FAQS[0].a, RINGCENTRAL_ANSWERS.cost);
  assert.equal(RINGCENTRAL_FAQS[2].a, RINGCENTRAL_ANSWERS.minutes);
  assert.match(paths, /<table class="compare paths">/);
  const hrefs = RINGCENTRAL_PATHS.flatMap((row) => [row.sourceHref, row.sourceHref2].filter(Boolean));
  assert.ok(hrefs.some((href) => href.includes('ringcentral.com/pricing/ai-receptionist')));
  assert.ok(hrefs.some((href) => href.includes('spectrum-business-connect-with-ringcentral-terms-of-service')));
  assert.ok(!hrefs.some((href) => href.includes('ringcentral.com/air')));
  assert.doesNotMatch(page + paths, /ringcentral\.com\/air/);
  assert.doesNotMatch(page + paths, /From \$39/);
});
