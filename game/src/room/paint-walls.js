// The vault shell: salt-stained stone courses, timber beams, a floor of
// drowned boards, tide-marks from every keeper who failed before you.
// Deterministic speckle keeps the stone identical on every load.

import { seededRandom } from "../state.js";

const speckles = [];
const cracks = [];
const stains = [];
{
  const rnd = seededRandom(20261221);
  for (let i = 0; i < 5200; i++) {
    speckles.push({ x: rnd() * 1280, y: rnd() * 640, r: 0.6 + rnd() * 2.4,
      light: rnd() > 0.52, a: 0.05 + rnd() * 0.16 });
  }
  for (let i = 0; i < 46; i++) {
    const pts = [];
    let x = rnd() * 1280, y = rnd() * 300;
    for (let j = 0; j < 7; j++) { pts.push([x, y]); x += (rnd() - 0.5) * 46; y += 18 + rnd() * 34; }
    cracks.push(pts);
  }
  for (let i = 0; i < 60; i++) {
    stains.push({ x: rnd() * 1280, y: rnd() * 560, w: 26 + rnd() * 130, h: 40 + rnd() * 190,
      green: rnd() > 0.45 });
  }
}

export function paintVaultShell(ctx, t) {
  paintBackWall(ctx);
  paintStoneCourses(ctx);
  paintSaltStains(ctx);
  paintSpeckleAndCracks(ctx);
  paintTimberBeams(ctx);
  paintOldTideMarks(ctx);
  paintFloorBoards(ctx);
  paintSideWalls(ctx, t);
}

function paintBackWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, "#2b3436");
  g.addColorStop(0.35, "#39413f");
  g.addColorStop(0.72, "#2e3a38");
  g.addColorStop(1, "#1d2926");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 640);
  const glow = ctx.createRadialGradient(594, 250, 60, 594, 250, 640);
  glow.addColorStop(0, "rgba(255,214,150,0.16)");
  glow.addColorStop(1, "rgba(255,214,150,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 640);
}

function paintStoneCourses(ctx) {
  const rnd = seededRandom(777);
  const rowH = 54;
  for (let row = 0; row < 12; row++) {
    const y = row * rowH;
    let x = row % 2 ? -70 : 0;
    while (x < 1280) {
      const w = 118 + rnd() * 92;
      const tone = 0.86 + rnd() * 0.3;
      const base = [58, 68, 64].map((c) => Math.round(c * tone));
      const g = ctx.createLinearGradient(x, y, x, y + rowH);
      g.addColorStop(0, `rgb(${base[0] + 16},${base[1] + 16},${base[2] + 13})`);
      g.addColorStop(0.8, `rgb(${base[0]},${base[1]},${base[2]})`);
      g.addColorStop(1, `rgb(${base[0] - 18},${base[1] - 18},${base[2] - 16})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 3, w - 6, rowH - 6, 7);
      ctx.fill();
      ctx.strokeStyle = "rgba(10,16,15,0.75)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(210,225,205,0.10)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 6); ctx.lineTo(x + w - 10, y + 6);
      ctx.stroke();
      x += w;
    }
  }
}

function paintSaltStains(ctx) {
  for (const s of stains) {
    const g = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.w);
    g.addColorStop(0, s.green ? "rgba(84,140,110,0.20)" : "rgba(225,232,214,0.13)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.scale(1, s.h / s.w);
    ctx.beginPath(); ctx.arc(0, 0, s.w, 0, 7); ctx.fill();
    ctx.restore();
  }
}

function paintSpeckleAndCracks(ctx) {
  for (const s of speckles) {
    ctx.fillStyle = s.light ? `rgba(228,238,220,${s.a})` : `rgba(6,12,11,${s.a + 0.05})`;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = "rgba(8,14,13,0.5)";
  ctx.lineWidth = 1.4;
  for (const pts of cracks) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
}

function paintTimberBeams(ctx) {
  for (const bx of [0, 428, 856, 1246]) {
    const g = ctx.createLinearGradient(bx, 0, bx + 34, 0);
    g.addColorStop(0, "#241708"); g.addColorStop(0.45, "#4c3418"); g.addColorStop(1, "#1d1206");
    ctx.fillStyle = g;
    ctx.fillRect(bx, 0, 34, 640);
    ctx.strokeStyle = "rgba(0,0,0,0.55)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(bx + 4 + i * 3.4, 0);
      ctx.bezierCurveTo(bx + 2 + i * 3.6, 200, bx + 7 + i * 3.2, 430, bx + 4 + i * 3.4, 640);
      ctx.stroke();
    }
    for (let y = 70; y < 640; y += 128) {
      ctx.fillStyle = "#14181c";
      ctx.beginPath(); ctx.arc(bx + 17, y, 5, 0, 7); ctx.fill();
      ctx.fillStyle = "#5b6670";
      ctx.beginPath(); ctx.arc(bx + 15.4, y - 1.6, 1.8, 0, 7); ctx.fill();
    }
  }
  const top = ctx.createLinearGradient(0, 0, 0, 46);
  top.addColorStop(0, "#170e05"); top.addColorStop(1, "#3d2a12");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, 1280, 40);
}

const OLD_TIDE_MARKS = [
  { y: 566, text: "ANKLE — E. VANE, 1911" },
  { y: 502, text: "KNEE — M. OKORO, 1934" },
  { y: 418, text: "WAIST — T. LINDQVIST, 1957" },
  { y: 326, text: "CHEST — E. VANE, AGAIN, 1962" },
];

function paintOldTideMarks(ctx) {
  ctx.font = "600 13px Georgia, serif";
  for (const m of OLD_TIDE_MARKS) {
    ctx.strokeStyle = "rgba(235,240,220,0.34)";
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.moveTo(36, m.y); ctx.lineTo(452, m.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(238,242,222,0.55)";
    ctx.fillText(m.text, 40, m.y - 7);
  }
}

function paintFloorBoards(ctx) {
  const g = ctx.createLinearGradient(0, 596, 0, 648);
  g.addColorStop(0, "#3a2a16"); g.addColorStop(1, "#191007");
  ctx.fillStyle = g;
  ctx.fillRect(0, 596, 1280, 52);
  const rnd = seededRandom(31337);
  for (let x = 0; x < 1280; x += 86) {
    ctx.strokeStyle = "rgba(0,0,0,0.65)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, 596); ctx.lineTo(x - 14, 648); ctx.stroke();
    ctx.strokeStyle = "rgba(214,170,105,0.16)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const gx = x + 12 + rnd() * 62;
      ctx.beginPath(); ctx.moveTo(gx, 598); ctx.lineTo(gx - 8, 646); ctx.stroke();
    }
  }
}

function paintSideWalls(ctx, t) {
  const left = ctx.createLinearGradient(0, 0, 90, 0);
  left.addColorStop(0, "rgba(0,0,0,0.55)"); left.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = left; ctx.fillRect(0, 0, 90, 640);
  const right = ctx.createLinearGradient(1280, 0, 1190, 0);
  right.addColorStop(0, "rgba(0,0,0,0.55)"); right.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = right; ctx.fillRect(1190, 0, 90, 640);
  // Damp sheen crawling down the corners.
  ctx.fillStyle = `rgba(140,210,200,${0.05 + 0.02 * Math.sin(t / 900)})`;
  ctx.fillRect(30, 40, 7, 560);
  ctx.fillRect(1240, 40, 7, 560);
}
