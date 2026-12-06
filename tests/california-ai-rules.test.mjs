import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const page = fs.readFileSync('src/pages/california-ai-phone-rules-2027.astro', 'utf8');
const home = fs.readFileSync('src/pages/index.astro', 'utf8');
const calls = fs.readFileSync('src/pages/demo-call-test.astro', 'utf8');
const postbuild = fs.readFileSync('postbuild.mjs', 'utf8');

test('the California guide uses the shared guide layout and says it is not legal advice', () => {
  assert.match(page, /page-intro guide-read/);
  assert.match(page, /class="wrap stack guide-copy"/);
  assert.match(page, /btn btn-primary btn-lg/);
  assert.match(page, /btn btn-secondary btn-lg/);
  assert.match(page, /class="story-card"/);
  assert.match(page, /class="faq-item"/);
  assert.match(page, /This is not legal advice/);
  assert.match(page, /This page is not legal advice/);
  assert.doesNotMatch(page, /<style/);
  assert.match(page, /datePublished: published/);
  assert.match(page, /published = '2026-12-06'/);
  assert.match(page, /'@type': 'FAQPage'/);
});

test('the guide keeps the health rules dated and does not decide dental coverage', () => {
  assert.match(page, /1 January 2025/);
  assert.match(page, /1339\.75/);
  assert.match(page, /appointment scheduling, billing/);
  assert.match(page, /AB 1979/);
  assert.match(page, /does not separately name a dentist/);
  assert.match(page, /We do not say that every dental practice is covered/);
  assert.doesNotMatch(page, /every dental practice is covered by/i);
  assert.doesNotMatch(page, /small business(es)? must disclose/i);
});

test('the call section uses only the documented disclosure and transfer notes', () => {
  assert.match(page, /href="\/demo-call-test\/"/);
  assert.match(page, /Smith\.ai/);
  assert.match(page, /Allo/);
  assert.match(page, /Lexidesk/);
  assert.match(page, /Zinng/);
  assert.match(page, /tried twice|tried a live transfer twice/);
  assert.match(page, /None of the 14 lines completed a live transfer/);
  assert.match(page, /we do not guess/);
  assert.match(page, /Nothing here is a finding that a vendor violated a law/);
});

test('the new guide is linked from the home guides list, the call page, and the sitemap check', () => {
  assert.match(home, /\/california-ai-phone-rules-2027\//);
  assert.match(calls, /\/california-ai-phone-rules-2027\//);
  assert.match(postbuild, /\/california-ai-phone-rules-2027\//);
  assert.match(page, /leginfo\.legislature\.ca\.gov/);
});
