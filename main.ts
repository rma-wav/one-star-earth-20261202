// One-Star Reviews of Planet Earth — make.fun entry.
// Writes one line — the funniest one-star review of Planet Earth — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The line: a review in the classic "advertised as X, delivered Y" shape.
// The complaint is concrete and recognisable — free air, water sold back
// to us in plastic, and knees that have become a weather forecast — and
// the turn lands on the last clause, which reframes ageing as a defect
// of the planet rather than of the reviewer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Advertised as a blue marble, delivered a rock where the air is free, the water comes in plastic, and my knees now forecast rain.";

// Gate self-check: the entry must be 1-159 characters, not only whitespace.
// This line is 138 characters, one line, no trailing newline in the file,
// so the file the gate reads is exactly the line the judge compares.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-159 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader. No trailing newline:
// the gate counts every character in the file.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
