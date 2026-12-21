// What the keeper carries. Four things can be held; each one answers
// when clicked, and the right one glows near the lock it opens.

export const ITEMS = {
  crank: {
    name: "Crank handle",
    blurb: "Square socket, salt-crusted grip. Fits the sluice wheel.",
    useLine: "The crank wants the sluice wheel on the left wall.",
  },
  ironkey: {
    name: "Iron key",
    blurb: "Heavy as a harbour. Teeth cut like a wave.",
    useLine: "The iron key wants the padlock on the door chain.",
  },
  lantern: {
    name: "Storm lantern",
    blurb: "It floats, lit, and does not go out. Keeper's magic, or oil.",
    useLine: "The lantern floats up with the tide and lights the dials.",
  },
  note: {
    name: "Dry note",
    blurb: "'The water is the key. Stop fighting the flood.' — E. Vane, keeper",
    useLine: "E. Vane's note: the water is the key.",
  },
};

export function itemName(id) { return ITEMS[id] ? ITEMS[id].name : id; }
export function itemBlurb(id) { return ITEMS[id] ? ITEMS[id].blurb : ""; }
export function itemUseLine(id) { return ITEMS[id] ? ITEMS[id].useLine : ""; }
