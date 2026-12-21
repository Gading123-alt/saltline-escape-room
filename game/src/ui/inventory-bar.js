// The inventory bar: what you have found, always visible along the
// bottom, with the room's message line and the tide/lock scoreboard.

import { S, locksOpened, elapsedSeconds } from "../state.js";
import { itemName, itemBlurb } from "../items/inventory-model.js";
import { paintCrankHandle } from "../items/crank.js";
import { paintIronKey } from "../items/iron-key.js";
import { paintLanternBody } from "../items/lantern.js";
import { roundRect } from "../feel/ripples.js";

export const SLOT = { x: 356, y: 648, w: 118, h: 62, gap: 12 };

export function inventorySlotAt(x, y) {
  for (let i = 0; i < 4; i++) {
    const sx = SLOT.x + i * (SLOT.w + SLOT.gap);
    if (x >= sx && x <= sx + SLOT.w && y >= SLOT.y && y <= SLOT.y + SLOT.h) return i;
  }
  return -1;
}

export function paintInventoryBar(ctx, t) {
  const bar = ctx.createLinearGradient(0, 638, 0, 720);
  bar.addColorStop(0, "#101b1e");
  bar.addColorStop(0.12, "#16262a");
  bar.addColorStop(1, "#0a1214");
  ctx.fillStyle = bar;
  ctx.fillRect(0, 638, 1280, 82);
  ctx.strokeStyle = "rgba(201,164,92,0.75)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 639); ctx.lineTo(1280, 639); ctx.stroke();

  ctx.font = "800 16px Georgia, serif";
  ctx.fillStyle = "#d9b26a";
  ctx.fillText("INVENTORY", 22, 664);
  ctx.font = "600 13px Georgia, serif";
  ctx.fillStyle = "rgba(230,238,225,0.75)";
  ctx.fillText("keys 1-4 · H hint · R reset", 22, 686);
  paintScoreboard(ctx);
  for (let i = 0; i < 4; i++) paintSlot(ctx, i, t);
  paintMessageLine(ctx);
}

function paintScoreboard(ctx) {
  const names = ["ANKLE", "KNEE", "WAIST", "CHEST", "DAWN"];
  ctx.font = "800 17px Georgia, serif";
  ctx.fillStyle = "#c9f4ec";
  ctx.fillText("TIDE " + names[S.level] + " · LOCKS " + locksOpened() + "/3", 22, 710);
  ctx.font = "700 14px Georgia, serif";
  ctx.fillStyle = "rgba(230,238,225,0.8)";
  const secs = S.escaped ? S.escapeSeconds : elapsedSeconds();
  ctx.fillText("⏱ " + Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0") +
    " · " + S.deeds.length + " deeds", 206, 686);
}

function paintSlot(ctx, i, t) {
  const sx = SLOT.x + i * (SLOT.w + SLOT.gap);
  const id = S.inventory[i];
  const selected = id && S.selectedItem === id;
  ctx.fillStyle = selected ? "rgba(84,64,28,0.95)" : "rgba(24,38,42,0.95)";
  ctx.strokeStyle = selected ? "#ffd98a" : "rgba(150,170,160,0.55)";
  ctx.lineWidth = selected ? 3 : 1.8;
  roundRect(ctx, sx, SLOT.y, SLOT.w, SLOT.h, 10);
  ctx.fill(); ctx.stroke();
  ctx.font = "800 12px Georgia, serif";
  ctx.fillStyle = "rgba(230,238,225,0.65)";
  ctx.fillText(String(i + 1), sx + 8, SLOT.y + 17);
  if (!id) {
    ctx.font = "italic 600 13px Georgia, serif";
    ctx.fillStyle = "rgba(200,214,205,0.4)";
    ctx.textAlign = "center";
    ctx.fillText("empty", sx + SLOT.w / 2, SLOT.y + 40);
    ctx.textAlign = "left";
    return;
  }
  const cx = sx + SLOT.w / 2, cy = SLOT.y + 30;
  if (id === "crank") paintCrankHandle(ctx, cx + 8, cy + 8, 0.92, -0.3);
  else if (id === "ironkey") paintIronKey(ctx, cx, cy, 1.05, -0.18);
  else if (id === "lantern") paintLanternBody(ctx, cx, cy + 2, 0.62, t);
  else if (id === "note") paintNoteIcon(ctx, cx, cy);
  ctx.font = "800 13.5px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#f2e9d2";
  ctx.fillText(itemName(id), cx, SLOT.y + SLOT.h - 7);
  ctx.textAlign = "left";
}

function paintNoteIcon(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.fillStyle = "#e9dcba";
  ctx.beginPath(); ctx.roundRect(-17, -22, 34, 44, 3); ctx.fill();
  ctx.strokeStyle = "#7a5c2e"; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "rgba(94,69,30,0.85)"; ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-11, -12 + i * 8); ctx.lineTo(11, -12 + i * 8); ctx.stroke();
  }
  ctx.restore();
}

function paintMessageLine(ctx) {
  const x = 896, y = 648, w = 366, h = 62;
  ctx.fillStyle = "rgba(10,22,26,0.92)";
  ctx.strokeStyle = "rgba(140,220,210,0.5)";
  ctx.lineWidth = 1.6;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill(); ctx.stroke();
  ctx.font = "600 15.5px Georgia, serif";
  ctx.fillStyle = "#eef4e4";
  wrapMessage(ctx, S.message, x + 14, y + 21, w - 28, 19, 2);
  if (S.selectedItem) {
    ctx.font = "italic 600 12.5px Georgia, serif";
    ctx.fillStyle = "rgba(217,178,106,0.95)";
    const blurb = itemBlurb(S.selectedItem);
    ctx.fillText(blurb.length > 58 ? blurb.slice(0, 57) + "…" : blurb, x + 14, y + h - 6);
  }
}

export function wrapMessage(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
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
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
}
