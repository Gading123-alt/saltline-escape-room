// Taking the crank from the opened cabinet — the first reward, and the
// tool that lets you flood the room on purpose.

import { S, giveItem, rememberDeed, DEED_LINES, say, markProgress } from "../state.js";
import { pickupChime } from "../audio/synth.js";
import { sparkBurst } from "../feel/particles.js";

export function takeCrankHandle() {
  if (!S.locks.cabinet || S.crankTaken) return;
  S.crankTaken = true;
  giveItem("crank");
  pickupChime();
  sparkBurst(150, 350, 18);
  rememberDeed("crank", DEED_LINES.crank);
  markProgress();
  say("Crank handle taken. It fits the sluice wheel — the square socket on the left wall.");
}

export function paintCrankHandle(ctx, x, y, scale, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || 0);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.lineTo(6, 0); ctx.lineTo(6, -24);
  ctx.stroke();
  ctx.strokeStyle = "#c9974f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-26, -2); ctx.lineTo(4, -2); ctx.lineTo(4, -22);
  ctx.stroke();
  const grip = ctx.createLinearGradient(0, -44, 0, -18);
  grip.addColorStop(0, "#a9743a"); grip.addColorStop(1, "#6e451f");
  ctx.fillStyle = grip;
  ctx.beginPath();
  ctx.roundRect(-4, -46, 20, 26, 7);
  ctx.fill();
  ctx.strokeStyle = "#4c2f12"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#d9b26a";
  ctx.beginPath(); ctx.arc(-26, 0, 8, 0, 7); ctx.fill();
  ctx.fillStyle = "#5e4322";
  ctx.fillRect(-31, -5, 10, 10);
  ctx.restore();
}
