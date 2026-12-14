import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { comparisonGraph, comparisonOffers, exactMonthlyPrice, firstSentence, latestChecked, offersFromPlanCards, priceChangeLead, vendorOffer } from '../src/lib/schema.mjs';
import { costFaqs } from '../src/lib/cost-faq.mjs';
import { formatDate } from '../src/lib/stories.mjs';
import vendors from '../src/data/vendors.json' with { type: 'json' };
import priceLog from '../src/data/price-changes.json' with { type: 'json' };

test('latestChecked picks the newest date and ignores blanks', () => {
  assert.equal(latestChecked([{ last_checked: '2026-11-04' }, { last_checked: '' }, { last_checked: '2026-11-09' }]), '2026-11-09');
  assert.equal(latestChecked([{}]), '');
});

test('vendor offer keeps the price as text and never sets a numeric price', () => {
  for (const v of vendors) {
    const offer = vendorOffer(v);
    if (!/\$\d/.test(v.starting_price || '')) {
      assert.equal(offer, null, `${v.slug} should have no Offer`);
      continue;
    }
    assert.ok(offer, `${v.slug} should have an Offer`);
    assert.equal(offer.price, undefined);
    assert.equal(offer.priceSpecification.price, undefined);
    assert.equal(offer.description, v.starting_price.trim());
    if (v.last_checked) assert.equal(offer.validFrom, v.last_checked);
  }
});

test('comparison offers use published plan prices and never add a rating', () => {
  const models = JSON.parse(fs.readFileSync(new URL('../src/data/cost-models.json', import.meta.url), 'utf8'));
  const dialzara = vendors.find((vendor) => vendor.slug === 'dialzara');
  const provider = models.providers.find((item) => item.slug === 'dialzara');
  const offers = comparisonOffers(dialzara, provider);
  assert.equal(offers[0].price, 29);
  assert.equal(offers[0].priceCurrency, 'USD');
  assert.equal(offers[0].priceValidFrom, provider.checked);
  const ruby = vendors.find((vendor) => vendor.slug === 'ruby');
  const graph = comparisonGraph({
    vendors: [dialzara, ruby],
    providers: models.providers,
    pageUrl: 'https://aiphonecompare.com/compare/x/',
    listName: 'Dialzara and Ruby',
  });
  assert.equal(graph.length, 1);
  assert.equal(graph[0]['@type'], 'ItemList');
  assert.deepEqual(graph[0].itemListElement.map((item) => item.name), ['Dialzara', 'Ruby']);
  assert.deepEqual(graph[0].itemListElement.map((item) => item.position), [1, 2]);
  assert.equal(graph[0].itemListElement[1].url, 'https://aiphonecompare.com/vendors/ruby/');
  assert.equal(JSON.stringify(graph).includes('Product'), false);
  assert.equal(JSON.stringify(graph).includes('Offer'), false);
  assert.equal(JSON.stringify(graph).includes('reviewRating'), false);
  JSON.parse(JSON.stringify(graph));
});

test('plan-card offers use only a single printed monthly amount', () => {
  assert.equal(exactMonthlyPrice('$99/mo'), 99);
  assert.equal(exactMonthlyPrice('$1,245/mo'), 1245);
  assert.equal(exactMonthlyPrice('from $150/mo'), null);
  assert.equal(exactMonthlyPrice('$39 per bundle'), null);
  assert.equal(exactMonthlyPrice('$0.50/min'), null);
  const keragon = vendors.find((vendor) => vendor.slug === 'keragon');
  const plans = JSON.parse(fs.readFileSync(new URL('../src/data/price-plans.json', import.meta.url), 'utf8'));
  const offers = offersFromPlanCards(keragon, plans.vendors.keragon);
  assert.deepEqual(offers.map((offer) => offer.price), [99, 149]);
  assert.equal(offers.every((offer) => offer.priceCurrency === 'USD'), true);
  assert.equal(JSON.stringify(offers).includes('aggregateRating'), false);
  assert.equal(JSON.stringify(offers).includes('review'), false);
  const ruby = vendors.find((vendor) => vendor.slug === 'ruby');
  assert.equal(comparisonOffers(ruby, undefined).length, 0);
});

test('vendor without a starting price has no Offer', () => {
  assert.equal(vendorOffer({ name: 'X', starting_price: '' }), null);
  assert.equal(vendorOffer({ name: 'X', starting_price: 'Custom quote' }), null);
});

test('price-change lead uses only the record and stays short', () => {
  for (const change of priceLog.changes) {
    const lead = priceChangeLead(change, formatDate);
    assert.ok(lead.startsWith(firstSentence(change.summary)));
    assert.ok(change.summary.includes(firstSentence(change.summary)));
    assert.ok(lead.includes(formatDate(change.observed)));
    const leadNumbers = lead.match(/\$[\d.,]+/g) || [];
    assert.deepEqual(leadNumbers, [], 'lead should not carry dollar amounts');
    assert.ok(lead.length < 300);
  }
});

test('cost FAQ answers are the visible question copy and leave Ruby out of the AI range', () => {
  const source = fs.readFileSync(new URL('../src/pages/cost.astro', import.meta.url), 'utf8');
  const models = JSON.parse(fs.readFileSync(new URL('../src/data/cost-models.json', import.meta.url), 'utf8'));
  const faqs = costFaqs(models);
  assert.match(source, /\{faqs\[0\]\.a\}/);
  assert.match(source, /\{item\.q\}/);
  assert.match(source, /\{item\.a\}/);
  for (const item of faqs) {
    assert.ok(item.words >= 40 && item.words <= 60, `${item.id} ${item.words}`);
    assert.doesNotMatch(item.a, /\$1,635|\$1,680/);
    if (item.id !== 'vs-live') assert.doesNotMatch(item.a, /Ruby/);
  }
});
