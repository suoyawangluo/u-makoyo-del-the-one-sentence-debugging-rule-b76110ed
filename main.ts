import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "When a bug is flaky, never rerun until green: first capture the failing seed, clock, and input order, because an unexplained pass deletes the only evidence you had.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
