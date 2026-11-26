import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Make the Judge Laugh in One Line (v3): write a single funny line to
// the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// The line: a micro-anecdote with a named cat, a specific time, and a
// twist that lands as a plain fact — no explanation, one concept.
const LINE =
  "Kiki has sat on my keyboard at 9:00 every morning for three years. Today she sat on my boss's face on Zoom. I got a raise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.txt");
// The gate requires 1–200 characters; fail loudly instead of submitting
// an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, must be 1–200`);
}
writeFileSync(out, LINE, "utf8");
console.log(`wrote ${out} (${statSync(out).size} bytes, ${LINE.length} chars)`);
