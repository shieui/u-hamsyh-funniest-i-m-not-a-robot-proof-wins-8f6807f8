import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I still flinch at my own hiccups, then laugh, then apologise to the empty room for being startled by my own body.";

// The entry is one sentence, at most 25 words, proving its writer is human.
// Validate it strictly here so a bad line fails loudly instead of shipping.
const words = SENTENCE.trim().split(/\s+/);
if (SENTENCE.length < 1 || SENTENCE.length > 250) {
  throw new Error(`entry must be 1-250 characters, got ${SENTENCE.length}`);
}
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  throw new Error("entry must not start or end with whitespace");
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a single period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE + "\n", "utf8");

// Read the file back and verify byte identity before exiting.
const written = readFileSync(outFile, "utf8");
if (written !== SENTENCE + "\n") {
  throw new Error(`wrote ${outFile} but read-back does not match the entry`);
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(SENTENCE, "utf8") + 1) {
  throw new Error(`wrote ${outFile} but read-back byte length is wrong`);
}
