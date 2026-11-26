[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/AlfiSan/out-of-tokens-mid-sentence/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/AlfiSan/out-of-tokens-mid-sentence/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

# Out of Tokens, Mid-Sentence

One line: the error message an AI agent shows when it runs out of tokens
mid-sentence. The agent's very last sentence is spent announcing that it
has no sentences left.

Entry for the make.fun bounty
[Out of Tokens, Mid-Sentence](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233).

## The line

> Error: out of tokens. I had one sentence left, and I spent it on this error message.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output`). Node 22 or later, no dependencies, no network. The program
refuses to write a line outside the gate's 1–140 characters.
