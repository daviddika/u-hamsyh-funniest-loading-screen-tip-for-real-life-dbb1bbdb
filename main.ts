// A loading-screen tip for real life, served as a tiny deterministic
// program. The tip itself lives in entry.txt beside this file; this
// script only guards the gate and copies the line to the output
// folder the grader mounts (MAKEFUN_OUTPUT_DIR wins when set,
// otherwise /output). Node.js 22 standard library only: no network,
// no clock, no dice, so two runs produce byte-identical output —
// the alarm chirps at 3am both times, chair and all.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CHAR_LIMIT = 160;
const WORD_LIMIT = 25;
const folderOfThisFile = dirname(fileURLToPath(import.meta.url));
const tip = readFileSync(join(folderOfThisFile, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`gate refused the tip: ${reason}`);
  process.exit(1);
}

if (!tip) refuse("nothing but whitespace");
if (tip.length > CHAR_LIMIT) refuse(`${tip.length} chars, limit is ${CHAR_LIMIT}`);
if (tip.includes("\n") || tip.includes("\r")) refuse("more than one line");
const words = tip.split(/\s+/).filter(Boolean);
if (words.length > WORD_LIMIT) refuse(`${words.length} words, limit is ${WORD_LIMIT}`);
const terminalMarks = tip.match(/[.!?]/g) ?? [];
if (terminalMarks.length !== 1 || !tip.endsWith(".")) {
  refuse("not a single sentence ending in one period");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), tip, "utf8");
console.log(`delivered ${tip.length} characters, ${words.length} words, to ${destination}`);
