// The drowned inscription: floor writing that is only legible once the
// room has flooded past the waist. It is the second half of the final
// lock — the chart gives numbers, the floor gives their order.

import { S, rememberDeed, DEED_LINES, say, markProgress } from "../state.js";
import { foamRing } from "../feel/particles.js";
import { softChime } from "../audio/synth.js";

export function inscriptionIsReadable() {
  return S.level >= 2; // waist water or deeper
}

export function readSubmergedInscription() {
  if (!inscriptionIsReadable()) {
    S.wrongClicks += 1;
    say("Chalk and tar on the floorboards, too dry and faint to read. Water would wake it.");
    return;
  }
  const first = !S.inscriptionSeen;
  S.inscriptionSeen = true;
  foamRing(620, S.waterY + 8);
  if (first) {
    softChime();
    rememberDeed("inscription", DEED_LINES.inscription);
    markProgress();
  }
  say("Under the water the letters burn pale green: THE DOOR REMEMBERS — LOW · HIGH · MID.");
}

export function inscriptionGlowStrength(t) {
  if (!inscriptionIsReadable()) return 0.12;
  return 0.75 + 0.25 * Math.sin(t / 420);
}
