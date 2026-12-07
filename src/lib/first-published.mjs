// First day a vendor record or a page file landed in git.
// These are publish dates, not price-check dates. A missing key stays blank.
import dates from '../data/first-published.json' with { type: 'json' };

export function firstPublished(key) {
  return dates.vendors[key] || dates.pages[key] || '';
}
