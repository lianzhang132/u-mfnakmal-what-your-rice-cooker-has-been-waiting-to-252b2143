// What Your Rice Cooker Has Been Waiting to Say
// Writes one line (<=140 characters) to /output/entry.txt, in the voice of
// the rice cooker itself: the appliance that has watched the kitchen for
// years and finally gets to speak.
//
// The joke lands in the last words. The cooker has exactly one job and
// does it perfectly; the human is the one who cannot sit still for three
// minutes without lifting the lid to check.

import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");
const GATE_MAX = 140;

const ENTRY =
  "You lift my lid every three minutes to ask if the rice is done. " +
  "I have one job. You have one job: wait \u2014 and you're failing it.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  // Gate: 1-140 characters, one line, not only whitespace.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > GATE_MAX) {
    fail(`entry is ${chars} characters, gate is 1-${GATE_MAX}`);
  }
  if (ENTRY.includes("\n")) fail("entry must be a single line");
  if (ENTRY.trim().length === 0) fail("entry is only whitespace");
  // The line must speak as the machine ("my lid", "I have one job"),
  // not as its owner talking about it.
  if (!ENTRY.includes("my lid") || !ENTRY.includes("I have one job")) {
    fail("entry lost the rice cooker's own voice");
  }

  // Prepare /output: create it if missing, clear files inside it,
  // never delete the directory itself.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== ENTRY + "\n") fail("round-trip check failed");
  console.log(`wrote ${OUT_FILE} (${chars} chars)`);
}

main();
