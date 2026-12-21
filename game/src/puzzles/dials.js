// Lock 3 — the three tide dials on the door. Values come from the chart
// (LOW 4, MID 1, HIGH 7); the ORDER comes from the writing that only
// glows once the floor is drowned: LOW, HIGH, MID. So 4-7-1. A player
// who understood the room opens it first try; guessing is punished by
// the bell, not by luck.

import { S, DIAL_SOLUTION, rememberDeed, DEED_LINES, say, markProgress, elapsedSeconds } from "../state.js";
import { splashBurst, dawnSparkles } from "../feel/particles.js";
import { dialClick, bellToll, dawnChord, wrongBuzz } from "../audio/synth.js";

export const DIAL_NAMES = ["LOW", "HIGH", "MID"];

export function openDialPanel() {
  if (S.escaped) { say("The door stands open. Dawn, gulls, wet socks."); return; }
  if (!S.locks.chain) {
    S.wrongClicks += 1;
    say("Three brass dials behind the chain. Free the chain first — then they can turn.");
    return;
  }
  S.panel = "dials";
  say(S.inscriptionSeen
    ? "LOW, HIGH, MID — the drowned floor told you the order. The chart told you the numbers."
    : "Three dials, each 0-9. The chart gives numbers; something must give the order.");
}

export function turnDial(index, delta) {
  if (S.escaped) return;
  S.dialValues[index] = (S.dialValues[index] + delta + 10) % 10;
  dialClick(index);
}

export function tryDialCombination() {
  const correct = S.dialValues.every((v, i) => v === DIAL_SOLUTION[i]);
  if (correct) openTideDoorAtDawn();
  else rejectDialCombination();
}

function rejectDialCombination() {
  S.wrongClicks += 1;
  S.shake = Math.max(S.shake, 4);
  S.bellSwing = 1;
  wrongBuzz();
  bellToll(1);
  rememberDeed("dialWrong", DEED_LINES.dialWrong);
  say("The bolts refuse. Above you, the tide bell tolls once, disapproving.");
}

export function openTideDoorAtDawn() {
  S.locks.dials = true;
  S.escaped = true;
  S.panel = null;
  S.escapeSeconds = elapsedSeconds();
  S.level = 4;
  S.waterTargetY = 612;
  S.flash = 1;
  S.shake = Math.max(S.shake, 5);
  bellToll(3);
  dawnChord();
  splashBurst(1130, 560, 110);
  dawnSparkles(1130, 380, 90);
  rememberDeed("dials", DEED_LINES.dials);
  rememberDeed("escaped", DEED_LINES.escaped);
  markProgress();
  S.portraitMood = "proud";
  say("4-7-1. The bolts slide home, the door opens on the dawn, and the sea politely leaves.");
}

export function dialsStatusLine() {
  return S.locks.dials ? "DIALS 4-7-1 OPEN" : "DIALS — " + S.dialValues.join("-");
}
