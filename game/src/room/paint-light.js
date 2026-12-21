// Unease lighting: a vignette that breathes, porthole moon-shaft,
// candle warmth, lantern reach, and at dawn a flood of gold through
// the open door. What matters catches the eye second, on purpose.

import { S } from "../state.js";
import { lanternFloatY } from "../hotspots.js";

export function paintRoomLighting(ctx, t) {
  paintPortholeShaft(ctx, t);
  if (S.crateLooted) paintLanternReach(ctx, t);
  if (S.escaped) paintDawnFlood(ctx, t);
  paintVignette(ctx, t);
  if (S.flash > 0) {
    ctx.fillStyle = `rgba(255,240,200,${S.flash * 0.55})`;
    ctx.fillRect(0, 0, 1280, 720);
  }
}

function paintPortholeShaft(ctx, t) {
  if (S.escaped) return;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const sway = Math.sin(t / 2600) * 14;
  const g = ctx.createLinearGradient(1145, 151, 760 + sway, 620);
  g.addColorStop(0, "rgba(170,215,235,0.20)");
  g.addColorStop(1, "rgba(170,215,235,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(1104, 118);
  ctx.lineTo(1188, 168);
  ctx.lineTo(900 + sway, 632);
  ctx.lineTo(700 + sway, 632);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintLanternReach(ctx, t) {
  const y = lanternFloatY() + 46 + Math.sin(t / 620) * 4;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const g = ctx.createRadialGradient(926, y, 10, 926, y, 330);
  g.addColorStop(0, `rgba(255,196,96,${0.30 + 0.04 * Math.sin(t / 210)})`);
  g.addColorStop(0.55, "rgba(255,170,80,0.10)");
  g.addColorStop(1, "rgba(255,170,80,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(926, y, 330, 0, 7); ctx.fill();
  ctx.restore();
}

function paintDawnFlood(ctx, t) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const g = ctx.createLinearGradient(1234, 380, 380, 560);
  g.addColorStop(0, "rgba(255,226,150,0.55)");
  g.addColorStop(0.6, "rgba(255,205,120,0.22)");
  g.addColorStop(1, "rgba(255,205,120,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(1032, 252);
  ctx.lineTo(1230, 252);
  ctx.lineTo(1230, 630);
  ctx.lineTo(330, 640);
  ctx.closePath();
  ctx.fill();
  // Dust motes drifting in the dawn shaft.
  ctx.fillStyle = "rgba(255,240,200,0.7)";
  for (let i = 0; i < 60; i++) {
    const x = 420 + ((i * 167 + t / 18) % 800);
    const y = 300 + ((i * 91 + Math.sin(t / 900 + i) * 22) % 320);
    ctx.globalAlpha = 0.25 + (i % 5) * 0.13;
    ctx.beginPath(); ctx.arc(x, y, 1.4 + (i % 3), 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function paintVignette(ctx, t) {
  const breathe = 0.52 + 0.045 * Math.sin(t / 3100);
  const g = ctx.createRadialGradient(640, 330, 300, 640, 360, 860);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.72, `rgba(2,8,10,${breathe * 0.45})`);
  g.addColorStop(1, `rgba(1,5,7,${breathe})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  // Cold creeping up from the waterline.
  if (!S.escaped) {
    const cold = ctx.createLinearGradient(0, S.waterY - 70, 0, 640);
    cold.addColorStop(0, "rgba(30,90,110,0)");
    cold.addColorStop(1, "rgba(18,64,86,0.28)");
    ctx.fillStyle = cold;
    ctx.fillRect(0, S.waterY - 70, 1280, 640 - S.waterY + 70);
  }
}
