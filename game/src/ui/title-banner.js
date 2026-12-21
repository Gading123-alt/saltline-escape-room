// Title treatment: small, top-left, never covering the room. The pitch
// is the mechanic — every lock you open floods the room higher.

import { S } from "../state.js";
import { roundRect } from "../feel/ripples.js";

export function paintTitleBanner(ctx) {
  ctx.save();
  ctx.fillStyle = "rgba(6,16,20,0.78)";
  ctx.strokeStyle = "rgba(201,164,92,0.8)";
  ctx.lineWidth = 1.8;
  roundRect(ctx, 18, 16, 412, 62, 12);
  ctx.fill(); ctx.stroke();
  ctx.font = "800 31px Georgia, serif";
  ctx.fillStyle = "#f6ead0";
  ctx.fillText("SALTLINE", 36, 52);
  ctx.font = "italic 700 16.5px Georgia, serif";
  ctx.fillStyle = "#9fe0d8";
  ctx.fillText("every lock you open floods the room", 196, 52);
  ctx.font = "600 13.5px Georgia, serif";
  ctx.fillStyle = "rgba(238,242,226,0.85)";
  ctx.fillText("one tide vault · 3 locks · the water is the key", 36, 72);
  ctx.restore();
}

export function paintEscapedBanner(ctx, t) {
  if (!S.escaped || S.panel) return;
  const cx = 640;
  ctx.save();
  ctx.fillStyle = "rgba(10,24,28,0.88)";
  ctx.strokeStyle = "#ffd98a";
  ctx.lineWidth = 2.6;
  roundRect(ctx, cx - 330, 52, 660, 104, 16);
  ctx.fill(); ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = "800 40px Georgia, serif";
  ctx.fillStyle = "#fff2cf";
  ctx.fillText("YOU ESCAPED AT DAWN", cx, 100);
  ctx.font = "700 19px Georgia, serif";
  ctx.fillStyle = "#c9f4ec";
  ctx.fillText(
    "in " + Math.floor(S.escapeSeconds / 60) + ":" + String(S.escapeSeconds % 60).padStart(2, "0") +
    " · the room remembers " + S.deeds.length + " deeds · press R to flood it again",
    cx, 132);
  ctx.textAlign = "left";
  ctx.restore();
  void t;
}

export function paintHoverLabel(ctx) {
  if (!S.hoverId || S.panel) return;
  const text = S.hoverName || "";
  if (!text) return;
  ctx.font = "700 15px Georgia, serif";
  const w = ctx.measureText(text).width + 22;
  const x = Math.max(10, Math.min(1280 - w - 10, S.mouse.x + 16));
  const y = Math.max(34, S.mouse.y - 16);
  ctx.fillStyle = "rgba(8,20,24,0.9)";
  ctx.strokeStyle = "rgba(217,178,106,0.85)";
  ctx.lineWidth = 1.6;
  roundRect(ctx, x, y - 22, w, 30, 8);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f6ead0";
  ctx.fillText(text, x + 11, y - 2);
}
