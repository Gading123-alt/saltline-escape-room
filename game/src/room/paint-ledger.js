// The chalk ledger: the room remembering you, in writing, on the wall.
// Every first-time deed appears here in chalk as you do it. Clicking it
// opens the full board. This is the one-room answer to the champions'
// remembering worlds.

import { S } from "../state.js";

export function paintChalkLedger(ctx, t) {
  const x = 902, y = 104, w = 150, h = 210;
  const wood = ctx.createLinearGradient(x, y, x + w, y + h);
  wood.addColorStop(0, "#3d2c14"); wood.addColorStop(1, "#241809");
  ctx.fillStyle = wood;
  ctx.beginPath(); ctx.roundRect(x - 7, y - 7, w + 14, h + 14, 7); ctx.fill();
  ctx.strokeStyle = "#120b04"; ctx.lineWidth = 3; ctx.stroke();
  const slate = ctx.createLinearGradient(x, y, x, y + h);
  slate.addColorStop(0, "#22302e"); slate.addColorStop(1, "#141f1d");
  ctx.fillStyle = slate;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
  // Chalk dust smears.
  ctx.fillStyle = "rgba(235,240,230,0.06)";
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.ellipse(x + 18 + (i * 37) % (w - 30), y + 24 + (i * 53) % (h - 40), 22, 6, 0.4, 0, 7);
    ctx.fill();
  }
  ctx.textAlign = "center";
  ctx.font = "800 16px Georgia, serif";
  ctx.fillStyle = "#f2f0dc";
  ctx.fillText("THE ROOM", x + w / 2, y + 28);
  ctx.fillText("REMEMBERS", x + w / 2, y + 49);
  ctx.strokeStyle = "rgba(242,240,220,0.65)";
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x + 18, y + 59); ctx.lineTo(x + w - 18, y + 59); ctx.stroke();
  ctx.font = "700 14px Georgia, serif";
  ctx.fillStyle = "#cfe8d8";
  ctx.fillText(S.deeds.length + (S.deeds.length === 1 ? " deed" : " deeds") + " chalked", x + w / 2, y + 80);
  // Tally marks — one per deed, grouped in fives like a keeper counts.
  paintDeedTallies(ctx, x + 20, y + 96, S.deeds.length);
  // The last deed, fresh chalk, still bright.
  const last = S.deeds[S.deeds.length - 1];
  ctx.font = "italic 600 10.5px Georgia, serif";
  ctx.fillStyle = "rgba(245,246,228,0.95)";
  if (last) {
    wrapChalkText(ctx, "“" + last.text + "”", x + w / 2, y + 140, w - 46, 15, 4);
  } else {
    ctx.fillText("nothing yet…", x + w / 2, y + 146);
    ctx.fillText("do something", x + w / 2, y + 164);
    ctx.fillText("worth chalking", x + w / 2, y + 182);
  }
  ctx.font = "700 11.5px Georgia, serif";
  ctx.fillStyle = "rgba(207,232,216,0.8)";
  ctx.fillText("click to read all", x + w / 2, y + h - 12);
  ctx.textAlign = "left";
  void t;
}

function paintDeedTallies(ctx, x, y, count) {
  ctx.strokeStyle = "rgba(245,246,228,0.92)";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  let cx = x;
  for (let i = 0; i < Math.min(count, 30); i++) {
    if (i > 0 && i % 5 === 0) cx += 12;
    if (cx > x + 104) break;
    if ((i + 1) % 5 === 0) {
      ctx.beginPath(); ctx.moveTo(cx - 26, y + 16); ctx.lineTo(cx + 2, y - 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx - 2, y + 17); ctx.stroke();
    }
    cx += 8;
  }
}

export function wrapChalkText(ctx, text, cx, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const trial = line ? line + " " + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length >= maxLines) break;
    } else line = trial;
  }
  if (line && lines.length < maxLines) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, cx, y + i * lineHeight));
  return lines.length;
}
