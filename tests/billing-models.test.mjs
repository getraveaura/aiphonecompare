import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import page from '../src/data/billing-models.json' with { type: 'json' };
import vendors from '../src/data/vendors.json' with { type: 'json' };
import models from '../src/data/cost-models.json' with { type: 'json' };
import { PAGE_UPDATED } from '../src/lib/seo-files.mjs';

const read = (path) => fs.readFileSync(path, 'utf8');
const bySlug = Object.fromEntries(vendors.map((vendor) => [vendor.slug, vendor]));
const modelBySlug = Object.fromEntries(models.providers.map((provider) => [provider.slug, provider]));
const dollars = (text) => text.match(/\$\d[\d,]*(?:\.\d+)?/g) || [];

function allowedMoney(slug) {
  return JSON.stringify(bySlug[slug] || {}) + JSON.stringify(modelBySlug[slug] || {});
}

test('billing model examples use prices already recorded for that vendor', () => {
  assert.equal(page.checked, PAGE_UPDATED);
  assert.match(page.title, /answering service pricing comparison/i);
  assert.match(page.title, /cost per month/i);
  assert.ok(page.title.length <= 60, page.title.length);
  assert.match(page.h1, /answering service pricing comparison/i);
  assert.match(page.h1, /cost per month/i);
  assert.ok(page.h1.length > page.title.length);
  assert.ok(page.description.length <= 160, page.description.length);
  const answer = page.answer.replace(/\*\*/g, '');
  assert.match(answer, /answering service pricing comparison/i);
  assert.match(answer, /answering service cost per month/i);
  const sourced = [answer];
  for (const model of page.models) {
    assert.ok(model.plain.length < 240, model.id);
    for (const example of model.examples) {
      assert.ok(bySlug[example.slug], example.slug);
      assert.ok(example.source.startsWith('https://'), example.source);
      const own = allowedMoney(example.slug);
      for (const amount of dollars(example.line)) {
        assert.ok(own.includes(amount), `${example.slug} ${amount} is not in the vendor record or cost model`);
      }
      sourced.push(example.line);
    }
  }
  for (const item of page.faqs) {
    assert.equal(item.q.trim().endsWith('?'), true, item.q);
    assert.ok(item.a.length > 40, item.q);
    for (const amount of dollars(item.a)) {
      assert.ok(sourced.some((text) => text.includes(amount)), `${amount} in FAQ is not in an example`);
    }
  }
});

test('the billing page, cost page, and calculator link the new guide in the body', () => {
  const billing = read('src/pages/cost/billing-models.astro');
  assert.match(billing, /brand=\{false\}/);
  assert.match(billing, /FAQPage/);
  assert.match(billing, /page\.faqs/);
  assert.match(billing, /<Faq items=\{page\.faqs\}/);
  assert.match(billing, /<h1>\{page\.h1\}<\/h1>/);
  assert.match(billing, /QuickAnswer text=\{page\.answer\}/);
  const cost = read('src/pages/cost.astro');
  assert.match(cost, /<a href="\/cost\/billing-models\/">answering service pricing comparison by billing model<\/a>/);
  const calculator = read('src/pages/cost/calculator.astro');
  const lead = calculator.slice(calculator.indexOf('<p class="lead">'), calculator.indexOf('</p>', calculator.indexOf('<p class="lead">')));
  assert.match(lead, /<a href="\/cost\/billing-models\/">answering service cost per month by billing model<\/a>/);
  for (const file of ['src/pages/cost/calculator.astro', 'src/pages/cost/ai-vs-live-receptionist.astro', 'src/pages/cost/billing-models.astro']) {
    assert.match(read(file), /modified=\{PAGE_UPDATED\}/, file);
  }
  assert.match(cost, /modified=\{COST_UPDATED\}/);
  assert.match(cost, /const COST_UPDATED = '2026-12-07'/);
  for (const slug of ['keragon', 'arini', 'peerlogic', 'rondah-ai']) {
    assert.equal(bySlug[slug].last_checked, PAGE_UPDATED, slug);
  }
});
