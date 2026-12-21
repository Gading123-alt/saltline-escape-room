// The room breathing: irregular drips, a low harbour swell under
// everything, gulls only after dawn. Kept quiet; actions stay loud.

import { dripPlink, audioReady } from "./synth.js";
import { ambientDrip } from "../feel/particles.js";
import { S } from "../state.js";

let nextDripAt = 0;
let nextSwellAt = 0;

export function updateAmbience(t) {
  if (t > nextDripAt) {
    nextDripAt = t + 700 + Math.random() * 2600;
    ambientDrip(1280, S.waterY);
    if (audioReady() && Math.random() < 0.8) dripPlink();
  }
  if (t > nextSwellAt) {
    nextSwellAt = t + 5200 + Math.random() * 3000;
    // Swell is visual too: the surface breathes a little harder.
    S.candleFlicker = Math.random();
  }
}
