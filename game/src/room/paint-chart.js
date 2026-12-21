// The clue hidden in plain sight: the tide chart, centre wall, big
// enough to read in a screenshot. BELL AT LOW WATER 4 · MID 1 · HIGH 7.
// It feeds both the keypad (in chart order) and the dials (values only).

import { S, seededRandom } from "../state.js";

export function paintTideChart(ctx, t, highlighted) {
  const x = 468, y = 118, w = 252, h = 196;
  ctx.save();
  if (highlighted) {
    const pulse = 0.5 + 0.3 * Math.sin(t / 240);
    ctx.shadowColor = `rgba(255,214,120,${pulse})`;
    ctx.shadowBlur = 34;
  }
  // Wooden backing + parchment.
  const wood = ctx.createLinearGradient(x, y, x + w, y + h);
  wood.addColorStop(0, "#4c3418"); wood.addColorStop(1, "#2a1c0c");
  ctx.fillStyle = wood;
  ctx.beginPath(); ctx.roundRect(x - 8, y - 8, w + 16, h + 16, 8); ctx.fill();
  ctx.shadowBlur = 0;
  const paper = ctx.createLinearGradient(x, y, x, y + h);
  paper.addColorStop(0, "#e9dcba");
  paper.addColorStop(0.6, "#dcc99c");
  paper.addColorStop(1, "#c3a878");
  ctx.fillStyle = paper;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
  paintParchmentStains(ctx, x, y, w, h);
  ctx.strokeStyle = "#7a5c2e"; ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 9, y + 9, w - 18, h - 18);
  ctx.strokeStyle = "rgba(122,92,46,0.55)"; ctx.lineWidth = 1;
  ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);

  ctx.textAlign = "center";
  ctx.fillStyle = "#3d2a10";
  ctx.font = "800 21px Georgia, serif";
  ctx.fillText("TIDE CHART", x + w / 2, y + 42);
  ctx.font = "italic 600 14.5px Georgia, serif";
  ctx.fillStyle = "#5e451e";
  ctx.fillText("bell at low water — count the tolls", x + w / 2, y + 64);

  paintChartRow(ctx, x, y + 102, "LOW", "4", "#1d5f6e");
  paintChartRow(ctx, x, y + 140, "MID", "1", "#7a5c1e");
  paintChartRow(ctx, x, y + 178, "HIGH", "7", "#7e2f26");

  // Wave doodles in the margins, keeper's hand.
  ctx.strokeStyle = "rgba(29,95,110,0.65)";
  ctx.lineWidth = 2.2;
  for (const wy of [y + 84, y + 160]) {
    ctx.beginPath();
    for (let px = 0; px <= 44; px += 4) {
      const py = wy + Math.sin(px / 7) * 3;
      if (px === 0) ctx.moveTo(x + 22 + px, py); else ctx.lineTo(x + 22 + px, py);
    }
    ctx.stroke();
  }
  ctx.textAlign = "left";
  // Brass pins.
  for (const [px, py] of [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]]) {
    const g = ctx.createRadialGradient(px - 2, py - 2, 1, px, py, 7);
    g.addColorStop(0, "#ffe6a8"); g.addColorStop(1, "#8a6a30");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fill();
  }
  ctx.restore();
  if (S.panel === "keypad") {
    ctx.font = "800 16px Georgia, serif";
    ctx.fillStyle = "#ffe9b0";
    ctx.fillText("← the chart knows the code", x + 26, y + h + 30);
  }
}

function paintChartRow(ctx, x, y, name, digit, colour) {
  ctx.textAlign = "left";
  ctx.font = "800 24px Georgia, serif";
  ctx.fillStyle = "#3d2a10";
  ctx.fillText(name, x + 78, y);
  ctx.strokeStyle = "rgba(61,42,16,0.5)";
  ctx.lineWidth = 1.6;
  ctx.setLineDash([2, 5]);
  ctx.beginPath(); ctx.moveTo(x + 150, y - 6); ctx.lineTo(x + 182, y - 6); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x + 204, y - 9, 19, 0, 7);
  ctx.fillStyle = colour; ctx.fill();
  ctx.strokeStyle = "#3d2a10"; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = "800 26px Georgia, serif";
  ctx.fillStyle = "#fdf6dd";
  ctx.fillText(digit, x + 204, y);
  ctx.textAlign = "left";
}

function paintParchmentStains(ctx, x, y, w, h) {
  const rnd = seededRandom(417);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(150,116,64,${0.05 + rnd() * 0.13})`;
    ctx.beginPath();
    ctx.ellipse(x + rnd() * w, y + rnd() * h, 4 + rnd() * 26, 3 + rnd() * 14, rnd() * 3, 0, 7);
    ctx.fill();
  }
  // Waterline stain creeping up the parchment itself.
  const g = ctx.createLinearGradient(0, y + h - 52, 0, y + h);
  g.addColorStop(0, "rgba(90,130,120,0)");
  g.addColorStop(1, "rgba(70,115,105,0.4)");
  ctx.fillStyle = g;
  ctx.fillRect(x, y + h - 52, w, 52);
}
