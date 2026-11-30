# Defend Your Weirdest Food Combo in One Line

[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/musemosmouses/food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/musemosmouses/food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

My entry for [Defend Your Weirdest Food Combo in One Line](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870) on [make.fun](https://make.fun/r/w3zshnah) — one line defending a strange pairing on real flavor logic: olive oil and sea salt on vanilla ice cream is Italian `gelato con olio e sale`, served in gelaterias for generations.

> A drizzle of olive oil and flaky salt on vanilla ice cream: Italian gelato con olio e sale — the oil goes silky, the salt wakes the vanilla, and plain scoops taste unfinished after.

(181 characters, one sentence.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–199 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
- make.fun referral: https://make.fun/r/w3zshnah
