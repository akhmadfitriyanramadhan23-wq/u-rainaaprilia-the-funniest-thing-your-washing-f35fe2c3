// SPDX-License-Identifier: MIT
// Entry for make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// "The Funniest Thing Your Washing Machine Would Say"
// Writes one short first-person line in the washing machine's voice
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I ate one sock, spun your favourite shirt into a crop top, and I would do it again — the lint filter saw nothing.";

const MAX_CHARS = 280;

function charCount(text: string): number {
  // Count Unicode code points, not UTF-16 code units, so the gate
  // matches the scorer's "1 to 280 characters".
  return [...text].length;
}

function main(): void {
  const text = ENTRY;
  if (text.trim().length === 0) {
    throw new Error("entry is empty or only white space");
  }
  const chars = charCount(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the 1-${MAX_CHARS} character gate`,
    );
  }
  console.error(`entry: ${chars} characters, within the 1-${MAX_CHARS} gate`);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

main();
