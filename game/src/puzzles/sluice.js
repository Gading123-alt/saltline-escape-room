// The sluice wheel: not a lock, but the room's lung. Fitting the crank
// and turning it lets the harbour in on purpose — knee water becomes
// waist water, and the wooden crate floats up to the high shelf.

import { S, rememberDeed, DEED_LINES, floodRoomToLevel, say, markProgress, hasItem } from "../state.js";
import { splashBurst, foamRing, dripTrail } from "../feel/particles.js";
import { ratchetTurn, waterRush, clickWood } from "../audio/synth.js";

export function useSluiceWheel() {
  if (S.sluiceTurned) {
    say("The sluice stands open. The harbour breathes through it, slowly.");
    return;
  }
  if (!S.crankFitted) {
    if (hasItem("crank")) fitCrankToSluice();
    else {
      S.wrongClicks += 1;
      clickWood();
      say("A sluice wheel with an empty square socket. It wants a crank handle.");
    }
    return;
  }
  turnSluiceAndFlood();
}

export function fitCrankToSluice() {
  S.crankFitted = true;
  clickWood();
  rememberDeed("sluiceFit", DEED_LINES.sluiceFit);
  markProgress();
  say("The crank seats into the socket with a salt-crusted crunch. Turn it again.");
}

export function turnSluiceAndFlood() {
  S.sluiceTurned = true;
  ratchetTurn();
  waterRush();
  splashBurst(340, 452, 120);
  splashBurst(396, 420, 70);
  foamRing(340, 460);
  foamRing(470, 446);
  dripTrail(340, 380, 26);
  rememberDeed("sluice", DEED_LINES.sluice);
  markProgress();
  floodRoomToLevel(2, "THE SLUICE TURNS. Harbour water shoulders in; the crate rises with it.");
  S.portraitMood = "alarmed";
  // The crank comes back out — a keeper never leaves a tool in a flood.
  S.crankFitted = false;
}

export function sluiceStatusLine() {
  if (S.sluiceTurned) return "SLUICE OPEN";
  if (S.crankFitted) return "CRANK FITTED — TURN";
  return "SLUICE — NEEDS CRANK";
}
