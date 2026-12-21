// The floating crate and the high shelf it rises to. Its height IS the
// progress bar: stranded at ankle water, shelf-level at waist water.

import { S, seededRandom } from "../state.js";
import { crateFloatY } from "../hotspots.js";
import { paintIronKey } from "../items/iron-key.js";
import { label } from "./paint-door.js";

export function paintHighShelf(ctx) {
  const x = 300, y = 248, w = 168;
  ctx.fillStyle = "#2a1c0c";
  ctx.fillRect(x - 6, y, w + 12, 12);
  ctx.fillStyle = "#54401e";
  ctx.fillRect(x - 6, y, w + 12, 5);
  for (const bx of [x + 8, x + w - 22]) {
    ctx.fillStyle = "#1d2c30";
    ctx.beginPath();
    ctx.moveTo(bx, y + 12); ctx.lineTo(bx + 14, y + 12); ctx.lineTo(bx, y + 44);
    ctx.closePath(); ctx.fill();
  }
  // Salt sacks and a coiled line on the shelf.
  paintSaltSack(ctx, x + 34, y - 4, "SALT");
  paintSaltSack(ctx, x + 84, y - 4, "1911");
  ctx.strokeStyle = "#a88a58"; ctx.lineWidth = 5;
  for (let r = 19; r > 5; r -= 6) {
    ctx.beginPath(); ctx.ellipse(x + 136, y - 12, r, r * 0.6, 0, 0, 7); ctx.stroke();
  }
  ctx.font = "700 13px Georgia, serif";
  ctx.fillStyle = "rgba(240,230,200,0.75)";
  ctx.fillText("HIGH SHELF", x + 44, y - 52);
}

function paintSaltSack(ctx, x, y, text) {
  const g = ctx.createLinearGradient(x - 22, 0, x + 22, 0);
  g.addColorStop(0, "#8a7a5c"); g.addColorStop(0.5, "#c2b08a"); g.addColorStop(1, "#77684c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 22, y);
  ctx.quadraticCurveTo(x - 26, y - 34, x - 9, y - 42);
  ctx.lineTo(x + 9, y - 42);
  ctx.quadraticCurveTo(x + 26, y - 34, x + 22, y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(60,48,28,0.7)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "#6e5a38"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 11, y - 40); ctx.lineTo(x + 11, y - 40); ctx.stroke();
  ctx.font = "800 13px Georgia, serif";
  ctx.fillStyle = "#4c3d22";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y - 16);
  ctx.textAlign = "left";
}

export function paintFloatingCrate(ctx, t) {
  const x = 398, w = 132, h = 92;
  const bob = Math.sin(t / 700) * 3.4;
  const y = crateFloatY() + bob;
  const tilt = Math.sin(t / 900) * 0.022;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tilt);
  ctx.translate(-w / 2, -h / 2);
  const rnd = seededRandom(2718);
  for (let i = 0; i < 4; i++) {
    const py = i * (h / 4);
    const tone = 0.85 + rnd() * 0.35;
    const g = ctx.createLinearGradient(0, py, 0, py + h / 4);
    g.addColorStop(0, `rgb(${Math.round(122 * tone)},${Math.round(88 * tone)},${Math.round(48 * tone)})`);
    g.addColorStop(1, `rgb(${Math.round(84 * tone)},${Math.round(58 * tone)},${Math.round(30 * tone)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, py, w, h / 4);
    ctx.strokeStyle = "rgba(40,24,8,0.8)"; ctx.lineWidth = 2;
    ctx.strokeRect(0, py, w, h / 4);
    ctx.strokeStyle = "rgba(60,38,14,0.5)"; ctx.lineWidth = 1;
    for (let j = 0; j < 4; j++) {
      const gy = py + 4 + rnd() * (h / 4 - 8);
      ctx.beginPath(); ctx.moveTo(4, gy); ctx.bezierCurveTo(44, gy + 3, 88, gy - 3, w - 4, gy); ctx.stroke();
    }
  }
  // Corner battens + diagonal brace.
  ctx.fillStyle = "#5e421e";
  ctx.fillRect(0, 0, 14, h); ctx.fillRect(w - 14, 0, 14, h);
  ctx.fillRect(0, 0, w, 12); ctx.fillRect(0, h - 12, w, 12);
  ctx.save();
  ctx.beginPath(); ctx.rect(14, 12, w - 28, h - 24); ctx.clip();
  ctx.strokeStyle = "rgba(94,66,30,0.85)"; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(10, h - 8); ctx.lineTo(w - 10, 8); ctx.stroke();
  ctx.restore();
  // Stencilled keeper's mark.
  ctx.font = "800 17px Georgia, serif";
  ctx.fillStyle = "rgba(250,240,210,0.92)";
  ctx.textAlign = "center";
  ctx.fillText("E. VANE", w / 2, 40);
  ctx.font = "700 12.5px Georgia, serif";
  ctx.fillText(S.crateLooted ? "· EMPTY ·" : "· KEEP DRY ·", w / 2, 60);
  ctx.textAlign = "left";
  // Lid: chained shut low, open once looted.
  if (S.crateLooted) {
    ctx.save();
    ctx.translate(0, 2);
    ctx.rotate(-0.98);
    ctx.fillStyle = "#7a5830";
    ctx.fillRect(-6, -13, w * 0.78, 13);
    ctx.strokeStyle = "#3a2810"; ctx.lineWidth = 2.4;
    ctx.strokeRect(-6, -13, w * 0.78, 13);
    ctx.restore();
    paintIronKey(ctx, w / 2 - 6, 26, 0.9, -0.3);
  } else {
    ctx.fillStyle = "#6e4e26";
    ctx.fillRect(-6, -11, w + 12, 13);
    ctx.strokeStyle = "#3a2810"; ctx.lineWidth = 2.4;
    ctx.strokeRect(-6, -11, w + 12, 13);
    ctx.fillStyle = "#2c343a";
    ctx.beginPath(); ctx.roundRect(w / 2 - 13, -4, 26, 20, 4); ctx.fill();
    ctx.fillStyle = "#aeb9c2";
    ctx.beginPath(); ctx.arc(w / 2, 5, 4, 0, 7); ctx.fill();
  }
  ctx.restore();
  if (S.level >= 2 && !S.crateLooted) {
    label(ctx, x + 6, y - 22, "CRATE — IN REACH!");
  } else if (!S.crateLooted) {
    ctx.font = "italic 600 14px Georgia, serif";
    ctx.fillStyle = "rgba(240,230,200,0.8)";
    ctx.fillText("crate, stranded low…", x + 8, y - 14);
  }
}
