// SALTLINE — boot and render loop. One room, one frame, three locks,
// and a flood that rises permanently with every lock you open.

import { S, locksOpened, deedCount } from "./state.js";
import { attachInput } from "./input.js";
import { startAutopilot } from "./autopilot.js";
import { stageShot } from "./shot-staging.js";
import { paintVaultShell } from "./room/paint-walls.js";
import { paintTideChart } from "./room/paint-chart.js";
import { paintCabinet } from "./room/paint-cabinet.js";
import { paintSluiceWheel } from "./room/paint-sluice.js";
import { paintHighShelf, paintFloatingCrate } from "./room/paint-crate.js";
import { paintTideDoor, paintLockLabels } from "./room/paint-door.js";
import { paintKeeperPortrait } from "./room/paint-portrait.js";
import { paintChalkLedger } from "./room/paint-ledger.js";
import {
  paintPorthole, paintTideBell, paintMessageBottle, paintRopeAndBucket,
  paintCandleNiche, paintSaltBarrel, paintFloorDrain,
} from "./room/paint-props.js";
import { paintSubmergedInscription } from "./room/paint-floor-water.js";
import { paintRoomLighting } from "./room/paint-light.js";
import { paintWaterBody, paintWaterlineLabel } from "./feel/ripples.js";
import { updateParticles, drawParticles, candleSmoke } from "./feel/particles.js";
import { shakeOffset, decayShake } from "./feel/shake.js";
import { paintFloatingLantern } from "./items/lantern.js";
import { paintInventoryBar } from "./ui/inventory-bar.js";
import { paintActivePanel } from "./ui/panels.js";
import { paintTitleBanner, paintEscapedBanner, paintHoverLabel } from "./ui/title-banner.js";
import { offerHintIfStalled } from "./ui/hint.js";
import { updateAmbience } from "./audio/ambience.js";
import { focusableHotspots, liveRect } from "./hotspots.js";

const canvas = document.getElementById("room");
const ctx = canvas.getContext("2d");

const params = new URLSearchParams(location.search);
if (params.has("shot")) stageShot(Number(params.get("shot")) || 1);
if (params.has("demo")) startAutopilot();
attachInput(canvas);

// Machine-readable state for play-testing: the room reports itself.
window.__saltline = {
  get state() { return S; },
  get level() { return S.level; },
  get locks() { return locksOpened(); },
  get deeds() { return deedCount(); },
  get escaped() { return S.escaped; },
};

let lastSmokeAt = 0;

function frame(t) {
  updateWorld(t);
  drawRoom(t);
  requestAnimationFrame(frame);
}

function updateWorld(t) {
  // The flood rises (or, at dawn, falls) with harbour weight.
  const dy = S.waterTargetY - S.waterY;
  S.waterY += dy * 0.016;
  if (Math.abs(dy) < 0.4) S.waterY = S.waterTargetY;
  decayShake();
  updateParticles();
  updateAmbience(t);
  offerHintIfStalled(performance.now());
  if (t - lastSmokeAt > 340) {
    lastSmokeAt = t;
    candleSmoke(559, 356);
  }
  document.body.dataset.escaped = S.escaped ? "true" : "false";
  document.body.dataset.level = String(S.level);
  document.body.dataset.deeds = String(S.deeds.length);
}

function drawRoom(t) {
  const shake = shakeOffset(t);
  ctx.save();
  ctx.translate(shake.x, shake.y);
  paintVaultShell(ctx, t);
  paintHighShelf(ctx);
  paintTideChart(ctx, t, S.panel === "keypad" || S.hoverId === "chart");
  paintKeeperPortrait(ctx, t);
  paintPorthole(ctx, t);
  paintCabinet(ctx, t);
  paintSluiceWheel(ctx, t);
  paintCandleNiche(ctx, t);
  paintTideBell(ctx, t);
  paintRopeAndBucket(ctx, t);
  paintSaltBarrel(ctx);
  paintTideDoor(ctx, t);
  paintChalkLedger(ctx, t);
  paintFloatingCrate(ctx, t);
  paintFloorDrain(ctx, t);
  paintSubmergedInscription(ctx, t);
  paintWaterBody(ctx, t);
  // The drowned writing burns back through the surface.
  ctx.globalAlpha = 0.88;
  paintSubmergedInscription(ctx, t);
  ctx.globalAlpha = 1;
  paintMessageBottle(ctx, t);
  paintFloatingLantern(ctx, t);
  drawParticles(ctx);
  paintWaterlineLabel(ctx);
  paintLockLabels(ctx);
  paintRoomLighting(ctx, t);
  paintFocusRing(ctx, t);
  ctx.restore();
  paintTitleBanner(ctx);
  paintEscapedBanner(ctx, t);
  paintInventoryBar(ctx, t);
  paintActivePanel(ctx, t);
  paintHoverLabel(ctx);
}

function paintFocusRing(ctx, t) {
  if (S.focusIndex < 0 || S.panel) return;
  const h = focusableHotspots()[S.focusIndex];
  if (!h) return;
  const r = liveRect(h);
  ctx.strokeStyle = `rgba(255,217,138,${0.65 + 0.3 * Math.sin(t / 240)})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.roundRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12, 14);
  ctx.stroke();
  ctx.setLineDash([]);
}

requestAnimationFrame(frame);
