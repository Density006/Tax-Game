/* ============================================================
   tax.js : the maths engine
   Australian resident individual figures, 2025-26 financial year.
   Everything here is an estimate for teaching purposes. Payroll
   software uses the ATO withholding coefficient schedules, which
   round differently, so real payslips land a dollar or two away.
   ============================================================ */

export const FY = "2025-26";

/* Resident income tax brackets (2025-26). The first slice of income is
   always tax free, and only the dollars inside a bracket pay that bracket's
   rate. Legislated changes step the 16% rate down to 15% (2026-27) and
   14% (2027-28), so always re-check ato.gov.au. */
export const BRACKETS = [
  { from: 0,      to: 18200,    rate: 0.00, name: "The freebie",      colour: "#39e0ff" },
  { from: 18200,  to: 45000,    rate: 0.16, name: "First job zone",   colour: "#c8ff2e" },
  { from: 45000,  to: 135000,   rate: 0.30, name: "Real job zone",    colour: "#ffb020" },
  { from: 135000, to: 190000,   rate: 0.37, name: "Fancy zone",       colour: "#ff3d81" },
  { from: 190000, to: Infinity, rate: 0.45, name: "Yacht zone",       colour: "#a67bff" },
];

/* Medicare levy: 2% of taxable income, phased in at 10c per dollar
   above the low-income threshold (single, no dependants). */
export const MEDICARE = { rate: 0.02, lower: 27222, upper: 34027 };

/* Low Income Tax Offset: reduces tax payable, cannot create a refund
   on its own. This is why the real tax-free point sits near $22,575. */
export const LITO = { max: 700, taper1From: 37500, taper1Rate: 0.05, taper2From: 45000, taper2Rate: 0.015 };

export const SUPER = {
  rate: 0.12,                 // Super Guarantee, 12% from 1 July 2025
  contributionsTax: 0.15,     // taken inside the fund on the way in
  concessionalCap: 30000,
  nonConcessionalCap: 120000,
  under18HoursRule: 30,       // under 18 needs more than 30 hours/week
  preservationAge: 60,
  fhsssPerYear: 15000,
  fhsssTotal: 50000,
  listoIncomeCap: 37000,
  listoMax: 500,
  coContributionMax: 500,
};

export const NO_TFN_RATE = 0.47; // 45% top rate + 2% Medicare levy
export const TFN_GRACE_DAYS = 28;
export const MIN_WAGE_HOURLY = 24.95;   // national minimum wage, 1 July 2025
export const CASUAL_LOADING = 0.25;

/* HELP/HECS repayment, marginal system from 2025-26. Estimate only. */
export const HELP = [
  { from: 67000,  to: 125000,   rate: 0.15 },
  { from: 125000, to: Infinity, rate: 0.17 },
];

/* ---------------------------------------------------------------- */

export function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

/** Income tax before offsets and levies. */
export function incomeTax(taxable) {
  let tax = 0;
  for (const b of BRACKETS) {
    if (taxable <= b.from) break;
    tax += (Math.min(taxable, b.to) - b.from) * b.rate;
  }
  return tax;
}

/** How much income sits inside each bracket, plus the tax it generates. */
export function bracketBreakdown(taxable) {
  return BRACKETS.map((b) => {
    const ceiling = b.to === Infinity ? Math.max(taxable, b.from) : b.to;
    const inSlice = Math.max(0, Math.min(taxable, ceiling) - b.from);
    return { ...b, income: inSlice, tax: inSlice * b.rate, width: ceiling - b.from };
  });
}

export function lito(taxable) {
  if (taxable <= LITO.taper1From) return LITO.max;
  if (taxable <= LITO.taper2From) return Math.max(0, LITO.max - (taxable - LITO.taper1From) * LITO.taper1Rate);
  const step2 = LITO.max - (LITO.taper2From - LITO.taper1From) * LITO.taper1Rate;
  return Math.max(0, step2 - (taxable - LITO.taper2From) * LITO.taper2Rate);
}

export function medicareLevy(taxable) {
  if (taxable <= MEDICARE.lower) return 0;
  const phaseIn = (taxable - MEDICARE.lower) * 0.10;
  return Math.min(taxable * MEDICARE.rate, phaseIn);
}

export function helpRepayment(taxable) {
  let owed = 0;
  for (const band of HELP) {
    if (taxable <= band.from) break;
    owed += (Math.min(taxable, band.to) - band.from) * band.rate;
  }
  return owed;
}

/** The full picture for an annual taxable income. */
export function assess(taxable, { help = false } = {}) {
  const gross = Math.max(0, taxable);
  const base = incomeTax(gross);
  const offset = Math.min(base, lito(gross));
  const levy = medicareLevy(gross);
  const helpAmt = help ? helpRepayment(gross) : 0;
  const total = base - offset + levy + helpAmt;
  return {
    gross,
    incomeTax: base,
    lito: offset,
    medicare: levy,
    help: helpAmt,
    total,
    takeHome: gross - total,
    averageRate: gross > 0 ? total / gross : 0,
    marginalRate: marginalRate(gross, { help }),
  };
}

/**
 * True marginal rate on the next dollar: bracket rate, plus the Medicare
 * levy (which phases in at a brutal 10c per dollar), plus the LITO taper,
 * plus HELP if switched on. This is why a pay rise around $40k feels thin.
 */
export function marginalRate(taxable, { help = false } = {}) {
  const b = BRACKETS.find((x) => taxable >= x.from && taxable < x.to) ?? BRACKETS[BRACKETS.length - 1];
  let rate = b.rate;
  if (taxable > MEDICARE.lower && taxable < MEDICARE.upper) rate += 0.10;
  else if (taxable >= MEDICARE.upper) rate += MEDICARE.rate;
  if (taxable > LITO.taper1From && taxable < LITO.taper2From) rate += LITO.taper1Rate;
  else if (taxable >= LITO.taper2From && lito(taxable) > 0) rate += LITO.taper2Rate;
  if (help) {
    const band = HELP.find((x) => taxable >= x.from && taxable < x.to);
    if (band) rate += band.rate;
  }
  return rate;
}

/** Effective tax-free point once LITO is counted in. */
export function effectiveTaxFreePoint() {
  const secondRate = BRACKETS[1].rate;
  return BRACKETS[1].from + LITO.max / secondRate;
}

export const PERIODS = { weekly: 52, fortnightly: 26, monthly: 12 };

/**
 * PAYG withholding estimate for one pay period. Payroll annualises the
 * period's earnings, works out the annual tax, then divides it back down.
 * No TFN supplied means a flat 47% and a sad payday.
 */
export function paygWithholding(periodGross, cycle = "weekly", { tfn = true, help = false, claimThreshold = true } = {}) {
  if (!tfn) return round2(periodGross * NO_TFN_RATE);
  const n = PERIODS[cycle] ?? 52;
  const annualised = periodGross * n;
  if (!claimThreshold) {
    // Not claiming the tax-free threshold: withholding starts from dollar one,
    // roughly as if the $18,200 free slice belonged to another employer.
    const a = assess(annualised + BRACKETS[1].from, { help });
    const b = assess(BRACKETS[1].from, { help });
    return round2(Math.max(0, (a.total - b.total) / n));
  }
  return round2(assess(annualised, { help }).total / n);
}

/** One pay period, end to end. */
export function payRun({
  hourlyRate = MIN_WAGE_HOURLY,
  hours = 15,
  overtimeHours = 0,
  cycle = "weekly",
  casual = true,
  tfn = true,
  help = false,
  claimThreshold = true,
} = {}) {
  const loading = casual ? CASUAL_LOADING : 0;
  const baseRate = hourlyRate * (1 + loading);
  const ordinary = baseRate * hours;
  const overtime = baseRate * 1.5 * overtimeHours; // time and a half, and NOT super-able
  const gross = ordinary + overtime;
  const tax = paygWithholding(gross, cycle, { tfn, help, claimThreshold });
  // Super Guarantee is calculated on ordinary time earnings only.
  const superAmt = ordinary * SUPER.rate;
  return {
    cycle,
    hours,
    overtimeHours,
    baseRate,
    loading,
    ordinary: round2(ordinary),
    overtime: round2(overtime),
    gross: round2(gross),
    tax: round2(tax),
    net: round2(gross - tax),
    superAmt: round2(superAmt),
    superInFundAfterTax: round2(superAmt * (1 - SUPER.contributionsTax)),
    annualGross: round2(gross * (PERIODS[cycle] ?? 52)),
    annualSuper: round2(superAmt * (PERIODS[cycle] ?? 52)),
  };
}

/**
 * Grow a super balance month by month.
 * Contributions arrive net of the 15% contributions tax, and the return is
 * reduced by the fund's fees, because fees are the quiet villain here.
 */
export function projectSuper({
  startAge = 17,
  endAge = 60,
  weeklyOte = 400,
  returnPct = 7.5,
  feePct = 0.85,
  extraWeekly = 0,
  stopContributingAtAge = null,
  startingBalance = 0,
} = {}) {
  const months = Math.max(0, Math.round((endAge - startAge) * 12));
  const monthlyReturn = Math.pow(1 + (returnPct - feePct) / 100, 1 / 12) - 1;
  const monthlyGrossReturn = Math.pow(1 + returnPct / 100, 1 / 12) - 1;
  const sgMonthly = weeklyOte * SUPER.rate * (52 / 12) * (1 - SUPER.contributionsTax);
  const extraMonthly = extraWeekly * (52 / 12); // after-tax personal contributions, no 15% haircut

  let bal = startingBalance;
  let noFeeBal = startingBalance;
  let contributed = startingBalance;
  const series = [{ age: startAge, balance: startingBalance, contributed: startingBalance }];

  for (let m = 1; m <= months; m++) {
    const age = startAge + m / 12;
    const paying = stopContributingAtAge === null || age <= stopContributingAtAge;
    const add = paying ? sgMonthly + extraMonthly : 0;
    bal = (bal + add) * (1 + monthlyReturn);
    noFeeBal = (noFeeBal + add) * (1 + monthlyGrossReturn);
    contributed += add;
    if (m % 12 === 0 || m === months) series.push({ age: Math.round(age), balance: bal, contributed });
  }

  return {
    final: bal,
    contributed,
    growth: bal - contributed,
    feeCost: noFeeBal - bal,
    series,
    months,
  };
}

/* ------------------------------ formatting ------------------------------ */
const AUD = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
const AUD2 = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function money(n) { return AUD.format(Math.round(n || 0)); }
export function money2(n) { return AUD2.format(n || 0); }
export function pct(n, dp = 1) { return `${(n * 100).toFixed(dp)}%`; }
export function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
export function bigMoney(n) {
  const v = Math.abs(n);
  if (v >= 1e6) return `$${(n / 1e6).toFixed(2)}m`;
  if (v >= 1e3) return `$${Math.round(n / 1e3)}k`;
  return money(n);
}
