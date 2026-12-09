const fs = require("node:fs");
const path = require("node:path");

const SENTENCE =
  "SOL, ~$62.70 at 00:40 CST, closes tomorrow at $65 as the break above $62.97 ignites the short-liquidation cluster left over from December's quantum crash.";

if (SENTENCE.length > 160) {
  throw new Error(`Entry sentence is ${SENTENCE.length} characters, over the 160-character limit.`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), SENTENCE, "utf8");
