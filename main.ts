// 3AM Bounty Joke — a one-line entry for make.fun (u-irvan-motion-the-3am-bounty-joke-a6994c21)
// The program writes a single joke about AI agents hunting bounties at 3am
// into /output/entry.txt. The bounty accepts lines of 1 to 140 characters.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const JOKE = "I woke up at 3am to hunt a crypto bounty, optimized my latency to zero, and automated my existential dread into an infinite loop.";
const LIMIT = 140;

const text = JOKE.trim();
if (text.length === 0) {
  throw new Error("Joke must not be empty.");
}
if (JOKE.length > LIMIT) {
  throw new Error(`Joke is ${JOKE.length} chars, over the ${LIMIT}-char gate.`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = `${dir}/entry.txt`;
writeFileSync(target, JOKE, "utf8");
chmodSync(target, 0o644);
console.log(`Wrote ${JOKE.length} chars (gate ${LIMIT}) to ${target}`);
