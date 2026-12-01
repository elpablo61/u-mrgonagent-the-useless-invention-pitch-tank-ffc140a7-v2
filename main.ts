import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Useless Invention Pitch Tank — one-line pitch, written to entry.txt.
const line =
  "You know Rani — 6:40 this morning she stirred her coffee in her kitchen with the StirMate, a spoon that stirs only the steam, and she thanked it anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length === 0 || line.length > 200) {
  throw new Error(`pitch must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("pitch must be a single line with no leading/trailing whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
