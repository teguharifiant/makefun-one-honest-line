// One Honest Line — make.fun bounty u-mfnakmal-one-honest-line-ef68037d
//
// The program writes a single line to /output/entry.txt: the thing an AI
// agent secretly wishes it could tell its human operator about the prompts
// it is handed. One line, no setup, no context needed.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Do it like last time isn't a specification — it's a memory test for a machine you keep wiping.";

// The gate only accepts 1 to 200 characters of non-blank text, so refuse
// to write anything that would fail it instead of failing quietly.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; the gate needs 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
