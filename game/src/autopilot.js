// ?demo=1 — a cold-play autopilot that visibly solves the whole room
// with no human clicks: chart, keypad 4-1-7, crank, sluice, crate,
// chain, inscription, dials 4-7-1, dawn. Used to prove the chain works.

import { S } from "./state.js";
import { activateHotspot } from "./actions.js";
import { pressKeypadDigit } from "./puzzles/keypad.js";
import { turnDial, tryDialCombination } from "./puzzles/dials.js";

const SCRIPT = [
  [700, () => activateHotspot("chart")],
  [2100, () => { S.panel = null; activateHotspot("cabinet"); }],
  [2900, () => pressKeypadDigit(4)],
  [3400, () => pressKeypadDigit(1)],
  [3900, () => pressKeypadDigit(7)],          // LOCK 1: ankle -> knee
  [5400, () => activateHotspot("crankItem")],
  [6300, () => activateHotspot("sluice")],    // fit crank
  [7200, () => activateHotspot("sluice")],    // turn: knee -> waist
  [9000, () => activateHotspot("bottle")],
  [9900, () => activateHotspot("crate")],     // iron key + lantern
  [11000, () => activateHotspot("inscription")],
  [12100, () => activateHotspot("chain")],    // LOCK 2: waist -> chest
  [13900, () => activateHotspot("dials")],
  [14800, () => setDialTo(0, 4)],
  [15600, () => setDialTo(1, 7)],
  [16400, () => setDialTo(2, 1)],
  [17300, () => tryDialCombination()],        // LOCK 3: dawn
  [19000, () => activateHotspot("ledger")],
];

function setDialTo(index, target) {
  while (S.dialValues[index] !== target) turnDial(index, 1);
}

export function startAutopilot() {
  S.demo = true;
  for (const [at, step] of SCRIPT) setTimeout(step, at);
}

export function autopilotScriptLength() { return SCRIPT.length; }
