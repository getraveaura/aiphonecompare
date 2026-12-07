import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import models from '../src/data/cost-models.json' with { type: 'json' };
import vendors from '../src/data/vendors.json' with { type: 'json' };
import { cheapestTableRows, cheapestVolumes } from '../src/lib/cheapest-volume.mjs';
import { costFaqs } from '../src/lib/cost-faq.mjs';

const page = fs.readFileSync(new URL('../src/pages/cost.astro', import.meta.url), 'utf8');

test('the cheapest bill at 50, 150, and 300 calls is SkipCalls, and Goodcall is not ranked', () => {
  const volumes = cheapestVolumes(models);
  assert.deepEqual(volumes.map((volume) => volume.calls), [50, 150, 300]);
  assert.deepEqual(volumes.map((volume) => volume.ties.map((tie) => `${tie.slug} ${tie.plan}`)), [
    ['skipcalls Starter'],
    ['skipcalls Starter'],
    ['skipcalls PRO'],
  ]);
  assert.deepEqual(volumes.map((volume) => volume.ties[0].cents), [2999, 2999, 4999]);
  const table = cheapestTableRows(volumes);
  assert.deepEqual(table.map((row) => row.callsLabel), ['50–150 calls', '300 calls']);
  for (const volume of volumes) {
    assert.equal(volume.priced.some((row) => row.slug === 'goodcall'), false);
    assert.equal(volume.priced.some((row) => row.slug === 'ai-receptionist'), true);
  }
  const air = volumes.map((volume) => volume.priced.find((row) => row.slug === 'ai-receptionist'));
  assert.deepEqual(air.map((row) => row.cents), [3275, 10150, 19900]);
  assert.equal(vendors.some((vendor) => vendor.slug === 'supportiyo'), false);
  assert.equal(vendors.some((vendor) => /supportiyo/i.test(vendor.name)), false);
});

test('the cost page keeps its title, says among the services we track, and does not link a missing RingCentral vendor page', () => {
  assert.match(page, /const title = 'AI receptionist cost and pricing'/);
  assert.match(page, /const pageTitle = 'AI receptionist cost and pricing \(2026\)'/);
  assert.match(page, /class="cheapest-volume"/);
  assert.match(page, /class="compare cheapest"/);
  const css = fs.readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /\.guide-copy \.cheapest-volume > \.tablewrap[\s\S]*max-width: 42rem/);
  assert.match(css, /\.guide-copy > section\.cheapest-volume > h3[\s\S]*max-width: 42rem/);
  assert.match(page, /among the services we track/i);
  assert.doesNotMatch(page, /supportiyo/i);
  assert.doesNotMatch(page, /\/vendors\/ringcentral-ai-receptionist\//);
  assert.match(page, /https:\/\/www\.ringcentral\.com\/pricing\/ai-receptionist/);
  const sources = JSON.stringify(vendors) + JSON.stringify(models);
  assert.match(sources, /https:\/\/skipcalls\.com\/pricing/);
  assert.match(sources, /https:\/\/ai-receptionist\.com\/pricing/);
  assert.match(sources, /https:\/\/oncrew\.ai\/pricing/);
  const faqs = costFaqs(models).filter((item) => item.section === 'volume');
  assert.equal(faqs.length, 6);
  for (const item of faqs) {
    assert.ok(item.words >= 40 && item.words <= 60, `${item.id} ${item.words}`);
    assert.match(item.a, /among the services we track|SkipCalls|Smith\.ai|Marlie|Dialzara/i);
  }
});
