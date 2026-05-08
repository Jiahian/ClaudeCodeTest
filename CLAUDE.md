# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git workflow

After completing any meaningful unit of work — a feature, a fix, a refactor — commit and push immediately. Never leave work uncommitted at the end of a session.

Commit message format:
- One short imperative subject line (`Add runner swerve mechanic`, `Fix bullet pool not resetting body`)
- No period at the end
- If context is needed, add a blank line then a short body paragraph

```
git add <specific files>
git commit -m "subject line"
git push
```

Always add files explicitly by name rather than `git add .` to avoid accidentally staging unrelated files.

## Running the game

Open `index.html` directly in a browser, or serve it with any static file server:

```
npx serve .
python -m http.server 8080
```

There is no build step, no bundler, no package.json, and no test suite. Phaser 3 is loaded from CDN (`phaser@3.87.0`).

## Architecture

### Script load order (defined in index.html)

Scripts are plain `<script>` tags and must load in this order due to global dependencies:

1. `data/enemies.js`, `data/levels.js` — pure data, no deps
2. `entities/Bullet.js`, `entities/Enemy.js`, `entities/Player.js` — depend on Phaser + data globals
3. `textures.js` — depends on Phaser
4. `scenes/*.js` — depend on everything above
5. `game.js` — bootstrap, must be last

### Global state

`window.GS.state` (defined in `game.js`) is the live shared state object — `playerHp`, `score`, `level`, `waveNumber`, `totalWaves`. HUDScene reads it every frame; GameScene and Player write to it. There is no event bus.

`window.ENEMY_TYPES` and `window.LEVELS` are the data registries for enemies and level configurations.

### Scene flow

```
BootScene → MenuScene → GameScene ─┬→ LevelCompleteScene → GameScene (next level)
                                    └→ GameOverScene → MenuScene / GameScene
```

- **BootScene**: Calls `createAllTextures(scene)` to generate all pixel-art textures procedurally, then registers all animations. Runs once at startup.
- **HUDScene**: Launched as a parallel overlay by GameScene (`scene.launch`), not a replacement. Reads `GS.state` every update tick.
- **GameScene** manages the wave system: `waveIndex`, `spawnedCount`, and `aliveCount` track progress. A wave advances when `spawnedCount >= wave.count && aliveCount <= 0`.

### Textures

All sprites are pixel-art defined as 2D color arrays in `textures.js`. `_px()` creates a single static texture; `_sheet()` creates a spritesheet with named frames. All textures are registered in BootScene via `window.createAllTextures(scene)` and referenced by string key everywhere else (`'player'`, `'enemy_grunt'`, etc.).

### Entity pattern

`Enemy` is the base class. Subclasses (`Grunt`, `Runner`, `Brute`) override only `move(time, delta)` for their AI behaviour. `Runner` adds lateral swerve; `Brute` adds a proximity charge attack. To add a new enemy type: add its config to `data/enemies.js`, add its pixel-art frames to `textures.js`, register the animation in `BootScene`, create a subclass in `entities/Enemy.js`, and add a spawn branch in `GameScene._spawnEnemy`.

### Bullet pooling

Bullets use `physics.add.group({ classType: Bullet, maxSize: 60 })`. `Bullet.fire()` reactivates a pooled instance; `Bullet.preUpdate()` returns it to the pool when expired (1600 ms) or out of bounds.

### Level data

`window.LEVELS` is an array of 5 level configs. Each level has a `waves` array; each wave specifies `count`, `type`, `spawnInterval` (ms between spawns), and an optional `mixed` array (35% chance to substitute a different enemy type). `waveBreak` (ms) is the pause between waves.

### High score

Persisted to `localStorage` under the key `neonsiegeHi`.
