// Lock 1 — the cabinet keypad. The code is hidden in plain sight on the
// tide chart: the bell rings LOW 4, MID 1, HIGH 7. Opening the cabinet
// releases the sea trapped behind it: ankle water becomes knee water.

import { S, KEYPAD_CODE, rememberDeed, DEED_LINES, floodRoomToLevel, say, markProgress } from "../state.js";
import { splashBurst, foamRing } from "../feel/particles.js";
import { clunkLock, wrongBuzz, waterRush } from "../audio/synth.js";

export function openKeypadPanel() {
  if (S.locks.cabinet) {
    say(S.crankTaken
      ? "The cabinet hangs open, dripping. Nothing left but salt."
      : "The cabinet is open. The crank handle waits inside, dry as a bone.");
    return;
  }
  S.panel = "keypad";
  S.keypadEntry = [];
  say("A brass keypad, green with salt. Three digits. The chart knows them.");
}

export function pressKeypadDigit(digit) {
  if (S.locks.cabinet || S.keypadEntry.length >= 3) return;
  S.keypadEntry.push(digit);
  if (S.keypadEntry.length < 3) return;
  const correct = S.keypadEntry.every((d, i) => d === KEYPAD_CODE[i]);
  if (correct) unlockCabinetAndFlood();
  else rejectKeypadCode();
}

export function clearKeypadEntry() { S.keypadEntry = []; }

function rejectKeypadCode() {
  S.keypadEntry = [];
  S.wrongClicks += 1;
  S.shake = Math.max(S.shake, 3);
  wrongBuzz();
  rememberDeed("keypadWrong", DEED_LINES.keypadWrong);
  say("Wrong. Behind the cabinet something heavy sloshes, impatient.");
}

export function unlockCabinetAndFlood() {
  S.locks.cabinet = true;
  S.panel = null;
  S.keypadEntry = [];
  clunkLock();
  waterRush();
  splashBurst(150, 500, 90);
  foamRing(150, 505);
  foamRing(330, 512);
  rememberDeed("cabinet", DEED_LINES.cabinet);
  markProgress();
  floodRoomToLevel(1, "LOCK 1 OPEN. The sea trapped behind the cabinet pours in.");
  S.portraitMood = "surprised";
}

export function keypadDisplayText() {
  if (S.locks.cabinet) return "OPEN";
  const shown = S.keypadEntry.map(String).join(" ");
  return (shown + " _ _ _").slice(0, 5).trim() || "_ _ _";
}
