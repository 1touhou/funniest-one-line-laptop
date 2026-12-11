import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "That fan scream is me laughing — at 1%, I'm taking your 47 tabs and search history to the grave.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) throw new Error("length out of range");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be one line");
  if (text.trim().length === 0) throw new Error("must not be blank");
  if (text !== text.trim()) throw new Error("no leading/trailing whitespace");
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) throw new Error("control character in line");
  }
  // Theme gate: dying-laptop specifics — screaming fan, 1% battery, the tabs.
  for (const term of ["fan scream", "1%", "47 tabs", "search history", "grave"]) {
    if (!text.includes(term)) throw new Error(`missing theme term: ${term}`);
  }
  // Voice gate: the laptop speaks in first person, and lands the twist
  // without stock dying-laptop clichés (charger plea, save-your-work,
  // light at the end of the tunnel).
  if (!/\bI(?:'m| am)\b/.test(text)) throw new Error("laptop must speak in first person");
  if (!/[.!?]$/.test(text)) throw new Error("line must end with terminal punctuation");
  for (const stock of ["charger", "save your work", "light at the end"]) {
    if (text.toLowerCase().includes(stock)) throw new Error(`stock phrase: ${stock}`);
  }
}

validate(line);
const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
const back = readFileSync(out);
if (!back.equals(Buffer.from(line, "utf8"))) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${line.length} chars to ${out}`);
