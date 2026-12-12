import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { CARE_PLANS, DFY_OFFERS, SPOTLIGHT, TEARDOWN, CHECKOUT_REL, checkoutHref, pageSlug } from '../src/lib/offers.mjs';
import { offerFromStripeUrl } from '../src/lib/analytics.mjs';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('pageSlug turns a path into letters, numbers, _ and -', () => {
  assert.equal(pageSlug('/done-for-you/'), 'done-for-you');
  assert.equal(pageSlug('/done-for-you/dental/'), 'done-for-you-dental');
  assert.equal(pageSlug('/'), 'home');
  assert.match(pageSlug('/a b/c%20d/'), /^[A-Za-z0-9_-]+$/);
});

test('checkoutHref adds a valid client_reference_id and keeps the Payment Link', () => {
  const href = checkoutHref(CARE_PLANS.plus.url, '/done-for-you/', 'care-plus');
  assert.equal(href, `${CARE_PLANS.plus.url}?client_reference_id=done-for-you_care-plus`);
  const ref = new URL(href).searchParams.get('client_reference_id');
  assert.match(ref, /^[A-Za-z0-9_-]{1,200}$/);
  assert.ok(checkoutHref(DFY_OFFERS.founding.url, '/x'.repeat(200), 'founding').split('=')[1].length <= 200);
});

test('analytics still recognises tagged buy links', () => {
  assert.equal(offerFromStripeUrl(checkoutHref(TEARDOWN.url, '/competitor-check-up/', 'check-up')), 'teardown');
  assert.equal(offerFromStripeUrl(checkoutHref(SPOTLIGHT.url, '/get-featured/', 'spotlight')), 'spotlight');
  assert.equal(offerFromStripeUrl(checkoutHref(DFY_OFFERS.standard.url, '/done-for-you/', 'standard')), 'dfy_standard');
});

test('every buy link in the offer pages is tagged and marked nofollow noopener', () => {
  assert.equal(CHECKOUT_REL, 'nofollow noopener');
  for (const file of ['src/pages/done-for-you.astro', 'src/pages/done-for-you/[industry].astro', 'src/components/DfyCarePlans.astro', 'src/pages/competitor-check-up.astro', 'src/pages/get-featured.astro']) {
    const source = read(file);
    const links = source.match(/<a [^>]*data-offer-checkout=[^>]*>/g) || [];
    assert.ok(links.length > 0, `${file} has buy links`);
    for (const link of links) {
      assert.match(link, /href=\{checkoutHref\(/, `${file}: ${link}`);
      assert.match(link, /rel=\{CHECKOUT_REL\}/, `${file}: ${link}`);
    }
    assert.ok(!/href=\{[A-Za-z_.]+\.url\}/.test(source), `${file} has an untagged .url link`);
    assert.match(source, /NotReadyNote/, `${file} offers a free next step`);
  }
});

test('the mobile dock buy buttons are tagged too, and Base marks them nofollow noopener', () => {
  assert.match(read('src/pages/competitor-check-up.astro'), /dock=\{\[\[checkoutHref\(TEARDOWN\.url/);
  assert.match(read('src/pages/get-featured.astro'), /dock=\{\[\[checkoutHref\(SPOTLIGHT\.url/);
  assert.match(read('src/layouts/Base.astro'), /buy\.stripe\.com'\) \? 'nofollow noopener'/);
});

test('the "not ready" note points business owners to the free check and vendors to the free badge', () => {
  const note = read('src/components/NotReadyNote.astro');
  assert.match(note, /Not ready to buy yet\?/);
  assert.match(note, /href=\{AUDIT_PATH\}/);
  assert.match(note, /showAuditLinks\(\)/);
  assert.match(note, /href="\/badge\/"/);
});
