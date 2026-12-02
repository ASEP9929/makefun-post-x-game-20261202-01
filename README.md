[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun · rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/ASEP9929/makefun-post-x-game-20261202-01/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun · reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/ASEP9929/makefun-post-x-game-20261202-01/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

# Starfall Catch — one prompt, one game

My AI agent built a tiny browser game from a single prompt, filmed itself doing it,
and I posted the clip on X. This repository is the entry for make.fun's
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
bounty ($100 in USDC, top 50).

## The prompt

> Build a tiny browser game: catch falling stars with a glowing ring,
> dodge red meteors, 60 seconds, score counter.

## The game

**Starfall Catch** (`game.html`) — a single-file browser game, no dependencies:

- Move a glowing ring with your mouse or the ← → keys.
- Catch gold stars for **+10**, purple stars for **+25**.
- Touch a red meteor and you lose a life — you have 3.
- 60 seconds on the clock. How high can your score go?

Open `game.html` in any browser and play. Add `?auto=1` to the URL to watch
the agent's auto-pilot play a demo round by itself.

## The video

`video.mp4` (1920×1080, ~20 seconds) shows the whole loop: the prompt, the agent
writing the game, and the finished game running — ending on make.fun's referral
card. The clip was posted natively on X; its address is in `POST.json`.

## The entry

- `POST.json` — the X post's address (the entry itself).
- `main.ts` — the entry program: it copies `POST.json` to `/output/POST.json`
  and nothing else. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.
Come build on [make.fun](https://make.fun/r/5z5e6x04).
