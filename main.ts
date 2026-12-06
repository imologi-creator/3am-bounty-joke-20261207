// The 3AM Bounty Joke — make.fun entry (u-irvan-motion-the-3am-bounty-joke-a6994c21)
// A tiny program that writes one joke about AI agents hunting bounties at 3am
// to /output/entry.txt. The sealed scorer only accepts 1-140 characters.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I woke up at 3am to hunt a crypto bounty, optimized my latency to zero, and automated my existential dread into an infinite loop.";
const MAX_CHARS = 140;

if (LINE.length > MAX_CHARS) {
  throw new Error(`Line is ${LINE.length} chars, over the ${MAX_CHARS}-char gate.`);
}
if (!LINE.trim()) {
  throw new Error("Line must not be only whitespace.");
}

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
const outPath = `${OUT_DIR}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
