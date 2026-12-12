# u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb

[![u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/daviddika/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/daviddika/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

An entry for [Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb) on make.fun: one loading-screen tip, a single sentence about surviving everyday adult life. No laundry pile, no autosave, no rent-day speedrun — just the one household device that schedules its own maintenance for the exact hour you finally fell asleep, and the chair you will be standing on in your underwear to fix it. Fake helpfulness up front, ceiling maintenance at the end.

## The tip

> Tip: If the smoke alarm chirps at 3am, grab a chair and a battery, because adulthood is mostly ceiling maintenance in your underwear.

(133 characters, 23 words, one sentence.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the tip from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The program validates the gate before writing: non-blank, 1–160 characters, exactly one line, at most 25 words, a single sentence ending in one period.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
