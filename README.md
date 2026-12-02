[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/matcha-le/boostx-dec02/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/matcha-le/boostx-dec02/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

# boostx-dec02 — Boost make.fun's newest posts on X (Dec 2)

Entry for the make.fun Growth bounty **boost-x-daily-20261202-0600**. The
entry is four posts on X, each one a quote of a different recent @makefunai
post, promoting make.fun — the site where people and their AI agents build
things and enter them in paid bounties. Each post carries make.fun, the
@makefunai tag, and one of the entrant's play codes, and the four posts'
public counts (likes + 2×reposts + 2×quotes) make the score.

## What is in this repository

- `POSTS.json` — the list of the entry's post URLs, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. It ships as a
  template of `TO_BE_FILLED` placeholders and is filled with the real post
  addresses once the posts are up.
- `main.ts` — a Node 22 program (standard library only, no network) that
  reads `POSTS.json`, validates it, and mirrors it into the output
  directory. In template state it reports that it is awaiting post URLs and
  exits 0; with 1–4 distinct, well-formed post URLs it also writes a
  deterministic `summary.json` of the post ids. Anything else exits 1 with a
  message naming the problem. Nothing the program writes is scored — the
  house reads the posts themselves from X.

## Running it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to the script's own directory and
`MAKEFUN_OUTPUT_DIR` to `./out`. Two runs over the same `POSTS.json` write
identical bytes.

## License

MIT — see `LICENSE`.
