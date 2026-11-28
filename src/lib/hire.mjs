// In-house receptionist cost. Wage and benefit inputs are copied from BLS.
// Every monthly total multiplies those inputs and is our calculation.
import { formatUsd } from './cost.mjs';

export const HIRE_WAGE = {
  soc: '43-4171',
  occupation: 'Receptionists and Information Clerks',
  medianHourly: 18.27,
  medianAnnual: 38010,
  period: 'May 2025',
  fullTimeHours: 2080,
  fullTimeHoursPerWeek: 40,
  weeks: 52,
  source: 'https://www.bls.gov/news.release/ocwage.t01.htm',
  sourceLabel: 'BLS Occupational Employment and Wage Statistics, Table 1, May 2025',
  handbook: 'https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm',
  note: 'National median hourly wage for Receptionists and Information Clerks. BLS annual wages use 2,080 hours. This occupation excludes Switchboard Operators, Including Answering Service (SOC 43-2011).',
};

// Private-industry office and administrative support, not receptionists alone.
export const HIRE_OVERHEAD = {
  benefitsHourly: 11.51,
  wagesHourly: 25.22,
  totalHourly: 36.73,
  benefitsShareOfPay: 31.3,
  period: 'June 2026',
  group: 'Office and administrative support occupations, private industry',
  source: 'https://www.bls.gov/news.release/ecec.t04.htm',
  sourceLabel: 'BLS Employer Costs for Employee Compensation, Table 4, June 2026',
};

export function overheadMarkupPercent(benefitsHourly = HIRE_OVERHEAD.benefitsHourly, wagesHourly = HIRE_OVERHEAD.wagesHourly) {
  return Math.round((benefitsHourly / wagesHourly) * 10000) / 100;
}

HIRE_OVERHEAD.markupPercent = overheadMarkupPercent();

export function hireMonthlyCents({ hourly, hoursPerWeek, overheadPercent }) {
  if (![hourly, hoursPerWeek, overheadPercent].every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0)) return null;
  const wagePerMonth = hourly * hoursPerWeek * HIRE_WAGE.weeks / 12;
  return Math.round(wagePerMonth * (1 + overheadPercent / 100) * 100);
}

export function hireQuote(input = {}) {
  const hourly = input.hourly ?? HIRE_WAGE.medianHourly;
  const hoursPerWeek = input.hoursPerWeek ?? HIRE_WAGE.fullTimeHoursPerWeek;
  const overheadPercent = input.overheadPercent ?? HIRE_OVERHEAD.markupPercent;
  const monthlyCents = hireMonthlyCents({ hourly, hoursPerWeek, overheadPercent });
  const wageOnlyCents = hireMonthlyCents({ hourly, hoursPerWeek, overheadPercent: 0 });
  return {
    hourly,
    hoursPerWeek,
    overheadPercent,
    monthlyCents,
    wageOnlyCents,
    monthly: formatUsd(monthlyCents),
    wageOnly: formatUsd(wageOnlyCents),
  };
}

export function lowestReadyMonthly(rows = []) {
  const ready = rows.filter((row) => row.productKind === 'ready' && typeof row.monthlyCents === 'number');
  if (!ready.length) return null;
  return ready.reduce((best, row) => (row.monthlyCents < best.monthlyCents ? row : best));
}

export function hireSavingsCents(hireCents, aiCents) {
  if (typeof hireCents !== 'number' || typeof aiCents !== 'number') return null;
  return hireCents - aiCents;
}
