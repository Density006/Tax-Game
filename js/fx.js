/* ============================================================
   fx.js : confetti, toasts, damage numbers, small delights
   ============================================================ */
const COLOURS = ["#c8ff2e", "#ff3d81", "#39e0ff", "#ffb020", "#a67bff", "#35d07f"];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function toast(message, kind = "good", ms = 2600) {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = `toast toast--${kind}`;
  el.innerHTML = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add("is-out");
    setTimeout(() => el.remove(), 320);
  }, ms);
  while (stack.children.length > 4) stack.firstElementChild.remove();
}

export function confetti(count = 90) {
  const layer = document.getElementById("confetti");
  if (!layer || reduced()) return;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("div");
    bit.className = "confetti-bit";
    bit.style.background = COLOURS[i % COLOURS.length];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.top = "-20px";
    const xDrift = (Math.random() - 0.5) * 380;
    const spin = Math.random() * 1200 - 600;
    const dur = 1700 + Math.random() * 1500;
    layer.appendChild(bit);
    bit.animate(
      [
        { transform: "translate3d(0,0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate3d(${xDrift}px, ${window.innerHeight + 90}px, 0) rotate(${spin}deg)`, opacity: 0.9 },
      ],
      { duration: dur, easing: "cubic-bezier(0.25, 0.6, 0.4, 1)", delay: Math.random() * 350 }
    ).onfinish = () => bit.remove();
  }
}

export function shake(el) {
  if (!el || reduced()) return;
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
  setTimeout(() => el.classList.remove("shake"), 450);
}

export function floatNumber(host, text, x = 50) {
  if (!host) return;
  const el = document.createElement("div");
  el.className = "dmg";
  el.textContent = text;
  el.style.left = `${x}%`;
  el.style.top = "38%";
  host.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

/** Count a number up, because static numbers are boring. */
export function countUp(el, to, format = (n) => Math.round(n).toString(), ms = 650) {
  if (!el) return;
  const from = Number(el.dataset.raw ?? 0);
  el.dataset.raw = String(to);
  if (reduced()) { el.textContent = format(to); return; }
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = format(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
