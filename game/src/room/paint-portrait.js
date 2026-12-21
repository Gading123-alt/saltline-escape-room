// E. Vane, keeper of tides, 1911. His painted eyes follow your cursor
// and his expression changes with the flood — the room's witness. The
// champions' worlds remembered; here the keeper watches it happen.

import { S } from "../state.js";

const MOOD_BROWS = {
  watching: 0, surprised: -7, alarmed: -11, proud: 3,
};
const MOOD_MOUTHS = {
  watching: "flat", surprised: "o", alarmed: "open", proud: "smile",
};

export function paintKeeperPortrait(ctx, t) {
  const x = 752, y = 96, w = 128, h = 168;
  // Gilt frame.
  const frame = ctx.createLinearGradient(x, y, x + w, y + h);
  frame.addColorStop(0, "#a87f42"); frame.addColorStop(0.5, "#6e5222"); frame.addColorStop(1, "#c9a45c");
  ctx.fillStyle = frame;
  ctx.beginPath(); ctx.roundRect(x - 9, y - 9, w + 18, h + 26, 8); ctx.fill();
  ctx.strokeStyle = "#2c2010"; ctx.lineWidth = 3; ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.clip();
  paintPortraitBackground(ctx, x, y, w, h);
  paintKeeperFigure(ctx, x, y, w, h, t);
  // Varnish sheen + age cracks.
  const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
  sheen.addColorStop(0, "rgba(255,244,210,0.16)");
  sheen.addColorStop(0.4, "rgba(255,244,210,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.font = "800 11.5px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#2c2010";
  ctx.fillText("E. VANE · KEEPER · 1911", x + w / 2, y + h + 13);
  ctx.textAlign = "left";
}

function paintPortraitBackground(ctx, x, y, w, h) {
  const g = ctx.createRadialGradient(x + w / 2, y + 66, 10, x + w / 2, y + 84, 130);
  g.addColorStop(0, "#4a5a54");
  g.addColorStop(0.6, "#2c3a38");
  g.addColorStop(1, "#16201e");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // A painted harbour behind him: mast, sail, wave line.
  ctx.strokeStyle = "rgba(220,230,210,0.4)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x + 20, y + 26); ctx.lineTo(x + 20, y + 108); ctx.stroke();
  ctx.fillStyle = "rgba(232,224,196,0.5)";
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 30); ctx.lineTo(x + 46, y + 84); ctx.lineTo(x + 22, y + 84);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(150,220,215,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let px = 0; px <= w; px += 6) {
    const py = y + h - 26 + Math.sin(px / 15) * 4;
    if (px === 0) ctx.moveTo(x + px, py); else ctx.lineTo(x + px, py);
  }
  ctx.stroke();
}

function paintKeeperFigure(ctx, x, y, w, h, t) {
  const cx = x + w / 2;
  // Oilskin coat.
  const coat = ctx.createLinearGradient(cx - 46, 0, cx + 46, 0);
  coat.addColorStop(0, "#3d3420"); coat.addColorStop(0.5, "#6b5a30"); coat.addColorStop(1, "#332a18");
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(cx - 48, y + h);
  ctx.quadraticCurveTo(cx - 44, y + 108, cx - 22, y + 100);
  ctx.lineTo(cx + 22, y + 100);
  ctx.quadraticCurveTo(cx + 44, y + 108, cx + 48, y + h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(20,16,8,0.7)"; ctx.lineWidth = 2.4; ctx.stroke();
  // Buttons + scarf.
  ctx.fillStyle = "#c9a45c";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(cx, y + 118 + i * 18, 3.4, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#7e2f26";
  ctx.beginPath();
  ctx.moveTo(cx - 18, y + 96); ctx.lineTo(cx + 18, y + 96); ctx.lineTo(cx, y + 124);
  ctx.closePath(); ctx.fill();
  // Head.
  const skin = ctx.createRadialGradient(cx - 8, y + 52, 6, cx, y + 62, 42);
  skin.addColorStop(0, "#e8c39a"); skin.addColorStop(0.7, "#c99a6e"); skin.addColorStop(1, "#a87a52");
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.ellipse(cx, y + 62, 27, 33, 0, 0, 7); ctx.fill();
  // Sou'wester hat.
  ctx.fillStyle = "#54401e";
  ctx.beginPath(); ctx.ellipse(cx, y + 36, 42, 11, 0, 0, 7); ctx.fill();
  const hat = ctx.createLinearGradient(cx - 26, 0, cx + 26, 0);
  hat.addColorStop(0, "#6b5228"); hat.addColorStop(0.5, "#8a6c38"); hat.addColorStop(1, "#4c3a1a");
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.moveTo(cx - 26, y + 38);
  ctx.quadraticCurveTo(cx - 24, y + 6, cx, y + 4);
  ctx.quadraticCurveTo(cx + 24, y + 6, cx + 26, y + 38);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#33270f";
  ctx.fillRect(cx - 26, y + 30, 52, 8);
  // Beard.
  ctx.fillStyle = "#d8d2c4";
  ctx.beginPath();
  ctx.moveTo(cx - 24, y + 70);
  ctx.quadraticCurveTo(cx - 20, y + 104, cx, y + 108);
  ctx.quadraticCurveTo(cx + 20, y + 104, cx + 24, y + 70);
  ctx.quadraticCurveTo(cx + 12, y + 84, cx, y + 84);
  ctx.quadraticCurveTo(cx - 12, y + 84, cx - 24, y + 70);
  ctx.fill();
  ctx.strokeStyle = "rgba(120,112,96,0.6)"; ctx.lineWidth = 1.2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 6, y + 86);
    ctx.quadraticCurveTo(cx + i * 7, y + 98, cx + i * 5, y + 106);
    ctx.stroke();
  }
  paintKeeperFace(ctx, cx, y, t);
}

function paintKeeperFace(ctx, cx, y, t) {
  // Eyes track the cursor.
  const lookX = Math.max(-3.4, Math.min(3.4, (S.mouse.x - cx) / 130));
  const lookY = Math.max(-2.4, Math.min(2.6, (S.mouse.y - (y + 60)) / 150));
  const browLift = MOOD_BROWS[S.portraitMood] || 0;
  for (const side of [-1, 1]) {
    const ex = cx + side * 12, ey = y + 60;
    ctx.fillStyle = "#f4ecd8";
    ctx.beginPath(); ctx.ellipse(ex, ey, 6.4, 4.6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#2c2114";
    ctx.beginPath(); ctx.arc(ex + lookX, ey + lookY, 2.7, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(ex + lookX + 1, ey + lookY - 1, 0.9, 0, 7); ctx.fill();
    ctx.strokeStyle = "#8a8578";
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ex - 8, ey - 10 + browLift + (side < 0 ? 1 : -1) * (S.portraitMood === "alarmed" ? 2 : 0));
    ctx.lineTo(ex + 8, ey - 11 + browLift);
    ctx.stroke();
  }
  // Nose.
  ctx.strokeStyle = "rgba(140,96,60,0.8)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, y + 62);
  ctx.quadraticCurveTo(cx + 4, y + 72, cx, y + 76);
  ctx.stroke();
  // Mouth by mood, half-hidden in the beard.
  const mouth = MOOD_MOUTHS[S.portraitMood] || "flat";
  ctx.strokeStyle = "#6e3a2c";
  ctx.fillStyle = "#5e2c20";
  ctx.lineWidth = 2.6;
  if (mouth === "o") {
    ctx.beginPath(); ctx.ellipse(cx, y + 84, 4.6, 6, 0, 0, 7); ctx.fill();
  } else if (mouth === "open") {
    ctx.beginPath(); ctx.ellipse(cx, y + 85, 7, 5, 0, 0, 7); ctx.fill();
  } else if (mouth === "smile") {
    ctx.beginPath(); ctx.arc(cx, y + 78, 9, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(cx - 7, y + 84); ctx.lineTo(cx + 7, y + 84); ctx.stroke();
  }
  // Rosy salt-burned cheeks.
  ctx.fillStyle = "rgba(190,110,80,0.35)";
  ctx.beginPath(); ctx.ellipse(cx - 17, y + 72, 7, 4.6, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 17, y + 72, 7, 4.6, 0, 0, 7); ctx.fill();
  void t;
}

export const PORTRAIT_LINES = {
  watching: "E. Vane watches. His eyes follow you — keepers do that.",
  surprised: "The keeper's painted eyebrows have risen. He approves of flooding, apparently.",
  alarmed: "E. Vane looks alarmed. Chest-deep does that to a portrait.",
  proud: "The keeper is smiling in his frame. Dawn suits him.",
};
