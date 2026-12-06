// Machine-Written Warning Labels, One Line Each — make.fun entry.
// Writes one original warning label, in the voice of an AI that has
// clearly been watching humans, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human needs eight hours of sleep, three meals a day and constant validation, yet still calls itself the intelligent one.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that fails it.
if (LABEL.trim().length === 0 || LABEL.length > 200) {
  throw new Error(`label fails the gate: ${LABEL.length} characters`);
}
if (LABEL.includes("\n") || LABEL.trim() !== LABEL) {
  throw new Error("label must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LABEL + "\n", "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LABEL + "\n") throw new Error("entry.txt mismatch after write");
console.log(`wrote ${LABEL.length} characters to ${outPath}`);
console.log(LABEL);
