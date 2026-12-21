// ?shot=1..4 — honest staged states of the real game for screenshots.
// Each stage is reached by the same state changes real play produces:
// locks opened, water risen, items held, panels open.

import { S, TIDE_LEVELS, rememberDeed, DEED_LINES, giveItem } from "./state.js";
import { splashBurst, foamRing, dawnSparkles } from "./feel/particles.js";

function stageBase() {
  S.startedAt = performance.now() - 94000;
  rememberDeed("chart", DEED_LINES.chart);
  rememberDeed("portrait", DEED_LINES.portrait);
  rememberDeed("bell", DEED_LINES.bell);
}

function stageWaistDeep() {
  stageBase();
  S.locks.cabinet = true;
  S.crankTaken = true;
  S.sluiceTurned = true;
  S.crateLooted = true;
  S.lanternLit = true;
  giveItem("crank");
  giveItem("ironkey");
  giveItem("lantern");
  giveItem("note");
  S.selectedItem = "ironkey";
  S.level = 2;
  S.waterY = S.waterTargetY = TIDE_LEVELS[2].y;
  rememberDeed("cabinet", DEED_LINES.cabinet);
  rememberDeed("crank", DEED_LINES.crank);
  rememberDeed("sluiceFit", DEED_LINES.sluiceFit);
  rememberDeed("sluice", DEED_LINES.sluice);
  rememberDeed("bottle", DEED_LINES.bottle);
  rememberDeed("crate", DEED_LINES.crate);
  rememberDeed("ironKey", DEED_LINES.ironKey);
  rememberDeed("inscription", DEED_LINES.inscription);
  S.inscriptionSeen = true;
  S.portraitMood = "alarmed";
  S.message = "Waist-deep. The crate floated up, the floor is glowing, the chain is next.";
  splashBurst(464, S.waterY + 4, 60);
  splashBurst(926, S.waterY + 4, 40);
  foamRing(620, S.waterY + 8);
  foamRing(1080, S.waterY + 6);
}

export function stageShot(n) {
  S.shot = n;
  if (n === 1) {
    stageWaistDeep();
  } else if (n === 2) {
    stageBase();
    S.level = 0;
    S.waterY = S.waterTargetY = TIDE_LEVELS[0].y;
    S.keypadEntry = [4, 1];
    S.panel = "keypad";
    S.message = "Ankle-deep. The chart says LOW 4, MID 1, HIGH 7 — the keypad wants three digits.";
  } else if (n === 3) {
    stageWaistDeep();
    S.locks.chain = true;
    S.level = 3;
    S.waterY = S.waterTargetY = TIDE_LEVELS[3].y;
    S.dialValues = [4, 7, 0];
    S.panel = "dials";
    rememberDeed("chain", DEED_LINES.chain);
    S.message = "Chest-deep. The lantern lights the dials: LOW, HIGH, MID — 4, 7, and one more.";
    splashBurst(1080, S.waterY + 4, 70);
    foamRing(920, S.waterY + 8);
  } else if (n === 4) {
    stageWaistDeep();
    S.locks.chain = true;
    S.locks.dials = true;
    S.escaped = true;
    S.escapeSeconds = 187;
    S.level = 4;
    S.waterY = S.waterTargetY = TIDE_LEVELS[4].y;
    S.dialValues = [4, 7, 1];
    rememberDeed("chain", DEED_LINES.chain);
    rememberDeed("dialWrong", DEED_LINES.dialWrong);
    rememberDeed("dials", DEED_LINES.dials);
    rememberDeed("escaped", DEED_LINES.escaped);
    rememberDeed("ledger", DEED_LINES.ledger);
    S.portraitMood = "proud";
    S.panel = "ledger";
    S.message = "Dawn. The sea leaves, the ledger keeps everything.";
    dawnSparkles(1130, 380, 80);
  }
}
