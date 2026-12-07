// Helpers for JSON-LD and quoteable summaries. Nothing here invents a value:
// every field comes from src/data, and a missing field is left out.

// Latest last_checked date across vendors, or '' when none has one.
export function latestChecked(vendors) {
  return vendors.map((v) => v.last_checked).filter(Boolean).sort().at(-1) || '';
}

// Offer for a vendor's published starting price. The free-text price is kept
// as text; it is never parsed into a numeric `price`. Only built when the text
// contains a dollar amount, so "Custom quote" or "Not published" get no Offer.
export function vendorOffer(v) {
  const text = (v.starting_price || '').trim();
  if (!/\$\d/.test(text)) return null;
  const url = (v.sources || [])[0] || v.website || '';
  const offer = {
    '@type': 'Offer',
    name: `${v.name} starting price`,
    description: text,
    seller: { '@type': 'Organization', name: v.name },
    priceSpecification: { '@type': 'PriceSpecification', description: text, priceCurrency: 'USD' },
    priceCurrency: 'USD',
  };
  if (url) offer.url = url;
  if (v.last_checked) offer.validFrom = v.last_checked;
  return offer;
}

// Comparison-page products. A numeric price is copied from a published plan
// card. A starting-price sentence is kept as text and is not parsed into a
// number. No Review and no rating: these pages do not publish one.
export function comparisonOffers(vendor, provider) {
  const checked = provider?.checked || vendor.last_checked || '';
  const source = provider?.sources?.[0]?.href || (vendor.sources || [])[0] || vendor.website || '';
  const plans = (provider?.plans || []).filter((plan) => typeof plan.publishedMonthly === 'number' && Number.isFinite(plan.publishedMonthly));
  if (plans.length) {
    return plans.map((plan) => {
      const offer = {
        '@type': 'Offer',
        name: plan.name,
        price: plan.publishedMonthly,
        priceCurrency: 'USD',
        description: plan.publishedLabel || `${vendor.name} ${plan.name}`,
      };
      if (source) offer.url = source;
      if (checked) {
        offer.priceValidFrom = checked;
        offer.validFrom = checked;
      }
      return offer;
    });
  }
  return [];
}

// A single printed monthly amount, such as "$99/mo" or "$1,245/mo".
// "from $150/mo", "$39 per bundle", and per-minute rates are not a monthly price.
export function exactMonthlyPrice(text) {
  const t = String(text || '').trim();
  if (!t || /\bfrom\b|up to|\/user|\/seat|\/call|\/min|\bper\b|\bor\b/i.test(t)) return null;
  const match = t.match(/^(?:US)?\$(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d{2}))?(?:\s*\/\s*mo(?:nth)?)?$/i);
  if (!match) return null;
  const price = Number(`${match[1].replace(/,/g, '')}${match[2] ? `.${match[2]}` : ''}`);
  return Number.isFinite(price) ? price : null;
}

// One Offer per plan card whose price is already a single monthly amount.
// The card is used only while its basis still equals the vendor's starting_price.
export function offersFromPlanCards(vendor, entry) {
  if (!entry || entry.basis !== (vendor?.starting_price || '')) return [];
  const checked = vendor.last_checked || '';
  const url = (vendor.sources || [])[0] || vendor.website || '';
  const offers = [];
  for (const plan of entry.plans || []) {
    const price = exactMonthlyPrice(plan.price);
    if (price == null) continue;
    const label = `${plan.name || ''} ${plan.price || ''}`;
    const monthly = /\/mo|month|annual/i.test(label);
    const unitText = /annual/i.test(plan.name || '')
      ? 'month, billed annually'
      : /billed monthly|monthly/i.test(plan.name || '')
        ? 'month, billed monthly'
        : 'month';
    const offer = {
      '@type': 'Offer',
      name: plan.name ? `${vendor.name}, ${plan.name}` : `${vendor.name} starting price`,
      price,
      priceCurrency: 'USD',
      description: [plan.price, plan.includes, plan.extra].filter(Boolean).join('. '),
    };
    if (monthly) {
      offer.priceSpecification = {
        '@type': 'UnitPriceSpecification',
        price,
        priceCurrency: 'USD',
        billingDuration: 'P1M',
        unitText,
      };
    }
    if (url) offer.url = url;
    if (checked) offer.validFrom = checked;
    offers.push(offer);
  }
  return offers;
}

export function comparisonGraph({ vendors = [], providers = [], pageUrl, listName, dateModified, site = 'https://aiphonecompare.com/' }) {
  const bySlug = new Map(providers.map((provider) => [provider.slug, provider]));
  const products = [];
  for (const vendor of vendors) {
    const provider = bySlug.get(vendor.slug);
    const offers = comparisonOffers(vendor, provider);
    if (!offers.length) continue;
    const live = provider?.productKind === 'live';
    const node = {
      '@type': live ? 'Product' : 'SoftwareApplication',
      '@id': `${pageUrl}#${vendor.slug}`,
      name: vendor.name,
      brand: { '@type': 'Brand', name: vendor.name },
      offers: offers.length === 1 ? offers[0] : offers,
    };
    if (!live) node.applicationCategory = 'BusinessApplication';
    if (vendor.website) node.url = vendor.website;
    products.push(node);
  }
  const itemList = {
    '@type': 'ItemList',
    name: listName,
    numberOfItems: vendors.length,
    itemListElement: vendors.map((vendor, index) => {
      const item = {
        '@type': 'ListItem',
        position: index + 1,
        name: vendor.name,
        url: new URL(`/vendors/${vendor.slug}/`, site).href,
      };
      if (products.some((product) => product['@id'] === `${pageUrl}#${vendor.slug}`)) {
        item.item = { '@id': `${pageUrl}#${vendor.slug}` };
      }
      return item;
    }),
  };
  if (dateModified) itemList.dateModified = dateModified;
  return [...products, itemList];
}

// First sentence of a text, or the whole text when it has no sentence break.
export function firstSentence(text) {
  const match = String(text || '').trim().match(/^(.+?[.!?])(?=\s|$)/);
  return match ? match[1] : String(text || '').trim();
}

// One quoteable lead for a price-change page, built from the record only:
// the first sentence of the summary, the observed date, and who published the
// sources. Full source titles stay in the Sources list and JSON-LD citations.
export function priceChangeLead(change, formatDate) {
  const what = firstSentence(change.summary);
  const publishers = [...new Set((change.sources || []).map((s) => s.publisher || s.title).filter(Boolean))];
  const list = publishers.length <= 1 ? publishers.join('') : `${publishers.slice(0, -1).join(', ')} and ${publishers.at(-1)}`;
  const parts = [];
  if (change.observed) parts.push(`Observed ${formatDate(change.observed)}`);
  if (list) parts.push(`${parts.length ? 'based on' : 'Based on'} sources published by ${list}`);
  return parts.length ? `${what} ${parts.join(', ')}.` : what;
}
