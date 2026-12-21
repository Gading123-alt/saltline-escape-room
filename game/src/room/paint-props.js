// The supporting cast: porthole, tide bell, message bottle, rope and
// bucket, candle niche, salt barrel, floor drain. Each answers a click
// and several chalk a deed — no dead corners in the room.

import { S, seededRandom } from "../state.js";

export function paintPorthole(ctx, t) {
  const cx = 1145, cy = 151, r = 56;
  const ring = ctx.createRadialGradient(cx - 14, cy - 16, 8, cx, cy, r + 14);
  ring.addColorStop(0, "#c9a45c"); ring.addColorStop(0.7, "#7a5c26"); ring.addColorStop(1, "#453312");
  ctx.fillStyle = ring;
  ctx.beginPath(); ctx.arc(cx, cy, r + 13, 0, 7); ctx.fill();
  ctx.strokeStyle = "#2c2010"; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.fillStyle = "#33270f";
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), 4.4, 0, 7); ctx.fill();
    ctx.fillStyle = "#e8d9ae";
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (r + 6) - 1.4, cy + Math.sin(a) * (r + 6) - 1.4, 1.6, 0, 7); ctx.fill();
  }
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  if (S.escaped) {
    const sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
    sky.addColorStop(0, "#ffe9b8"); sky.addColorStop(0.6, "#ffc98a"); sky.addColorStop(1, "#5fa8b4");
    ctx.fillStyle = sky;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.fillStyle = "#fffbe8";
    ctx.beginPath(); ctx.arc(cx + 16, cy - 8, 17, 0, 7); ctx.fill();
  } else {
    const sea = ctx.createLinearGradient(0, cy - r, 0, cy + r);
    sea.addColorStop(0, "#0d2233");
    sea.addColorStop(0.55, "#14384a");
    sea.addColorStop(1, "#1d5f6e");
    ctx.fillStyle = sea;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    // Moon + harbour lights.
    ctx.fillStyle = "#f2ecd4";
    ctx.beginPath(); ctx.arc(cx - 24, cy - 28, 11, 0, 7); ctx.fill();
    ctx.fillStyle = "#14384a";
    ctx.beginPath(); ctx.arc(cx - 19, cy - 31, 9.6, 0, 7); ctx.fill();
    const rnd = seededRandom(88);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = `rgba(255,214,140,${0.5 + rnd() * 0.5})`;
      ctx.beginPath();
      ctx.arc(cx - r + 8 + rnd() * (r * 2 - 16), cy + 6 + rnd() * 34, 1.6, 0, 7);
      ctx.fill();
    }
    // Wave crests slapping the glass, higher as the room floods.
    ctx.strokeStyle = "rgba(190,240,235,0.75)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const wy = cy + 30 - S.level * 13 - i * 15 + Math.sin(t / 480 + i * 2) * 4;
      ctx.beginPath();
      for (let px = -r; px <= r; px += 6) {
        const py = wy + Math.sin(px / 13 + t / 380 + i) * 3.4;
        if (px === -r) ctx.moveTo(cx + px, py); else ctx.lineTo(cx + px, py);
      }
      ctx.stroke();
    }
  }
  // Glass sheen.
  ctx.fillStyle = "rgba(220,245,245,0.13)";
  ctx.beginPath(); ctx.ellipse(cx - 20, cy - 24, 26, 13, -0.7, 0, 7); ctx.fill();
  ctx.restore();
  ctx.font = "700 12.5px Georgia, serif";
  ctx.fillStyle = "rgba(240,230,200,0.8)";
  ctx.textAlign = "center";
  ctx.fillText("HARBOUR", cx, cy + r + 32);
  ctx.textAlign = "left";
}

export function paintTideBell(ctx, t) {
  const cx = 784, topY = 292;
  const swing = Math.sin(t / 300) * (0.03 + S.bellSwing * 0.3);
  ctx.strokeStyle = "#2c2010";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx - 40, topY); ctx.lineTo(cx + 40, topY); ctx.stroke();
  ctx.save();
  ctx.translate(cx, topY + 4);
  ctx.rotate(swing);
  ctx.strokeStyle = "#6e5a38";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 18); ctx.stroke();
  const bell = ctx.createLinearGradient(-36, 0, 36, 0);
  bell.addColorStop(0, "#6e5222");
  bell.addColorStop(0.38, "#e0bc72");
  bell.addColorStop(0.62, "#a87f42");
  bell.addColorStop(1, "#54401e");
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.moveTo(-13, 18);
  ctx.quadraticCurveTo(-30, 34, -34, 74);
  ctx.quadraticCurveTo(-38, 88, -30, 90);
  ctx.lineTo(30, 90);
  ctx.quadraticCurveTo(38, 88, 34, 74);
  ctx.quadraticCurveTo(30, 34, 13, 18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#33270f"; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.strokeStyle = "rgba(60,44,16,0.75)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-31, 76); ctx.quadraticCurveTo(0, 84, 31, 76); ctx.stroke();
  ctx.font = "800 13px Georgia, serif";
  ctx.fillStyle = "#453312";
  ctx.textAlign = "center";
  ctx.fillText("TIDE", 0, 56);
  ctx.fillText("BELL", 0, 72);
  ctx.textAlign = "left";
  ctx.fillStyle = "#33270f";
  ctx.beginPath(); ctx.arc(Math.sin(t / 300) * 8 * (0.4 + S.bellSwing), 98, 7, 0, 7); ctx.fill();
  ctx.restore();
  // Pull rope.
  ctx.strokeStyle = "#a88a58";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(cx + 30, topY + 60);
  ctx.quadraticCurveTo(cx + 38, topY + 104, cx + 32, topY + 138);
  ctx.stroke();
}

export function paintMessageBottle(ctx, t) {
  const bob = Math.sin(t / 640 + 2) * 3.6;
  const x = 618;
  const y = Math.min(552, S.waterY - 14) + bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5 + Math.sin(t / 800) * 0.08);
  const glass = ctx.createLinearGradient(-13, 0, 13, 0);
  glass.addColorStop(0, "rgba(46,110,84,0.92)");
  glass.addColorStop(0.45, "rgba(140,220,180,0.75)");
  glass.addColorStop(1, "rgba(30,84,62,0.95)");
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.roundRect(-13, -34, 26, 62, 9);
  ctx.fill();
  ctx.fillRect(-6, -52, 12, 20);
  ctx.fillStyle = "#a87f42";
  ctx.fillRect(-7, -58, 14, 9);
  ctx.strokeStyle = "rgba(16,44,32,0.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-13, -34, 26, 62, 9); ctx.stroke();
  // The dry note inside.
  ctx.fillStyle = "#e9dcba";
  ctx.save();
  ctx.rotate(0.24);
  ctx.fillRect(-6, -22, 12, 38);
  ctx.strokeStyle = "rgba(94,69,30,0.8)"; ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-4, -15 + i * 7); ctx.lineTo(4, -15 + i * 7); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "rgba(240,255,248,0.5)";
  ctx.fillRect(-10, -30, 4, 52);
  ctx.restore();
}

export function paintRopeAndBucket(ctx, t) {
  const x = 878;
  const sway = Math.sin(t / 1100) * 5;
  ctx.strokeStyle = "#8a6f42";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, 300);
  ctx.quadraticCurveTo(x + sway, 410, x + sway * 1.6, 496);
  ctx.stroke();
  ctx.strokeStyle = "rgba(60,44,20,0.6)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const y = 312 + i * 16;
    const rx = x + sway * (i / 12);
    ctx.beginPath(); ctx.moveTo(rx - 4, y); ctx.lineTo(rx + 4, y + 8); ctx.stroke();
  }
  const bx = x + sway * 1.6, by = 496;
  const bucket = ctx.createLinearGradient(bx - 26, 0, bx + 26, 0);
  bucket.addColorStop(0, "#4c3a22"); bucket.addColorStop(0.5, "#7a5c34"); bucket.addColorStop(1, "#3d2c14");
  ctx.fillStyle = bucket;
  ctx.beginPath();
  ctx.moveTo(bx - 27, by); ctx.lineTo(bx + 27, by); ctx.lineTo(bx + 20, by + 44); ctx.lineTo(bx - 20, by + 44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#241809"; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = "#2c343a"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(bx - 25, by + 12); ctx.lineTo(bx + 25, by + 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx - 22, by + 34); ctx.lineTo(bx + 22, by + 34); ctx.stroke();
  ctx.strokeStyle = "#59636c"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(bx, by, 24, Math.PI, 0); ctx.stroke();
  // An eel tail, briefly, if you look.
  if (Math.sin(t / 2400) > 0.72) {
    ctx.strokeStyle = "#3f6e52";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx + 6, by + 2);
    ctx.quadraticCurveTo(bx + 18, by - 16, bx + 8, by - 28);
    ctx.stroke();
  }
}

export function paintCandleNiche(ctx, t) {
  const x = 559, y = 392;
  ctx.fillStyle = "#141d1b";
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 48);
  ctx.lineTo(x - 30, y - 18);
  ctx.quadraticCurveTo(x, y - 52, x + 30, y - 18);
  ctx.lineTo(x + 30, y + 48);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(200,215,195,0.3)"; ctx.lineWidth = 2; ctx.stroke();
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 92);
  glow.addColorStop(0, `rgba(255,196,96,${0.34 + 0.07 * Math.sin(t / 170)})`);
  glow.addColorStop(1, "rgba(255,196,96,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y, 92, 0, 7); ctx.fill();
  const wax = ctx.createLinearGradient(x - 11, 0, x + 11, 0);
  wax.addColorStop(0, "#cbb98e");
  wax.addColorStop(0.5, "#f2e6c4");
  wax.addColorStop(1, "#b39d6e");
  ctx.fillStyle = wax;
  ctx.beginPath(); ctx.roundRect(x - 11, y - 6, 22, 52, 5); ctx.fill();
  ctx.fillStyle = "#e8d9ae";
  ctx.beginPath(); ctx.ellipse(x, y - 6, 11, 4, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "rgba(242,230,196,0.9)";
    ctx.beginPath();
    ctx.ellipse(x - 8 + i * 5.4, y + 4 + (i % 2) * 9, 2.4, 7 + i * 2, 0, 0, 7);
    ctx.fill();
  }
  const flick = Math.sin(t / 120) * 2.2 + Math.sin(t / 47) * 1.1;
  ctx.fillStyle = "#ffb84e";
  ctx.beginPath();
  ctx.moveTo(x + flick, y - 34);
  ctx.quadraticCurveTo(x + 7, y - 18, x + 3.6, y - 8);
  ctx.quadraticCurveTo(x, y - 5, x - 3.6, y - 8);
  ctx.quadraticCurveTo(x - 7, y - 18, x + flick, y - 34);
  ctx.fill();
  ctx.fillStyle = "#fff6da";
  ctx.beginPath(); ctx.ellipse(x + flick * 0.6, y - 15, 3, 7.4, 0, 0, 7); ctx.fill();
}

export function paintSaltBarrel(ctx) {
  const x = 182, y = 540;
  const body = ctx.createLinearGradient(x - 52, 0, x + 52, 0);
  body.addColorStop(0, "#3a2810"); body.addColorStop(0.5, "#6e4e26"); body.addColorStop(1, "#2c1e0c");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(x - 44, y - 66);
  ctx.quadraticCurveTo(x - 56, y, x - 44, y + 66);
  ctx.lineTo(x + 44, y + 66);
  ctx.quadraticCurveTo(x + 56, y, x + 44, y - 66);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#1c1206"; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = "rgba(30,20,8,0.55)"; ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 13, y - 64);
    ctx.quadraticCurveTo(x + i * 16, y, x + i * 13, y + 64);
    ctx.stroke();
  }
  for (const hy of [y - 44, y + 2, y + 46]) {
    ctx.strokeStyle = "#2c343a"; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x - 50, hy);
    ctx.quadraticCurveTo(x, hy + 8, x + 50, hy);
    ctx.stroke();
  }
  ctx.fillStyle = "#54401e";
  ctx.beginPath(); ctx.ellipse(x, y - 66, 44, 11, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#241809"; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.font = "800 16px Georgia, serif";
  ctx.fillStyle = "rgba(250,240,210,0.9)";
  ctx.textAlign = "center";
  ctx.fillText("SALT", x, y - 14);
  ctx.font = "700 12px Georgia, serif";
  ctx.fillText("do not knock", x, y + 26);
  ctx.textAlign = "left";
}

export function paintFloorDrain(ctx, t) {
  const x = 620, y = 606;
  ctx.fillStyle = "#10181a";
  ctx.beginPath(); ctx.ellipse(x, y, 58, 15, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#39434a"; ctx.lineWidth = 3.4; ctx.stroke();
  ctx.strokeStyle = "#59636c"; ctx.lineWidth = 4;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 12, y - 11);
    ctx.lineTo(x + i * 12, y + 11);
    ctx.stroke();
  }
  // It bubbles: the drain only lets the sea in.
  ctx.strokeStyle = "rgba(190,240,235,0.7)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    const bx = x - 40 + ((i * 29 + t / 24) % 82);
    const by = y - 4 - ((t / 30 + i * 17) % 16);
    ctx.beginPath(); ctx.arc(bx, by, 2.4 + (i % 3), 0, 7); ctx.stroke();
  }
}
