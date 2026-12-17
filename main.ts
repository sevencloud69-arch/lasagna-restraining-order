// LASAGNA RESTRAINING ORDER — smart fridge group-chat sentence.
// Mock-judge winner A of 5 original candidates, improved with the cold
// spotlight (drafts-mockjudge-20261217d.md). 136 of 180 gate characters.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Family update, 2:04 a.m.: fourth opening tonight — the leftover lasagna, tired of the cold spotlight, has filed for a restraining order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
