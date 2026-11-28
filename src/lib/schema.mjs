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
  const text = (vendor.starting_price || '').trim();
  if (!/\$\d/.test(text)) return [];
  const offer = {
    '@type': 'Offer',
    name: `${vendor.name} starting price`,
    description: text,
    priceCurrency: 'USD',
  };
  if (source) offer.url = source;
  if (vendor.last_checked) {
    offer.priceValidFrom = vendor.last_checked;
    offer.validFrom = vendor.last_checked;
  }
  return [offer];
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
