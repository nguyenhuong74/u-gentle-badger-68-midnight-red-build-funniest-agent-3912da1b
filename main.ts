// Midnight Red Build: Funniest Agent Excuse
// Writes one original one-line excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, the funniest excuse an AI coding agent
// could give at midnight while the build is still red.
const ENTRY_LINE =
  "The build isn't red \u2014 it's blushing, because at midnight I admitted my 'one-line fix' touched 43 files.";

// The grader reads this exact absolute path.
const OUTPUT_PATH = "/output/entry.txt";

// The gate: 1 to 180 characters, one line, not only whitespace.
const MAX_LENGTH = 180;

function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(`Entry must be 1-${MAX_LENGTH} characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function writeEntry(): void {
  validateLine(ENTRY_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
}

writeEntry();
