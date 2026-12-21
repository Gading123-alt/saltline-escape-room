// SALTLINE — the room's memory. Every deed the player does is chalked
// into the ledger on the wall, and every lock opened lets more sea in.
// The flood level is permanent: it never goes back down until dawn.

export const TIDE_LEVELS = [
  { name: "ANKLE", y: 566, label: "water at your ankles" },
  { name: "KNEE", y: 502, label: "water at your knees" },
  { name: "WAIST", y: 418, label: "water at your waist" },
  { name: "CHEST", y: 326, label: "water at your chest" },
  { name: "DAWN", y: 612, label: "the sea gives the room back" },
];

export const CHART_VALUES = { LOW: 4, MID: 1, HIGH: 7 };
export const KEYPAD_CODE = [4, 1, 7];       // LOW, MID, HIGH — read off the chart
export const DIAL_SOLUTION = [4, 7, 1];     // LOW, HIGH, MID — order from the drowned floor

export function freshState() {
  return {
    startedAt: performance.now(),
    level: 0,                 // index into TIDE_LEVELS
    waterY: TIDE_LEVELS[0].y, // animated surface height
    waterTargetY: TIDE_LEVELS[0].y,
    locks: { cabinet: false, chain: false, dials: false },
    sluiceTurned: false,
    crankTaken: false,
    crankFitted: false,
    crateLooted: false,
    lanternLit: false,
    inscriptionSeen: false,
    escaped: false,
    escapeSeconds: 0,
    inventory: [],            // item ids in pickup order
    selectedItem: null,
    panel: null,              // 'keypad' | 'dials' | 'chart' | 'ledger' | 'portrait'
    keypadEntry: [],
    dialValues: [0, 0, 0],
    deeds: [],                // {text, at} — the room remembers
    deedKeys: new Set(),
    wrongClicks: 0,
    lastProgressAt: performance.now(),
    hintTier: 0,
    hintText: "",
    message: "Three locks. One room. The sea is already inside.",
    messageAt: performance.now(),
    mouse: { x: 640, y: 300, inside: false },
    focusIndex: -1,           // keyboard hotspot cursor
    hoverId: null,
    shake: 0,
    flash: 0,
    bellSwing: 0,
    portraitMood: "watching",
    candleFlicker: 0,
    demo: false,
    shot: 0,
  };
}

export const S = freshState();

export function resetRoom() {
  const keep = { demo: S.demo, shot: S.shot };
  Object.assign(S, freshState(), keep);
  rememberDeed("reset", "You asked the room to forget. It did not.");
}

export function say(text) {
  S.message = text;
  S.messageAt = performance.now();
}

export function markProgress() {
  S.lastProgressAt = performance.now();
  S.wrongClicks = 0;
  S.hintText = "";
  S.hintTier = 0;
}

// The ledger: first time a deed happens it is chalked on the wall forever.
// Repeats are not re-chalked — the room remembers, it does not nag.
export function rememberDeed(key, text) {
  if (S.deedKeys.has(key)) return false;
  S.deedKeys.add(key);
  S.deeds.push({ key, text, at: Math.round((performance.now() - S.startedAt) / 1000) });
  return true;
}

export function deedCount() { return S.deeds.length; }

// The one mechanic: opening a lock floods the room to a higher, permanent
// level. Floating things rise into reach; drowned writing starts to glow.
export function floodRoomToLevel(levelIndex, reason) {
  if (levelIndex <= S.level && !S.escaped) return;
  S.level = levelIndex;
  S.waterTargetY = TIDE_LEVELS[levelIndex].y;
  S.shake = Math.max(S.shake, 7);
  say(reason + " The water is now " + TIDE_LEVELS[levelIndex].label + " — and it stays.");
}

export function locksOpened() {
  return (S.locks.cabinet ? 1 : 0) + (S.locks.chain ? 1 : 0) + (S.locks.dials ? 1 : 0);
}

export function giveItem(id) {
  if (!S.inventory.includes(id)) S.inventory.push(id);
  S.selectedItem = id;
}

export function hasItem(id) { return S.inventory.includes(id); }

export function elapsedSeconds() {
  return Math.round((performance.now() - S.startedAt) / 1000);
}

// Deterministic speckle so the painted stone is identical every load.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const DEED_LINES = {
  chart: "Read the tide chart aloud: low 4, mid 1, high 7.",
  keypadWrong: "Guessed at the cabinet keypad. The sea knocked back.",
  cabinet: "Opened the cabinet. The trapped sea came in to the knees.",
  crank: "Took the crank handle from the drowned cabinet.",
  sluiceFit: "Fitted the crank to the sluice wheel.",
  sluice: "Turned the sluice. The room rose to the waist.",
  crate: "Reached the floating crate at the high shelf.",
  ironKey: "Took the iron key and the storm lantern.",
  inscription: "Read the drowned floor: low, high, mid.",
  chain: "Unlocked the door chain. The counterweight fell; chest-deep.",
  dialWrong: "Turned the tide dials wrong. Somewhere, a bell disagreed.",
  dials: "Set the dials 4-7-1. The door remembered, and opened.",
  portrait: "Met the keeper's eyes. He is still watching.",
  bell: "Rang the tide bell. No boat answered.",
  bottle: "Found a bottle with a dry note: 'the water is the key.'",
  drain: "Tried the drain. It only lets the sea in.",
  rope: "Pulled the rope. A bucket of eels declined to help.",
  candle: "Shielded the candle from the draught.",
  porthole: "Looked through the porthole at the black harbour.",
  shelf: "Checked the high shelf. Salt, rope, patience.",
  barrel: "Knocked the barrel. Something inside knocked once.",
  ledger: "Read the ledger. It was already writing about you.",
  doorEarly: "Pulled the door before its time. It held.",
  escaped: "Walked out into the dawn, waist-deep in somebody else's sea.",
  reset: "Asked the room to forget. It did not.",
};
