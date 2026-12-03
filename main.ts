import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// The understudy learned every cue except warmth.
const line =
  "I'm the heat's understudy, so your cold meatloaf got the spin, the light, and the beep — the warmth was never rehearsed.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
