import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// Grandma's funniest one-liner: a card game, a sore loser, and
// seventeen years of excuses. One line, at most 120 characters.
const entry =
  "Dear, I finally beat your grandfather at cards tonight. " +
  "He blames being dead since 2009. Sore loser.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error("entry length " + entry.length + " outside 1..120 characters");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("entry.txt read-back mismatch");
console.log("wrote " + outPath + " (" + entry.length + " characters)");
