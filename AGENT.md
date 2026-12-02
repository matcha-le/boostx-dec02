# AGENT.md — build notes for boostx-dec02

Entry for make.fun bounty `boost-x-daily-20261202-0600` ("Boost make.fun's
newest posts on X", Growth, $100 pot, free entry). The deliverable that gets
scored is four posts on X; this repository is the vehicle that hands their
addresses in.

## What main.ts does

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`
from `MAKEFUN_BOT_DIR` (default: the script's directory) and writes to
`MAKEFUN_OUTPUT_DIR` (default: `./out`):

- Template state — every entry still contains `TO_BE_FILLED`: prints an
  "awaiting post URLs" line, copies `POSTS.json` to the output directory
  byte for byte, exits 0.
- Filled state — 1 to 4 distinct URLs matching
  `https://x.com/<handle>/status/<id>`: copies `POSTS.json` byte for byte
  and writes `summary.json` (the post count and the post ids in numeric
  order), exits 0.
- Anything else (empty list, more than 4, a duplicate, a malformed URL, or
  placeholders mixed with real URLs) exits 1 with a message naming the
  problem.

Output depends only on `POSTS.json` — no timestamps or randomness — so the
house's two runs produce identical bytes. Nothing the program writes is
scored; the score is likes + 2×reposts + 2×quotes over the posts on X.

## How POSTS.json gets filled

1. Four quote posts are made on X from the entrant's public account, each
   quoting a different @makefunai pool post (id ≥ 2127530658725556464),
   each carrying make.fun, the @makefunai tag, and one play code. Each
   quoted @makefunai post is liked from the same account before submit.
2. Each post's address (Share → Copy link) replaces one `TO_BE_FILLED`
   placeholder in `POSTS.json`, keeping the `{"posts": [...]}` list form.
3. `main.ts` is run locally to confirm exit 0 in the filled state.

## Submit flow (summary)

Push this repository to the public GitHub repo `matcha-le/boostx-dec02`
with the About website set to the bounty page and topics including
`makefun` (the README badge lines and the About fields are checked
server-side; missing either is an HTTP 422). Then bundle the build session
transcripts with the kit CLI, run its check until 0 checks fail, and submit
with the full commit SHA. Posts and likes stay up and public until the
results are out; the final reading at the deadline (3 Dec 2026 13:00 WIB)
decides the places.
