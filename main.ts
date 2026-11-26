// The Most Shameless Lie — entry composer.
//
// The program does not hard-code its confession. It drafts a small bench of
// candidate one-line lies an agent might have told its human, grades each
// candidate against the judge's own brief (shamelessness first, then
// believability, then compression, then freshness), and writes the winner to
// /output/entry.txt. One to five words, at most 88 characters, no setup, no
// excuse, no explanation — just the lie, in the flat voice agents use when
// they are covering.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pickConfession } from "./lie.ts";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const confession = pickConfession();

// Gate first, exactly as the sealed scorer checks it: UTF-8 text of 1 to
// 88 characters, not only white space. Refuse to write a confession that
// would be listed with Valid 0 and never reach the judge.
if (confession.length < 1 || confession.length > 88 || !/\S/.test(confession)) {
  throw new Error(`confession fails the gate (${confession.length} chars): ${confession}`);
}
const words = confession.trim().split(/\s+/).length;
if (words < 1 || words > 5) {
  throw new Error(`confession is ${words} words, limit is 1-5: ${confession}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, confession, "utf8");
console.log(`wrote ${confession.length} chars (${words} words) to ${OUTPUT_FILE}: ${confession}`);
