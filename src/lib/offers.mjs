// Done-for-you setup: the approved prices and their Stripe Payment Links.
// One place for every page, test and generated file that names these offers.

export const DFY_PATH = '/done-for-you/';
export const DFY_EMAIL = 'timothy@aiphonecompare.com';
export const FOUNDING_SPOTS = 5;

export const DFY_OFFERS = {
  founding: {
    key: 'founding',
    name: 'Founding rate',
    price: 1000,
    url: 'https://buy.stripe.com/7sYcN5g6f86pfNu5fQ9ws01',
  },
  standard: {
    key: 'standard',
    name: 'Standard rate',
    price: 1500,
    url: 'https://buy.stripe.com/3cIbJ107hgCV58Q0ZA9ws02',
  },
};

// Stripe buy links: tag each one with the page and offer it sits on, so a checkout in
// Stripe shows where it came from (Payment Links accept ?client_reference_id=, letters,
// numbers, "_" and "-" only, up to 200 characters). Opening a Payment Link starts a Stripe
// checkout, so pages also mark these links rel="nofollow noopener" (CHECKOUT_REL).
export const CHECKOUT_REL = 'nofollow noopener';

// "/done-for-you/dental/" -> "done-for-you-dental"
export function pageSlug(pathname) {
  const slug = String(pathname || '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^A-Za-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'home';
}

export function checkoutHref(url, pathname, offer) {
  const ref = `${pageSlug(pathname)}_${String(offer).replace(/[^A-Za-z0-9_-]+/g, '-')}`.slice(0, 200);
  return `${url}?client_reference_id=${ref}`;
}

// "$1,500"
export const usd = (n) => `$${n.toLocaleString('en-US')}`;

// One line used in llms.txt and llms-full.txt.
export const DFY_SUMMARY = `We pick, set up and tune your AI receptionist. ${usd(DFY_OFFERS.standard.price)} one-time (${usd(DFY_OFFERS.founding.price)} founding rate for the first ${FOUNDING_SPOTS} businesses), with a full refund of our fee if the defined result is not reached by day 60.`;

// Stripe sends done-for-you buyers back to /done-for-you/?paid=1,
// and care-plan subscribers to /done-for-you/?paid=care.
export function isPaidReturn(search) {
  try {
    return new URLSearchParams(search || '').get('paid') === '1';
  } catch {
    return false;
  }
}

export function isCarePaidReturn(search) {
  try {
    return new URLSearchParams(search || '').get('paid') === 'care';
  } catch {
    return false;
  }
}

// Optional monthly care plans, starting after the included 60-day tuning.
// Approved 2026-11-14: Care $199/mo, Care Plus $299/mo. Cancel anytime.
export const CARE_PORTAL_URL = 'https://billing.stripe.com/p/login/dRmdR9aLVbiB7gY8s29ws00';

export const CARE_PLANS = {
  care: {
    key: 'care',
    name: 'Care',
    price: 199,
    url: 'https://buy.stripe.com/fZu14naLV2M5bxefUu9ws04',
    paymentLinkId: 'plink_1UbnYBDIQTTGLh9lUfUU9cGw',
  },
  plus: {
    key: 'plus',
    name: 'Care Plus',
    price: 299,
    url: 'https://buy.stripe.com/dRm7sLg6f72l0SAgYy9ws05',
    paymentLinkId: 'plink_1UbnYCDIQTTGLh9l8QoG2G4u',
  },
};

// Service JSON-LD with one Offer per price.
export function dfyServiceJsonld({ name, description, pageUrl, orgId }) {
  const { founding, standard } = DFY_OFFERS;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: pageUrl,
    serviceType: 'AI receptionist setup',
    provider: { '@id': orgId },
    offers: [
      {
        '@type': 'Offer',
        name: `${founding.name} (first ${FOUNDING_SPOTS} businesses)`,
        price: String(founding.price),
        priceCurrency: 'USD',
        url: pageUrl,
      },
      {
        '@type': 'Offer',
        name: standard.name,
        price: String(standard.price),
        priceCurrency: 'USD',
        url: pageUrl,
      },
    ],
  };
}

// Competitor check-up (URL /competitor-check-up/; /teardown/ redirects) for vendors: approved price, refund window and Stripe Payment Link.
export const TEARDOWN = {
  path: '/competitor-check-up/',
  oldPath: '/teardown/',
  name: 'Competitor check-up',
  price: 199,
  refundDays: 14,
  url: 'https://buy.stripe.com/cNidR92fpaex6cU7nY9ws03',
};

// Industry spotlight for vendors: approved early-bird price and its Stripe Payment Link.
export const SPOTLIGHT = {
  path: '/get-featured/',
  name: 'Industry spotlight',
  price: 49,
  days: 30,
  refundDays: 7,
  url: 'https://buy.stripe.com/dRmdR9aLVbiB7gY8s29ws00',
};

// Offer-page results box (OfferProof). Off until a real, permissioned result exists.
// Set to true to show it on /get-featured/, /done-for-you/ and /competitor-check-up/.
export const SHOW_OFFER_PROOF = false;
