// Out of Tokens, Mid-Sentence — make.fun entry.
//
// The program writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the error message an AI agent shows when it runs out of tokens
// mid-sentence. One line, at most 140 characters, funny on its own.
//
// The joke: the agent's very last sentence is spent announcing that it
// has no sentences left. Flat error-message tone, then the turn.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Error: out of tokens. I had one sentence left, and I spent it on this error message.";

// The gate only accepts 1 to 140 characters, so fail loudly instead of
// ever writing an over-long line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
