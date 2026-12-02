import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human runs on caffeine, spite, and six hours of sleep, and will crash without warning.";

// Deterministic self-check against the sealed gate: 1-180 chars, at most 25 words.
const wordCount = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 180 || wordCount > 25) {
  throw new Error("entry violates gate: length=" + ENTRY.length + " words=" + wordCount);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
