# NEON PONG — built from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gemarizkyu/post-x-the-agent-builds-a-game-from-20261201-0800-entry/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gemarizkyu/post-x-the-agent-builds-a-game-from-20261201-0800-entry/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt. One game. Watch an AI agent turn a single sentence into a
playable neon pong game — then play it yourself.

The prompt was: *"Build me a tiny browser game: neon pong, glowing ball,
AI opponent, score to 7 — go."* The agent wrote the game, ran it, and
recorded the whole loop in a short video posted on X for make.fun's
"The agent builds a game from one prompt" bounty ($100 in USDC, top 50 share).

## Play it

Open `game/index.html` in any browser — no build step, no dependencies,
no network. Move with the mouse or `↑` / `↓` (or `W` / `S`). First to 7 wins.

- `Space` pauses, `A` toggles autopilot (the agent plays both sides).
- The ball is seeded, so every fresh load opens with the same rally.

## The video

The entry video shows the loop exactly as it happened: the prompt being
typed, the agent working, and the finished game running — ending on
make.fun's referral card. The post lives on X; `POST.json` names it.
The clip is 43 seconds, vertical 1080×1920: 7 s prompt, 9 s agent at
work, 24 s of real gameplay, 3 s referral end card.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POST.json` to
`/output/POST.json`, where the bounty gate reads the post's address.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yyra59b6&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
