import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pageUrlFromFile, selectIndexNowUrls } from '../src/lib/indexnow.mjs';
import { AI_BOTS, renderRobots } from '../src/lib/seo-files.mjs';

const site = 'https://aiphonecompare.com';
const all = [
  `${site}/`,
  `${site}/cost/`,
  `${site}/vendors/ruby/`,
  `${site}/reports/ai-receptionist-pricing-november-2026/`,
  `${site}/llms.txt`,
];

test('a static page maps to its URL, and a dynamic route does not', () => {
  assert.equal(pageUrlFromFile('src/pages/index.astro'), `${site}/`);
  assert.equal(pageUrlFromFile('src/pages/cost/index.astro'), `${site}/cost/`);
  assert.equal(pageUrlFromFile('src/pages/reports/ai-receptionist-pricing-november-2026.astro'), `${site}/reports/ai-receptionist-pricing-november-2026/`);
  assert.equal(pageUrlFromFile('src/pages/vendors/[slug].astro'), '');
});

test('changed static pages are pinged, and shared code or data falls back to the sitemap', () => {
  assert.deepEqual(
    selectIndexNowUrls(['src/pages/cost.astro', 'src/pages/index.astro'], all),
    [`${site}/cost/`, `${site}/`],
  );
  assert.deepEqual(selectIndexNowUrls(['src/data/vendors.json'], all), all);
  assert.deepEqual(selectIndexNowUrls(['src/lib/quotable.mjs'], all), all);
  assert.deepEqual(selectIndexNowUrls(['src/pages/vendors/[slug].astro'], all), all);
  assert.deepEqual(selectIndexNowUrls([], all), all);
  assert.deepEqual(selectIndexNowUrls(['README.md'], all), all);
});

test('the IndexNow key file is the site-root key, and a failed ping does not fail the job', () => {
  const keyFile = fs.readdirSync('public').find((name) => /^[a-f0-9]{16,128}\.txt$/.test(name));
  assert.ok(keyFile, 'public key file');
  const key = keyFile.replace(/\.txt$/, '');
  assert.equal(fs.readFileSync(path.join('public', keyFile), 'utf8').trim(), key);
  const script = fs.readFileSync('scripts/indexnow-ping.mjs', 'utf8');
  const workflow = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.match(script, /api\.indexnow\.org\/indexnow/);
  assert.match(script, /process\.exit\(0\)/);
  assert.doesNotMatch(script, /process\.exit\(1\)/);
  assert.match(workflow, /continue-on-error:\s*true/);
  assert.match(workflow, /INDEXNOW_BEFORE/);
  assert.match(workflow, /needs:\s*deploy/);
});

test('robots.txt names the sitemap and allows Bing and the major AI crawlers', () => {
  const txt = renderRobots(AI_BOTS, site);
  for (const bot of ['Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    assert.match(txt, new RegExp(`User-agent: ${bot}\\nAllow: /`));
  }
  assert.doesNotMatch(txt, /Disallow/);
  assert.match(txt, /Sitemap: https:\/\/aiphonecompare\.com\/sitemap\.xml/);
  const postbuild = fs.readFileSync('postbuild.mjs', 'utf8');
  assert.match(postbuild, /renderRobots\(AI_BOTS,SITE\)/);
  assert.match(postbuild, /dist\/llms\.txt/);
});
