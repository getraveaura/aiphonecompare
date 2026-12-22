// Consent editions for the new capture sources (Dec 19 2026).
// Pure logic shared by the site form (src/components/Capture.astro), the
// apc-lead edge function, and tests/capture-consent.test.mjs.

export const EDITIONS = ['buyer', 'vendor'];

// Which newsletter editions a submission signs up for.
// - vendor_claim opt-in  -> vendor edition (AI Receptionist Market Watch)
// - calculator opt-in    -> buyer edition (Missed Call Money)
// - price_alert opt-in   -> buyer edition (Missed Call Money)
// - newsletter signup    -> the editions listed in body.editions (buyer and/or vendor);
//                           falls back to the source / edition field for older clients.
export function consentEditions(source, body = {}) {
  const on = (v) => v === true || v === 'true' || v === 'on' || v === 'yes' || v === 1;
  const out = new Set();
  if (source === 'newsletter_buyer' || source === 'newsletter_vendor' || source === 'newsletter') {
    const listed = Array.isArray(body.editions) ? body.editions.map((e) => String(e).toLowerCase()) : [];
    for (const e of listed) if (EDITIONS.includes(e)) out.add(e);
    if (on(body.also_vendor_edition)) { out.add('vendor'); if (source !== 'newsletter_vendor') out.add('buyer'); }
    if (out.size === 0) {
      if (source === 'newsletter_vendor' || String(body.edition || '').toLowerCase() === 'vendor') out.add('vendor');
      else out.add('buyer');
    }
  } else if (on(body.newsletter_opt_in)) {
    if (source === 'vendor_claim') out.add('vendor');
    else if (source === 'calculator' || source === 'price_alert') out.add('buyer');
  }
  return EDITIONS.filter((e) => out.has(e));
}

// Value for the single edition column: 'buyer', 'vendor', or null.
// When both editions are chosen the column holds the row's own edition and
// payload.consent.editions lists both (see newsletterRows).
export function primaryEdition(editions) {
  return editions.length === 1 ? editions[0] : (editions.includes('buyer') ? 'buyer' : null);
}

// Rows to store for a newsletter signup. Both editions ticked -> two rows,
// one source newsletter_buyer / edition buyer and one source newsletter_vendor /
// edition vendor, sharing a submission id. Otherwise one row.
export function newsletterRows(source, editions, submissionId) {
  if (!(source === 'newsletter_buyer' || source === 'newsletter_vendor')) {
    return [{ source, edition: primaryEdition(editions) }];
  }
  if (editions.length === 2) {
    return [
      { source: 'newsletter_buyer', edition: 'buyer', submission_id: submissionId },
      { source: 'newsletter_vendor', edition: 'vendor', submission_id: submissionId },
    ];
  }
  const only = editions[0] || (source === 'newsletter_vendor' ? 'vendor' : 'buyer');
  return [{ source: only === 'vendor' ? 'newsletter_vendor' : 'newsletter_buyer', edition: only }];
}

// Client payload for the newsletter form.
export function newsletterPayload({ buyer, vendor, alertOn, alertVendor, trade }) {
  const editions = EDITIONS.filter((e) => (e === 'buyer' ? buyer : vendor));
  if (editions.length === 0) {
    return { source: 'price_alert', vendor_slug: alertVendor, trade };
  }
  const body = {
    source: editions.length === 1 && editions[0] === 'vendor' ? 'newsletter_vendor' : 'newsletter_buyer',
    editions,
    trade,
  };
  if (alertOn) { body.price_alert_opt_in = true; body.vendor_slug = alertVendor; }
  return body;
}
