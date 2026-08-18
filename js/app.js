/* ============================================================
   app.js : router, title screen, shift board, certificate
   ============================================================ */
import { SHIFTS, RANKS, BRUCE_LINES, CHEATSHEET } from "./data.js";
import { FY, SUPER, NO_TFN_RATE, BRACKETS, money, pct, effectiveTaxFreeEarnings, STANDARD_DEDUCTION } from "./tax.js";
import { h, bruce, speech, escapeHtml, pick } from "./ui.js";
import { sfx } from "./audio.js";
import { toast, confetti, countUp } from "./fx.js";
import * as state from "./state.js";

const app = document.getElementById("app");
const hud = document.getElementById("hud");
const rail = document.getElementById("shift-rail");
let current = null;

/* ------------------------------ HUD ------------------------------ */
function bumpStat(el) {
  const box = el.closest(".stat");
  if (!box) return;
  box.classList.remove("is-bumped");
  void box.offsetWidth;
  box.classList.add("is-bumped");
}

function renderHud() {
  const s = state.get();
  const xpEl = document.getElementById("stat-xp");
  const stEl = document.getElementById("stat-streak");
  if (Number(xpEl.dataset.raw ?? 0) !== s.xp) bumpStat(xpEl);
  countUp(xpEl, s.xp, (n) => Math.round(n).toLocaleString("en-AU"), 450);
  stEl.textContent = s.streak > 0 ? `x${s.streak}` : "0";

  const activeId = (location.hash.match(/^#\/shift\/(.+)$/) || [])[1];
  rail.innerHTML = SHIFTS.map(
    (sh, n) => `<button class="pip ${state.isDone(sh.id) ? "is-done" : ""}" type="button"
       data-go="${sh.id}" aria-current="${sh.id === activeId}"
       title="${escapeHtml(sh.title)}">${sh.boss ? "B" : sh.tool ? "T" : n + 1}</button>`
  ).join("");
  rail.querySelectorAll("[data-go]").forEach((b) =>
    b.addEventListener("click", () => {
      sfx.click();
      location.hash = `#/shift/${b.dataset.go}`;
    })
  );

  const btn = document.getElementById("btn-sound");
  btn.setAttribute("aria-pressed", String(s.sound));
  document.getElementById("sound-glyph").textContent = s.sound ? "SOUND ON" : "SOUND OFF";
}

document.getElementById("btn-sound").addEventListener("click", () => {
  const on = state.toggleSound();
  if (on) sfx.coin();
  renderHud();
});
document.getElementById("btn-home").addEventListener("click", () => {
  sfx.click();
  location.hash = "#/board";
});
state.onChange(renderHud);

/* ------------------------------ title ------------------------------ */
function titleScreen() {
  const el = h(`
    <section class="screen title">
      <p class="title__badge">Australian tax &amp; super &middot; ${FY} &middot; playable</p>
      ${bruce()}
      <div class="title__wordmark">
        <span class="title__line">First Job,</span>
        <span class="title__line title__line--pop">No Clue</span>
      </div>
      <p class="title__sub">
        You got the job. Congratulations. Now a nine digit number, a locked account you cannot touch for 43 years,
        and a woman named Debra all want a word. <b>Six shifts. One bin chicken. Zero boring bits.</b>
      </p>
      <div class="title__cta">
        <button class="btn btn--lime btn--big" type="button" data-start>Clock on &rarr;</button>
        <button class="btn btn--ghost" type="button" data-tool>Skip to the real checklist</button>
      </div>
      <div class="title__facts">
        <div class="factchip"><b>${pct(NO_TFN_RATE, 0)}</b><span>of your pay withheld if you never hand over a tax file number</span></div>
        <div class="factchip"><b>${pct(SUPER.rate, 0)}</b><span>super your employer must pay on top of your wage</span></div>
        <div class="factchip"><b>${money(effectiveTaxFreeEarnings())}</b><span>what you can actually earn from a job before paying a cent of tax</span></div>
        <div class="factchip"><b>${pct(BRACKETS[1].rate, 0)}</b><span>the tax rate on your first job's dollars, not 30%</span></div>
      </div>
      <p style="font-size:12.5px;color:var(--muted);max-width:560px">
        Works on a phone. Nothing is collected, nothing is sent anywhere, your progress lives in your own browser.
      </p>
    </section>`);

  el.querySelector("[data-start]").addEventListener("click", () => {
    sfx.levelUp();
    location.hash = "#/board";
  });
  el.querySelector("[data-tool]").addEventListener("click", () => {
    sfx.click();
    location.hash = "#/shift/toolbox";
  });
  return { el };
}

/* ------------------------------ board ------------------------------ */
function boardScreen() {
  const s = state.get();
  const doneShifts = SHIFTS.filter((x) => !x.tool).filter((x) => state.isDone(x.id)).length;
  const total = SHIFTS.filter((x) => !x.tool).length;

  const el = h(`
    <section class="screen">
      <header class="board__head">
        <p class="eyebrow">The shift board &middot; ${doneShifts} of ${total} shifts done &middot; ${s.xp.toLocaleString("en-AU")} XP</p>
        <h1>Pick your shift</h1>
        <p class="lede">Play them in order the first time, they build on each other. Or do not, you are an adult now, apparently.</p>
      </header>
      ${speech(pick(BRUCE_LINES.board))}
      <div class="board" data-board></div>
      <div class="row" style="margin-top:22px;justify-content:space-between">
        <button class="btn btn--ghost" type="button" data-cert>My certificate &amp; rank</button>
        <button class="btn btn--ghost" type="button" data-reset style="font-size:12px">Wipe my progress</button>
      </div>
    </section>`);

  el.querySelector("[data-board]").innerHTML = SHIFTS.map((sh) => {
    const done = state.isDone(sh.id);
    return `<button class="shiftcard ${sh.boss ? "shiftcard--boss" : ""} ${sh.tool ? "shiftcard--tool" : ""}"
        type="button" data-go="${sh.id}" style="--card:${sh.colour}">
      ${done ? `<span class="shiftcard__stamp">CLOCKED OFF</span>` : ""}
      <span class="shiftcard__num">${sh.num}</span>
      <span class="shiftcard__title">${escapeHtml(sh.title)}</span>
      <span class="shiftcard__blurb">${escapeHtml(sh.blurb)}</span>
      <span class="shiftcard__foot"><span>${escapeHtml(sh.reward)}</span><span>${done ? "REPLAY" : "START"} &rarr;</span></span>
    </button>`;
  }).join("");

  el.querySelectorAll("[data-go]").forEach((b) => {
    b.addEventListener("click", () => {
      sfx.click();
      location.hash = `#/shift/${b.dataset.go}`;
    });
    b.addEventListener("pointerenter", () => sfx.hover());
  });
  el.querySelector("[data-cert]").addEventListener("click", () => {
    sfx.click();
    location.hash = "#/certificate";
  });
  el.querySelector("[data-reset]").addEventListener("click", () => {
    if (confirm("Wipe your XP and completed shifts? Bruce will be sad but he will get over it.")) {
      state.reset();
      toast("Progress wiped. Fresh start.", "info");
      render();
    }
  });
  return { el };
}

/* ------------------------------ certificate ------------------------------ */
function rankFor(xp) {
  return [...RANKS].reverse().find((r) => xp >= r.min) ?? RANKS[0];
}

function certificateScreen() {
  const s = state.get();
  const rank = rankFor(s.xp);
  const playable = SHIFTS.filter((x) => !x.tool);
  const doneShifts = playable.filter((x) => state.isDone(x.id));
  const allDone = doneShifts.length === playable.length;
  const today = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

  const el = h(`
    <section class="screen stack">
      <div class="cert">
        <p class="cert__kicker">Chook's Chicken Shack &middot; Department of Knowing Things</p>
        <h1 style="font-size:clamp(19px,3.4vw,28px)">Provisional Licence To Adult</h1>
        <p style="font-size:13.5px">This certifies that the holder can explain marginal tax rates at a family barbecue and will
        notice if their super stops arriving. Awarded the rank of:</p>
        <p class="cert__rank">${escapeHtml(rank.name)}</p>
        <p style="font-size:13px;font-style:italic">${escapeHtml(rank.note)}</p>
        <p class="cert__score">${s.xp.toLocaleString("en-AU")} XP &middot; best streak ${s.bestStreak} &middot; ${doneShifts.length} of ${playable.length} shifts &middot; ${today}</p>
        <div class="badges">
          ${playable.map((x) => `<span class="badge" style="${state.isDone(x.id) ? "" : "opacity:0.35"}">${state.isDone(x.id) ? "✓" : "·"} ${escapeHtml(x.title)}</span>`).join("")}
        </div>
        <div class="cert__seal">${allDone ? "FULLY<br/>CLOCKED<br/>OFF" : "IN<br/>PROGRESS"}</div>
        <p style="font-size:11.5px;color:#6c6353;max-width:520px;margin:6px auto 0;line-height:1.55">
          Not a real licence. Not financial advice. Genuinely useful anyway.
        </p>
      </div>

      <div class="panel stack">
        <p class="eyebrow">The five things worth remembering forever</p>
        <ol style="margin:0;padding-left:20px;font-size:14.5px;line-height:1.75">
          <li>A tax file number is free, permanent, and only shared with the ATO, your employer, your super fund and your bank. No TFN inside 28 days means <b>${pct(NO_TFN_RATE, 0)}</b> withheld.</li>
          <li>Tax rates are marginal. Earning more is never a net loss, and your average rate is always lower than your top bracket. The threshold is $18,200, but offsets and the automatic ${money(STANDARD_DEDUCTION)} deduction mean about <b>${money(effectiveTaxFreeEarnings())}</b> of wages is genuinely tax free.</li>
          <li>Super is <b>${pct(SUPER.rate, 0)}</b> paid on top of your wage, taxed at <b>${pct(SUPER.contributionsTax, 0)}</b> inside the fund, locked until 60, and it is the highest paid job your money will ever have.</li>
          <li>Read every payslip: rate, hours, PAYG, deductions, super. Then check myGov to confirm the super actually landed.</li>
          <li>Lodge between 1 July and 31 October. From 2026-27 a standard <b>$1,000</b> work-related deduction lands automatically with no receipts, so only itemise if your real expenses beat it, and then keep every record for five years.</li>
        </ol>
      </div>

      <div class="row" style="justify-content:space-between">
        <button class="btn btn--ghost" type="button" data-home>Back to the shift board</button>
        <div class="row">
          <button class="btn btn--cyan" type="button" data-print>Print or save as PDF</button>
          <button class="btn btn--lime" type="button" data-tool>Open the toolbox</button>
        </div>
      </div>
    </section>`);

  el.querySelector("[data-home]").addEventListener("click", () => { sfx.click(); location.hash = "#/board"; });
  el.querySelector("[data-tool]").addEventListener("click", () => { sfx.click(); location.hash = "#/shift/toolbox"; });
  el.querySelector("[data-print]").addEventListener("click", () => { sfx.click(); window.print(); });
  if (allDone) { confetti(160); sfx.fanfare(); }
  return { el };
}

/* ------------------------------ level loading ------------------------------ */
const LOADERS = {
  tfn: () => import("./levels/tfn.js"),
  brackets: () => import("./levels/brackets.js"),
  payslip: () => import("./levels/payslip.js"),
  super: () => import("./levels/super.js"),
  deductions: () => import("./levels/deductions.js"),
  boss: () => import("./levels/boss.js"),
  toolbox: () => import("./levels/toolbox.js"),
};

function nextShiftAfter(id) {
  const n = SHIFTS.findIndex((s) => s.id === id);
  const nxt = SHIFTS[n + 1];
  return () => { location.hash = nxt ? `#/shift/${nxt.id}` : "#/certificate"; };
}

async function levelScreen(id) {
  const loader = LOADERS[id];
  if (!loader) return boardScreen();
  app.innerHTML = `<p class="eyebrow" style="padding:40px 0">Clocking on...</p>`;
  const mod = await loader();
  return mod.mount({ next: nextShiftAfter(id) });
}

/* ------------------------------ router ------------------------------ */
async function render() {
  const hash = location.hash || "#/";
  if (current?.destroy) current.destroy();
  current = null;

  let screen;
  if (hash === "#/" || hash === "") screen = titleScreen();
  else if (hash === "#/board") screen = boardScreen();
  else if (hash === "#/certificate") screen = certificateScreen();
  else if (hash === "#/toolbox") screen = await levelScreen("toolbox");
  else if (hash.startsWith("#/shift/")) screen = await levelScreen(hash.slice(8));
  else screen = titleScreen();

  hud.hidden = hash === "#/" || hash === "";
  current = screen;
  app.innerHTML = "";
  app.appendChild(screen.el);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  renderHud();
  app.focus({ preventScroll: true });
}

window.addEventListener("hashchange", render);
renderHud();
render();

/* A tiny easter egg for anyone who reads the console. */
console.log(
  `%cFIRST JOB, NO CLUE%c\n${CHEATSHEET.length} real numbers, ${FY} figures, zero tracking.\nBruce says: your super is ${pct(SUPER.rate, 0)} and Debra is wrong.`,
  "font-size:18px;font-weight:bold;color:#c8ff2e",
  "color:#39e0ff"
);
