// Close-up panels: keypad, dials, chart, ledger, portrait. Big brass
// controls that answer with weight. Buttons register themselves each
// frame so input.js can hit-test exactly what was drawn.

import { S, CHART_VALUES } from "../state.js";
import { DIAL_NAMES } from "../puzzles/dials.js";
import { keypadDisplayText } from "../puzzles/keypad.js";
import { roundRect } from "../feel/ripples.js";
import { wrapMessage } from "./inventory-bar.js";

export let panelButtons = [];

function registerButton(id, x, y, w, h, data) {
  panelButtons.push({ id, x, y, w, h, data });
}

export function panelButtonAt(x, y) {
  for (let i = panelButtons.length - 1; i >= 0; i--) {
    const b = panelButtons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
  }
  return null;
}

export function paintActivePanel(ctx, t) {
  panelButtons = [];
  if (!S.panel) return;
  ctx.fillStyle = "rgba(4,10,13,0.55)";
  ctx.fillRect(0, 0, 1280, 638);
  if (S.panel === "keypad") paintKeypadPanel(ctx, t);
  else if (S.panel === "dials") paintDialPanel(ctx, t);
  else if (S.panel === "chart") paintChartPanel(ctx);
  else if (S.panel === "ledger") paintLedgerPanel(ctx);
  else if (S.panel === "portrait") paintPortraitPanel(ctx);
}

function panelShell(ctx, x, y, w, h, title) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, "#2a3a3c");
  g.addColorStop(1, "#141f22");
  ctx.fillStyle = g;
  ctx.strokeStyle = "#c9a45c";
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(201,164,92,0.4)";
  ctx.lineWidth = 1.4;
  roundRect(ctx, x + 9, y + 9, w - 18, h - 18, 13);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = "800 25px Georgia, serif";
  ctx.fillStyle = "#f6ead0";
  ctx.fillText(title, x + w / 2, y + 44);
  ctx.textAlign = "left";
  // Close button.
  ctx.fillStyle = "#7e2f26";
  ctx.beginPath(); ctx.arc(x + w - 30, y + 30, 17, 0, 7); ctx.fill();
  ctx.strokeStyle = "#f2d8c8"; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w - 37, y + 23); ctx.lineTo(x + w - 23, y + 37);
  ctx.moveTo(x + w - 23, y + 23); ctx.lineTo(x + w - 37, y + 37);
  ctx.stroke();
  registerButton("close", x + w - 50, y + 10, 40, 40);
}

function paintKeypadPanel(ctx, t) {
  const x = 838, y = 96, w = 356, h = 500;
  panelShell(ctx, x, y, w, h, "LOCK 1 · KEYPAD");
  ctx.font = "italic 600 16px Georgia, serif";
  ctx.fillStyle = "#cfe8d8";
  ctx.textAlign = "center";
  ctx.fillText("three digits — the tide chart knows them", x + w / 2, y + 74);
  // Display.
  ctx.fillStyle = "#0d2126";
  ctx.strokeStyle = "#8fe8dc"; ctx.lineWidth = 2.4;
  roundRect(ctx, x + 58, y + 92, w - 116, 64, 12);
  ctx.fill(); ctx.stroke();
  ctx.font = "800 44px monospace";
  ctx.fillStyle = "#9df2e4";
  ctx.fillText(keypadDisplayText(), x + w / 2, y + 138);
  ctx.textAlign = "left";
  // Digit keys 1-9, then clear / 0 / back.
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  keys.forEach((d, i) => {
    const kx = x + 52 + (i % 3) * 88;
    const ky = y + 178 + Math.floor(i / 3) * 82;
    paintBrassKey(ctx, kx, ky, 72, 66, String(d), t);
    registerButton("digit", kx, ky, 72, 66, d);
  });
  paintBrassKey(ctx, x + 52, y + 424, 72, 56, "C", t);
  registerButton("clear", x + 52, y + 424, 72, 56);
  paintBrassKey(ctx, x + 140, y + 424, 72, 56, "0", t);
  registerButton("digit", x + 140, y + 424, 72, 56, 0);
  paintBrassKey(ctx, x + 228, y + 424, 72, 56, "⌫", t);
  registerButton("back", x + 228, y + 424, 72, 56);
}

function paintBrassKey(ctx, x, y, w, h, text, t) {
  const hover = S.mouse.x >= x && S.mouse.x <= x + w && S.mouse.y >= y && S.mouse.y <= y + h;
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, hover ? "#f0d48e" : "#c9a45c");
  g.addColorStop(0.55, hover ? "#c9a45c" : "#8a6a30");
  g.addColorStop(1, "#5e451c");
  ctx.fillStyle = g;
  ctx.strokeStyle = "#33270f";
  ctx.lineWidth = 2.6;
  roundRect(ctx, x, y + (hover ? 2 : 0), w, h, 13);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,244,210,0.55)";
  ctx.fillRect(x + 8, y + 6, w - 16, 4);
  ctx.font = "800 34px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#2c2010";
  ctx.fillText(text, x + w / 2, y + h / 2 + 13);
  ctx.textAlign = "left";
  void t;
}

function paintDialPanel(ctx, t) {
  const x = 196, y = 104, w = 560, h = 452;
  panelShell(ctx, x, y, w, h, "LOCK 3 · THE TIDE DIALS");
  ctx.font = "italic 600 16.5px Georgia, serif";
  ctx.fillStyle = "#cfe8d8";
  ctx.textAlign = "center";
  ctx.fillText(S.inscriptionSeen
    ? "the floor said LOW · HIGH · MID — the chart said the numbers"
    : "numbers from the chart… but in what order?", x + w / 2, y + 76);
  ctx.textAlign = "left";
  for (let i = 0; i < 3; i++) {
    const cx = x + 118 + i * 164;
    const cy = y + 218;
    paintBigDial(ctx, cx, cy, i, t);
    // Minus / plus keys.
    paintBrassKey(ctx, cx - 66, cy + 92, 56, 52, "−", t);
    registerButton("dialDown", cx - 66, cy + 92, 56, 52, i);
    paintBrassKey(ctx, cx + 10, cy + 92, 56, 52, "+", t);
    registerButton("dialUp", cx + 10, cy + 92, 56, 52, i);
  }
  // The lever.
  const lx = x + 84, ly = y + 380, lw = w - 168, lh = 54;
  const g = ctx.createLinearGradient(lx, ly, lx, ly + lh);
  g.addColorStop(0, "#2e7e6e"); g.addColorStop(1, "#174a40");
  ctx.fillStyle = g;
  ctx.strokeStyle = "#9df2d8"; ctx.lineWidth = 2.6;
  roundRect(ctx, lx, ly, lw, lh, 14);
  ctx.fill(); ctx.stroke();
  ctx.font = "800 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#eafff6";
  ctx.fillText("PULL THE LEVER  ·  " + S.dialValues.join(" - "), x + w / 2, ly + 36);
  ctx.textAlign = "left";
  registerButton("lever", lx, ly, lw, lh);
}

function paintBigDial(ctx, cx, cy, index, t) {
  const lit = S.level >= 3;
  ctx.font = "800 19px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#f2e3b8";
  ctx.fillText(DIAL_NAMES[index] + " WATER", cx, cy - 96);
  const g = ctx.createRadialGradient(cx - 18, cy - 20, 8, cx, cy, 80);
  g.addColorStop(0, lit ? "#ffe6a8" : "#d9b26a");
  g.addColorStop(0.65, "#8a6a30");
  g.addColorStop(1, "#453312");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, 78, 0, 7); ctx.fill();
  ctx.strokeStyle = "#2c1f08"; ctx.lineWidth = 4; ctx.stroke();
  for (let n = 0; n < 10; n++) {
    const a = (n / 10) * Math.PI * 2 - Math.PI / 2;
    const nx = cx + Math.cos(a) * 60, ny = cy + Math.sin(a) * 60;
    ctx.font = "800 19px Georgia, serif";
    ctx.fillStyle = n === S.dialValues[index] ? "#7e2f26" : "rgba(44,31,8,0.85)";
    ctx.fillText(String(n), nx, ny + 7);
    ctx.strokeStyle = "rgba(44,31,8,0.7)"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70);
    ctx.lineTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76);
    ctx.stroke();
  }
  const va = (S.dialValues[index] / 10) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = "#7e2f26";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(va) * 52, cy + Math.sin(va) * 52);
  ctx.stroke();
  ctx.fillStyle = "#2c1f08";
  ctx.beginPath(); ctx.arc(cx, cy, 11, 0, 7); ctx.fill();
  ctx.font = "800 30px Georgia, serif";
  ctx.fillStyle = "#fff2cf";
  ctx.fillText(String(S.dialValues[index]), cx, cy + 88);
  ctx.textAlign = "left";
  void t;
}

function paintChartPanel(ctx) {
  const x = 356, y = 92, w = 568, h = 470;
  panelShell(ctx, x, y, w, h, "THE TIDE CHART, CLOSE");
  const paper = ctx.createLinearGradient(x, y, x, y + h);
  paper.addColorStop(0, "#e9dcba"); paper.addColorStop(1, "#c3a878");
  ctx.fillStyle = paper;
  roundRect(ctx, x + 34, y + 70, w - 68, h - 116, 8);
  ctx.fill();
  ctx.strokeStyle = "#7a5c2e"; ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#3d2a10";
  ctx.font = "800 30px Georgia, serif";
  ctx.fillText("BELL AT LOW WATER", x + w / 2, y + 128);
  ctx.font = "italic 600 18px Georgia, serif";
  ctx.fillStyle = "#5e451e";
  ctx.fillText("count the tolls, keeper, and the room will open", x + w / 2, y + 158);
  const rows = [["LOW", CHART_VALUES.LOW, "#1d5f6e"], ["MID", CHART_VALUES.MID, "#7a5c1e"], ["HIGH", CHART_VALUES.HIGH, "#7e2f26"]];
  rows.forEach(([name, digit, colour], i) => {
    const ry = y + 216 + i * 72;
    ctx.font = "800 34px Georgia, serif";
    ctx.fillStyle = "#3d2a10";
    ctx.textAlign = "left";
    ctx.fillText(name, x + 150, ry);
    ctx.beginPath(); ctx.arc(x + 392, ry - 12, 27, 0, 7);
    ctx.fillStyle = colour; ctx.fill();
    ctx.strokeStyle = "#3d2a10"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.textAlign = "center";
    ctx.font = "800 36px Georgia, serif";
    ctx.fillStyle = "#fdf6dd";
    ctx.fillText(String(digit), x + 392, ry);
  });
  ctx.textAlign = "center";
  ctx.font = "italic 600 16.5px Georgia, serif";
  ctx.fillStyle = "#5e451e";
  ctx.fillText("— E. Vane, who flooded this room on purpose —", x + w / 2, y + h - 66);
  ctx.textAlign = "left";
}

function paintLedgerPanel(ctx) {
  const x = 104, y = 70, w = 724, h = 540;
  panelShell(ctx, x, y, w, h, "THE ROOM REMEMBERS — " + S.deeds.length + " DEEDS");
  ctx.fillStyle = "#18241f";
  roundRect(ctx, x + 28, y + 66, w - 56, h - 104, 10);
  ctx.fill();
  ctx.strokeStyle = "rgba(242,240,220,0.4)"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.font = "600 18.5px Georgia, serif";
  if (S.deeds.length === 0) {
    ctx.fillStyle = "rgba(245,246,228,0.85)";
    ctx.textAlign = "center";
    ctx.fillText("Nothing chalked yet. Open something. Flood something.", x + w / 2, y + 150);
    ctx.textAlign = "left";
    return;
  }
  const shown = S.deeds.slice(-11);
  shown.forEach((deed, i) => {
    const dy = y + 106 + i * 36;
    ctx.fillStyle = "#9fe0d8";
    ctx.font = "800 16px monospace";
    ctx.fillText(String(Math.floor(deed.at / 60)).padStart(2, "0") + ":" + String(deed.at % 60).padStart(2, "0"), x + 52, dy);
    ctx.fillStyle = i === shown.length - 1 ? "#ffffff" : "rgba(245,246,228,0.9)";
    ctx.font = "600 18.5px Georgia, serif";
    const text = deed.text.length > 60 ? deed.text.slice(0, 59) + "…" : deed.text;
    ctx.fillText(text, x + 128, dy);
  });
  if (S.deeds.length > shown.length) {
    ctx.font = "italic 600 15px Georgia, serif";
    ctx.fillStyle = "rgba(207,232,216,0.8)";
    ctx.fillText("…and " + (S.deeds.length - shown.length) + " earlier deeds, still chalked.", x + 52, y + h - 52);
  }
}

function paintPortraitPanel(ctx) {
  const x = 386, y = 110, w = 508, h = 420;
  panelShell(ctx, x, y, w, h, "E. VANE, KEEPER OF TIDES");
  ctx.font = "600 19px Georgia, serif";
  ctx.fillStyle = "#eef4e4";
  const lines = [
    "Keeper of this vault from 1911 to 1962,",
    "when he flooded it chest-deep and walked out",
    "at dawn, whistling, with wet boots.",
    "",
    "His rule, chalked inside the cabinet door:",
    "“Never fight the flood. Every lock you open",
    "lets the sea in — so open them in the order",
    "that floats what you need.”",
    "",
    "His eyes follow you. Keepers do that.",
  ];
  lines.forEach((line, i) => {
    ctx.fillText(line, x + 52, y + 112 + i * 31);
  });
  void wrapMessage;
}
