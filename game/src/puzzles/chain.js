// Lock 2 — the iron chain across the tide door. The iron key from the
// floating crate opens it; the counterweight crashes down into the
// harbour channel and the room floods waist-deep to chest-deep. The
// storm lantern floats up and lights the three dials.

import { S, rememberDeed, DEED_LINES, floodRoomToLevel, say, markProgress, hasItem } from "../state.js";
import { splashBurst, foamRing, sparkBurst } from "../feel/particles.js";
import { clunkLock, chainRattle, waterRush, wrongBuzz } from "../audio/synth.js";

export function useDoorChain() {
  if (S.locks.chain) {
    say("The chain hangs slack in the water, padlock open like a yawn.");
    return;
  }
  if (!hasItem("ironkey")) {
    S.wrongClicks += 1;
    chainRattle();
    say("A harbour chain and a padlock the size of a fist. It wants an iron key — something floats that high, perhaps.");
    return;
  }
  unlockChainAndFlood();
}

export function unlockChainAndFlood() {
  S.locks.chain = true;
  clunkLock();
  chainRattle();
  waterRush();
  sparkBurst(1062, 372, 26);
  splashBurst(1080, 470, 130);
  foamRing(1080, 478);
  foamRing(920, 420);
  rememberDeed("chain", DEED_LINES.chain);
  markProgress();
  floodRoomToLevel(3, "LOCK 2 OPEN. The counterweight falls; the sea stands up to your chest.");
  S.portraitMood = "alarmed";
}

export function chainStatusLine() {
  return S.locks.chain ? "CHAIN OPEN" : "CHAIN — IRON KEY";
}

export function pullDoorEarly() {
  if (S.escaped) return;
  S.wrongClicks += 1;
  chainRattle();
  if (!S.locks.chain) {
    rememberDeed("doorEarly", DEED_LINES.doorEarly);
    say("The door does not move. Chain first, then dials — the labels say so.");
  } else if (!S.locks.dials) {
    say("The chain is off, but the three tide dials still hold the bolts.");
    S.panel = "dials";
  }
  if (S.wrongClicks > 3) wrongBuzz();
}
