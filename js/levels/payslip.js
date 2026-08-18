/* ============================================================
   SHIFT 03 : Payslip CSI
   One payslip, eight things wrong with it, and four things that
   are perfectly fine. Click what smells. False alarms cost XP.
   ============================================================ */
import { PAYSLIP, SHIFTS } from "../data.js";
import { h, levelShell, speech, setProgress, footNav, escapeHtml } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, confetti, shake } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "payslip");

export function mount({ next }) {
  const flaws = PAYSLIP.rows.filter((r) => r.flaw === true);
  const total = flaws.length;
  let found = 0;
  let falseAlarms = 0;

  const root = h(
    levelShell({
      id: "payslip",
      num: META.num,
      title: "Payslip CSI",
      lede: `Payroll sent this through and said “all good!”. It is not all good. There are ${total} problems hiding in here. Click anything that looks wrong. Clicking a perfectly fine line costs you XP, so read carefully.`,
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("A payslip is a receipt for your own labour. Read it like one. If you only ever check the number that hits your bank, you will never notice the day your super quietly stops.")}
    <div class="payslip-wrap">
      <article class="payslip" data-slip>
        <header class="payslip__head">
          <div class="payslip__co">${escapeHtml(PAYSLIP.employer)}
            <small>${escapeHtml(PAYSLIP.abn)}</small>
            <small>${escapeHtml(PAYSLIP.employee)}</small>
            <small>${escapeHtml(PAYSLIP.period)}</small>
            <small>${escapeHtml(PAYSLIP.fund)}</small>
          </div>
          <div class="payslip__stamp">CHECKED BY<br/>DEBRA ✓</div>
        </header>
        <div data-rows></div>
        <div class="ps-row ps-row--total"><span>NET PAY TO YOUR ACCOUNT</span><span>$128.63</span></div>
        <p style="margin-top:12px;font-size:11px;color:#6c6353;line-height:1.5">
          Any queries, see Debra. Debra is on a course. Debra has been on a course since 2019.
        </p>
      </article>

      <aside class="panel stack">
        <div>
          <p class="eyebrow">Case file</p>
          <p class="scanner" data-scanner>0 of ${total} problems caught. 0 false alarms.</p>
        </div>
        <div class="findlist" data-findlist>
          <p style="font-size:13px;color:var(--muted);line-height:1.55">
            Nothing flagged yet. Start with the numbers you can check yourself: your hourly rate, the hours you
            actually worked, the super rate, and anything subtracted from your pay.
          </p>
        </div>
        <button class="btn btn--ghost" type="button" data-giveup style="font-size:12px">I give up, show me the rest</button>
      </aside>
    </div>`;

  const rowHost = body.querySelector("[data-rows]");
  const findlist = body.querySelector("[data-findlist]");
  const scanner = body.querySelector("[data-scanner]");

  rowHost.innerHTML = PAYSLIP.rows
    .map((r) => {
      if (r.section) return `<p class="payslip__sect">${escapeHtml(r.section)}</p>`;
      return `<button class="ps-hot" type="button" data-id="${r.id}" aria-label="Inspect line: ${escapeHtml(r.label)}">
        <span class="ps-row"><span>${escapeHtml(r.label)}</span><span>${escapeHtml(r.value)}</span></span>
      </button>`;
    })
    .join("");

  function updateScanner() {
    scanner.textContent = `${found} of ${total} problems caught. ${falseAlarms} false alarm${falseAlarms === 1 ? "" : "s"}.`;
    setProgress(root, found, total, `${found} / ${total} caught`);
  }

  function addFind(r, kind) {
    if (findlist.querySelector("p:not([data-keep])") && !findlist.dataset.started) {
      findlist.innerHTML = "";
      findlist.dataset.started = "1";
    }
    const card = h(`
      <div class="find ${kind === "miss" ? "find--miss" : ""}">
        <h5>${kind === "miss" ? "FALSE ALARM" : `CAUGHT: ${escapeHtml(r.title || r.label)}`}</h5>
        <p>${r.why}</p>
      </div>`);
    findlist.prepend(card);
  }

  rowHost.querySelectorAll(".ps-hot").forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = PAYSLIP.rows.find((x) => x.id === btn.dataset.id);
      if (!r || btn.disabled) return;
      btn.disabled = true;
      if (r.flaw) {
        btn.classList.add("is-found");
        found++;
        const { gained, streak } = state.award(150);
        sfx.coin();
        toast(`Caught it. +${gained} XP${streak > 2 ? ` (streak x${streak})` : ""}`);
        addFind(r, "hit");
      } else {
        btn.classList.add("is-clean");
        falseAlarms++;
        state.penalise(60);
        sfx.bad();
        shake(btn);
        toast("That line is actually correct. -60 XP", "bad");
        addFind(r, "miss");
      }
      updateScanner();
      if (found >= total) finish();
    });
  });

  body.querySelector("[data-giveup]").addEventListener("click", () => {
    sfx.click();
    rowHost.querySelectorAll(".ps-hot").forEach((btn) => {
      if (btn.disabled) return;
      const r = PAYSLIP.rows.find((x) => x.id === btn.dataset.id);
      btn.disabled = true;
      if (r.flaw) { btn.classList.add("is-found"); addFind(r, "hit"); found++; }
      else btn.classList.add("is-clean");
    });
    updateScanner();
    finish(true);
  });

  function finish(revealed = false) {
    if (root.dataset.finished) return;
    root.dataset.finished = "1";
    body.querySelector("[data-giveup]").remove();
    state.complete("payslip", found);
    sfx.levelUp();
    if (!revealed && falseAlarms === 0) confetti(120);
    const verdict = h(`
      <div class="explain ${falseAlarms === 0 && !revealed ? "is-good" : ""}" style="margin-top:14px">
        <h5>Case closed</h5>
        <p>${revealed
          ? "Revealed the rest. No shame: half of these get past actual adults."
          : falseAlarms === 0
            ? "All eight, no false alarms. You read a payslip better than the person who wrote this one."
            : `All eight found, with ${falseAlarms} false alarm${falseAlarms === 1 ? "" : "s"}. Still a pass.`}
        </p>
        <p style="margin-top:8px"><b>The 60 second payslip check, every payday:</b> is my hourly rate right, are all my
        hours there, is super 12% of my qualifying earnings, is anything deducted that I did not authorise in writing,
        and did the super actually land in my fund (check myGov, not the payslip, and it should arrive within 7 business
        days of payday).</p>
      </div>`);
    body.querySelector(".panel.stack").appendChild(verdict);
    toast("Payslip literacy unlocked", "gold");
    footNav(root, { onNext: next, nextLabel: "Shift 4: Super time machine" });
  }

  updateScanner();
  footNav(root, {});
  return { el: root };
}
