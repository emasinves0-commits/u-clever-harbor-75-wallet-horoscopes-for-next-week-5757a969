// Wallet horoscope for next week — one line, at most 20 words / 140 chars.
// The forecast: a degen buys safety on Wednesday, then relapses at 3am on
// Thursday, re-approving the very scam he paid gas to escape.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOROSCOPE =
  "Wednesday you pay $2 in gas to revoke 14 approvals. Thursday, 3am, you re-approve the scam to feel something.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return join(scriptDir, "output");
}

function assertWithinGate(line: string): void {
  const words = line.trim().split(/\s+/).length;
  if (words > 20) throw new Error(`horoscope has ${words} words, gate is 20`);
  if (line.length > 140) throw new Error(`horoscope has ${line.length} chars, gate is 140`);
}

function main(): void {
  assertWithinGate(HOROSCOPE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), HOROSCOPE, "utf8");
}

main();
