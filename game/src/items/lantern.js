// The storm lantern floats on the flood and rises with it. At chest
// depth it hangs level with the door dials and lights them — the room
// literally illuminates its final lock when you flood it far enough.

import { S, say } from "../state.js";
import { lanternFloatY } from "../hotspots.js";

export function inspectLantern() {
  say(S.level >= 3
    ? "The lantern has floated up level with the dials. Their brass numbers shine."
    : "The lantern bobs on the flood, lit and patient. Deeper water would lift it higher.");
}

export function paintFloatingLantern(ctx, t) {
  if (!S.crateLooted) return;
  const bob = Math.sin(t / 620) * 4;
  const x = 926;
  const y = lanternFloatY() + 46 + bob;
  paintLanternBody(ctx, x, y, 1, t);
  // Reflection streak on the water.
  ctx.save();
  ctx.globalAlpha = 0.35;
  const g = ctx.createLinearGradient(0, S.waterY, 0, S.waterY + 90);
  g.addColorStop(0, "rgba(255,196,96,0.8)");
  g.addColorStop(1, "rgba(255,196,96,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, S.waterY + 40, 16 + Math.sin(t / 300) * 4, 44, 0, 0, 7);
  ctx.fill();
  ctx.restore();
}

export function paintLanternBody(ctx, x, y, scale, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 120);
  glow.addColorStop(0, "rgba(255,205,110,0.55)");
  glow.addColorStop(0.5, "rgba(255,170,70,0.18)");
  glow.addColorStop(1, "rgba(255,170,70,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fill();
  ctx.strokeStyle = "#2e2a24";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -34, 13, Math.PI, 0); ctx.stroke();
  const cage = ctx.createLinearGradient(-24, 0, 24, 0);
  cage.addColorStop(0, "#4a3b26"); cage.addColorStop(0.5, "#8a6c3c"); cage.addColorStop(1, "#3d2f1e");
  ctx.fillStyle = cage;
  ctx.beginPath(); ctx.roundRect(-25, -24, 50, 8, 3); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-27, 26, 54, 9, 3); ctx.fill();
  const glass = ctx.createRadialGradient(0, 2, 2, 0, 2, 26);
  glass.addColorStop(0, "#fff3cf");
  glass.addColorStop(0.45, "#ffc96e");
  glass.addColorStop(1, "rgba(214,120,40,0.85)");
  ctx.fillStyle = glass;
  ctx.beginPath(); ctx.roundRect(-19, -16, 38, 42, 9); ctx.fill();
  const flameH = 15 + Math.sin(t / 130) * 2.4;
  ctx.fillStyle = "#fff8e2";
  ctx.beginPath();
  ctx.moveTo(0, 12 - flameH);
  ctx.quadraticCurveTo(6, 6, 3.4, 13);
  ctx.quadraticCurveTo(0, 16, -3.4, 13);
  ctx.quadraticCurveTo(-6, 6, 0, 12 - flameH);
  ctx.fill();
  ctx.strokeStyle = "rgba(40,32,20,0.85)";
  ctx.lineWidth = 3;
  for (const bx of [-19, -7, 7, 19]) {
    ctx.beginPath(); ctx.moveTo(bx, -16); ctx.lineTo(bx, 26); ctx.stroke();
  }
  ctx.restore();
}
