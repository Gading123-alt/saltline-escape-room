// The iron key and storm lantern wait in the crate — reachable only
// once waist-deep water floats the crate up to the high shelf.

import { S, giveItem, rememberDeed, DEED_LINES, say, markProgress } from "../state.js";
import { pickupChime, clickWood } from "../audio/synth.js";
import { sparkBurst, splashBurst } from "../feel/particles.js";
import { crateFloatY } from "../hotspots.js";

export function openFloatingCrate() {
  if (S.crateLooted) {
    say("The crate bobs empty, smelling of tar and oranges.");
    return;
  }
  if (S.level < 2) {
    S.wrongClicks += 1;
    clickWood();
    say("The crate is stranded low and its lid is chained to the shelf rail. Float it up: more water.");
    return;
  }
  S.crateLooted = true;
  S.lanternLit = true;
  giveItem("ironkey");
  giveItem("lantern");
  S.selectedItem = "ironkey";
  pickupChime();
  sparkBurst(464, crateFloatY() + 30, 30);
  splashBurst(464, S.waterY + 6, 36);
  rememberDeed("crate", DEED_LINES.crate);
  rememberDeed("ironKey", DEED_LINES.ironKey);
  markProgress();
  S.portraitMood = "surprised";
  say("Inside: an IRON KEY and a lit storm lantern. The lantern floats free beside you.");
}

export function paintIronKey(ctx, x, y, scale, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || 0);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#3c4148";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(-20, 0, 13, 0, 7); ctx.stroke();
  ctx.strokeStyle = "#7d8590";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-20, 0, 13, Math.PI * 0.9, Math.PI * 1.7); ctx.stroke();
  const shaft = ctx.createLinearGradient(0, -5, 0, 5);
  shaft.addColorStop(0, "#8b939e"); shaft.addColorStop(0.5, "#4a5058"); shaft.addColorStop(1, "#2c3036");
  ctx.fillStyle = shaft;
  ctx.fillRect(-8, -4, 44, 8);
  ctx.fillRect(22, 4, 7, 13);
  ctx.fillRect(33, 4, 7, 18);
  ctx.fillStyle = "#c8d2dc";
  ctx.fillRect(-8, -4, 44, 2);
  ctx.restore();
}
