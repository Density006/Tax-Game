/* ============================================================
   SHIFT 02 : The Lasagne of Taxation
   Brackets are layers, not a cliff. Drag the income slider and
   watch which layers light up. Then bust the great pay rise myth.
   ============================================================ */
import { BRACKET_QUIZ, SHIFTS } from "../data.js";
import {
  BRACKETS, assess, bracketBreakdown, effectiveTaxFreePoint,
  money, money2, pct, MEDICARE, LITO, SUPER,
} from "../tax.js";
import { h, levelShell, speech, setProgress, footNav } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, confetti, shake } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "brackets");
const TOP_SPAN = 110000; // how much of the infinite top bracket we draw

export function mount({ next }) {
  let income = 34000;
  let help = false;
  let qIndex = 0;
  let qCorrect = 0;

  const root = h(
    levelShell({
      id: "brackets",
      num: META.num,
      title: "The Lasagne of Taxation",
      lede: "Nobody pays one rate on everything. Your income gets sliced into layers and each layer has its own rate. Slide the income and watch the layers fill.",
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("Every adult who says <strong>“don't earn more, you'll jump a bracket”</strong> has been wrong for about 110 years. Let me prove it with pasta.")}

    <div class="taxlab">
      <div class="panel stack">
        <div>
          <div class="slider-row">
            <label for="inc">Your annual income <span data-inc-label>$34,000</span></label>
            <input class="range" id="inc" type="range" min="0" max="260000" step="500" value="34000" />
            <small>A casual doing 15 hours a week on the minimum wage lands around $25,800 a year. Most first jobs sit between $20,000 and $35,000.</small>
          </div>
          <label class="switch"><input type="checkbox" data-help /> I have a HELP / HECS study debt</label>
        </div>
        <div class="readouts" data-readouts></div>
        <div class="mythbox">
          <h4>The next $100 test</h4>
          <p data-next100></p>
        </div>
      </div>

      <div class="panel stack">
        <p class="eyebrow">The lasagne, layer by layer</p>
        <div class="lasagne" data-lasagne></div>
        <p style="font-size:12.5px;color:var(--muted);line-height:1.55">
          Each layer only charges its rate on the income <em>inside that layer</em>. Cross into a new bracket and
          the lower layers keep their old, kinder rates. Your <b>marginal rate</b> is the top lit layer.
          Your <b>average rate</b> is what you actually pay across the lot, and it is always lower.
        </p>
      </div>
    </div>

    <div class="grid grid--2">
      <div class="mythbox" style="border-color:var(--cyan);background:rgba(57,224,255,0.08)">
        <h4 style="color:var(--cyan)">Galaxy brain detail: the sneaky 22% zone</h4>
        <p>Between <b>$37,500</b> and <b>$45,000</b> your true marginal rate is not 15%. It is about <b>22%</b>, because
        you pay 15c tax, 2c Medicare levy, and lose 5c of the Low Income Tax Offset on every extra dollar. Nothing on your
        payslip mentions this. It is the most quietly annoying slope in the tax system, and you can now explain it at parties.</p>
      </div>
      <div class="mythbox" style="border-color:var(--violet);background:rgba(166,123,255,0.08)">
        <h4 style="color:var(--violet)">Where super sits in all this</h4>
        <p>Your employer's <b>${pct(SUPER.rate, 0)}</b> super is not part of the income above and is not taxed at your
        marginal rate. It is taxed at a flat <b>${pct(SUPER.contributionsTax, 0)}</b> inside the fund. For almost every
        worker that is a lower rate than their own, which is the entire point of the concession.</p>
      </div>
    </div>

    <div class="panel stack" data-quiz>
      <p class="eyebrow">Prove it: 4 questions to clock off</p>
      <div data-qhost></div>
    </div>`;

  const lasagne = body.querySelector("[data-lasagne]");
  const readouts = body.querySelector("[data-readouts]");
  const next100 = body.querySelector("[data-next100]");
  const incLabel = body.querySelector("[data-inc-label]");
  const slider = body.querySelector("#inc");
  const helpBox = body.querySelector("[data-help]");
  const qhost = body.querySelector("[data-qhost]");

  /* -------------------------------- lasagne -------------------------------- */
  lasagne.innerHTML = BRACKETS.map((b, idx) => {
    const range = b.to === Infinity ? `${money(b.from)} and above` : `${money(b.from)} to ${money(b.to)}`;
    return `
      <div class="layer" data-layer="${idx}" style="--fill:${b.colour}">
        <div class="layer__fill"></div>
        <div class="layer__txt">
          <span>
            <span class="layer__rate">${(b.rate * 100).toFixed(0)}%</span>
            <span style="opacity:0.8"> &nbsp;${range}</span>
            <small style="display:block;font-weight:400;opacity:0.75">${b.name}</small>
          </span>
          <span class="layer__amt">
            <span data-slice></span>
            <small>tax: <span data-slicetax></span></small>
          </span>
        </div>
      </div>`;
  }).join("");

  function draw() {
    const a = assess(income, { help });
    const rows = bracketBreakdown(income);

    incLabel.textContent = money(income);

    rows.forEach((r, idx) => {
      const layer = lasagne.querySelector(`[data-layer="${idx}"]`);
      const span = r.to === Infinity ? TOP_SPAN : r.to - r.from;
      const filled = span > 0 ? Math.min(100, (r.income / span) * 100) : 0;
      layer.querySelector(".layer__fill").style.width = `${filled}%`;
      layer.classList.toggle("is-empty", r.income <= 0);
      layer.classList.toggle("is-active", r.income > 0 && (rows[idx + 1]?.income ?? 0) <= 0);
      layer.querySelector("[data-slice]").textContent = r.income > 0 ? money(r.income) : "no income here";
      layer.querySelector("[data-slicetax]").textContent = money(r.tax);
    });

    readouts.innerHTML = `
      ${readout("Income tax", money(a.incomeTax), "var(--amber)", "Before offsets and levies")}
      ${readout("Low Income Tax Offset", `- ${money(a.lito)}`, "var(--green)", "Reduces tax, cannot create a refund")}
      ${readout("Medicare levy", money(a.medicare), "var(--pink)", `2%, phasing in from ${money(MEDICARE.lower)}`)}
      ${help ? readout("HELP repayment", money(a.help), "var(--violet)", "Marginal, above $69,528") : ""}
      ${readout("Total tax", money(a.total), "var(--red)", "What actually leaves your pay")}
      ${readout("Take home", money(a.takeHome), "var(--lime)", `${money(a.takeHome / 52)} a week`)}
      ${readout("Average rate", pct(a.averageRate), "var(--cyan)", "Total tax divided by income")}
      ${readout("Marginal rate", pct(a.marginalRate), "var(--white)", "The rate on your next dollar")}
    `;

    const after = assess(income + 100, { help });
    const keep = after.takeHome - a.takeHome;
    next100.innerHTML = income >= 260000
      ? `At this income you keep <b>${money2(keep)}</b> of your next $100. Also, congratulations, and please hire a real accountant.`
      : `Earn <b>$100</b> more and you keep <b>${money2(keep)}</b> of it. Tax takes ${money2(100 - keep)}.
         ${keep <= 0
           ? "Which would be alarming, so it never happens."
           : `You are <b>never</b> worse off for earning more: the worst case here is keeping ${pct(keep / 100, 0)} of it.`}
         ${income > LITO.taper1From && income < LITO.taper2From
           ? " You are currently standing in the sneaky 22% zone, see below."
           : ""}`;
  }

  function readout(label, value, colour, note) {
    return `<div class="readout" style="--val:${colour}">
      <div class="readout__label">${label}</div>
      <div class="readout__value">${value}</div>
      <div class="readout__note">${note}</div>
    </div>`;
  }

  slider.addEventListener("input", () => {
    income = Number(slider.value);
    draw();
  });
  slider.addEventListener("change", () => sfx.click());
  helpBox.addEventListener("change", () => {
    help = helpBox.checked;
    sfx.click();
    draw();
  });

  /* -------------------------------- quiz -------------------------------- */
  function renderQuestion() {
    if (qIndex >= BRACKET_QUIZ.length) return finish();
    const q = BRACKET_QUIZ[qIndex];
    setProgress(root, qIndex, BRACKET_QUIZ.length, `Question ${qIndex + 1} of ${BRACKET_QUIZ.length}`);
    qhost.innerHTML = `
      <div class="qcard">
        <p class="qcard__q">${q.q}</p>
        <div class="answers">
          ${q.options.map((o, n) => `<button class="answer" type="button" data-a="${n}"><span class="answer__key">${"ABC"[n]}</span><span>${o}</span></button>`).join("")}
        </div>
        <div data-verdict></div>
      </div>`;
    qhost.querySelectorAll("[data-a]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.a);
        const right = chosen === q.answer;
        qhost.querySelectorAll("[data-a]").forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.a) === q.answer) b.classList.add("is-right");
        });
        if (!right) btn.classList.add("is-wrong");
        if (right) { qCorrect++; const { gained } = state.award(120); sfx.good(); toast(`Correct, +${gained} XP`); }
        else { state.penalise(40); sfx.bad(); shake(qhost); }
        qhost.querySelector("[data-verdict]").innerHTML = `
          <div class="explain ${right ? "is-good" : "is-bad"}">
            <h5>${right ? "That is the one" : "Not quite"}</h5>
            <p>${q.why}</p>
          </div>
          <div class="row row--end" style="margin-top:12px">
            <button class="btn btn--cyan" type="button" data-nextq>${qIndex + 1 >= BRACKET_QUIZ.length ? "Finish shift" : "Next question"} &rarr;</button>
          </div>`;
        qhost.querySelector("[data-nextq]").addEventListener("click", () => {
          sfx.click();
          qIndex++;
          renderQuestion();
        });
      })
    );
  }

  function finish() {
    setProgress(root, BRACKET_QUIZ.length, BRACKET_QUIZ.length, `${qCorrect} of ${BRACKET_QUIZ.length} correct`);
    state.complete("brackets", qCorrect);
    sfx.levelUp();
    if (qCorrect === BRACKET_QUIZ.length) confetti(110);
    qhost.innerHTML = `
      <div class="explain is-good">
        <h5>Shift complete: ${qCorrect} / ${BRACKET_QUIZ.length}</h5>
        <p>You now understand marginal rates better than most people who have been paying them for 30 years.
        Keep the slider handy: the effective tax-free point is <strong>${money(effectiveTaxFreePoint())}</strong>,
        and the top lit layer is always your marginal rate.</p>
      </div>`;
    toast("Bracket brain unlocked", "gold");
    footNav(root, { onNext: next, nextLabel: "Shift 3: Payslip CSI" });
  }

  draw();
  renderQuestion();
  footNav(root, {});
  return { el: root };
}
