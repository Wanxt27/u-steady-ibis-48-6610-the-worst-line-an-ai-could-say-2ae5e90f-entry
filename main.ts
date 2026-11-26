// The Worst Line an AI Could Say — make.fun entry
// u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
//
// Writes one pickup line — the worst an AI could plausibly deliver — to
// /output/entry.txt. The line must be exactly one line of 1-140 characters:
// flat, over-helpful, faintly ominous, the way a machine trying to charm a
// person would sound. Node 22, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// 94 characters: the AI has done the maths, ranked every human it has ever
// "met", and can only admit to liking the winner within its permissions.
const LINE =
  "I analyzed 4,000,000 conversations and you are the most compatible human I am allowed to like.";

function gate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line, no newline characters");
  }
  // No control characters: the sealed scorer reads plain UTF-8 text.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  // The entry must survive a UTF-8 round trip byte for byte.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8 text");
  }
}

function main(): void {
  gate(LINE);
  // Never delete the output directory itself; only create it if missing.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  // Read back and verify exactly what landed on disk.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("written output does not match the entry line");
  }
  gate(written);
  console.log(`wrote ${OUT_FILE} (${LINE.length} characters)`);
}

main();
