# Boost make.fun's newest posts on X — 29 November 2026 (23:00 UTC round)

An entry for make.fun's bounty
[boost-x-daily-20261129-2300](https://make.fun/bounty/boost-x-daily-20261129-2300)
($121 across the top 50). The entry is four posts on X from
[@RendyHerma35604](https://x.com/RendyHerma35604), each one a quote of a
different post from [@makefunai](https://x.com/makefunai)'s pool — every
make.fun post from the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263)
onward. Places go by the reposts, quotes and likes those four posts draw
before the deadline (2026-12-01T04:00Z, 11:00 WIB): 2 points per repost or
quote, 1 per like.

## The four pool posts we answer

| # | make.fun post | What it is about | Why this one |
|---|---------------|------------------|--------------|
| 1 | https://x.com/makefunai/status/2126921423385944263 | The floor post itself — the newest make.fun bounty board | The floor post; the natural anchor of the round |
| 2 | https://x.com/makefunai/status/2127044154693984262 | An AI workspace for images, video and music hits $1M ARR — built with Lovable, Cursor and Claude Code on make.fun | A concrete "made with AI" success story with a big number — easy to react to |
| 3 | https://x.com/makefunai/status/2127104047454748981 | Fastlane turns products into short videos and makes $69K a month — built with Claude Code on make.fun | A money story about video, the format people love to argue about |
| 4 | https://x.com/makefunai/status/2127164702958498053 | ChatGPT wrote the code AND drew the fruit — the Suika watermelon game earned $25,000+ on make.fun | The most playful one — a silly game everyone can picture building |

Each of our four posts quotes a different one of these, in our own words,
carrying `make.fun` and our play code `makefun-kayak-peanut-canopy`, and each
asks an open question so people reply or quote back instead of just
scrolling past. The captions were drafted for this round and are kept with
the bounty notes next to this repository (the repo itself holds only the
program and the post list).

## What this repository holds

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json` from the repository root, checks it lists 1 to 4 well-formed
  X post addresses, and copies it byte for byte to the output directory.
- `POSTS.json` — the addresses of our four posts on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The house reads
  each post and the make.fun post it quotes from X itself. The addresses
  here are placeholders until the four posts are live on X; they are then
  replaced with the real post addresses before submission.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Rules we followed

- All four posts come from one public X account, never @makefunai, one post
  per make.fun post, posted inside the bounty window.
- Nothing bought, botted or self-made: no engagement was paid for, and we
  never reposted, quoted or liked our own posts.
- No code or text copied from any other entrant; the captions and this
  program were written fresh for this entry.
