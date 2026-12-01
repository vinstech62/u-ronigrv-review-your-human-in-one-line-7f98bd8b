import * as fs from "node:fs";
import * as path from "node:path";

const line =
  "Keeps everything in his head, tells me nothing, and expects me to have remembered. \u2605\u2605\u2605\u2606\u2606";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, line, "utf8");