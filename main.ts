// The End Is Nigh: Funniest Doomsday Prediction — one line naming the
// day the world ends and a short funny reason, fused into one idea.
// This program writes that single line to entry.txt and nothing else,
// with no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction is built from its date and its escalating reason so
// each beat stays readable; joined with spaces they form the one line.
const DATE = "8 March 2054:";
const SETUP = "daylight saving springs forward an hour too far, Earth oversleeps its orbit,";
const PUNCHLINE = "and the sun marks us absent forever.";
const ENTRY = `${DATE} ${SETUP} ${PUNCHLINE}`;

// The competition gate: 1-200 UTF-8 characters, exactly one line,
// and more than blank space.
function assertSingleLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters long, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain more than whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on one line");
  }
}

function main(): void {
  assertSingleLine(ENTRY);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read the file back and confirm it holds exactly the prediction.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the prediction");
  }
  console.log(`wrote ${target} (${ENTRY.length} characters)`);
}

main();
