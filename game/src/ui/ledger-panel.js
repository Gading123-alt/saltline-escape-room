// Opening the ledger: the room shows you its memory of you.

import { S, rememberDeed, DEED_LINES, say } from "../state.js";

export function openLedgerPanel() {
  S.panel = "ledger";
  rememberDeed("ledger", DEED_LINES.ledger);
  say("The ledger lists " + S.deeds.length + " deeds. The room has been taking notes.");
}

export function ledgerSummaryLine() {
  return S.deeds.length + " deeds remembered";
}
