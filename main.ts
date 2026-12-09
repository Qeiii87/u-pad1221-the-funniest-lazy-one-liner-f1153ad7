import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Read the one-liner from the repo file, resolved relative to this module.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const text = readFileSync(entryPath, "utf8").trimEnd();

// The gate wants one line of 1-200 characters: fail loudly if it is not.
if (text.length === 0 || text.length > 200 || text.includes("\n")) {
  throw new Error(`entry must be a single line of 1-200 characters, got ${text.length}`);
}

// Write it to the grader's output directory, exactly as written.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text);
