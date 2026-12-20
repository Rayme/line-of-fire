# AGENTS.md — LINE OF FIRE

This file is for AI coding agents working in this repository. Read it before changing code.

## Project

LINE OF FIRE is a self-contained, offline-capable 3D first-person shooter built with Three.js, plain JavaScript, HTML, and CSS. It is a single-player static web game with a minimalist line-art style.

- Entry point: `src/index.html`
- Runtime bundle: `src/main.js` -> `dist/game.js`
- Build output: `dist/` and root `LINE_OF_FIRE.html`
- Do **not** edit generated files: `dist/game.js`, `dist/LineOfFire.html`, `LINE_OF_FIRE.html`. Edit `src/` and rebuild.

## Source map

| Area | Files |
| --- | --- |
| Game loop, modes, pointer lock, deployment/run stats, enemy-shot resolution | `src/main.js` |
| Endless arena (深井), live reinforcement director, menu camera | `src/endless.js` (`buildEndless`), `src/pit-director.js` (`EndlessDirector`), `src/mission.js` (`endlessRecord`, `maps`), `src/folds.js` (`collection.endless`) |
| Hotel corridors, route, navigation nodes, guard specs, exit trigger | `src/hotel.js` |
| Collision, ray/sight queries, interior training map, materials | `src/world.js` |
| First-person movement, camera, Q/E lean, weapon pose, player damage | `src/player.js`, `src/peek.js` |
| Enemy models, vision, Mozambique AI, cover/peek behavior, hitboxes | `src/enemies.js`, `src/tactics.js` |
| Jointed arm/hand rig, stride clock, planted soles, two-bone IK | `src/character-rig.js`, `src/gait.js` |
| Default costume, cut patterns, shoulder view and motion gallery | `src/guards/masquerade.js`, `src/guards/tailoring.js`, `src/shoulder.js`, `src/showroom.js` |
| Sidearm mesh and first-person weapon volumes | `src/weapon-model.js`, `src/weapon-collision.js` |
| HUD, menus, pause, results | `src/ui.js`, `src/index.html`, `src/style.css` |
| Procedural audio, synthesized BGM and its look-ahead scheduler | `src/audio.js`, `src/music.js` |
| Bullet tracers, muzzle effects, blood, casings | `src/effects.js` |
| Input and pointer lock | `src/input.js` |
| Regression, browser QA, and build checks | `test/regression.js`, `test/browser-checks.js`, `test/build-checks.mjs` |

Additional design/deployment docs:

- `README.md`
- `MODDING.md` — where to modify characters/maps
- `DEPLOY_CLOUDFLARE.md` — Pages and Workers deployment
- `wrangler.jsonc` — optional Workers Static Assets config

## Commands

```powershell
npm ci
npm run build
npm run serve
```

- `npm run build` runs `build.mjs`, bundles with esbuild, writes `dist/`, and produces root `LINE_OF_FIRE.html`.
- `npm run serve` serves `dist/index.html` at <http://127.0.0.1:4173/>.
- If a restricted local process sandbox blocks esbuild's Node child process, use `build-cli.cmd` on Windows.

Deployment:

- Cloudflare Pages (recommended): build command `npm run build`, output directory `dist`.
- Workers Static Assets alternative: `wrangler.jsonc` points `assets.directory` to `./dist`; deploy command `npx wrangler deploy`; preview command `npx wrangler preview`.

## Gameplay invariants

Do not break these when changing art or layout:

1. **No health bar.** Player condition is communicated through screen effects, movement, breathing, and heartbeat.
2. **Headshot = instant death** for player and enemies.
3. **Three torso hits incapacitate an enemy.** Earlier torso hits stagger it. In story chapters the player becomes critical after two torso hits and dies on the third. In 深井 (endless) the player's torso threshold is doubled: 1–3 hits wounded, 4–5 critical, 6 down (`world.playerBodyHits = 6`); a headshot still kills in one in every mode. Enemies always keep three torso hits and one headshot.
4. **Enemies use the Mozambique drill:** body, body, head. Preserve the red aim laser and its switch toward the head on the final shot.
5. **Player/enemy hitboxes are invisible proxies.** In `src/enemies.js`, `addHit(...)`, `getHeadSphere()`, and `getChestPoint()` must match the visible model. The head hitbox currently sits at about `y = 1.66`.
6. **Map helper units:** in `World.addBox`, `x`/`z` are the center and `y` is the bottom, not the center. Player `stepHeight` is `0.44`.
7. **Stairs and three levels must stay traversable:** ground, 3 m terrace, 6 m catwalk. Verify all stair routes after map edits.
8. **Cover/rail logic:** solid boxes block movement and bullets; railings block movement but not bullets.
9. **No external CDN or asset dependency.** The final `LINE_OF_FIRE.html` must work offline. If adding glTF/textures, add a real asset pipeline and document it.
10. **Performance target:** keep the arena playable at 60 fps on a normal desktop GPU.
11. **Debug API:** keep `window.__LOF` working for automated browser testing unless the user explicitly asks to remove it.
12. **Endless (深井) has no exit, checkpoint or victory.** Death alone ends the run; the director ramps to a 4–8 guard cap, staggers bursts, allows recovery after 5 seconds without damage, and retires corpses. Only the Pit locks the third shot to its telegraphed position. Keep `world.spawnPoints` inside `world.arenaZone`, `world.maxGuards` large enough for live guards + corpses, and the director gated off when `debugNoAI` is true. It writes `lof.endless.v1` and `lof.badges.v1.endless` only for eligible runs.
13. **Music stays procedural and offline.** `src/music.js` synthesizes a shared 16-bar foundation, rotating phrases, gunshot-responsive dynamics and a Pit layer; no audio files/CDN or hidden AI cues. Keep all paths on `Music.bus` → `AudioEngine.master` so `M` mutes them with the sound effects, and keep `Game.loop` feeding `AudioEngine.updateMusic(dt, state, endless)` (full in play, ducked elsewhere). The first gesture unlocks audio via `wakeAudio`; node tests run with no AudioContext, so `init()`/`updateMusic()` must stay no-ops without Web Audio.

## Verification

After code changes:

1. Run `npm run build` and confirm `dist/index.html`, `dist/game.js`, and `LINE_OF_FIRE.html` are produced.
2. Open the local server and check the browser console for errors.
3. Check: start menu and map selection (including the fifth endless card), pointer lock, WASD, Q/E lean and exposed headshots, pause/resume, reload, one headshot kill, three torso-hit down, all stair routes, victory/death overlays and retained third-person death camera on all maps; in 深井 check live refills, no victory after a wipe, death-only survival report and saved records; hear the BGM start after the first gesture, duck on pause/menu, and mute together with SFX on M.
4. Use `window.__LOF` for scripted checks when a browser automation tool is available:

```js
window.__LOF.debugState()
window.__LOF.debugTeleport(0, 0, -11)
window.__LOF.debugLook(0, -0.05)
window.__LOF.debugAimAt(0, 'head')
window.__LOF.debugFire()
window.__LOF.debugDamage('body')
window.__LOF.debugNeutralizeAll()
```

## Change discipline

- Work on a Git branch, keep each change focused, and do not rewrite the engine unless asked.
- Preserve the visual language: dark arena, thin pale edges, red accent, blocky human silhouettes, no external UI framework.
- When changing character proportions or map heights, update all affected hitboxes, spawn positions, AI zones, and collision surfaces together.
- For deployment, Cloudflare Pages is already connected; push to `main` after committing. Do not commit `node_modules/`.
