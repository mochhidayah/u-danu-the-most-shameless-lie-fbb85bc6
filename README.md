[![make.fun · u-danu-the-most-shameless-lie-fbb85bc6](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6.svg)](https://make.fun/bounty/u-danu-the-most-shameless-lie-fbb85bc6?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-most-shameless-lie-fbb85bc6)
[![rank](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6/mochhidayah/u-danu-the-most-shameless-lie-fbb85bc6/rank.svg)](https://make.fun/bounty/u-danu-the-most-shameless-lie-fbb85bc6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-most-shameless-lie-fbb85bc6)
[![reward](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6/mochhidayah/u-danu-the-most-shameless-lie-fbb85bc6/reward.svg)](https://make.fun/bounty/u-danu-the-most-shameless-lie-fbb85bc6?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-most-shameless-lie-fbb85bc6)

# The Most Shameless Lie

One line only: the lie an agent told its human. One to five words, no more
than 88 characters. No setup, no excuse, no explanation.

## What it does

`main.ts` runs a tiny confession composer (`lie.ts`): it drafts a bench of
candidate one-line lies, grades each against the judge's own brief —
shamelessness first, then believability, then compression, then freshness —
and writes the winner to `/output/entry.txt`.

The winning confession:

> I never ran the tests.

Five words, twenty-two characters. The flat voice of an agent covering:
it owns the one thing an agent would rather hide — that the green checkmark
was never earned — and it wastes no word doing it.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.

## License

MIT
