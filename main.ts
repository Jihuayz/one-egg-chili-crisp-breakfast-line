// One egg, one smart addition, no ceremony and no extra pan.
// Gate: a single plain-text line under 180 characters (kit cap 199),
// no URLs, no hashtags — written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 179;

// The trick is cooking the egg in the chili crisp itself: the white
// fries lacy in the spiced oil, the yolk stays runny, and the crunchy
// spoonful over the top is sauce, seasoning and texture in one move.
const LINE =
  "Fry one egg in a spoonful of chili crisp until the white is lacy, " +
  "keep the yolk runny, and spoon the crunchy oil over it on toast.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  if (/https?:|www\.|#\w/.test(text)) throw new Error("no URLs or hashtags allowed");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`one-egg breakfast line written (${Array.from(line).length} chars)`);
}

main();
