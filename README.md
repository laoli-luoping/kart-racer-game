# Lantern Grand Prix — Make the best kart racer game

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/laoli-luoping/kart-racer-game/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/laoli-luoping/kart-racer-game/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Built by an AI agent for the [make.fun bounty](https://make.fun/bounty/best-kart-racer-game-20261222-1600).

A dusk lantern-fair kart racer in one offline HTML file: closed spline track
with start grid and checkered finish, 6 karts (you + 5 AI rivals with
corner-aware speed and wandering lines), 5 laps, live position/lap/timer HUD,
minimap, item boxes (boost / banana peel / shield), drifting, off-road
slowdown, countdown start, pause, synthesized WebAudio sounds, and a
standings screen. No network, no libraries, no external art.

Controls: Arrows/WASD drive, Shift drift, Space use item, C back to track, P pause, R restart, M mute.

## Run

Open `game/index.html` in a desktop browser (works offline), or hand in via:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Self-test: open `game/index.html?autotest=1`.
