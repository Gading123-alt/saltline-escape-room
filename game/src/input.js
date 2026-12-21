// Mouse and keyboard: click hotspots, Tab/arrow through them, Enter to
// use, 1-4 for inventory, H for a hint once stalled, R to reset,
// Esc closes panels. Digits type into the keypad when it is open.

import { S, resetRoom, say } from "./state.js";
import { hotspotAt, focusableHotspots, hotspotName, liveRect } from "./hotspots.js";
import { activateHotspot, useSelectedItemOn } from "./actions.js";
import { pressKeypadDigit, clearKeypadEntry } from "./puzzles/keypad.js";
import { turnDial, tryDialCombination } from "./puzzles/dials.js";
import { panelButtonAt } from "./ui/panels.js";
import { inventorySlotAt } from "./ui/inventory-bar.js";
import { itemUseLine } from "./items/inventory-model.js";
import { askForHint } from "./ui/hint.js";
import { wakeAudio, clickBrass } from "./audio/synth.js";

export function attachInput(canvas) {
  canvas.addEventListener("pointermove", (ev) => {
    const p = toCanvasPoint(canvas, ev);
    S.mouse.x = p.x; S.mouse.y = p.y; S.mouse.inside = true;
    const h = S.panel ? null : hotspotAt(p.x, p.y);
    S.hoverId = h ? h.id : null;
    S.hoverName = h ? h.name : "";
    canvas.style.cursor = h || S.panel ? "pointer" : "default";
  });
  canvas.addEventListener("pointerleave", () => { S.mouse.inside = false; S.hoverId = null; });
  canvas.addEventListener("pointerdown", (ev) => {
    wakeAudio();
    const p = toCanvasPoint(canvas, ev);
    handleClick(p.x, p.y);
  });
  window.addEventListener("keydown", (ev) => handleKey(ev));
}

function toCanvasPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * 1280,
    y: ((ev.clientY - rect.top) / rect.height) * 720,
  };
}

export function handleClick(x, y) {
  if (S.panel) {
    const b = panelButtonAt(x, y);
    if (b) { handlePanelButton(b); return; }
    return; // clicks outside a panel do nothing; Esc or ✕ closes
  }
  const slot = inventorySlotAt(x, y);
  if (slot >= 0) { selectInventorySlot(slot); return; }
  const h = hotspotAt(x, y);
  if (!h) {
    S.wrongClicks += 1;
    splashFeedbackAt(x, y);
    return;
  }
  if (useSelectedItemOn(h.id)) return;
  activateHotspot(h.id);
}

function splashFeedbackAt(x, y) {
  if (y > S.waterY && y < 640) {
    say("You slap the floodwater. It slaps back, gently. The room notes your frustration.");
  }
}

function handlePanelButton(b) {
  clickBrass();
  if (b.id === "close") S.panel = null;
  else if (b.id === "digit") pressKeypadDigit(b.data);
  else if (b.id === "clear") clearKeypadEntry();
  else if (b.id === "back") S.keypadEntry.pop();
  else if (b.id === "dialUp") turnDial(b.data, 1);
  else if (b.id === "dialDown") turnDial(b.data, -1);
  else if (b.id === "lever") tryDialCombination();
}

export function selectInventorySlot(i) {
  const id = S.inventory[i];
  if (!id) { say("That pocket is empty. The sea has not provided yet."); return; }
  S.selectedItem = id;
  clickBrass();
  say(itemUseLine(id));
}

function handleKey(ev) {
  wakeAudio();
  const key = ev.key;
  if (key === "Escape") { S.panel = null; return; }
  if (S.panel === "keypad" && /^[0-9]$/.test(key)) { pressKeypadDigit(Number(key)); return; }
  if (S.panel === "keypad" && key === "Backspace") { S.keypadEntry.pop(); return; }
  if (key === "h" || key === "H") { askForHint(); return; }
  if (key === "r" || key === "R") { resetRoom(); say("The room drains, forgets nothing, and waits. Three locks again."); return; }
  if (["1", "2", "3", "4"].includes(key) && !S.panel) { selectInventorySlot(Number(key) - 1); return; }
  if (key === "Tab" || key === "ArrowRight" || key === "ArrowDown") {
    ev.preventDefault();
    cycleFocus(1);
    return;
  }
  if (key === "ArrowLeft" || key === "ArrowUp") {
    ev.preventDefault();
    cycleFocus(-1);
    return;
  }
  if ((key === "Enter" || key === " ") && !S.panel) {
    ev.preventDefault();
    const list = focusableHotspots();
    const h = list[S.focusIndex];
    if (h) {
      if (!useSelectedItemOn(h.id)) activateHotspot(h.id);
    } else {
      cycleFocus(1);
    }
  }
}

function cycleFocus(delta) {
  const list = focusableHotspots();
  S.focusIndex = ((S.focusIndex + delta) % list.length + list.length) % list.length;
  const h = list[S.focusIndex];
  const r = liveRect(h);
  S.mouse.x = r.x + r.w / 2;
  S.mouse.y = r.y + r.h / 2;
  S.hoverId = h.id;
  S.hoverName = hotspotName(h.id);
  say(h.name + " — press Enter to use it.");
}
