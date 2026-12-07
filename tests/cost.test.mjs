import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimatePlan, parseAmount } from '../src/lib/cost.mjs';
import { quoteDirectory } from '../src/lib/calculator.mjs';
import models from '../src/data/cost-models.json' with { type: 'json' };
import vendors from '../src/data/vendors.json' with { type: 'json' };

const minutePlan = {
  unit: 'minute',
  publishedMonthly: 29,
  included: 60,
  overage: 0.48,
  setupFee: 0,
};

test('parses blanks as missing and rejects negatives', () => {
  assert.equal(parseAmount('').state, 'missing');
  assert.equal(parseAmount('  ').state, 'missing');
  assert.equal(parseAmount(null).state, 'missing');
  assert.equal(parseAmount('-3').state, 'invalid');
  assert.equal(parseAmount('abc').state, 'invalid');
  assert.equal(parseAmount('10').value, 10);
});

test('minute plan stays on the plan price inside the allowance', () => {
  const row = estimatePlan(minutePlan, { calls: 10, durationMinutes: 3 });
  assert.equal(row.status, 'estimate');
  assert.equal(row.minutes, 30);
  assert.equal(row.overageUnits, 0);
  assert.equal(row.scenarioCents, 2900);
  assert.equal(row.oneTimeCents, 0);
  assert.equal(row.oneTimeKnown, true);
});

test('minute overage is calls times length, not rounded up to the next minute', () => {
  const row = estimatePlan(minutePlan, { calls: 100, durationMinutes: 3 });
  assert.equal(row.minutes, 300);
  assert.equal(row.overageUnits, 240);
  assert.equal(row.scenarioCents, 14420);
  const partial = estimatePlan(
    { unit: 'minute', publishedMonthly: 0, included: 0, overage: 0.14, setupFee: null },
    { calls: 1, durationMinutes: 1.5 },
  );
  assert.equal(partial.minutes, 1.5);
  assert.equal(partial.scenarioCents, 21);
  assert.equal(partial.oneTimeKnown, false);
  assert.equal(partial.oneTimeCents, null);
});

test('missing overage above the allowance is a partial subtotal, not zero', () => {
  const row = estimatePlan(
    { unit: 'minute', publishedMonthly: 899, included: 1500, overage: null, setupFee: 0 },
    { calls: 400, durationMinutes: 5 },
  );
  assert.equal(row.status, 'partial');
  assert.equal(row.minutes, 2000);
  assert.equal(row.scenarioCents, 89900);
  assert.match(row.formula, /plan price only/);
  assert.doesNotMatch(row.formula, /\$0\.00 plan price \+ 0/);
});

test('per-call billing ignores duration and prices extra calls', () => {
  const plan = { unit: 'call', publishedMonthly: 0, included: 25, overage: 3, setupFee: null };
  const inside = estimatePlan(plan, { calls: 10, durationMinutes: 40 });
  assert.equal(inside.scenarioCents, 0);
  assert.match(inside.formula, /Call length is not part of this bill/);
  const over = estimatePlan(plan, { calls: 30 });
  assert.equal(over.scenarioCents, 1500);
  assert.equal(over.minutes, null);
});

test('unique-customer plans cannot be estimated from calls alone', () => {
  const plan = { unit: 'customer', publishedMonthly: 79, included: 100, overage: 0.79, setupFee: 0 };
  const missing = estimatePlan(plan, { calls: 200, durationMinutes: 4 });
  assert.equal(missing.status, 'cannot');
  assert.equal(missing.scenarioCents, null);
  assert.match(missing.reason, /different caller/);
  const over = estimatePlan(plan, { uniqueCallers: 120 });
  assert.equal(over.status, 'estimate');
  assert.equal(over.scenarioCents, 9480);
});

test('invalid and blank inputs do not become a zero bill', () => {
  const blank = estimatePlan(minutePlan, { calls: '', durationMinutes: '' });
  assert.equal(blank.status, 'cannot');
  assert.equal(blank.scenarioCents, null);
  const negative = estimatePlan(minutePlan, { calls: -4, durationMinutes: 2 });
  assert.equal(negative.status, 'cannot');
  assert.equal(negative.scenarioCents, null);
  const fraction = estimatePlan(
    { unit: 'call', publishedMonthly: 150, included: 75, overage: 2.5, setupFee: null },
    { calls: 10.5 },
  );
  assert.equal(fraction.status, 'cannot');
  assert.match(fraction.reason, /whole number/);
});

test('unpublished monthly price is cannot estimate, not a computed package', () => {
  const row = estimatePlan(
    { unit: 'call', estimable: false, publishedMonthly: null, setupFee: null, reason: 'No monthly total is printed.' },
    { calls: 150 },
  );
  assert.equal(row.status, 'cannot');
  assert.equal(row.scenarioCents, null);
  assert.equal(row.reason, 'No monthly total is printed.');
});

test('shipped models keep sources, dates, and do not invent yes/no capabilities', () => {
  assert.equal(models.checked, '2026-11-22');
  assert.equal(models.providers.length, 23);
  assert.equal(models.providers.find((item) => item.slug === 'ruby').productKind, 'live');
  assert.ok(!models.providers.some((item) => item.productKind === 'ready' && item.slug === 'ruby'));
  for (const provider of models.providers) {
    assert.ok(provider.sources.length >= 1);
    assert.ok(provider.sources.every((source) => source.href.startsWith('https://')));
    assert.notEqual(provider.booking.toLowerCase(), 'yes');
    assert.notEqual(provider.booking.toLowerCase(), 'no');
    assert.notEqual(provider.transfer.toLowerCase(), 'yes');
    assert.notEqual(provider.transfer.toLowerCase(), 'no');
    for (const plan of provider.plans) {
      if (plan.overage == null && plan.overagePack == null && plan.publishedMonthly != null && plan.included != null) {
        const over = estimatePlan({ ...plan, unit: provider.unit }, { calls: 10000, durationMinutes: 10, uniqueCallers: 10000 });
        assert.notEqual(over.status, 'estimate');
        if (over.status === 'partial') assert.equal(over.scenarioCents, Math.round(plan.publishedMonthly * 100));
      }
    }
  }
});

test('shipped official scenarios match the pricing pages', () => {
  const find = (providerId, planId) => {
    const provider = models.providers.find((item) => item.id === providerId);
    const plan = provider.plans.find((item) => item.id === planId);
    return { ...plan, unit: provider.unit };
  };
  const dialzara = estimatePlan(find('dialzara', 'lite'), { calls: 100, durationMinutes: 3 });
  assert.equal(dialzara.scenarioCents, 14420);
  const bland = estimatePlan(find('bland-ai', 'build'), { calls: 50, durationMinutes: 2 });
  assert.equal(bland.scenarioCents, 29900 + Math.round(100 * 12));
  const smith = estimatePlan(find('smith-ai', 'pro-75'), { calls: 80, durationMinutes: 12 });
  assert.equal(smith.scenarioCents, 15000 + 5 * 250);
  const printed = estimatePlan(find('smith-ai', 'pro-150'), { calls: 150 });
  assert.equal(printed.status, 'estimate');
  assert.equal(printed.scenarioCents, 27000);
  const upfirst = estimatePlan(find('upfirst', 'premium'), { calls: 150 });
  assert.equal(upfirst.scenarioCents, 11995);
  const frontDesk = estimatePlan(find('my-ai-front-desk', 'business'), { calls: 150, durationMinutes: 3 });
  assert.equal(frontDesk.scenarioCents, 15900);
});

test('reconfirmed plans still produce the 23 November 2026 monthly totals', () => {
  const expected = {
    'my-ai-front-desk': [99, 159, 269],
    'marlie-ai': [49, 99, 199],
    'zinng-ai': [49, 99, 149],
    upfirst: [54.95, 119.95, 159.95],
    rosie: [49, 149, 149],
    nextphone: [199, 199, 199],
    'legalclerk-ai': [400, 400, 400],
    serviceagent: [119, 349, 349],
    'viva-ai': [349, 350, 350],
  };
  const rechecked = new Set(['marlie-ai', 'zinng-ai', 'upfirst', 'rosie', 'nextphone']);
  for (const [slug, totals] of Object.entries(expected)) {
    const provider = models.providers.find((item) => item.slug === slug);
    assert.equal(provider.checked, rechecked.has(slug) ? '2026-12-07' : '2026-11-23', slug);
    for (const [index, calls] of [50, 150, 300].entries()) {
      const quote = quoteDirectory(vendors, models, { industry: 'all', calls, minutes: 3, afterHours: null });
      const row = quote.priced.find((item) => item.slug === slug);
      assert.ok(row, slug);
      assert.equal(row.monthlyCents, Math.round(totals[index] * 100), `${slug} at ${calls} calls`);
    }
  }
  // OnCrew Pro went from 500 to 1,000 included minutes (re-read 30 November 2026).
  const oncrew = models.providers.find((item) => item.slug === 'oncrew');
  assert.equal(oncrew.checked, '2026-12-07');
  assert.equal(oncrew.plans.find((plan) => plan.id === 'business').included, 2500);
  for (const [index, calls] of [50, 150, 300].entries()) {
    const quote = quoteDirectory(vendors, models, { industry: 'all', calls, minutes: 3, afterHours: null });
    const row = quote.priced.find((item) => item.slug === 'oncrew');
    assert.ok(row, 'oncrew');
    assert.equal(row.monthlyCents, [4900, 14700, 14900][index], `oncrew at ${calls} calls`);
  }
  assert.equal(models.providers.find((item) => item.slug === 'autoleap-air').checked, '2026-12-07');
  assert.equal(models.providers.find((item) => item.slug === 'turnkey-dispatch').checked, '2026-11-22');
});

test('Avec Peanut at 150 three-minute calls is the printed monthly price, with setup separate', () => {
  const provider = models.providers.find((item) => item.slug === 'avec-peanut');
  const plan = { ...provider.plans[0], unit: provider.unit };
  const row = estimatePlan(plan, { calls: 150, durationMinutes: 3 });
  assert.equal(row.status, 'estimate');
  assert.equal(row.scenarioCents, 52300);
  assert.equal(row.oneTimeCents, 38500);
  assert.equal(row.oneTimeKnown, true);
  assert.equal(row.overageUnits, 0);
  assert.doesNotMatch(row.formula, /our calculation/i);
  const over = estimatePlan(plan, { calls: 1001 });
  assert.equal(over.status, 'partial');
  assert.equal(over.scenarioCents, 52300);
  const quote = quoteDirectory(vendors, models, { industry: 'plumbing', calls: 150, minutes: 3, afterHours: null });
  const listed = quote.priced.find((item) => item.slug === 'avec-peanut');
  assert.equal(listed.monthly, '$523.00');
  assert.equal(listed.year, '$6,661.00');
  assert.equal(listed.setup, '$385.00 one time');
  assert.equal(listed.worked, false);
});
