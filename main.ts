// SPDX-License-Identifier: MIT
// Adulthood, Reviewed in One Sentence — entry for make.fun
// Writes one original one-sentence product-style review of adulthood
// to /output/entry.txt (max 25 words, single line, no trailing whitespace).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence: a three-star review. Chosen because it pairs two
// near-universal adult truths — a body that starts narrating the
// weather, and bills that behave like a subscription nobody signed
// up for — in the voice of a product review. Original, written for
// this entry; 22 words, one line, no links or line breaks.
const SENTENCE: string =
  "Adulthood gets three stars: my knees narrate the weather now, and the bills arrive like a subscription I never signed up for.";

const MAX_WORDS: number = 25;
const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE: string = join(OUTPUT_DIR, "entry.txt");

function wordCount(sentence: string): number {
  return sentence.split(/\s+/).filter(Boolean).length;
}

function validate(sentence: string): void {
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  if (sentence !== sentence.trim()) {
    throw new Error("sentence must not have leading or trailing whitespace");
  }
  const words: number = wordCount(sentence);
  if (words === 0) {
    throw new Error("sentence must not be empty");
  }
  if (words > MAX_WORDS) {
    throw new Error(
      `sentence has ${words} words, over the ${MAX_WORDS}-word limit`,
    );
  }
}

function emptyOutputDir(dir: string): void {
  // /output may be a bind mount: never remove the directory itself,
  // only clear its contents one entry at a time.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  validate(SENTENCE);
  emptyOutputDir(OUTPUT_DIR);
  writeFileSync(OUTPUT_FILE, SENTENCE + "\n", "utf8");
  console.log(`Wrote ${OUTPUT_FILE} (${wordCount(SENTENCE)} words)`);
}

main();
