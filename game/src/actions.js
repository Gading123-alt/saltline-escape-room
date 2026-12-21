// One verb per hotspot. Everything answers at once: sound, motion,
// a message, and — the first time — a chalk deed in the ledger.

import { S, rememberDeed, DEED_LINES, say, giveItem, markProgress } from "./state.js";
import { openKeypadPanel } from "./puzzles/keypad.js";
import { useSluiceWheel } from "./puzzles/sluice.js";
import { useDoorChain, pullDoorEarly } from "./puzzles/chain.js";
import { openDialPanel } from "./puzzles/dials.js";
import { readSubmergedInscription } from "./puzzles/inscription.js";
import { takeCrankHandle } from "./items/crank.js";
import { openFloatingCrate } from "./items/iron-key.js";
import { inspectLantern } from "./items/lantern.js";
import { openLedgerPanel } from "./ui/ledger-panel.js";
import { PORTRAIT_LINES } from "./room/paint-portrait.js";
import { clickWood, clickBrass, bellToll, pickupChime, chainRattle } from "./audio/synth.js";
import { splashBurst, foamRing, sparkBurst } from "./feel/particles.js";

export function activateHotspot(id) {
  switch (id) {
    case "chart":
      clickWood();
      if (rememberDeed("chart", DEED_LINES.chart)) markProgress();
      S.panel = "chart";
      say("LOW 4 · MID 1 · HIGH 7. Hidden in plain sight, as all good clues are.");
      break;
    case "cabinet":
    case "keypad":
      clickBrass();
      openKeypadPanel();
      break;
    case "crankItem":
      takeCrankHandle();
      break;
    case "sluice":
      useSluiceWheel();
      break;
    case "crate":
      openFloatingCrate();
      break;
    case "chain":
      useDoorChain();
      break;
    case "dials":
      clickBrass();
      openDialPanel();
      break;
    case "door":
      pullDoorEarly();
      break;
    case "inscription":
      readSubmergedInscription();
      break;
    case "ledger":
      clickWood();
      openLedgerPanel();
      break;
    case "portrait":
      clickWood();
      rememberDeed("portrait", DEED_LINES.portrait);
      S.panel = "portrait";
      say(PORTRAIT_LINES[S.portraitMood] || PORTRAIT_LINES.watching);
      break;
    case "lantern":
      clickBrass();
      inspectLantern();
      break;
    case "bell":
      S.bellSwing = 1;
      bellToll(1);
      rememberDeed("bell", DEED_LINES.bell);
      say("The tide bell tolls once. Somewhere above, gulls rearrange themselves.");
      break;
    case "bottle":
      splashBurst(618, S.waterY + 4, 22);
      if (!S.inventory.includes("note")) {
        giveItem("note");
        pickupChime();
        rememberDeed("bottle", DEED_LINES.bottle);
        markProgress();
        say("A dry note in the bottle: “The water is the key. Stop fighting the flood.” — E. Vane");
      } else {
        say("The bottle bobs on, its message delivered.");
      }
      break;
    case "rope":
      clickWood();
      splashBurst(878, S.waterY + 4, 18);
      rememberDeed("rope", DEED_LINES.rope);
      say("You haul the bucket up. Eels. The eels decline to help, politely.");
      break;
    case "drain":
      foamRing(620, S.waterY + 6);
      rememberDeed("drain", DEED_LINES.drain);
      say("The drain gurgles upward. It only lets the sea in. Of course it does.");
      break;
    case "candle":
      sparkBurst(559, 366, 8);
      rememberDeed("candle", DEED_LINES.candle);
      say("You cup the candle flame. It steadies, grateful, and lights the chart's edge.");
      break;
    case "porthole":
      clickBrass();
      rememberDeed("porthole", DEED_LINES.porthole);
      say(S.escaped
        ? "Dawn over the harbour. You did that."
        : "Black harbour, moon, harbour lights. The waves slap higher as you flood the room.");
      break;
    case "shelf":
      clickWood();
      rememberDeed("shelf", DEED_LINES.shelf);
      say(S.level >= 2
        ? "Salt sacks, coiled line — and the crate, floated up beside them."
        : "The high shelf: salt, rope, patience. Too high until something floats you there.");
      break;
    case "barrel":
      clickWood();
      S.shake = Math.max(S.shake, 2);
      rememberDeed("barrel", DEED_LINES.barrel);
      say("You knock the salt barrel. Something inside knocks once. You decide not to know.");
      break;
    default:
      S.wrongClicks += 1;
      say("Salt, stone, and old harbour smell. Nothing there — yet.");
  }
}

export function useSelectedItemOn(id) {
  // Using the right tool on the right lock just works; the game never
  // makes you guess which pixel wanted the key.
  if (S.selectedItem === "crank" && id === "sluice") { useSluiceWheel(); return true; }
  if (S.selectedItem === "ironkey" && (id === "chain" || id === "door")) { useDoorChain(); return true; }
  if (S.selectedItem === "note") {
    say("E. Vane's note: “The water is the key. Stop fighting the flood.”");
    return true;
  }
  if (S.selectedItem === "lantern") { inspectLantern(); return true; }
  return false;
}

export function rattleChainForFeedback() { chainRattle(); }
