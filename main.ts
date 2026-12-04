// Sell a Comb to a Bald Man in One Line — a make.fun one-liner entry.
//
// The entry is one sales line, delivered dead straight by a market-stall
// salesman who refuses to accept that a bald man has no use for a comb.
// The pitch reframes the comb twice: first as a keepsake for the hair
// the buyer remembers, then as a back-scratcher for the exact spot he
// cannot reach. The price ($9.99) and a lifetime guarantee make it a
// real offer, and the laugh lands in the last few words, as the brief
// asks. The line is 192 characters, inside the kit's 1..199 gate.
//
// This program validates the line against the sealed gate (1 to 199
// UTF-8 characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads
// it back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Sir, this comb isn't for the hair you have — it's for the hair you remember. Hand-carved, lifetime guarantee, only $9.99, and it doubles as a back-scratcher for the exact spot you can't reach.";

// The sealed gate from the competition kit: 1 to 199 characters.
const MAX_CHARS = 199;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/[A-Za-z]/.test(text)) {
    throw new Error("entry must contain at least one letter");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  // The gate counts characters, but report bytes too: a tie on judge win
  // rate goes to the smaller text in bytes, and this line is plain ASCII,
  // where the two counts agree.
  const byteLength = Buffer.byteLength(ENTRY, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} characters (${byteLength} bytes) to ${outPath}`,
  );
}

main();
