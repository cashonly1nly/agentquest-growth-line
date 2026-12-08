import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Add a streak badge that unlocks after seven daily check-ins in a row and upgrades each week, so the visible streak on a profile gives people a reason to come back tomorrow and each milestone mints a new badge.";

/**
 * Validates the entry before it is written out.
 * The competition requires a single line of 1-240 characters; the output
 * must be exactly that sentence with no trailing newline, so the file
 * content stays deterministic and byte-identical on every run.
 */
function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

const outputDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
