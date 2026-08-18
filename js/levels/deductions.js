/* ============================================================
   SHIFT 05 : Deduction or Delusion
   Twelve receipts, two bins. The three golden rules are printed
   right there, and people will still try to claim their haircut.
   ============================================================ */
import { DEDUCTIONS, DEDUCTION_RULES, SHIFTS } from "../data.js";
import { h, levelShell, speech, setProgress, footNav, shuffle } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, confetti, shake } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "deductions");
const ROUND = 12;

export function mount({ next }) {
  const items = shuffle(DEDUCTIONS).slice(0, ROUND);
  let i = 0;
  let right = 0;
  let busy = false;

  const root = h(
    levelShell({
      id: "deductions",
      num: META.num,
      title: "Deduction or Delusion",
      lede: "A deduction reduces the income you get taxed on, so a $100 deduction at a 16% marginal rate saves you $16, not $100. Sort twelve receipts into the right bin.",
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("People think a deduction is free money. A deduction just means <strong>that dollar does not get taxed</strong>. Claim something you should not and the ATO's data matching will find it, because it already knows what your employer, your bank and your health insurer said.")}

    <div class="panel">
      <p class="eyebrow">The three golden rules, all of which must be true</p>
      <ol style="margin:0;padding-left:20px;font-size:14px;line-height:1.7">
        ${DEDUCTION_RULES.map((r) => `<li>${r}</li>`).join("")}
      </ol>
      <p style="font-size:12.5px;color:var(--muted);margin-top:10px;line-height:1.55">
        Bonus rule for first jobs: if your <b>total</b> work expenses come to $300 or less you can claim without receipts,
        but you still have to have actually spent the money and be able to explain how you worked it out. Also, if your
        employer reimbursed you, it is theirs, not yours.
      </p>
    </div>

    <div class="sorter">
      <div data-item></div>
      <div class="bins">
        <button class="bin bin--claim" type="button" data-bin="1">Claim it<small>DEDUCTIBLE</small></button>
        <button class="bin bin--no" type="button" data-bin="0">Nice try<small>PRIVATE OR BANNED</small></button>
      </div>
      <p class="scoreline"><span>Receipt <b data-n>1</b> of ${ROUND}</span><span>Correct: <b data-right>0</b></span><span data-streak></span></p>
      <div data-verdict style="width:min(560px,100%)"></div>
    </div>`;

  const itemHost = body.querySelector("[data-item]");
  const verdict = body.querySelector("[data-verdict]");

  function render() {
    if (i >= items.length) return finish();
    const it = items[i];
    setProgress(root, i, items.length, `${right} correct so far`);
    body.querySelector("[data-n]").textContent = String(i + 1);
    itemHost.innerHTML = `
      <div class="item-card">
        <span class="item-card__emoji" aria-hidden="true">${it.emoji}</span>
        <span class="item-card__name">${it.name}</span>
        <span class="item-card__cost">${it.cost}</span>
      </div>`;
  }

  function answer(said) {
    if (busy || i >= items.length) return;
    busy = true;
    const it = items[i];
    const correct = said === it.claim;
    if (correct) {
      right++;
      const { gained, streak } = state.award(110);
      sfx.coin();
      body.querySelector("[data-streak]").innerHTML = streak > 1 ? `Streak &times;${streak}, +${gained} XP` : `+${gained} XP`;
    } else {
      state.penalise(40);
      sfx.bad();
      shake(itemHost);
      body.querySelector("[data-streak]").textContent = "Streak lost";
    }
    body.querySelector("[data-right]").textContent = String(right);
    verdict.innerHTML = `
      <div class="explain ${correct ? "is-good" : "is-bad"}">
        <h5>${it.claim ? "DEDUCTIBLE" : "NOT DEDUCTIBLE"}${correct ? "" : ", sorry"}</h5>
        <p>${it.why}</p>
      </div>`;
    i++;
    setTimeout(() => { busy = false; render(); }, 320);
  }

  body.querySelectorAll("[data-bin]").forEach((b) =>
    b.addEventListener("click", () => answer(b.dataset.bin === "1"))
  );

  function onKey(e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); answer(true); }
    if (e.key === "ArrowRight") { e.preventDefault(); answer(false); }
  }
  document.addEventListener("keydown", onKey);

  function finish() {
    setProgress(root, items.length, items.length, `${right} of ${items.length} correct`);
    state.complete("deductions", right);
    sfx.levelUp();
    if (right >= 11) confetti(120);
    itemHost.innerHTML = `
      <div class="item-card">
        <span class="item-card__emoji" aria-hidden="true">${right >= 10 ? "\u{1F3C6}" : "\u{1F9FE}"}</span>
        <span class="item-card__name">${right} / ${items.length}</span>
        <span class="item-card__cost">${right >= 10 ? "The ATO respects you" : "Read the golden rules again, quietly"}</span>
      </div>`;
    body.querySelectorAll("[data-bin]").forEach((b) => (b.disabled = true));
    verdict.innerHTML = `
      <div class="explain is-good">
        <h5>How this actually plays out in July</h5>
        <p>From mid July your income statement, bank interest, health insurance and share dividends are
        <b>pre-filled</b> in myTax through myGov. You check it, add your deductions, and lodge by <b>31 October</b>.
        Most simple returns are processed in about two weeks.</p>
        <p style="margin-top:8px">If you earned under the tax-free threshold and no tax was withheld, you may not need to lodge
        at all, but you should still submit a <b>non-lodgment advice</b> so the ATO is not left waiting. And if tax
        <i>was</i> withheld, lodge anyway: that is your refund sitting there.</p>
      </div>`;
    toast(`Shift 5 complete: ${right}/${items.length}`, "gold");
    footNav(root, { onNext: next, nextLabel: "BOSS FIGHT: Debra from Payroll" });
  }

  render();
  footNav(root, {});
  return { el: root, destroy: () => document.removeEventListener("keydown", onKey) };
}
