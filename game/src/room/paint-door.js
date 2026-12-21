// The tide door, right side, big enough to read across the room: three
// labelled locks — chain + padlock, three brass dials, and the bolts.
// At dawn it opens onto light, gulls and a harbour that forgives you.

import { S, seededRandom } from "../state.js";
import { DIAL_NAMES } from "../puzzles/dials.js";

export const DOOR = { x: 1028, y: 238, w: 206, h: 392 };

export function paintTideDoor(ctx, t) {
  paintDoorFrame(ctx);
  if (S.escaped) paintDawnBeyondDoor(ctx, t);
  else paintDoorLeaf(ctx, t);
  paintDoorDials(ctx, t);
  paintDoorChain(ctx, t);
  paintLockLabels(ctx);
}

function paintDoorFrame(ctx) {
  const g = ctx.createLinearGradient(DOOR.x - 22, 0, DOOR.x + DOOR.w + 22, 0);
  g.addColorStop(0, "#171d20"); g.addColorStop(0.5, "#39434a"); g.addColorStop(1, "#12181c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(DOOR.x - 22, DOOR.y - 26, DOOR.w + 44, DOOR.h + 26, 90);
  ctx.fill();
  ctx.strokeStyle = "#0a0e10"; ctx.lineWidth = 4; ctx.stroke();
  // Rivets around the arch.
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    const cx = DOOR.x + DOOR.w / 2 + Math.cos(a) * (DOOR.w / 2 + 12);
    const cy = DOOR.y + 66 + Math.sin(a) * 78;
    rivet(ctx, cx, cy);
  }
  for (let y = DOOR.y + 90; y < DOOR.y + DOOR.h; y += 52) {
    rivet(ctx, DOOR.x - 11, y);
    rivet(ctx, DOOR.x + DOOR.w + 11, y);
  }
}

function rivet(ctx, x, y) {
  const g = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 7);
  g.addColorStop(0, "#aeb9c2"); g.addColorStop(1, "#2c343a");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
}

function paintDoorLeaf(ctx, t) {
  const { x, y, w, h } = DOOR;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 74);
  ctx.clip();
  const planks = 5;
  const rnd = seededRandom(909);
  for (let i = 0; i < planks; i++) {
    const px = x + (i * w) / planks;
    const tone = 0.85 + rnd() * 0.35;
    const g = ctx.createLinearGradient(px, 0, px + w / planks, 0);
    g.addColorStop(0, `rgb(${Math.round(52 * tone)},${Math.round(74 * tone)},${Math.round(70 * tone)})`);
    g.addColorStop(0.5, `rgb(${Math.round(74 * tone)},${Math.round(104 * tone)},${Math.round(96 * tone)})`);
    g.addColorStop(1, `rgb(${Math.round(38 * tone)},${Math.round(56 * tone)},${Math.round(52 * tone)})`);
    ctx.fillStyle = g;
    ctx.fillRect(px, y, w / planks, h);
    ctx.strokeStyle = "rgba(8,14,13,0.8)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(px, y, w / planks, h);
    ctx.strokeStyle = "rgba(16,28,25,0.5)";
    ctx.lineWidth = 1;
    for (let j = 0; j < 7; j++) {
      const gx = px + 5 + rnd() * (w / planks - 10);
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.bezierCurveTo(gx + 4, y + 130, gx - 4, y + 260, gx + 2, y + h);
      ctx.stroke();
    }
  }
  // Iron bands.
  for (const by of [y + 108, y + 238, y + 352]) {
    const g = ctx.createLinearGradient(0, by, 0, by + 26);
    g.addColorStop(0, "#4d565e"); g.addColorStop(0.5, "#232a2f"); g.addColorStop(1, "#39424a");
    ctx.fillStyle = g;
    ctx.fillRect(x, by, w, 26);
    for (let rx = x + 18; rx < x + w; rx += 34) rivet(ctx, rx, by + 13);
  }
  // Salt bloom and a painted wave crest, keeper's heraldry.
  ctx.strokeStyle = "rgba(220,242,232,0.5)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let px = 0; px <= w; px += 8) {
    const py = y + 196 + Math.sin(px / 26) * 9;
    if (px === 0) ctx.moveTo(x + px, py); else ctx.lineTo(x + px, py);
  }
  ctx.stroke();
  ctx.fillStyle = "rgba(226,240,226,0.16)";
  const rnd2 = seededRandom(55);
  for (let i = 0; i < 260; i++) {
    ctx.beginPath();
    ctx.arc(x + rnd2() * w, y + rnd2() * h, 0.8 + rnd2() * 2.2, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

function paintDawnBeyondDoor(ctx, t) {
  const { x, y, w, h } = DOOR;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 74);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#ffe9b8");
  sky.addColorStop(0.45, "#ffc98a");
  sky.addColorStop(0.72, "#8fd0d4");
  sky.addColorStop(1, "#3f8fa3");
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  const sun = ctx.createRadialGradient(x + w / 2, y + 150, 6, x + w / 2, y + 150, 150);
  sun.addColorStop(0, "rgba(255,252,230,1)");
  sun.addColorStop(0.25, "rgba(255,226,150,0.9)");
  sun.addColorStop(1, "rgba(255,200,110,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#fffbe8";
  ctx.beginPath(); ctx.arc(x + w / 2, y + 150, 34, 0, 7); ctx.fill();
  // Harbour water with sun glitter.
  ctx.fillStyle = "rgba(46,130,150,0.85)";
  ctx.fillRect(x, y + 268, w, h - 268);
  ctx.strokeStyle = "rgba(255,240,190,0.85)";
  ctx.lineWidth = 2.4;
  const rnd = seededRandom(12);
  for (let i = 0; i < 44; i++) {
    const gy = y + 276 + rnd() * 104;
    const gx = x + w / 2 + (rnd() - 0.5) * (30 + (gy - y - 268) * 1.1);
    ctx.beginPath();
    ctx.moveTo(gx - 8 - rnd() * 12, gy);
    ctx.lineTo(gx + 8 + rnd() * 12, gy);
    ctx.stroke();
  }
  // Gulls.
  ctx.strokeStyle = "rgba(60,70,80,0.9)";
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 6; i++) {
    const gx = x + 30 + i * 30 + Math.sin(t / 700 + i * 2) * 8;
    const gy = y + 56 + (i % 3) * 30 + Math.cos(t / 560 + i) * 5;
    const flap = Math.sin(t / 190 + i * 1.7) * 6;
    ctx.beginPath();
    ctx.moveTo(gx - 13, gy + flap);
    ctx.quadraticCurveTo(gx - 4, gy - 5, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 5, gx + 13, gy + flap);
    ctx.stroke();
  }
  // The open leaf swung aside.
  ctx.fillStyle = "rgba(30,48,46,0.92)";
  ctx.beginPath();
  ctx.moveTo(x + w - 6, y + 30);
  ctx.lineTo(x + w + 34, y + 66);
  ctx.lineTo(x + w + 34, y + h);
  ctx.lineTo(x + w - 6, y + h);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function paintDoorDials(ctx, t) {
  const lit = S.level >= 3 || S.escaped;
  for (let i = 0; i < 3; i++) {
    const cx = 1086 + i * 56;
    const cy = 289;
    const g = ctx.createRadialGradient(cx - 7, cy - 8, 4, cx, cy, 27);
    g.addColorStop(0, lit ? "#ffe6a8" : "#c9a45c");
    g.addColorStop(0.65, "#8a6a30");
    g.addColorStop(1, "#4c3814");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.fill();
    ctx.strokeStyle = "#2c1f08"; ctx.lineWidth = 3; ctx.stroke();
    for (let n = 0; n < 10; n++) {
      const a = (n / 10) * Math.PI * 2 - Math.PI / 2;
      ctx.strokeStyle = "rgba(44,31,8,0.8)";
      ctx.lineWidth = n % 5 === 0 ? 2.6 : 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20);
      ctx.lineTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24);
      ctx.stroke();
    }
    const va = (S.dialValues[i] / 10) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = "#241806";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(va) * 18, cy + Math.sin(va) * 18);
    ctx.stroke();
    ctx.fillStyle = "#241806";
    ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 7); ctx.fill();
    ctx.font = "800 21px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillStyle = lit ? "#fff2cf" : "#e8d9ae";
    ctx.fillText(String(S.dialValues[i]), cx, cy + 48);
    ctx.font = "700 12px Georgia, serif";
    ctx.fillStyle = "rgba(240,230,200,0.85)";
    ctx.fillText(DIAL_NAMES[i], cx, cy - 34);
    ctx.textAlign = "left";
  }
  if (lit && !S.escaped) {
    const glow = ctx.createRadialGradient(1142, 289, 8, 1142, 289, 130);
    glow.addColorStop(0, `rgba(255,205,110,${0.22 + 0.05 * Math.sin(t / 300)})`);
    glow.addColorStop(1, "rgba(255,205,110,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(1142, 289, 130, 0, 7); ctx.fill();
  }
}

function paintDoorChain(ctx, t) {
  const sag = S.locks.chain ? 64 : 26;
  const sway = Math.sin(t / 800) * (S.locks.chain ? 3 : 1);
  ctx.strokeStyle = "#22282d";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(1008, 356);
  ctx.quadraticCurveTo(1074, 356 + sag + sway, 1140, 352);
  ctx.quadraticCurveTo(1196, 356 + sag * 0.7, 1252, 350);
  ctx.stroke();
  // Individual links along the curve.
  for (let i = 0; i <= 22; i++) {
    const u = i / 22;
    const x = 1008 + u * 244;
    const y = 354 + Math.sin(u * Math.PI) * sag * 0.72 + sway * Math.sin(u * Math.PI);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((i % 2 ? 0.7 : -0.2) + Math.cos(u * Math.PI) * 0.35);
    ctx.strokeStyle = i % 2 ? "#39424a" : "#59636c";
    ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 7.6, 4.6, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
  paintPadlock(ctx, 1062, 392 + (S.locks.chain ? 26 : 0), S.locks.chain);
}

function paintPadlock(ctx, x, y, open) {
  ctx.strokeStyle = "#6d777f";
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (open) ctx.arc(x + 8, y - 16, 17, Math.PI * 0.95, Math.PI * 2.25);
  else ctx.arc(x, y - 14, 17, Math.PI, 0);
  ctx.stroke();
  const g = ctx.createLinearGradient(x - 26, y, x + 26, y);
  g.addColorStop(0, "#5a4630"); g.addColorStop(0.5, "#a87f42"); g.addColorStop(1, "#4c3a22");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x - 27, y - 14, 54, 52, 9); ctx.fill();
  ctx.strokeStyle = "#2c2010"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#1d1508";
  ctx.beginPath(); ctx.arc(x, y + 8, 7, 0, 7); ctx.fill();
  ctx.fillRect(x - 3, y + 10, 6, 14);
  ctx.fillStyle = "rgba(255,230,170,0.75)";
  ctx.fillRect(x - 22, y - 9, 44, 3);
  if (open) {
    ctx.font = "800 15px Georgia, serif";
    ctx.fillStyle = "#b9f2c8";
    ctx.fillText("OPEN", x - 24, y + 58);
  }
}

export function paintLockLabels(ctx) {
  label(ctx, 1052, 232, S.locks.dials ? "LOCK 3 · DIALS OPEN" : "LOCK 3 · TIDE DIALS");
  label(ctx, 1002, 486, S.locks.chain ? "LOCK 2 · CHAIN OPEN" : "LOCK 2 · CHAIN");
}

export function label(ctx, x, y, text) {
  ctx.font = "800 15px Georgia, serif";
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = "rgba(8,18,22,0.86)";
  ctx.strokeStyle = "rgba(216,190,120,0.85)";
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x, y - 19, w, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f2e3b8";
  ctx.fillText(text, x + 9, y);
}
