// Every clickable thing in the vault. Rectangles are in canvas pixels.
// The crate and lantern rectangles move with the water — see liveRect().

import { S } from "./state.js";

export const HOTSPOTS = [
  { id: "chart",     name: "Tide chart",        x: 468, y: 118, w: 252, h: 196 },
  { id: "cabinet",   name: "Cabinet + keypad",  x: 58,  y: 196, w: 196, h: 300 },
  { id: "sluice",    name: "Sluice wheel",      x: 276, y: 330, w: 128, h: 128 },
  { id: "crate",     name: "Floating crate",    x: 398, y: 470, w: 132, h: 92, floats: true },
  { id: "shelf",     name: "High shelf",        x: 300, y: 196, w: 168, h: 66 },
  { id: "portrait",  name: "Keeper's portrait", x: 752, y: 96,  w: 128, h: 168 },
  { id: "ledger",    name: "Chalk ledger",      x: 902, y: 104, w: 150, h: 210 },
  { id: "porthole",  name: "Porthole",          x: 1086, y: 92, w: 118, h: 118 },
  { id: "door",      name: "Tide door",         x: 1028, y: 238, w: 206, h: 392 },
  { id: "chain",     name: "Door chain + padlock", x: 1006, y: 330, w: 150, h: 96 },
  { id: "dials",     name: "Three tide dials",  x: 1052, y: 252, w: 162, h: 74 },
  { id: "bell",      name: "Tide bell",         x: 742, y: 292, w: 84,  h: 104 },
  { id: "bottle",    name: "Message bottle",    x: 586, y: 520, w: 74,  h: 84, floats: true },
  { id: "rope",      name: "Rope + bucket",     x: 842, y: 330, w: 76,  h: 190 },
  { id: "drain",     name: "Floor drain",       x: 560, y: 584, w: 120, h: 40 },
  { id: "candle",    name: "Candle niche",      x: 528, y: 344, w: 62,  h: 96 },
  { id: "barrel",    name: "Salt barrel",       x: 130, y: 470, w: 104, h: 140 },
  { id: "inscription", name: "Drowned floor writing", x: 470, y: 540, w: 330, h: 62 },
  { id: "crankItem", name: "Crank handle",      x: 96,  y: 300, w: 110, h: 120 },
  { id: "lantern",   name: "Storm lantern",     x: 884, y: 452, w: 84,  h: 110, floats: true },
];

export function crateFloatY() {
  // The crate rides the surface: ankle water strands it low, waist water
  // lifts it level with the high shelf where the iron key waits.
  const lift = [0, 34, 150, 196, 0][S.level] || 0;
  return 470 - lift;
}

export function lanternFloatY() {
  if (!S.lanternLit) return 452;
  const lift = [0, 0, 40, 128, 0][S.level] || 0;
  return 452 - lift;
}

export function liveRect(h) {
  if (h.id === "crate") return { ...h, y: crateFloatY() };
  if (h.id === "lantern") return { ...h, y: lanternFloatY() };
  if (h.id === "bottle") return { ...h, y: Math.min(520, S.waterY - 46) };
  return h;
}

export function hotspotAt(x, y) {
  // Small, specific things win over the big door behind them.
  const order = ["dials", "chain", "crankItem", "crate", "lantern", "keypad",
    "cabinet", "sluice", "chart", "portrait", "ledger", "porthole", "bell",
    "bottle", "rope", "candle", "shelf", "barrel", "inscription", "drain", "door"];
  for (const id of order) {
    const h = HOTSPOTS.find((q) => q.id === id);
    if (!h) continue;
    if (id === "crankItem" && !(S.locks.cabinet && !S.crankTaken)) continue;
    if (id === "lantern" && !S.crateLooted) continue;
    const r = liveRect(h);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return h;
  }
  return null;
}

export function focusableHotspots() {
  return HOTSPOTS.filter((h) => {
    if (h.id === "crankItem") return S.locks.cabinet && !S.crankTaken;
    if (h.id === "lantern") return S.crateLooted;
    return true;
  });
}

export function hotspotName(id) {
  const h = HOTSPOTS.find((q) => q.id === id);
  return h ? h.name : id;
}
