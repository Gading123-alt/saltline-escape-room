// Lock 1's home: the keeper's cabinet, left wall, with its brass keypad.
// Closed it bulges with trapped sea; open it drips and shows the crank.

import { S, seededRandom } from "../state.js";
import { paintCrankHandle } from "../items/crank.js";
import { label } from "./paint-door.js";

export function paintCabinet(ctx, t) {
  const x = 58, y = 196, w = 196, h = 300;
  // Carcass.
  const body = ctx.createLinearGradient(x, 0, x + w, 0);
  body.addColorStop(0, "#2e2010"); body.addColorStop(0.5, "#54401e"); body.addColorStop(1, "#241809");
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.roundRect(x - 8, y - 12, w + 16, h + 20, 10); ctx.fill();
  ctx.strokeStyle = "#120b04"; ctx.lineWidth = 3.4; ctx.stroke();
  paintCabinetInterior(ctx, x, y, w, h, t);
  if (!S.locks.cabinet) paintCabinetDoorClosed(ctx, x, y, w, h, t);
  else paintCabinetDoorOpen(ctx, x, y, w, h);
  paintKeypadOnCabinet(ctx, t);
  label(ctx, x - 4, y - 22, S.locks.cabinet ? "LOCK 1 · CABINET OPEN" : "LOCK 1 · KEYPAD CABINET");
}

function paintCabinetInterior(ctx, x, y, w, h, t) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#171008"); g.addColorStop(1, "#0c140f");
  ctx.fillStyle = g;
  ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
  // Shelves with jars, rope, a second smaller bell.
  for (const sy of [y + 96, y + 188]) {
    ctx.fillStyle = "#3d2c14";
    ctx.fillRect(x + 10, sy, w - 20, 9);
    ctx.fillStyle = "rgba(230,190,120,0.25)";
    ctx.fillRect(x + 10, sy, w - 20, 2);
  }
  paintJar(ctx, x + 40, y + 62, "#7fae9d");
  paintJar(ctx, x + 82, y + 56, "#b08a4e");
  paintJar(ctx, x + 126, y + 64, "#6e8fa8");
  paintJar(ctx, x + 158, y + 58, "#9d6e5e");
  paintJar(ctx, x + 44, y + 154, "#8fae7f");
  paintJar(ctx, x + 150, y + 150, "#7f8fae");
  // Coiled rope.
  ctx.strokeStyle = "#a88a58";
  ctx.lineWidth = 5;
  for (let r = 20; r > 6; r -= 6) {
    ctx.beginPath(); ctx.ellipse(x + 98, y + 168, r, r * 0.62, 0, 0, 7); ctx.stroke();
  }
  // The crank, waiting dry on the middle shelf.
  if (S.locks.cabinet && !S.crankTaken) {
    const pulse = 0.6 + 0.4 * Math.sin(t / 260);
    const glow = ctx.createRadialGradient(x + 98, y + 246, 6, x + 98, y + 246, 86);
    glow.addColorStop(0, `rgba(255,214,130,${0.4 * pulse})`);
    glow.addColorStop(1, "rgba(255,214,130,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x + 98, y + 246, 86, 0, 7); ctx.fill();
    paintCrankHandle(ctx, x + 104, y + 262, 1.5, -0.24);
    ctx.font = "800 16px Georgia, serif";
    ctx.fillStyle = "#ffe9b0";
    ctx.textAlign = "center";
    ctx.fillText("CRANK HANDLE", x + 98, y + 300 - 6);
    ctx.textAlign = "left";
  }
  // Drips from the open cabinet.
  if (S.locks.cabinet) {
    ctx.fillStyle = "rgba(180,235,228,0.8)";
    for (let i = 0; i < 8; i++) {
      const dx = x + 24 + i * 22;
      const dy = y + h - 6 + ((t / 9 + i * 47) % 44);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2, 4.4, 0, 0, 7); ctx.fill();
    }
  }
}

function paintJar(ctx, x, y, colour) {
  const g = ctx.createLinearGradient(x - 15, 0, x + 15, 0);
  g.addColorStop(0, colour); g.addColorStop(0.45, "#e8e2cc"); g.addColorStop(1, colour);
  ctx.fillStyle = g;
  ctx.globalAlpha = 0.88;
  ctx.beginPath(); ctx.roundRect(x - 15, y - 26, 30, 34, 7); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#4c3418";
  ctx.fillRect(x - 11, y - 33, 22, 8);
  ctx.strokeStyle = "rgba(20,16,8,0.6)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x - 15, y - 26, 30, 34, 7); ctx.stroke();
}

function paintCabinetDoorClosed(ctx, x, y, w, h, t) {
  const rnd = seededRandom(64);
  for (let i = 0; i < 4; i++) {
    const px = x + 8 + i * ((w - 16) / 4);
    const pw = (w - 16) / 4;
    const tone = 0.85 + rnd() * 0.3;
    const g = ctx.createLinearGradient(px, 0, px + pw, 0);
    g.addColorStop(0, `rgb(${Math.round(66 * tone)},${Math.round(50 * tone)},${Math.round(28 * tone)})`);
    g.addColorStop(0.55, `rgb(${Math.round(96 * tone)},${Math.round(72 * tone)},${Math.round(40 * tone)})`);
    g.addColorStop(1, `rgb(${Math.round(52 * tone)},${Math.round(38 * tone)},${Math.round(20 * tone)})`);
    ctx.fillStyle = g;
    ctx.fillRect(px, y + 8, pw, h - 16);
    ctx.strokeStyle = "rgba(10,6,2,0.8)"; ctx.lineWidth = 2;
    ctx.strokeRect(px, y + 8, pw, h - 16);
    ctx.strokeStyle = "rgba(30,20,8,0.45)"; ctx.lineWidth = 1;
    for (let j = 0; j < 5; j++) {
      const gx = px + 5 + rnd() * (pw - 10);
      ctx.beginPath(); ctx.moveTo(gx, y + 10); ctx.lineTo(gx + 3, y + h - 10); ctx.stroke();
    }
  }
  // The door bulges: sea pressure. A wet seam weeps at the bottom.
  ctx.fillStyle = "rgba(90,180,190,0.35)";
  ctx.fillRect(x + 10, y + h - 26, w - 20, 10);
  ctx.fillStyle = "rgba(190,240,235,0.85)";
  for (let i = 0; i < 6; i++) {
    const dx = x + 30 + i * 28;
    const dy = y + h - 14 + ((t / 11 + i * 31) % 30);
    ctx.beginPath(); ctx.ellipse(dx, dy, 1.8, 4, 0, 0, 7); ctx.fill();
  }
  ctx.font = "italic 600 15px Georgia, serif";
  ctx.fillStyle = "rgba(240,228,190,0.9)";
  ctx.textAlign = "center";
  ctx.fillText("something sloshes inside…", x + w / 2, y + 44);
  ctx.textAlign = "left";
}

function paintCabinetDoorOpen(ctx, x, y, w, h) {
  // Door swung toward the viewer on the left hinge.
  ctx.save();
  ctx.translate(x + 4, y + 8);
  ctx.transform(0.34, 0.05, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "#6e5228"); g.addColorStop(1, "#3a2a12");
  ctx.fillStyle = g;
  ctx.fillRect(-w + 8, 0, w - 16, h - 16);
  ctx.strokeStyle = "#1c1206"; ctx.lineWidth = 3;
  ctx.strokeRect(-w + 8, 0, w - 16, h - 16);
  ctx.strokeStyle = "rgba(240,220,170,0.3)"; ctx.lineWidth = 2;
  ctx.strokeRect(-w + 26, 22, w - 52, h - 60);
  ctx.restore();
}

export function paintKeypadOnCabinet(ctx, t) {
  const x = 196, y = 300, w = 58, h = 92;
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, "#8a6a30"); g.addColorStop(0.5, "#c9a45c"); g.addColorStop(1, "#6e5222");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = "#3a2a0c"; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = "#12262b";
  ctx.beginPath(); ctx.roundRect(x + 7, y + 8, w - 14, 22, 4); ctx.fill();
  ctx.font = "800 15px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = S.locks.cabinet ? "#9df2b4" : "#8fe8dc";
  ctx.fillText(S.locks.cabinet ? "OPEN" : (S.keypadEntry.join("") || "···"), x + w / 2, y + 24);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const bx = x + 13 + c * 17, by = y + 44 + r * 16;
      const bg = ctx.createRadialGradient(bx - 2, by - 2, 1, bx, by, 8);
      bg.addColorStop(0, "#f4e2ae"); bg.addColorStop(1, "#7a5c26");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(bx, by, 6.6, 0, 7); ctx.fill();
      ctx.strokeStyle = "#3a2a0c"; ctx.lineWidth = 1.2; ctx.stroke();
    }
  }
  ctx.textAlign = "left";
  if (!S.locks.cabinet && S.panel !== "keypad") {
    const pulse = 0.5 + 0.5 * Math.sin(t / 380);
    ctx.strokeStyle = `rgba(255,220,140,${0.35 + 0.45 * pulse})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(x - 5, y - 5, w + 10, h + 10, 11); ctx.stroke();
  }
}
