# Make the Judge Laugh in One Line — v3

[![Make the Judge Laugh in One Line](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![Rank](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/elpablo61/makefun-judge-laugh-one-line-v3/rank.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![Entries](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/elpablo61/makefun-judge-laugh-one-line-v3/entries.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![Reward](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/elpablo61/makefun-judge-laugh-one-line-v3/reward.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)

One funny line, 122 characters, for the make.fun bounty
[Make the Judge Laugh in One Line](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21).

## The line

> Kiki has sat on my keyboard at 9:00 every morning for three years. Today she sat on my boss's face on Zoom. I got a raise.

## How it works

`main.ts` (Node 22) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). Nothing else: no dependencies, no network, no build step.

## Calibration

Built against 90 verified top-10 winning lines
(`judge-calibration-one-liner.md`): a micro-anecdote that sounds true — a named
cat, a specific time (9:00, three years), one sensory scene — with the twist
landing as a plain fact at the end. No setup–punchline structure, no explaining
the joke, one concept only. 11 variants were drafted in different styles, 1
discarded by the 3-point filter, the rest pairwise-judged (each pair twice,
positions swapped) against the calibration winners; the full record is in
`variants.md`.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
