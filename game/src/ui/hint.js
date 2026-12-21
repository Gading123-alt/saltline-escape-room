// Hints only once the room has stalled: 45 seconds without progress or
// six wrong clicks. Each tier says more; progress resets the ladder.

import { S, say } from "../state.js";

const HINT_LADDER = [
  () => !S.locks.cabinet
    ? "The chart is not decoration. BELL AT LOW WATER 4 · MID 1 · HIGH 7 — and the cabinet wants three digits."
    : !S.crankTaken
      ? "The cabinet is open. Take the crank handle before the sea changes its mind."
      : !S.sluiceTurned
        ? "Fit the crank to the sluice wheel and turn. Yes, flooding the room is the plan."
        : !S.crateLooted
          ? "Waist-deep water floated the crate to the shelf. Open it."
          : !S.locks.chain
            ? "The iron key fits the padlock on the door chain."
            : !S.inscriptionSeen
              ? "Chest-deep water wakes the writing on the floor. Read it."
              : "Chart numbers, floor order: LOW, HIGH, MID.",
  () => !S.locks.cabinet
    ? "Keypad code, in chart order LOW-MID-HIGH: 4, then 1, then 7."
    : !S.sluiceTurned
      ? "Click the sluice wheel twice: once to fit the crank, once to turn it."
      : !S.crateLooted
        ? "Click the floating crate beside the high shelf."
        : !S.locks.chain
          ? "Click the chain with the iron key in hand."
          : "The dials want 4 - 7 - 1. Turn each, then pull the lever.",
];

export function roomHasStalled(now) {
  return now - S.lastProgressAt > 45000 || S.wrongClicks >= 6;
}

export function offerHintIfStalled(now) {
  if (S.escaped || S.hintText) return;
  if (!roomHasStalled(now)) return;
  S.hintTier = Math.min(1, S.hintTier);
  S.hintText = HINT_LADDER[S.hintTier]();
}

export function askForHint() {
  if (S.escaped) { say("No hint needed. You are out, and only slightly drowned."); return; }
  if (!roomHasStalled(performance.now()) && !S.hintText) {
    say("The room waits. A hint comes once you have truly stalled — keep looking.");
    return;
  }
  S.hintTier = Math.min(HINT_LADDER.length - 1, S.hintTier + (S.hintText ? 1 : 0));
  S.hintText = HINT_LADDER[S.hintTier]();
  say("Hint: " + S.hintText);
}
