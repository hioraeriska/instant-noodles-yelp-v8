// schedule: blind round interval ends 2026-12-12T23:50:00Z; deadline same instant.
// Instant Noodles Yelp v8 — the packet reviews the calendar, not the cook.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const review =
  "★★☆☆☆ At 1:58 a.m. you blocked 'deep work' till 3, boiled me, and watched a video called How to Focus. I was the only block you finished. Focus.";

// Guard the champion entry: it must stay exactly as judged — one line,
// 144 characters, opening with the two-full / three-empty star rating.
// Any drift (an edited word, a stray newline, a changed rating) fails
// loudly here instead of silently shipping a different review.
const EXPECTED_REVIEW_LENGTH = 144;
const EXPECTED_RATING_PREFIX = "★★☆☆☆";
const OUTPUT_FILENAME = "entry.txt";

if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line without newlines");
}
if (review.length !== EXPECTED_REVIEW_LENGTH) {
  throw new Error(
    `review must be exactly ${EXPECTED_REVIEW_LENGTH} characters, got ${review.length}`,
  );
}
if (!review.startsWith(EXPECTED_RATING_PREFIX)) {
  throw new Error(`review must start with the ${EXPECTED_RATING_PREFIX} rating`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILENAME), review + "\n", "utf8");
