/* ============================================================
   BONUS : The Toolbox
   The part you actually take to your first shift. A working
   payslip calculator, the first week checklist, the numbers,
   and the only links worth bookmarking.
   ============================================================ */
import { CHEATSHEET, LINKS, SHIFTS } from "../data.js";
import {
  payRun, assess, money, money2, pct, PERIODS, SUPER, MIN_WAGE_HOURLY,
  NO_TFN_RATE, FY, projectSuper, CASUAL_LOADING,
} from "../tax.js";
import { h, levelShell, speech, footNav, setProgress, escapeHtml } from "../ui.js";
import { sfx } from "../audio.js";
import { toast } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "toolbox");

export const CHECKLIST = [
  {
    when: "Before your first shift",
    title: "Apply for a tax file number",
    body: "Free, from the ATO only. Fastest route is online with a myID digital identity if you are 15 or older with an Australian passport, otherwise Australia Post with an interview, or Services Australia. Allow up to 28 days. Never pay a website for this.",
  },
  {
    when: "Same week",
    title: "Set up myGov and link the ATO",
    body: "This is the control panel for your entire working life: your income statements, your tax return, your super balances, your TFN, and every employer who has ever paid you.",
  },
  {
    when: "First day or two",
    title: "Give your employer your TFN and answer the threshold question",
    body: "Do it through the ATO online <b>new employment</b> form in myGov, or your employer's proper onboarding system. Claim the tax-free threshold from one employer only, normally the highest paying. Miss the 28 day window and you are withheld at 47%.",
  },
  {
    when: "First day or two",
    title: "Choose your super fund, or get stapled to one",
    body: "Fill in the Superannuation standard choice form with your fund's name, ABN and USI, or say nothing and your employer asks the ATO for the fund already attached to you. Give the fund your TFN, check the fees and the insurance, and consolidate old accounts so you are not paying four sets of fees.",
  },
  {
    when: "Before you agree to a roster",
    title: "Check what you should actually be paid",
    body: "Look up your award on the Fair Work pay calculator: base rate for your age, casual loading, evening, weekend and public holiday penalty rates, and breaks. If someone asks you to get an ABN for a normal shift job, that is a red flag.",
  },
  {
    when: "Every payday",
    title: "Read the payslip, not just the bank alert",
    body: "Right hourly rate, every hour you worked, correct penalty rates, PAYG withheld, nothing deducted that you did not authorise in writing, and super at 12% of your qualifying earnings.",
  },
  {
    when: "Every month or so",
    title: "Confirm the super actually arrived",
    body: "A payslip saying super was <i>accrued</i> is not proof it was <i>paid</i>. Since payday super started on 1 July 2026 it has to reach your fund within <b>7 business days</b> of each payday, so you no longer wait a quarter to find out. Log into myGov, look at your fund balance, and if it is missing, ask your employer in writing, then lodge an unpaid super enquiry with the ATO.",
  },
  {
    when: "1 July to 31 October",
    title: "Lodge your tax return, or tell them you do not need to",
    body: "Most of it is pre-filled in myTax from mid July. Add your deductions, check it, lodge by 31 October. Earned under the threshold with no tax withheld? Lodge a non-lodgment advice instead. Keep records for five years.",
  },
];

export function mount({ next }) {
  const root = h(
    levelShell({
      id: "toolbox",
      num: META.num,
      title: "The Toolbox",
      lede: `Everything above was a game. This part is real. Figures are for the ${FY} Australian financial year, for a single resident with no dependants, and they are estimates: payroll software uses the ATO withholding schedules and rounds differently.`,
      colour: "#f6f1e4",
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("Screenshot the checklist. Send it to whoever in your family still says <strong>“just tell them you'll do it cash”</strong>.")}

    <section class="panel stack">
      <p class="eyebrow">The actual answer: your first job, step by step</p>
      <h2 style="font-size:clamp(19px,3.2vw,27px)">Eight things to do, in order</h2>
      <ol class="stack" style="margin:6px 0 0;padding-left:0;list-style:none;counter-reset:step">
        ${CHECKLIST.map(
          (c) => `<li class="infocard" style="--accent:var(--lime);display:grid;gap:5px">
            <span class="tag tag--amber" style="justify-self:start">${escapeHtml(c.when)}</span>
            <h4 style="font-size:15px;color:var(--white)">${escapeHtml(c.title)}</h4>
            <p>${c.body}</p>
          </li>`
        ).join("")}
      </ol>
    </section>

    <section class="panel">
      <p class="eyebrow">Payslip machine</p>
      <h2 style="font-size:clamp(19px,3.2vw,27px)">Work out what should land in your account</h2>
      <div class="toolgrid" style="margin-top:14px">
        <div class="stack">
          <div class="field">
            <span>Hourly rate, before casual loading</span>
            <input class="input" type="number" min="10" max="200" step="0.05" value="${MIN_WAGE_HOURLY}" data-f="rate" />
            <small>National minimum wage is $${MIN_WAGE_HOURLY.toFixed(2)} an hour from 1 July 2026, or $${(MIN_WAGE_HOURLY * (1 + CASUAL_LOADING)).toFixed(2)} for a casual. Your award may be higher, and junior rates are a percentage of the adult rate.</small>
          </div>
          <div class="field">
            <span>Ordinary hours this pay</span>
            <input class="input" type="number" min="0" max="80" step="0.5" value="15" data-f="hours" />
          </div>
          <div class="field">
            <span>Overtime hours (paid at time and a half)</span>
            <input class="input" type="number" min="0" max="40" step="0.5" value="0" data-f="ot" />
            <small>Overtime is not part of qualifying earnings, so no super is paid on it.</small>
          </div>
          <div class="field">
            <span>Pay cycle</span>
            <select class="select" data-f="cycle">
              <option value="weekly">Weekly</option>
              <option value="fortnightly">Fortnightly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div class="switchrow">
            <label class="switch"><input type="checkbox" data-f="casual" checked /> Casual (25% loading)</label>
            <label class="switch"><input type="checkbox" data-f="tfn" checked /> TFN given to employer</label>
            <label class="switch"><input type="checkbox" data-f="threshold" checked /> Claiming tax-free threshold</label>
            <label class="switch"><input type="checkbox" data-f="help" /> HELP / HECS debt</label>
          </div>
        </div>

        <div class="stack">
          <article class="payslip" data-out></article>
          <div class="readouts" data-annual></div>
          <p style="font-size:12px;color:var(--muted);line-height:1.55" data-caveat></p>
        </div>
      </div>
    </section>

    <section class="panel">
      <p class="eyebrow">Numbers cheat sheet, ${FY}</p>
      <div class="scrollx">
        <table class="tbl">
          <thead><tr><th>Thing</th><th>What it means</th><th>Number</th></tr></thead>
          <tbody>
            ${CHEATSHEET.map(([a, b, c]) => `<tr><td><b>${escapeHtml(a)}</b></td><td>${escapeHtml(b)}</td><td>${escapeHtml(c)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-top:12px;line-height:1.6">
        Thresholds get indexed and rates get legislated. The second bracket already dropped from 16% to 15% on
        1 July 2026 and is legislated to fall to 14% on 1 July 2027, Medicare levy thresholds move most years (the
        ones above are the latest published), and the minimum wage changes every 1 July. Treat this as a snapshot,
        not scripture.
      </p>
    </section>

    <section class="panel">
      <p class="eyebrow">Bookmarks that are not trying to sell you anything</p>
      <div class="linklist">
        ${LINKS.map(([name, url, note]) => `<a href="${url}" target="_blank" rel="noopener noreferrer"><b>${escapeHtml(name)}</b><span>${escapeHtml(note)}</span></a>`).join("")}
      </div>
    </section>`;

  /* ------------------------------ payslip machine ------------------------------ */
  const f = {};
  body.querySelectorAll("[data-f]").forEach((el) => (f[el.dataset.f] = el));
  const out = body.querySelector("[data-out]");
  const annual = body.querySelector("[data-annual]");
  const caveat = body.querySelector("[data-caveat]");

  function num(el, fallback = 0) {
    const v = Number(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function calc() {
    const cycle = f.cycle.value;
    const opts = {
      hourlyRate: Math.max(0, num(f.rate, MIN_WAGE_HOURLY)),
      hours: Math.max(0, num(f.hours, 0)),
      overtimeHours: Math.max(0, num(f.ot, 0)),
      cycle,
      casual: f.casual.checked,
      tfn: f.tfn.checked,
      help: f.help.checked,
      claimThreshold: f.threshold.checked,
    };
    const r = payRun(opts);
    const periods = PERIODS[cycle];
    const a = assess(r.annualGross, { help: opts.help });

    out.innerHTML = `
      <header class="payslip__head">
        <div class="payslip__co">YOUR PAYSLIP, ROUGHLY
          <small>${cycle.toUpperCase()} PAY &middot; ${opts.casual ? "CASUAL" : "PART TIME / FULL TIME"}</small>
          <small>${opts.hours} ordinary hrs${opts.overtimeHours ? ` + ${opts.overtimeHours} overtime hrs` : ""} @ $${opts.hourlyRate.toFixed(2)}${opts.casual ? " + 25% loading" : ""}</small>
        </div>
        <div class="payslip__stamp" style="border-color:#2f7d4f;color:#2f7d4f">ESTIMATE<br/>ONLY</div>
      </header>
      <p class="payslip__sect">Earnings</p>
      <div class="ps-row"><span>Effective hourly rate</span><span>${money2(r.baseRate)}</span></div>
      <div class="ps-row"><span>Ordinary time earnings</span><span>${money2(r.ordinary)}</span></div>
      ${r.overtime ? `<div class="ps-row"><span>Overtime (1.5x, not super-able)</span><span>${money2(r.overtime)}</span></div>` : ""}
      <div class="ps-row ps-row--total"><span>Gross pay</span><span>${money2(r.gross)}</span></div>
      <p class="payslip__sect">Withheld</p>
      <div class="ps-row"><span>PAYG tax withheld${opts.tfn ? "" : " (no TFN: flat 47%)"}${opts.help ? " incl. HELP" : ""}</span><span>- ${money2(r.tax)}</span></div>
      <div class="ps-row ps-row--total"><span>Net pay to your account</span><span>${money2(r.net)}</span></div>
      <p class="payslip__sect">Superannuation (on top, not deducted)</p>
      <div class="ps-row"><span>Super guarantee @ 12% of qualifying earnings</span><span>${money2(r.superAmt)}</span></div>
      <div class="ps-row"><span>Lands in your fund after 15% contributions tax</span><span>${money2(r.superInFundAfterTax)}</span></div>`;

    const p40 = projectSuper({ startAge: 18, endAge: 60, weeklyOte: r.ordinary * (periods / 52), returnPct: 7.5, feePct: 0.85 });
    annual.innerHTML = `
      ${ro("If you worked this much all year", money(r.annualGross), "var(--cyan)", "Gross, before tax")}
      ${ro("Total tax for the year", money(a.total), "var(--pink)", `Average rate ${pct(a.averageRate)}`)}
      ${ro("Take home for the year", money(a.takeHome), "var(--lime)", `${money(a.takeHome / periods)} per ${cycle.replace("ly", "")}`)}
      ${ro("Super for the year", money(r.annualSuper), "var(--violet)", "Paid by your employer, on top")}
      ${ro("Marginal rate on your next dollar", pct(a.marginalRate), "var(--amber)", "Includes Medicare levy and offset taper")}
      ${ro("Super at 60 if this stayed your job", money(p40.final), "var(--white)", "Working these hours from age 18 to 60, at a 7.5% return and 0.85% fees")}`;

    const flags = [];
    if (!opts.tfn) flags.push(`No TFN means <b>${pct(NO_TFN_RATE, 0)}</b> withheld instead of ${money2(payRun({ ...opts, tfn: true }).tax)}. That gap is ${money2(r.tax - payRun({ ...opts, tfn: true }).tax)} of your money sitting with the ATO until you lodge.`);
    if (!f.threshold.checked) flags.push("Not claiming the tax-free threshold withholds more from dollar one, which is correct for a second job but wrong for your only job.");
    if (opts.hourlyRate < MIN_WAGE_HOURLY && !opts.casual) flags.push(`$${opts.hourlyRate.toFixed(2)} is below the national minimum wage. Junior rates can be legitimately lower by age, so check the Fair Work pay calculator.`);
    if (r.annualGross > 0 && r.annualGross < 18200) flags.push("On this pattern you would earn under the tax-free threshold, so most or all withheld tax comes back when you lodge. Lodge anyway.");
    if (opts.overtimeHours > 0) flags.push("Overtime is included in the tax above but excluded from super, which is exactly how qualifying earnings work.");
    caveat.innerHTML = `${flags.map((x) => `\u{26A0}\u{FE0F} ${x}`).join("<br/><br/>") || "Looks like a normal, boring, correctly paid job. Ideal."}
      <br/><br/>Estimates only, single resident, no dependants, no other income and no Medicare levy surcharge or exemption.
      Real withholding uses the ATO tax tables and rounds to whole dollars.`;
  }

  function ro(label, value, colour, note) {
    return `<div class="readout" style="--val:${colour}">
      <div class="readout__label">${label}</div>
      <div class="readout__value">${value}</div>
      <div class="readout__note">${note}</div>
    </div>`;
  }

  body.querySelectorAll("[data-f]").forEach((el) => {
    el.addEventListener("input", calc);
    el.addEventListener("change", () => { sfx.click(); calc(); });
  });

  calc();
  setProgress(root, 1, 1, "Reference material, no score");
  if (!state.isDone("toolbox")) {
    state.complete("toolbox", 1);
    toast("Toolbox unlocked. This is the bit that matters.", "info");
  }
  footNav(root, { onNext: next, nextLabel: "See your certificate" });
  return { el: root };
}
