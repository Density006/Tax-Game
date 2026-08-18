/* ============================================================
   BOSS FIGHT : Debra From Payroll
   Fourteen questions, three lives. She has been meaning to fix
   that. Every correct answer is a hit. Every wrong one is a heart.
   ============================================================ */
import { BOSS_QUESTIONS, DEBRA_DEFEAT, SHIFTS } from "../data.js";
import { h, levelShell, debra, setProgress, footNav, shuffle, pick, speech } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, confetti, shake, floatNumber } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "boss");
const LIVES = 3;

export function mount({ next }) {
  const root = h(
    levelShell({
      id: "boss",
      num: META.num,
      title: "Debra From Payroll",
      lede: "Debra has run payroll at Chook's Chicken Shack since 2011 using a spreadsheet named final_FINAL_v3.xlsx. Fourteen questions. Three lives. Everything you learned is on the table.",
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("She is not evil, she is just extremely confident and slightly out of date. That combination has cost Australian workers billions in unpaid super. Beat her with facts.", "Bruce, ringside")}
    <div class="boss">
      <div class="boss__stage" data-stage>
        <div class="boss__row">
          ${debra()}
          <div class="stack" style="flex:1 1 220px">
            <p class="eyebrow" style="color:var(--pink)">DEBRA FROM PAYROLL &middot; HP</p>
            <div class="hpbar"><div class="hpbar__fill" data-hp></div></div>
            <p class="mono" style="font-size:12px;color:var(--muted)" data-taunt></p>
          </div>
          <div class="stack" style="flex:0 0 auto">
            <p class="eyebrow">YOUR LIVES</p>
            <div class="hearts" data-hearts></div>
          </div>
        </div>
      </div>
      <div data-qhost></div>
    </div>`;

  const stage = body.querySelector("[data-stage]");
  const hpFill = body.querySelector("[data-hp]");
  const heartsEl = body.querySelector("[data-hearts]");
  const tauntEl = body.querySelector("[data-taunt]");
  const qhost = body.querySelector("[data-qhost]");
  const debraEl = body.querySelector(".debra");

  let queue = [];
  let idx = 0;
  let lives = LIVES;
  let hits = 0;

  function prep() {
    queue = shuffle(BOSS_QUESTIONS).map((q) => ({
      ...q,
      opts: shuffle(q.options.map((text, n) => ({ text, correct: n === q.answer }))),
    }));
    idx = 0;
    lives = LIVES;
    hits = 0;
  }

  function drawHud() {
    hpFill.style.width = `${100 - (hits / queue.length) * 100}%`;
    heartsEl.innerHTML = Array.from({ length: LIVES }, (_, n) =>
      `<span class="heart ${n >= lives ? "is-gone" : ""}" aria-hidden="true">\u{2764}\u{FE0F}</span>`
    ).join("") + `<span class="sr-only">${lives} of ${LIVES} lives remaining</span>`;
    setProgress(root, hits, queue.length, `${hits} hits landed, ${lives} lives left`);
  }

  function render() {
    if (lives <= 0) return defeat();
    if (idx >= queue.length) return victory();
    const q = queue[idx];
    tauntEl.textContent = `“${q.taunt}”`;
    qhost.innerHTML = `
      <div class="qcard">
        <p class="eyebrow" style="color:var(--pink)">Question ${idx + 1} of ${queue.length}</p>
        <p class="qcard__q">${q.q}</p>
        <div class="answers">
          ${q.opts.map((o, n) => `<button class="answer" type="button" data-a="${n}"><span class="answer__key">${"ABCD"[n]}</span><span>${o.text}</span></button>`).join("")}
        </div>
        <div data-verdict></div>
      </div>`;
    qhost.querySelectorAll("[data-a]").forEach((btn) =>
      btn.addEventListener("click", () => choose(Number(btn.dataset.a), btn))
    );
    drawHud();
  }

  function choose(n, btn) {
    const q = queue[idx];
    const good = q.opts[n].correct;
    qhost.querySelectorAll("[data-a]").forEach((b, m) => {
      b.disabled = true;
      if (q.opts[m].correct) b.classList.add("is-right");
    });
    if (!good) btn.classList.add("is-wrong");

    if (good) {
      hits++;
      const { gained, streak } = state.award(200);
      sfx.hit();
      floatNumber(stage, `-${gained}`, 30 + Math.random() * 40);
      debraEl.classList.add("is-hit");
      setTimeout(() => debraEl.classList.remove("is-hit"), 420);
      if (streak >= 5) toast(`Streak &times;${streak}. Debra is sweating.`, "gold", 1800);
    } else {
      lives--;
      state.penalise(80);
      sfx.bad();
      shake(stage);
      toast(lives > 0 ? `Debra lands one. ${lives} live${lives === 1 ? "" : "s"} left.` : "Debra wins this round.", "bad");
    }
    drawHud();

    qhost.querySelector("[data-verdict]").innerHTML = `
      <div class="explain ${good ? "is-good" : "is-bad"}">
        <h5>${good ? "Direct hit" : "Wrong, and Debra is thrilled"}</h5>
        <p>${q.why}</p>
      </div>
      <div class="row row--end" style="margin-top:12px">
        <button class="btn ${good ? "btn--lime" : "btn--pink"}" type="button" data-nextq>
          ${lives <= 0 ? "See the damage" : idx + 1 >= queue.length ? "Finish her (respectfully)" : "Next question"} &rarr;
        </button>
      </div>`;
    qhost.querySelector("[data-nextq]").addEventListener("click", () => {
      sfx.click();
      idx++;
      render();
    });
  }

  function victory() {
    state.complete("boss", hits);
    sfx.fanfare();
    confetti(200);
    hpFill.style.width = "0%";
    tauntEl.textContent = `“${pick(DEBRA_DEFEAT)}”`;
    qhost.innerHTML = `
      <div class="panel stack center">
        <p class="eyebrow" style="color:var(--lime)">Debra defeated</p>
        <h2 style="font-size:clamp(24px,6vw,44px)">You know more than payroll</h2>
        <p class="lede" style="max-width:620px;margin:0 auto">
          ${hits} of ${queue.length} landed with ${lives} ${lives === 1 ? "life" : "lives"} to spare. Debra is updating the
          super rate to 12% as we speak, and has asked whether you want your TFN form emailed or “done properly”.
        </p>
        <p style="font-size:13.5px;color:var(--muted);max-width:620px;margin:0 auto;line-height:1.6">
          For the record: if this happened at a real job, you would put it in writing, keep your own record of hours,
          check myGov for the super, and if it stayed broken, call Fair Work on 13 13 94 or lodge an unpaid super
          enquiry with the ATO. Being polite and being paid correctly are not mutually exclusive.
        </p>
      </div>`;
    toast("BOSS DEFEATED", "gold", 4000);
    footNav(root, { onNext: () => (location.hash = "#/certificate"), nextLabel: "Collect your certificate" });
  }

  function defeat() {
    sfx.boss();
    qhost.innerHTML = `
      <div class="panel stack center">
        <p class="eyebrow" style="color:var(--pink)">Debra wins</p>
        <h2 style="font-size:clamp(22px,5vw,38px)">“I'll fix it next quarter”</h2>
        <p class="lede" style="max-width:560px;margin:0 auto">
          You landed ${hits} hits before she filed you under “later”. Nothing is lost: your XP stays, the answers
          you saw stay in your head, and Debra is legally required to still be wrong about the Super Guarantee rate.
        </p>
        <div class="row" style="justify-content:center">
          <button class="btn btn--lime" type="button" data-retry>Rematch</button>
          <button class="btn btn--ghost" type="button" data-revise>Revise the toolbox first</button>
        </div>
      </div>`;
    qhost.querySelector("[data-retry]").addEventListener("click", () => {
      sfx.click();
      prep();
      render();
    });
    qhost.querySelector("[data-revise]").addEventListener("click", () => {
      sfx.click();
      location.hash = "#/toolbox";
    });
    drawHud();
  }

  prep();
  render();
  footNav(root, {});
  return { el: root };
}
