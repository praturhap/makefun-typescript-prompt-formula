# One-Shot TypeScript Prompt Formula

[![Competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/praturhap/makefun-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/praturhap/makefun-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

`main.ts` writes a reusable prompt formula — the text a developer pastes to an
AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.
The formula sets the agent's role, spells out concrete engineering constraints
(strict typing with no escape hatches, explicit error handling, tests, a clean
build and lint gate), and demands a verification loop with proof before the
app may be called shipped. Placeholders (`[APP]`, `[FEATURES]`, `[STACK]`,
`[CMDS]`) make it reusable across projects.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22 runs the TypeScript directly; no build step, no dependencies,
standard library only (`node:fs`, `node:path`). Output is deterministic:
two runs produce byte-identical `entry.txt` (943 characters, UTF-8).

## Candidates

`CANDIDATES.md` compares 7 candidate formulas against the judge's five
criteria and explains why the chosen ROLE → BUILD → VERIFY → PROOF formula
won.
