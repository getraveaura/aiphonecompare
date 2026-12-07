// Cheapest ready-made bill at 50, 150, and 300 calls of 3 minutes.
// Figures come from the cost engine. Goodcall is left out there because it
// bills per different caller (unit "customer"), not per call.
import { billsByKind, TABLE_CALLS, TABLE_MINUTES } from './cost-table.mjs';
import { formatDate } from './stories.mjs';
import { hostLabel } from './source-label.mjs';

const NOTES = {
  'skipcalls:Starter': {
    includes: 'Up to 200 calls, any length. One agent and one number. It books on your calendar and can transfer an urgent caller.',
    leaves: 'Texts, website chat, lead alerts, and a CRM connection are on PRO, not Starter.',
  },
  'skipcalls:PRO': {
    includes: 'Up to 350 calls. Three agents and three numbers. Texts, website chat, and lead alerts.',
    leaves: 'No printed fee past 350 calls. The page says it will suggest the next plan. Extra minutes at $0.19 are on Business, and only if you turn them on.',
  },
};

const ASIDE = {
  'autoleap-air': 'auto shops',
};

function planRow(row, calls) {
  const chosen = row.at[calls];
  const key = `${row.slug}:${row.planNames[calls]}`;
  const note = NOTES[key] || {};
  return {
    slug: row.slug,
    name: row.name,
    plan: row.planNames[calls],
    cents: chosen.estimate.scenarioCents,
    bill: row.cells[calls],
    calculated: chosen.estimate.overageUnits > 0,
    sourceHref: row.sourceHref,
    sourceLabel: hostLabel(row.sourceHref),
    checked: row.checked,
    checkedLabel: formatDate(row.checked),
    includes: note.includes || chosen.plan.publishedLabel,
    leaves: note.leaves || 'See the company’s pricing page for what this plan does not include.',
    aside: ASIDE[row.slug] || '',
  };
}

function groups(items) {
  const out = [];
  for (const item of items) {
    const last = out.at(-1);
    if (!last || last.cents !== item.cents) {
      out.push({ cents: item.cents, bill: item.bill, names: [] });
    }
    const label = `${item.name} ${item.plan}${item.aside ? ` (${item.aside})` : ''}`;
    out.at(-1).names.push(label);
  }
  return out;
}

export function cheapestVolumes(models) {
  const rows = billsByKind(models, 'ready');
  return TABLE_CALLS.map((calls) => {
    const priced = rows
      .filter((row) => row.at[calls]?.estimate.status === 'estimate' && row.at[calls].estimate.scenarioCents != null)
      .map((row) => planRow(row, calls))
      .sort((a, b) => a.cents - b.cents || a.name.localeCompare(b.name) || a.plan.localeCompare(b.plan));
    const low = priced[0]?.cents;
    const ties = priced.filter((item) => item.cents === low);
    const rest = priced.filter((item) => item.cents !== low);
    const next = [];
    let levels = 0;
    let last = null;
    for (const item of rest) {
      if (item.cents !== last) {
        levels += 1;
        last = item.cents;
        if (levels > 2) break;
      }
      next.push(item);
    }
    return {
      calls,
      minutes: calls * TABLE_MINUTES,
      ties,
      bill: ties[0]?.bill || '',
      next,
      nextGroups: groups(next),
      priced,
    };
  });
}
