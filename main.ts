// Wallet Horoscopes for Next Week — entry program.
// Writes next week's horoscope for a crypto wallet to the output directory,
// after checking the gate limits (1–140 chars, at most 20 words, one line).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const horoscope =
  "Your ruling planet is a liquidation email. It arrives Thursday. It has been right about you before.";

// Gate: UTF-8 text of 1 to 140 characters, at most 20 words, one line.
const chars = [...horoscope].length;
const words = horoscope.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || words > 20 || horoscope.includes("\n")) {
  throw new Error(`invalid entry: ${chars} chars, ${words} words`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), horoscope, "utf8");
