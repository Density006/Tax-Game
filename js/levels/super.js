/* ============================================================
   SHIFT 04 : The Time Machine
   Superannuation basics, then 43 years of compounding drawn on
   screen, because a number that big deserves a graph.
   ============================================================ */
import { SUPER_FACTS, SHIFTS } from "../data.js";
import { SUPER, projectSuper, money, bigMoney, pct, MIN_WAGE_HOURLY, CASUAL_LOADING, CO_CONTRIBUTION } from "../tax.js";
import { h, levelShell, speech, infoCards, setProgress, footNav } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, confetti, countUp } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "super");

export function mount({ next }) {
  const cfg = { startAge: 17, hours: 12, rate: MIN_WAGE_HOURLY, returnPct: 7.5, feePct: 0.85, extraWeekly: 0 };
  let twinsAnswered = false;
  let steps = 0;

  const root = h(
    levelShell({
      id: "super",
      num: META.num,
      title: "The Time Machine",
      lede: "Superannuation is the least exciting word for the most exciting maths in your life. Your boss puts 12% of your qualifying earnings into a locked account, and then time does something ridiculous to it.",
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("I have been putting chips in a bin for 40 years. Nothing happened. Your super fund does the same thing, except it <strong>invests</strong> the chips, and in 43 years the chips buy a house. Roughly.")}

    ${infoCards(SUPER_FACTS, "infocards--three")}

    <div class="panel simgrid" style="margin-top:6px">
      <div class="stack">
        <p class="eyebrow">Set up your first job</p>
        <div class="slider-row">
          <label for="s-age">Age you start working <span data-l="age"></span></label>
          <input id="s-age" type="range" min="14" max="30" step="1" value="17" data-k="startAge" />
        </div>
        <div class="slider-row">
          <label for="s-hours">Hours a week <span data-l="hours"></span></label>
          <input id="s-hours" type="range" min="4" max="38" step="1" value="12" data-k="hours" />
        </div>
        <div class="slider-row">
          <label for="s-rate">Hourly rate (before casual loading) <span data-l="rate"></span></label>
          <input id="s-rate" type="range" min="15" max="60" step="0.05" value="${MIN_WAGE_HOURLY}" data-k="rate" />
        </div>
        <div class="slider-row">
          <label for="s-ret">Fund return, average per year <span data-l="returnPct"></span></label>
          <input id="s-ret" type="range" min="4" max="10" step="0.1" value="7.5" data-k="returnPct" />
          <small>A high growth option has averaged roughly 8% a year over decades, with genuinely ugly individual years.</small>
        </div>
        <div class="slider-row">
          <label for="s-fee">Annual fees <span data-l="feePct"></span></label>
          <input id="s-fee" type="range" min="0.1" max="2" step="0.05" value="0.85" data-k="feePct" />
          <small>Drag this one slowly and watch the damage. Fees are charged whether the fund wins or loses.</small>
        </div>
        <div class="slider-row">
          <label for="s-extra">Extra you add yourself, per week <span data-l="extraWeekly"></span></label>
          <input id="s-extra" type="range" min="0" max="50" step="5" value="0" data-k="extraWeekly" />
          <small>After-tax contributions dodge the 15% haircut, and if you earn under ${money(CO_CONTRIBUTION.lower)}
          the government may chip in a co-contribution of up to ${money(CO_CONTRIBUTION.max)} (phasing out at
          ${money(CO_CONTRIBUTION.upper)}).</small>
        </div>
      </div>

      <div class="stack">
        <div>
          <p class="eyebrow">Your super at 60, before inflation</p>
          <p class="bignum" data-final>$0</p>
          <p style="font-size:13px;color:var(--muted);line-height:1.5" data-summary></p>
        </div>
        <div data-chart></div>
        <div>
          <div class="splitbar" data-split></div>
          <p style="font-size:12px;color:var(--muted);margin-top:7px" data-splitnote></p>
        </div>
        <div class="mythbox" style="border-color:var(--red);background:rgba(255,82,82,0.08)">
          <h4 style="color:var(--red)">Fee damage</h4>
          <p data-fees></p>
        </div>
        <div class="mythbox" style="border-color:var(--lime);background:rgba(200,255,46,0.07)">
          <h4 style="color:var(--lime)">One week of this job, decades later</h4>
          <p data-oneshift></p>
        </div>
      </div>
    </div>

    <div class="panel stack">
      <p class="eyebrow">The twins problem (this is the whole point of super)</p>
      <h3 style="font-size:clamp(17px,2.6vw,22px)">Two 17 year olds. Same fund, same job, same everything. Who retires richer?</h3>
      <div class="twins" data-twins></div>
      <div class="row" data-twinbtns>
        <button class="btn btn--cyan" type="button" data-guess="ash">Ash wins</button>
        <button class="btn btn--pink" type="button" data-guess="bez">Bez wins</button>
        <button class="btn btn--ghost" type="button" data-guess="tie">Basically a tie</button>
      </div>
      <div data-twinresult></div>
    </div>`;

  const labels = {
    age: () => `${cfg.startAge} years old`,
    hours: () => `${cfg.hours} hrs`,
    rate: () => `$${cfg.rate.toFixed(2)}/hr`,
    returnPct: () => `${cfg.returnPct.toFixed(1)}% a year`,
    feePct: () => `${cfg.feePct.toFixed(2)}% a year`,
    extraWeekly: () => (cfg.extraWeekly ? `$${cfg.extraWeekly}/wk` : "nothing extra"),
  };

  const finalEl = body.querySelector("[data-final]");
  const summary = body.querySelector("[data-summary]");
  const chartHost = body.querySelector("[data-chart]");
  const split = body.querySelector("[data-split]");
  const splitNote = body.querySelector("[data-splitnote]");
  const feeNote = body.querySelector("[data-fees]");
  const oneShift = body.querySelector("[data-oneshift]");

  function weeklyOte() {
    return cfg.rate * (1 + CASUAL_LOADING) * cfg.hours;
  }

  function draw() {
    Object.entries(labels).forEach(([k, fn]) => {
      const el = body.querySelector(`[data-l="${k}"]`);
      if (el) el.textContent = fn();
    });

    const ote = weeklyOte();
    const p = projectSuper({
      startAge: cfg.startAge,
      endAge: SUPER.preservationAge,
      weeklyOte: ote,
      returnPct: cfg.returnPct,
      feePct: cfg.feePct,
      extraWeekly: cfg.extraWeekly,
    });

    countUp(finalEl, p.final, (n) => money(n), 700);

    const weeklySg = ote * SUPER.rate;
    summary.innerHTML = `
      At $${cfg.rate.toFixed(2)} an hour plus ${pct(CASUAL_LOADING, 0)} casual loading, ${cfg.hours} hours a week is
      <b>${money(ote)}</b> of qualifying earnings. Your employer adds <b>${money(weeklySg)}</b> of super a week
      (<b>${money(weeklySg * 52)}</b> a year), and the fund takes ${pct(SUPER.contributionsTax, 0)} contributions tax
      on the way in. Over ${p.months / 12 | 0} years that is <b>${money(p.contributed)}</b> of actual contributions.`;

    chartHost.innerHTML = chart(p);

    const contribShare = Math.max(6, Math.min(94, (p.contributed / p.final) * 100));
    split.innerHTML = `
      <div style="width:${contribShare}%;background:var(--cyan)">${contribShare > 26 ? "PAID IN " + bigMoney(p.contributed) : contribShare > 11 ? bigMoney(p.contributed) : ""}</div>
      <div style="width:${100 - contribShare}%;background:var(--lime)">${100 - contribShare > 26 ? "GROWTH " + bigMoney(p.growth) : 100 - contribShare > 11 ? bigMoney(p.growth) : ""}</div>`;
    splitNote.innerHTML = `Only <b>${pct(p.contributed / p.final, 0)}</b> of that final balance is money anyone put in.
      The other <b>${pct(p.growth / p.final, 0)}</b> is investment returns compounding on returns. You did nothing for that part
      except not touch it.`;

    feeNote.innerHTML = `At <b>${cfg.feePct.toFixed(2)}%</b> a year, fees quietly remove <b>${money(p.feeCost)}</b>
      from your final balance. Same contributions, same investments, gone to admin. Drop the fee slider to 0.20%
      and watch that number collapse. This is why the ATO YourSuper comparison tool exists.`;

    const years = SUPER.preservationAge - cfg.startAge;
    const oneWeek = weeklySg * (1 - SUPER.contributionsTax) * Math.pow(1 + (cfg.returnPct - cfg.feePct) / 100, years);
    oneShift.innerHTML = `The super from <b>one single week</b> of this job (${money(weeklySg)}, minus contributions tax)
      grows to <b>${money(oneWeek)}</b> by the time you turn 60, all on its own, ${years} years later. You were at work
      anyway. Future you is quietly delighted in a way that is completely impossible to feel at ${cfg.startAge}.`;
  }

  /** Hand rolled SVG chart: balance line, contributions line, filled gap. */
  function chart(p) {
    const W = 620;
    const H = 250;
    const pad = { l: 8, r: 8, t: 14, b: 26 };
    const pts = p.series;
    if (pts.length < 2) return "";
    const maxY = Math.max(...pts.map((s) => s.balance)) * 1.05;
    const x0 = pts[0].age;
    const x1 = pts[pts.length - 1].age;
    const sx = (age) => pad.l + ((age - x0) / (x1 - x0)) * (W - pad.l - pad.r);
    const sy = (v) => H - pad.b - (v / maxY) * (H - pad.t - pad.b);

    const line = (key) => pts.map((s, n) => `${n ? "L" : "M"}${sx(s.age).toFixed(1)} ${sy(s[key]).toFixed(1)}`).join(" ");
    const area = `${line("balance")} L${sx(x1).toFixed(1)} ${sy(0)} L${sx(x0).toFixed(1)} ${sy(0)} Z`;

    const ticks = [0.25, 0.5, 0.75, 1].map((f) => {
      const v = maxY * f;
      return `<line x1="${pad.l}" x2="${W - pad.r}" y1="${sy(v)}" y2="${sy(v)}" stroke="#372d5e" stroke-width="1" stroke-dasharray="3 5"/>
              <text x="${pad.l + 3}" y="${sy(v) - 5}" fill="#a79cc9" font-size="10" font-family="JetBrains Mono, monospace">${bigMoney(v)}</text>`;
    }).join("");

    const ages = pts.filter((s) => (s.age - x0) % 10 === 0 && x1 - s.age > 4).concat(pts[pts.length - 1]);
    const ageLabels = ages.map((s, n) =>
      `<text x="${sx(s.age)}" y="${H - 8}" fill="#a79cc9" font-size="10"
         text-anchor="${n === 0 ? "start" : n === ages.length - 1 ? "end" : "middle"}"
         font-family="JetBrains Mono, monospace">${n === 0 ? `age ${s.age}` : s.age}</text>`
    ).join("");

    return `
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Super balance growing from age ${x0} to ${x1}, ending near ${money(p.final)}">
      <defs>
        <linearGradient id="g-bal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c8ff2e" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#c8ff2e" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${ticks}
      <path d="${area}" fill="url(#g-bal)"/>
      <path d="${line("balance")}" fill="none" stroke="#c8ff2e" stroke-width="3" stroke-linejoin="round"/>
      <path d="${line("contributed")}" fill="none" stroke="#39e0ff" stroke-width="2" stroke-dasharray="6 4"/>
      ${ageLabels}
      <rect x="${pad.l + 2}" y="${pad.t - 4}" width="164" height="34" rx="6" fill="#0c0a18" opacity="0.72"/>
      <line x1="${pad.l + 10}" x2="${pad.l + 28}" y1="${pad.t + 5}" y2="${pad.t + 5}" stroke="#c8ff2e" stroke-width="3"/>
      <text x="${pad.l + 34}" y="${pad.t + 9}" fill="#c8ff2e" font-size="10" font-family="JetBrains Mono, monospace">BALANCE</text>
      <line x1="${pad.l + 10}" x2="${pad.l + 28}" y1="${pad.t + 20}" y2="${pad.t + 20}" stroke="#39e0ff" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="${pad.l + 34}" y="${pad.t + 24}" fill="#39e0ff" font-size="10" font-family="JetBrains Mono, monospace">PAID IN</text>

    </svg>`;
  }

  body.querySelectorAll("input[type=range][data-k]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const k = inp.dataset.k;
      cfg[k] = Number(inp.value);
      draw();
      steps++;
      if (steps === 6) toast("Nice fiddling. Now try dropping fees to 0.2%", "info");
      progress();
    });
    inp.addEventListener("change", () => sfx.click());
  });

  /* ------------------------------ the twins ------------------------------ */
  const ASH = { startAge: 17, stop: 27 };
  const BEZ = { startAge: 27, stop: null };

  function twinRuns() {
    const ote = weeklyOte();
    const common = { endAge: 60, weeklyOte: ote, returnPct: cfg.returnPct, feePct: cfg.feePct };
    const ash = projectSuper({ ...common, startAge: ASH.startAge, stopContributingAtAge: ASH.stop });
    const bez = projectSuper({ ...common, startAge: BEZ.startAge });
    return { ash, bez };
  }

  function renderTwins(reveal = false) {
    const { ash, bez } = twinRuns();
    const winner = ash.final > bez.final ? "ash" : "bez";
    body.querySelector("[data-twins]").innerHTML = `
      <div class="twin ${reveal && winner === "ash" ? "is-winner" : ""}">
        <h4>ASH, starts at 17</h4>
        <p>Works casual from 17 to 27, then stops contributing entirely for 33 years. Ten years of super, then silence.</p>
        <p style="margin-top:6px;font-size:12px;opacity:0.75">Total contributed: ${reveal ? money(ash.contributed) : "hidden"}</p>
        <b>${reveal ? money(ash.final) : "? ? ?"}</b>
      </div>
      <div class="twin ${reveal && winner === "bez" ? "is-winner" : ""}">
        <h4>BEZ, starts at 27</h4>
        <p>Takes it easy until 27, then contributes solidly for 33 straight years. Three times as many years of contributions.</p>
        <p style="margin-top:6px;font-size:12px;opacity:0.75">Total contributed: ${reveal ? money(bez.contributed) : "hidden"}</p>
        <b>${reveal ? money(bez.final) : "? ? ?"}</b>
      </div>`;
    return { ash, bez, winner };
  }

  body.querySelectorAll("[data-guess]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const guess = btn.dataset.guess;
      const { ash, bez, winner } = renderTwins(true);
      const gap = Math.abs(ash.final - bez.final);
      const closeCall = gap / Math.max(ash.final, bez.final) < 0.05;
      const right = guess === winner || (closeCall && guess === "tie");
      if (!twinsAnswered) {
        twinsAnswered = true;
        if (right) { const { gained } = state.award(220); sfx.good(); confetti(90); toast(`Correct, +${gained} XP`, "gold"); }
        else { state.penalise(50); sfx.bad(); }
      }
      body.querySelector("[data-twinbtns]").remove();
      body.querySelector("[data-twinresult]").innerHTML = `
        <div class="explain ${right ? "is-good" : "is-bad"}">
          <h5>${right ? "Correct" : "Not this time"}: ${winner === "ash" ? "Ash wins" : "Bez wins"}${closeCall ? ", by a nose" : ""}</h5>
          <p>Ash contributed <b>${money(ash.contributed)}</b> and finished with <b>${money(ash.final)}</b>.
             Bez contributed <b>${money(bez.contributed)}</b>, roughly ${(bez.contributed / ash.contributed).toFixed(1)} times as much,
             and finished with <b>${money(bez.final)}</b>.</p>
          <p style="margin-top:8px">${winner === "ash"
            ? `Ash put in less than a third of what Bez did, and still finished ahead, because Ash's earliest dollars got
               <b>${60 - ASH.startAge} years</b> of compounding. That is the entire trick: not how much you put in, but how long
               it sits there multiplying.`
            : `At a ${cfg.returnPct.toFixed(1)}% return, compounding is too gentle to make up for Bez's much larger contributions,
               so raw dollars win. Push the return slider up toward 8% and watch Ash storm back: the lower the return, the less
               a head start is worth.`}
             Either way, a 12% Super Guarantee on a $200 a week teenage job is not pocket change, and a few years of super an
             employer “forgot” to pay costs you far more than the missing amount.</p>
          <p style="margin-top:8px"><b>Also worth knowing:</b> these are nominal dollars. Inflation means ${money(ash.final)} in 2070
             buys much less than it does today, which is exactly why the fund invests instead of leaving it in cash.</p>
        </div>`;
      finish();
    })
  );

  function progress() {
    const done = Math.min(2, (steps > 0 ? 1 : 0) + (twinsAnswered ? 1 : 0));
    setProgress(root, done, 2, done === 2 ? "Shift complete" : "Play with the sliders, then answer the twins");
  }

  function finish() {
    state.complete("super", 1);
    sfx.levelUp();
    toast("Super fundamentals unlocked", "gold");
    progress();
    footNav(root, { onNext: next, nextLabel: "Shift 5: Deductions" });
  }

  draw();
  renderTwins(false);
  progress();
  footNav(root, {});
  return { el: root };
}
