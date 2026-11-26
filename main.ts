// One Word From Grandma — the single word my grandma would text about AI.
//
// The word is "robit": grandma's typo for "robot". Warm, a little baffled,
// funny on its own, and tied straight to machines — exactly the word she
// would thumb out to a grandchild after hearing about AI on the news.
// One word, five letters, no punctuation tricks: it passes the gate
// (UTF-8 text of 1 to 30 characters) exactly as written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single word, nothing else.
const WORD = "robit";

// Guard the gate: exactly one word, 1-30 characters, not only whitespace.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
