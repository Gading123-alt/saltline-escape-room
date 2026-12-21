// The water surface: three summed sine waves, foam flecks riding them,
// caustic light crawling on the drowned floor. The surface line is the
// game's scoreboard — it crosses the whole frame at every level.

import { S, seededRandom } from "../state.js";

const flecks = [];
{
  const rnd = seededRandom(4171);
  for (let i = 0; i < 260; i++) {
    flecks.push({ x: rnd() * 1280, depth: rnd(), speed: 0.2 + rnd() * 0.8, size: 2 + rnd() * 9 });
  }
}

export function surfaceYAt(x, t) {
  return S.waterY
    + Math.sin(x / 90 + t / 640) * 3.2
    + Math.sin(x / 37 - t / 410) * 1.8
    + Math.sin(x / 210 + t / 1500) * 2.4;
}

export function paintWaterBody(ctx, t) {
  const top = S.waterY;
  const grad = ctx.createLinearGradient(0, top, 0, 640);
  grad.addColorStop(0, "rgba(64,168,178,0.62)");
  grad.addColorStop(0.25, "rgba(28,110,128,0.72)");
  grad.addColorStop(0.7, "rgba(13,62,84,0.86)");
  grad.addColorStop(1, "rgba(7,34,52,0.94)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 640);
  for (let x = 0; x <= 1280; x += 16) ctx.lineTo(x, surfaceYAt(x, t));
  ctx.lineTo(1280, 640);
  ctx.closePath();
  ctx.fill();

  // Bright meniscus line — readable even in a thumbnail.
  ctx.strokeStyle = "rgba(190,245,240,0.95)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 1280; x += 16) {
    const y = surfaceYAt(x, t);
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(120,220,215,0.35)";
  ctx.lineWidth = 7;
  ctx.stroke();

  paintFoamFlecks(ctx, t);
  paintCaustics(ctx, t);
  paintRisingBubbles(ctx, t);
}

function paintFoamFlecks(ctx, t) {
  ctx.fillStyle = "rgba(225,250,246,0.5)";
  for (const f of flecks) {
    const y = S.waterY + 4 + f.depth * Math.max(8, 636 - S.waterY) * 0.92;
    const x = (f.x + Math.sin(t / 900 * f.speed + f.depth * 9) * 14 + 1280) % 1280;
    ctx.globalAlpha = 0.16 + 0.4 * (1 - f.depth);
    ctx.beginPath();
    ctx.ellipse(x, y, f.size, f.size * 0.22, 0, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function paintCaustics(ctx, t) {
  ctx.save();
  ctx.globalCompositeOperation = "overlay";
  for (let i = 0; i < 26; i++) {
    const x = ((i * 173 + t / 22) % 1400) - 60;
    const y = S.waterY + 26 + ((i * 61) % Math.max(30, 610 - S.waterY));
    const r = 34 + (i % 5) * 13;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, "rgba(170,240,230,0.20)");
    g.addColorStop(1, "rgba(170,240,230,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.restore();
}

function paintRisingBubbles(ctx, t) {
  ctx.strokeStyle = "rgba(200,245,240,0.55)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 46; i++) {
    const x = (i * 271) % 1260 + 10 + Math.sin(t / 500 + i) * 5;
    const span = Math.max(24, 632 - S.waterY);
    const y = 632 - ((t / (26 + (i % 7) * 6) + i * 53) % span);
    ctx.beginPath(); ctx.arc(x, y, 1.6 + (i % 4), 0, 7); ctx.stroke();
  }
}

export function paintWaterlineLabel(ctx) {
  const names = ["ANKLE", "KNEE", "WAIST", "CHEST", "DAWN"];
  const label = "TIDE: " + names[S.level] + "  ·  LOCKS " +
    ((S.locks.cabinet ? 1 : 0) + (S.locks.chain ? 1 : 0) + (S.locks.dials ? 1 : 0)) + "/3";
  ctx.font = "700 17px Georgia, serif";
  const w = ctx.measureText(label).width + 26;
  ctx.fillStyle = "rgba(6,26,34,0.82)";
  ctx.strokeStyle = "rgba(150,230,220,0.8)";
  ctx.lineWidth = 1.5;
  roundRect(ctx, 18, S.waterY - 40, w, 30, 8);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#c9f4ec";
  ctx.fillText(label, 31, S.waterY - 19);
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
