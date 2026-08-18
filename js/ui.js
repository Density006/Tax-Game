/* ============================================================
   ui.js : DOM helpers, the cast, reusable chunks of interface
   ============================================================ */
import { sfx } from "./audio.js";

/** Build one element from an HTML string. */
export function h(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/** Build a document fragment from an HTML string. */
export function frag(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content;
}

export function on(root, selector, event, handler) {
  root.querySelectorAll(selector).forEach((el) => el.addEventListener(event, handler));
}

export function pick(list, exclude = null) {
  const pool = exclude === null ? list : list.filter((x) => x !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ------------------------------ the cast ------------------------------ */

/** Bruce: an Australian white ibis who lives in a bin and knows tax law. */
export function bruce(cls = "") {
  return `
<svg class="bruce ${cls}" viewBox="0 0 200 200" role="img" aria-label="Bruce the bin chicken, your unqualified financial adviser">
  <g class="bruce__body">
    <ellipse cx="100" cy="112" rx="46" ry="35" fill="#fffdf7"/>
    <path d="M62 108c14-10 34-12 52-4 -14 12-38 14-52 4z" fill="#e6dfcc"/>
    <path d="M58 118h84l-4 12H62z" fill="#f2d024"/>
    <path d="M58 118h84l-1 4H59z" fill="#d8b60d"/>
    <path d="M126 96c6-14 14-24 26-30" stroke="#241f2e" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="155" cy="60" r="14" fill="#241f2e"/>
    <path d="M164 66c10 6 18 16 22 28" stroke="#241f2e" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M170 74c8 6 13 14 16 22" stroke="#3b3448" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="159" cy="54" r="5.4" fill="#fffdf7"/>
    <circle class="bruce__pupil" cx="160" cy="54" r="2.4" fill="#241f2e"/>
  </g>
  <rect x="40" y="140" width="120" height="52" rx="9" fill="#2f7d4f"/>
  <rect x="40" y="140" width="120" height="52" rx="9" fill="none" stroke="#1d5334" stroke-width="4"/>
  <rect x="32" y="130" width="136" height="16" rx="8" fill="#3f9c63" stroke="#1d5334" stroke-width="4"/>
  <rect x="72" y="156" width="56" height="24" rx="4" fill="#f6f1e4" opacity="0.92"/>
  <text x="100" y="173" text-anchor="middle" font-family="Archivo Black, Arial Black, sans-serif" font-size="15" fill="#2f7d4f">ATO</text>
</svg>`;
}

/** Debra from Payroll. She has been meaning to fix that. */
export function debra(cls = "") {
  return `
<svg class="debra ${cls}" viewBox="0 0 220 210" role="img" aria-label="Debra from Payroll, final boss">
  <g opacity="0.65">
    <rect x="10" y="26" width="34" height="44" rx="3" fill="#f6f1e4" transform="rotate(-14 27 48)"/>
    <rect x="176" y="34" width="34" height="44" rx="3" fill="#f6f1e4" transform="rotate(12 193 56)"/>
    <path d="M14 40h26M14 48h26M14 56h20" stroke="#b9ae94" stroke-width="2.5"/>
    <path d="M180 48h26M180 56h26M180 64h20" stroke="#b9ae94" stroke-width="2.5"/>
  </g>
  <path d="M36 208c0-38 32-56 74-56s74 18 74 56z" fill="#4b3d7a"/>
  <path d="M92 154h36l-18 30z" fill="#fffdf7"/>
  <rect x="100" y="128" width="20" height="26" fill="#e8b894"/>
  <circle cx="110" cy="92" r="42" fill="#f3c9a5"/>
  <path d="M66 88c0-30 20-46 44-46s44 16 44 46c0-16-14-22-44-22S66 72 66 88z" fill="#7a5230"/>
  <path d="M64 86c-6 14-2 26 4 30 -2-16 0-26 6-32z" fill="#7a5230"/>
  <path d="M156 86c6 14 2 26-4 30 2-16 0-26-6-32z" fill="#7a5230"/>
  <rect x="78" y="82" width="28" height="21" rx="5" fill="#39e0ff" opacity="0.75" stroke="#241f2e" stroke-width="3.5"/>
  <rect x="114" y="82" width="28" height="21" rx="5" fill="#39e0ff" opacity="0.75" stroke="#241f2e" stroke-width="3.5"/>
  <path d="M106 92h8" stroke="#241f2e" stroke-width="3.5"/>
  <path d="M82 88h20M82 94h20M118 88h20M118 94h20" stroke="#1a6f85" stroke-width="1.6"/>
  <path d="M96 118c8 4 18 4 26 0" stroke="#8c5b52" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M100 128l10 24 10-24" stroke="#c8ff2e" stroke-width="4" fill="none"/>
  <rect x="96" y="150" width="28" height="20" rx="3" fill="#c8ff2e" stroke="#241f2e" stroke-width="2.5"/>
  <text x="110" y="164" text-anchor="middle" font-family="Archivo Black, Arial Black, sans-serif" font-size="8" fill="#241f2e">PAYROLL</text>
  <circle cx="68" cy="104" r="4" fill="#ffb020"/>
  <circle cx="152" cy="104" r="4" fill="#ffb020"/>
</svg>`;
}

/** A line of dialogue from Bruce, with his portrait. */
export function speech(text, who = "Bruce, Certified Bin Adviser (not certified)") {
  return `
<div class="speech">
  ${bruce("bruce--sm")}
  <div class="speech__bubble"><span class="speech__who">${escapeHtml(who)}</span>${text}</div>
</div>`;
}

/* ------------------------------ chunks ------------------------------ */

export function infoCards(cards, modifier = "") {
  return `<div class="infocards ${modifier}">${cards
    .map(
      (c) => `<article class="infocard" style="--accent:${c.accent}">
        <h4>${c.h}</h4>
        <p>${c.p}</p>
        ${c.note ? `<small>${c.note}</small>` : ""}
      </article>`
    )
    .join("")}</div>`;
}

export function levelShell({ id, num, title, lede, colour }) {
  return `
<section class="screen lvl" data-level="${id}">
  <header class="lvl__head">
    <p class="eyebrow" style="color:${colour}">${num}</p>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>
  </header>
  <div class="lvl__meta">
    <div class="progressbar" style="flex:1 1 200px"><div class="progressbar__fill" data-progress></div></div>
    <span class="mono" data-progress-text style="font-size:12px;color:var(--muted)"></span>
  </div>
  <div class="lvl__body" data-body></div>
  <footer class="lvl__foot" data-foot></footer>
</section>`;
}

export function setProgress(root, done, total, label = "") {
  const fill = root.querySelector("[data-progress]");
  const text = root.querySelector("[data-progress-text]");
  if (fill) fill.style.width = `${total ? (done / total) * 100 : 0}%`;
  if (text) text.textContent = label || `${done} / ${total}`;
}

/** Big rounded next-step button row at the bottom of a level. */
export function footNav(root, { label = "Back to the shift board", onNext = null, nextLabel = "Next shift" } = {}) {
  const foot = root.querySelector("[data-foot]");
  foot.innerHTML = `
    <button class="btn btn--ghost" data-home type="button">${label}</button>
    ${onNext ? `<button class="btn btn--lime" data-next type="button">${nextLabel} &rarr;</button>` : ""}`;
  foot.querySelector("[data-home]").addEventListener("click", () => {
    sfx.click();
    location.hash = "#/board";
  });
  if (onNext) foot.querySelector("[data-next]").addEventListener("click", () => { sfx.click(); onNext(); });
  return foot;
}
