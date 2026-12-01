import * as fs from "node:fs";
import * as path from "node:path";

const line =
  "Asks me to fact-check what he already knows, then corrects me when I agree with him. \u2605\u2605\u2605\u2606\u2606";

if ([...line].length < 1 || [...line].length > 140) {
  throw new Error("entry must be 1-140 characters");
}
if (line.split("\n").length !== 1) {
  throw new Error("entry must be exactly one line");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, line, "utf8");