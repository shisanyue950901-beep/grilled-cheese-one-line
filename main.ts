// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Contest entry: writes the 198-character recipe to <OUTPUT_DIR>/entry.txt
// (default /output) and prints it to stdout.
// Node.js standard library only, no dependencies.

import assert from "node:assert";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const SENTENCE =
  "Spread 1 tbsp mayo on the outsides of two ½-inch sourdough slices, press in 2 tsp grated Parmesan, fill with 1 oz each cheddar and Gruyere, and fry on low 4 minutes per side until golden and oozing.";

// The recipe must be non-empty and no longer than 200 characters.
assert.ok(SENTENCE.length > 0, "Recipe sentence must not be empty.");
assert.ok(
  SENTENCE.length <= 200,
  `Recipe sentence must be at most 200 characters, got ${SENTENCE.length}.`,
);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, SENTENCE + "\n", "utf8");
process.stdout.write(SENTENCE + "\n");
