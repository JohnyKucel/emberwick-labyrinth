# emberwick-labyrinth

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/JohnyKucel/emberwick-labyrinth/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/JohnyKucel/emberwick-labyrinth/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

Emberwick Labyrinth — a timed hedge maze. Find the brass key hidden deep in the hedge, gather amber shards, and reach the golden EXIT gate before par runs out. Your parchment map fills in as you explore: walked paths turn warm, the fog lifts, and the gate beacons from the corner. Three difficulties (Stroll, Quest, Ordeal), levels that grow bigger and more braided, a run timed and counted in steps and score, click-to-walk pathfinding, sprint, pause, and synthesized WebAudio sound. All art is drawn in code on a canvas; the game is one static HTML file with no network requests.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Controls: WASD / arrow keys walk, Shift sprints, click any path to auto-walk there, R restarts the level, P pauses, M mutes. Beat par for a time bonus, waste fewer steps for a step bonus, and collect every amber shard for a perfect-run bonus.

Build the entry dossier (copies `game/` and `screenshots/` out and writes `dossier.json`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jy3a6hm3&utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
