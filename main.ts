// Emits the single forecast line the judge will read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Sagittarius: this week a stranger will approve your pull request without a single comment, so check whether you still have a pulse.";

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), HOROSCOPE, "utf8");
console.log(`horoscope written (${[...HOROSCOPE].length} chars)`);
