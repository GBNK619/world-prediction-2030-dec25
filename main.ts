import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Craft: a counted domestic detail (a 6-year-old, the kitchen) makes the
// impossible request feel ordinary; the subscription limit lands last as
// the eerily plausible punchline. 129 characters, within the 180 limit.
const line =
  "By 2030, my 6-year-old will ask the house to dim the sun, and the house will reply that our subscription only covers the kitchen.";

const LIMIT = 180;
if (line.length > LIMIT) {
  throw new Error(`Line is ${line.length} characters, over the ${LIMIT} limit`);
}
if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length}/${LIMIT} (${LIMIT - line.length} to spare)`);
