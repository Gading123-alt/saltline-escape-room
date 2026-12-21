// The drowned floor writing, painted under the water so the flood
// itself reveals it. Dry it is a faint chalk ghost; waist-deep it burns
// pale green through the surface: THE DOOR REMEMBERS LOW · HIGH · MID.

import { S } from "../state.js";
import { inscriptionGlowStrength, inscriptionIsReadable } from "../puzzles/inscription.js";

export function paintSubmergedInscription(ctx, t) {
  const cx = 635, y = 578;
  const glow = inscriptionGlowStrength(t);
  ctx.save();
  ctx.textAlign = "center";
  if (inscriptionIsReadable()) {
    const halo = ctx.createRadialGradient(cx, y - 8, 10, cx, y - 8, 240);
    halo.addColorStop(0, `rgba(120,255,205,${0.20 * glow})`);
    halo.addColorStop(1, "rgba(120,255,205,0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.ellipse(cx, y - 8, 240, 52, 0, 0, 7); ctx.fill();
    ctx.shadowColor = "rgba(110,255,200,0.95)";
    ctx.shadowBlur = 18 * glow;
  }
  ctx.font = "800 25px Georgia, serif";
  ctx.fillStyle = inscriptionIsReadable()
    ? `rgba(196,255,226,${0.92 * glow})`
    : "rgba(220,226,205,0.34)";
  ctx.fillText("THE DOOR REMEMBERS", cx, y - 14);
  ctx.font = "800 31px Georgia, serif";
  ctx.fillStyle = inscriptionIsReadable()
    ? `rgba(230,255,240,${0.98 * glow})`
    : "rgba(220,226,205,0.30)";
  ctx.fillText("LOW  ·  HIGH  ·  MID", cx, y + 22);
  ctx.shadowBlur = 0;
  // Chalk arrows between the words once readable.
  if (inscriptionIsReadable()) {
    ctx.strokeStyle = `rgba(170,255,220,${0.8 * glow})`;
    ctx.lineWidth = 3;
    for (const ax of [cx - 88, cx + 72]) {
      ctx.beginPath();
      ctx.moveTo(ax, y + 12); ctx.lineTo(ax + 26, y + 12);
      ctx.lineTo(ax + 18, y + 5);
      ctx.moveTo(ax + 26, y + 12); ctx.lineTo(ax + 18, y + 19);
      ctx.stroke();
    }
  }
  ctx.textAlign = "left";
  ctx.restore();
  void S;
}
