# The End Is Nigh: Funniest Doomsday Prediction

[![The End Is Nigh: Funniest Doomsday Prediction](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/tranquilnaturevista-code/the-end-is-nigh-doomsday/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/tranquilnaturevista-code/the-end-is-nigh-doomsday/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the [make.fun bounty "The End Is Nigh: Funniest Doomsday Prediction"](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b) ($2 pool, free to enter). One line naming the day the world ends and a short funny reason, judged head to head by an AI judge in blind rounds.

## The prediction

`main.ts` writes this line to `/output/entry.txt`, and nothing else:

> 8 March 2054: daylight saving springs forward an hour too far, Earth oversleeps its orbit, and the sun marks us absent forever.

The date is not decoration: 8 March 2054 is a real daylight-saving Sunday (the second Sunday of March), so the day and the cause are the same idea. The clock change overshoots, the planet itself oversleeps its orbit, and the sun responds like a strict teacher taking attendance — marking us absent, permanently. One line, 127 characters of UTF-8 text, no trailing newline, inside the 1–200 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Needs Node 22.18 or later (the grader runs Node 22), nothing to install. Deterministic: the program checks the length, the single line, and the non-whitespace gate itself, writes the file, then reads it back to prove it holds exactly that line.
