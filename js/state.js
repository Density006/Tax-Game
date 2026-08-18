/* ============================================================
   state.js : score, streak, progress, saved to localStorage
   ============================================================ */
const KEY = "fjnc.save.v1";

const fresh = () => ({ xp: 0, streak: 0, bestStreak: 0, done: {}, sound: true, seen: {} });

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    return { ...fresh(), ...JSON.parse(raw) };
  } catch {
    return fresh();
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode, no drama */ }
}

const listeners = new Set();
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit() { listeners.forEach((fn) => fn(state)); save(); }

export function get() { return state; }

/** Award XP. Correct answers build a streak that multiplies the reward. */
export function award(base, correct = true) {
  if (correct) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  } else {
    state.streak = 0;
  }
  const multiplier = 1 + Math.min(state.streak, 10) * 0.1;
  const gained = correct ? Math.round(base * multiplier) : 0;
  state.xp += gained;
  emit();
  return { gained, multiplier, streak: state.streak };
}

export function penalise(amount) {
  state.xp = Math.max(0, state.xp - amount);
  state.streak = 0;
  emit();
}

export function complete(id, score = 0) {
  const prev = state.done[id];
  state.done[id] = Math.max(prev ?? 0, score || 1);
  emit();
  return !prev;
}

export function isDone(id) { return Boolean(state.done[id]); }
export function doneCount() { return Object.keys(state.done).length; }

export function setSound(on) { state.sound = on; emit(); }
export function toggleSound() { state.sound = !state.sound; emit(); return state.sound; }

export function reset() { state = fresh(); emit(); }
