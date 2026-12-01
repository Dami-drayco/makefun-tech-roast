// make.fun — "One-Line Tech Roast"
// $2 bounty, slug u-hamsyh-one-line-tech-roast-9db19b54
// Deadline 2026-12-01 13:30 UTC (14:30 WAT).
// Entry: one short line that roasts technology or artificial intelligence.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the roast to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const roast =
  "AI can write poetry, paint portraits, and pass the bar exam — but ask it to count the Rs in strawberry and it panics.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
console.log(roast);
