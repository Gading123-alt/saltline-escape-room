// The sluice wheel and its channel: harbour water shoulders through
// here when the crank turns. The wheel's spokes carry painted tide
// arrows so its purpose reads at a glance.

import { S } from "../state.js";
import { paintCrankHandle } from "../items/crank.js";
import { label } from "./paint-door.js";

export function paintSluiceWheel(ctx, t) {
  const cx = 340, cy = 394, r = 62;
  // Channel mouth behind the wheel.
  const mouth = ctx.createRadialGradient(cx, cy, 8, cx, cy, 84);
  mouth.addColorStop(0, S.sluiceTurned ? "#1d6e7e" : "#10181a");
  mouth.addColorStop(0.75, "#1a2c30");
  mouth.addColorStop(1, "rgba(20,34,36,0)");
  ctx.fillStyle = mouth;
  ctx.beginPath(); ctx.arc(cx, cy, 84, 0, 7); ctx.fill();
  if (S.sluiceTurned) paintSluiceFlow(ctx, cx, cy, t);

  const spin = S.sluiceTurned ? t / 2600 : 0;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(spin);
  // Rim.
  const rim = ctx.createLinearGradient(-r, -r, r, r);
  rim.addColorStop(0, "#7d4a2a"); rim.addColorStop(0.5, "#a86a38"); rim.addColorStop(1, "#5e351c");
  ctx.strokeStyle = rim;
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = "rgba(255,220,170,0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, r - 5, Math.PI * 0.9, Math.PI * 1.6); ctx.stroke();
  // Spokes with handles.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.strokeStyle = "#6e4520";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (r + 16), Math.sin(a) * (r + 16));
    ctx.stroke();
    const hx = Math.cos(a) * (r + 20), hy = Math.sin(a) * (r + 20);
    const hg = ctx.createRadialGradient(hx - 3, hy - 3, 1, hx, hy, 10);
    hg.addColorStop(0, "#c9974f"); hg.addColorStop(1, "#6e451f");
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(hx, hy, 9, 0, 7); ctx.fill();
  }
  ctx.restore();
  // Hub + square socket (or fitted crank).
  const hub = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 24);
  hub.addColorStop(0, "#d9b26a"); hub.addColorStop(1, "#6e5222");
  ctx.fillStyle = hub;
  ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.fill();
  ctx.strokeStyle = "#3a2a0c"; ctx.lineWidth = 3; ctx.stroke();
  if (S.crankFitted) {
    paintCrankHandle(ctx, cx + 4, cy + 4, 1.25, 0.5 + Math.sin(t / 500) * 0.05);
  } else {
    ctx.fillStyle = "#241806";
    ctx.fillRect(cx - 8, cy - 8, 16, 16);
    ctx.strokeStyle = "#d9b26a"; ctx.lineWidth = 2;
    ctx.strokeRect(cx - 8, cy - 8, 16, 16);
  }
  label(ctx, cx - 66, cy - 96, S.sluiceTurned ? "SLUICE OPEN" : "SLUICE WHEEL");
}

function paintSluiceFlow(ctx, cx, cy, t) {
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 76, 0, 7); ctx.clip();
  for (let i = 0; i < 30; i++) {
    const y = cy - 70 + ((i * 37 + t / 6) % 150);
    const x = cx - 70 + ((i * 53) % 140);
    ctx.strokeStyle = `rgba(170,238,232,${0.25 + (i % 4) * 0.12})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 14, y + 10, x + 4, y + 26);
    ctx.stroke();
  }
  ctx.restore();
}
