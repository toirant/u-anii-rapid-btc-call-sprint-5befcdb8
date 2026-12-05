// Rapid BTC Call Sprint
// u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes one committed line calling where Bitcoin goes next, after
// the drop below $46,000, to /output/entry.txt.
//
// The call, grounded in live prices pulled at build time (Dec 5 2026,
// ~02:58 UTC): CoinGecko $43,743, down 15.7% in 24h and ~19% on the
// week; Kraken last $43,849, 24h low $43,000, 24h high $46,172. The
// crash has not found a bid yet: $43,000 is the last intraday floor
// and it is already being tested, so the next stop is the $41,500
// shelf below it, reached within three days.
//
// Before writing, the program enforces the bounty gate itself: one
// sentence, 1-160 UTF-8 characters, not only whitespace. If the line
// ever drifted outside those bounds the run would fail loudly instead
// of submitting an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin slides to $41,500 by Dec 8: a 16% one-day flush with no bid under $43,000 leaves forced sellers in control and the next support untested.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const text = CALL.trim();

// One sentence: exactly one terminal full stop, at the end.
if (!/^[^.!?]*\.$/.test(text)) {
  throw new Error("Call must be exactly one sentence");
}
if (text.length < 1 || text.length > 160) {
  throw new Error(`Call must be 1-160 characters, got ${text.length}`);
}
const byteLength = Buffer.byteLength(text, "utf8");
if (byteLength > 160) {
  throw new Error(`Call must be at most 160 bytes, got ${byteLength}`);
}
if (!/\S/.test(text)) {
  throw new Error("Call must not be only whitespace");
}
if (text.includes("\n")) {
  throw new Error("Call must be a single line");
}

// The grader mounts /output and runs this as an unprivileged user,
// so the directory itself must never be removed: create it when it
// is missing and only ever write our own file inside it.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, text, "utf8");
console.log(`Wrote ${text.length} characters to ${OUTPUT_FILE}`);
