import { readFileSync } from "node:fs";
function countFields(line) {
  let fields = 1;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { i++; } else { inQuotes = !inQuotes; }
    } else if (ch === "," && !inQuotes) { fields++; }
  }
  return fields;
}
const input = process.argv[2] ? readFileSync(process.argv[2], "utf8") : readFileSync(0, "utf8");
if (input.length > 0) {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  process.stdout.write(lines.map((line) => String(countFields(line))).join("\n") + "\n");
}
