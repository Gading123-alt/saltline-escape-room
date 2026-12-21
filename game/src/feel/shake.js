// Screen shake with weight: locks land like harbour machinery, wrong
// codes only nudge. Decays fast so the room always settles.

import { S } from "../state.js";

export function shakeOffset(t) {
  if (S.shake <= 0.05) return { x: 0, y: 0 };
  const a = S.shake;
  return {
    x: Math.sin(t / 17) * a + Math.sin(t / 7.3) * a * 0.4,
    y: Math.cos(t / 13) * a * 0.7,
  };
}

export function decayShake() {
  S.shake *= 0.86;
  if (S.shake < 0.05) S.shake = 0;
  S.flash *= 0.94;
  if (S.flash < 0.01) S.flash = 0;
  S.bellSwing *= 0.985;
}

export function thump(amount) { S.shake = Math.max(S.shake, amount); }
