// Pick IndexNow URLs from a deploy diff. A data, layout, or shared-code
// change can touch most pages, so those deploys use the full sitemap list.
// A change that maps to no built URL also falls back to that list.

const SITE = 'https://aiphonecompare.com';

const BROAD = [
  /^src\/data\//,
  /^src\/lib\//,
  /^src\/layouts\//,
  /^src\/components\//,
  /^src\/styles\//,
  /^postbuild\.mjs$/,
  /^astro\.config\.mjs$/,
  /^package\.json$/,
  /^package-lock\.json$/,
];

export function pageUrlFromFile(file) {
  const match = String(file || '').match(/^src\/pages\/(.+)\.astro$/);
  if (!match || match[1].includes('[')) return '';
  let rel = match[1];
  if (rel === 'index') return `${SITE}/`;
  if (rel.endsWith('/index')) rel = rel.slice(0, -'/index'.length);
  return `${SITE}/${rel}/`;
}

// changedFiles: repo paths in the deploy. allUrls: the built sitemap list.
// Returns a subset only when every mapped page is in that list.
export function selectIndexNowUrls(changedFiles, allUrls) {
  const known = new Set(allUrls || []);
  const files = (changedFiles || []).map((file) => String(file || '').trim()).filter(Boolean);
  if (!files.length || !known.size) return [...known];
  if (files.some((file) => BROAD.some((rule) => rule.test(file)))) return [...known];
  const wanted = [];
  for (const file of files) {
    if (!file.startsWith('src/pages/') || !file.endsWith('.astro')) continue;
    if (file.includes('[')) return [...known];
    const url = pageUrlFromFile(file);
    if (url) wanted.push(url);
  }
  const picked = [...new Set(wanted)].filter((url) => known.has(url));
  return picked.length ? picked : [...known];
}
