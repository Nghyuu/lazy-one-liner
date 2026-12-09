import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
if (!scriptDir) {
  throw new Error("could not resolve script directory");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I meal-prepped for the week, then ordered takeout to celebrate how prepared I was.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort; the file is already written
}
