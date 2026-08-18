/* ============================================================
   SHIFT 01 : The TFN Heist
   Swipe left for dodgy, right for legit. Tinder, but for
   protecting your nine digit number from your uncle's mate.
   ============================================================ */
import { TFN_CARDS, BRUCE_LINES, SHIFTS } from "../data.js";
import { h, levelShell, speech, setProgress, footNav, shuffle, pick } from "../ui.js";
import { sfx } from "../audio.js";
import { toast, shake, confetti } from "../fx.js";
import * as state from "../state.js";

const META = SHIFTS.find((s) => s.id === "tfn");

export function mount({ next }) {
  const cards = shuffle(TFN_CARDS);
  let i = 0;
  let correct = 0;
  let busy = false;

  const root = h(
    levelShell({
      id: "tfn",
      num: META.num,
      title: "The TFN Heist",
      lede: "Your tax file number is a nine digit key to your entire financial life. Twelve situations, two verdicts. Swipe, tap, or use the arrow keys.",
      colour: META.colour,
    })
  );

  const body = root.querySelector("[data-body]");
  body.innerHTML = `
    ${speech("A <strong>tax file number</strong> is your permanent ID with the ATO. It is free, it is yours for life, and roughly nine people on the internet want to sell you one. Sort the legit from the dodgy.")}
    <div class="deck-wrap">
      <div class="deck" data-deck>
        <div class="deck__empty">Deck cleared.</div>
      </div>
      <p class="deck__hint">DRAG THE CARD &middot; OR TAP BELOW &middot; OR PRESS &larr; / &rarr;</p>
      <div class="verdictbar">
        <button class="btn btn--pink" data-vote="0" type="button">&larr; Dodgy</button>
        <button class="btn btn--lime" data-vote="1" type="button">Legit &rarr;</button>
      </div>
      <p class="combo" data-combo></p>
    </div>
    <div data-explain></div>`;

  const deck = body.querySelector("[data-deck]");
  const explainSlot = body.querySelector("[data-explain]");
  const comboEl = body.querySelector("[data-combo]");

  function renderCard() {
    deck.querySelectorAll(".swipecard").forEach((c) => c.remove());
    if (i >= cards.length) return finish();
    const c = cards[i];
    const card = h(`
      <article class="swipecard" tabindex="0" aria-label="Statement ${i + 1} of ${cards.length}">
        <span class="swipecard__mark swipecard__mark--yes">LEGIT</span>
        <span class="swipecard__mark swipecard__mark--no">DODGY</span>
        <span class="swipecard__kicker">Situation ${i + 1} of ${cards.length}</span>
        <span class="swipecard__emoji" aria-hidden="true">${c.emoji}</span>
        <p class="swipecard__stmt">${c.text}</p>
      </article>`);
    deck.appendChild(card);
    wireDrag(card);
    setProgress(root, i, cards.length, `${i} of ${cards.length} sorted`);
  }

  function wireDrag(card) {
    let startX = 0;
    let dx = 0;
    let dragging = false;

    card.addEventListener("pointerdown", (e) => {
      if (busy) return;
      dragging = true;
      startX = e.clientX;
      card.classList.add("is-dragging");
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      card.style.transform = `translateX(${dx}px) rotate(${dx * 0.05}deg)`;
      card.classList.toggle("tilt-yes", dx > 55);
      card.classList.toggle("tilt-no", dx < -55);
    });

    const release = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("is-dragging");
      if (Math.abs(dx) > 95) {
        answer(dx > 0 ? 1 : 0);
      } else {
        card.style.transform = "";
        card.classList.remove("tilt-yes", "tilt-no");
      }
      dx = 0;
    };
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
  }

  function answer(vote) {
    if (busy || i >= cards.length) return;
    busy = true;
    const c = cards[i];
    const said = vote === 1;
    const right = said === c.legit;
    const card = deck.querySelector(".swipecard");

    if (card) {
      card.style.transition = "transform 0.4s cubic-bezier(0.3,0.9,0.3,1), opacity 0.4s ease";
      card.style.transform = `translateX(${said ? 620 : -620}px) rotate(${said ? 24 : -24}deg)`;
      card.style.opacity = "0";
    }
    sfx.whoosh();

    if (right) {
      correct++;
      const { gained, streak } = state.award(80);
      sfx.good();
      comboEl.innerHTML = streak > 1 ? `STREAK &times;${streak} &nbsp;+${gained} XP` : `+${gained} XP`;
    } else {
      state.penalise(30);
      sfx.bad();
      shake(root);
      comboEl.innerHTML = `STREAK LOST &nbsp;-30 XP`;
    }

    explainSlot.innerHTML = `
      <div class="explain ${right ? "is-good" : "is-bad"}">
        <h5>${right ? "✔ " : "✖ "}${c.legit ? "LEGIT" : c.title || "DODGY"}</h5>
        <p>${c.why}</p>
        <p style="margin-top:8px;font-style:italic;opacity:0.85">${pick(right ? BRUCE_LINES.right : BRUCE_LINES.wrong)}</p>
      </div>`;

    i++;
    setTimeout(() => {
      busy = false;
      renderCard();
    }, 380);
  }

  function finish() {
    setProgress(root, cards.length, cards.length, `${correct} of ${cards.length} correct`);
    const perfect = correct === cards.length;
    if (perfect) confetti(120);
    sfx.levelUp();
    state.complete("tfn", correct);
    deck.innerHTML = `<div class="deck__empty" style="padding:20px;text-align:center">
      <div>
        <p class="eyebrow">Deck cleared</p>
        <p style="font-family:var(--font-display);font-size:30px;color:var(--lime)">${correct} / ${cards.length}</p>
        <p style="font-size:13px;color:var(--muted);max-width:290px;margin:8px auto 0">
          ${perfect ? "Flawless. You are now the most dangerous 17 year old at the family barbecue." : "Solid. The wrong ones are the ones Debra will ask about later."}
        </p>
      </div>
    </div>`;
    body.querySelectorAll("[data-vote]").forEach((b) => (b.disabled = true));
    toast(`Shift 1 complete: ${correct}/${cards.length} correct`, perfect ? "gold" : "good");
    footNav(root, { onNext: next, nextLabel: "Shift 2: Tax brackets" });
  }

  function onKey(e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); answer(0); }
    if (e.key === "ArrowRight") { e.preventDefault(); answer(1); }
  }

  body.querySelectorAll("[data-vote]").forEach((btn) =>
    btn.addEventListener("click", () => answer(Number(btn.dataset.vote)))
  );
  document.addEventListener("keydown", onKey);
  renderCard();
  footNav(root, {});

  return { el: root, destroy: () => document.removeEventListener("keydown", onKey) };
}
