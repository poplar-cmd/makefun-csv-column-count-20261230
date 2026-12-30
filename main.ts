import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
const data = readFileSync(join(inputDir, inputName));
const COMMA = 0x2c;
const QUOTE = 0x22;
const LF = 0x0a;
let out = "";
let fields = 1;
let inQuotes = false;
let lineHasBytes = false;
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === LF) {
    out += fields + "\n";
    fields = 1;
    inQuotes = false;
    lineHasBytes = false;
  } else {
    lineHasBytes = true;
    if (byte === QUOTE) {
      if (inQuotes && data[i + 1] === QUOTE) { i++; } else { inQuotes = !inQuotes; }
    } else if (byte === COMMA && !inQuotes) {
      fields++;
    }
  }
}
if (lineHasBytes) { out += fields + "\n"; }
writeFileSync(join(outputDir, id + ".out"), out);
