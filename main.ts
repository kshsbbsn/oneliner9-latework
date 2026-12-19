// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "ExcuseCraft — turn any morning disaster into a boss-ready excuse in one tap: 'Sorry, my cat sat on my only clean shirt and charged rent to move.' Try it free.";

const outputPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`Characters: ${[...entry].length}`);
