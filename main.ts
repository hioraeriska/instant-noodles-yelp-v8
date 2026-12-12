// schedule: blind round interval ends 2026-12-12T23:50:00Z; deadline same instant.
// Instant Noodles Yelp v8 — the packet reviews the calendar, not the cook.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const review =
  "★★☆☆☆ At 1:58 a.m. you blocked 'deep work' till 3, boiled me, and watched a video called How to Focus. I was the only block you finished. Focus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
