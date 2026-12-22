import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { consentEditions, primaryEdition, newsletterRows, newsletterPayload } from '../supabase/functions/_shared/capture-consent.mjs';

test('bug 1: vendor_claim opting into Market Watch is the vendor edition', () => {
  assert.deepEqual(consentEditions('vendor_claim', { newsletter_opt_in: true }), ['vendor']);
  assert.equal(primaryEdition(consentEditions('vendor_claim', { newsletter_opt_in: true })), 'vendor');
});

test('vendor_claim without opt-in has no edition', () => {
  assert.deepEqual(consentEditions('vendor_claim', { newsletter_opt_in: false }), []);
  assert.equal(primaryEdition([]), null);
});

test('calculator and price_alert opt-ins are the buyer edition', () => {
  assert.deepEqual(consentEditions('calculator', { newsletter_opt_in: true }), ['buyer']);
  assert.deepEqual(consentEditions('price_alert', { newsletter_opt_in: true }), ['buyer']);
  assert.deepEqual(consentEditions('price_alert', {}), []);
});

test('bug 2: both newsletter editions are kept, as two rows sharing a submission id', () => {
  const body = newsletterPayload({ buyer: true, vendor: true, alertOn: false, alertVendor: '', trade: 'dental' });
  assert.deepEqual(body, { source: 'newsletter_buyer', editions: ['buyer', 'vendor'], trade: 'dental' });
  const editions = consentEditions(body.source, body);
  assert.deepEqual(editions, ['buyer', 'vendor']);
  const rows = newsletterRows(body.source, editions, 'sub-1');
  assert.deepEqual(rows, [
    { source: 'newsletter_buyer', edition: 'buyer', submission_id: 'sub-1' },
    { source: 'newsletter_vendor', edition: 'vendor', submission_id: 'sub-1' },
  ]);
});

test('bug 2 legacy: also_vendor_edition flag still counts as the vendor edition', () => {
  assert.deepEqual(consentEditions('newsletter_buyer', { also_vendor_edition: true }), ['buyer', 'vendor']);
});

test('single newsletter editions keep their own source', () => {
  const buyer = newsletterPayload({ buyer: true, vendor: false, alertOn: false, alertVendor: '', trade: 'all' });
  assert.deepEqual(buyer, { source: 'newsletter_buyer', editions: ['buyer'], trade: 'all' });
  assert.deepEqual(newsletterRows('newsletter_buyer', consentEditions('newsletter_buyer', buyer), 'x'), [{ source: 'newsletter_buyer', edition: 'buyer' }]);
  const vendor = newsletterPayload({ buyer: false, vendor: true, alertOn: false, alertVendor: '', trade: 'all' });
  assert.deepEqual(vendor, { source: 'newsletter_vendor', editions: ['vendor'], trade: 'all' });
  assert.deepEqual(newsletterRows('newsletter_vendor', consentEditions('newsletter_vendor', vendor), 'x'), [{ source: 'newsletter_vendor', edition: 'vendor' }]);
  // older clients without editions
  assert.deepEqual(consentEditions('newsletter', { edition: 'vendor' }), ['vendor']);
  assert.deepEqual(consentEditions('newsletter_buyer', {}), ['buyer']);
});

test('newsletter form with only the price alert becomes a price_alert', () => {
  assert.deepEqual(newsletterPayload({ buyer: false, vendor: false, alertOn: true, alertVendor: 'ruby', trade: 'legal' }), { source: 'price_alert', vendor_slug: 'ruby', trade: 'legal' });
  const both = newsletterPayload({ buyer: true, vendor: true, alertOn: true, alertVendor: 'ruby', trade: 'legal' });
  assert.equal(both.price_alert_opt_in, true);
  assert.equal(both.vendor_slug, 'ruby');
});

test('apc-lead uses the shared consent logic and stores one row per edition', () => {
  const fn = readFileSync(new URL('../supabase/functions/apc-lead/index.ts', import.meta.url), 'utf8');
  assert.match(fn, /consentEditions\(source, body\)/);
  assert.match(fn, /for \(const row of rowsToStore\)/);
  assert.match(fn, /where id = any\(\$\{leadIds\}::uuid\[\]\)/);
  const ui = readFileSync(new URL('../src/components/Capture.astro', import.meta.url), 'utf8');
  assert.match(ui, /newsletterPayload\(/);
  assert.doesNotMatch(ui, /also_vendor_edition/);
});
