/* ============================================================
   audio.js : tiny WebAudio blips. No files, no downloads,
   no autoplay until the player clicks something.
   ============================================================ */
import { get } from "./state.js";

let ctx = null;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.09, type = "square", gain = 0.045, delay = 0) {
  if (!get().sound) return;
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(dur = 0.16, gain = 0.05) {
  if (!get().sound) return;
  const a = ac();
  if (!a) return;
  const frames = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, frames, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  const src = a.createBufferSource();
  const g = a.createGain();
  g.gain.value = gain;
  src.buffer = buf;
  src.connect(g).connect(a.destination);
  src.start();
}

export const sfx = {
  click: () => tone(420, 0.05, "square", 0.03),
  hover: () => tone(700, 0.03, "sine", 0.015),
  good: () => { tone(660, 0.09); tone(880, 0.1, "square", 0.045, 0.08); tone(1320, 0.14, "triangle", 0.04, 0.17); },
  bad: () => { tone(180, 0.16, "sawtooth", 0.05); tone(120, 0.24, "sawtooth", 0.045, 0.1); },
  coin: () => { tone(988, 0.06, "square", 0.04); tone(1319, 0.16, "square", 0.04, 0.06); },
  whoosh: () => noise(0.14, 0.035),
  hit: () => { noise(0.1, 0.06); tone(150, 0.12, "sawtooth", 0.05); },
  levelUp: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, "square", 0.045, i * 0.1)),
  boss: () => [196, 185, 175, 165].forEach((f, i) => tone(f, 0.3, "sawtooth", 0.035, i * 0.16)),
  fanfare: () => [523, 523, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, "square", 0.05, i * 0.13)),
};
