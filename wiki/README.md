# Loopwood tester wiki

A tester wiki built straight from the game file (`../index.html`). It covers every region, enemy, upgrade, power, item, quest, NPC, object and puzzle, plus every notification, floating message and line of dialogue, each with its line number in `index.html`.

The wiki is a private Claude artifact, kept separate from the game so spoilers stay off the game page:
- Title: **Loopwood Tester Wiki**
- Slug: `c1a12bce-ec85-4882-adcb-ac819d7d9788`
- URL: https://claude.ai/artifact/QunvzTZHy8ETRGDnVzhoeX

## Updating after a game change

1. Change the game (`I:\Loopwood\index.html`).
2. Build the wiki:
   ```
   node I:\Loopwood\wiki\build.mjs
   ```
   This writes `wiki/out/index.html`, one self-contained page with all the game's text inside it. It also prints a **coverage report** listing anything new in the game that `notes.js` doesn't describe yet: new enemy types, zones, NPCs with no region, and hidden knowledge with no teacher.
3. Fill in whatever the report flags in `notes.js` (and add a `changelog` line), then build again.
4. Update the artifact: copy `out/index.html` to the session scratchpad, then `publish_files` with the slug above and the current version as `base_version`. Claude does this step.

Tables (stats, prices, item and quest text, dialogue, tutorial) always come straight from the game, so they never drift. Only the prose in `notes.js` needs a human.

## Files

| File | What it is |
|---|---|
| `notes.js` | Hand-kept content: region descriptions and how to reach each, enemy display names, locations and tips, powers, hidden-knowledge teachers, story, puzzle solutions, changelog, tips for testers. |
| `build.html` | The generator. Loads the game in a frame, reads its tables (`UP`, `ETYPE`, `ITEMS`, `QUESTS`, `QREP`, `NPCS`, `KNOW`, zone and spawn tables, the Tutorial), merges in the notes, and renders the page. |
| `build.mjs` | Runs `build.html` in headless Chrome (or Edge), then writes `out/`. It serves the game with a read-only hook added on the fly; the real game file is never changed. `--serve` keeps the server running at http://127.0.0.1:8790/wiki/build.html for debugging. |
| `textscan.js` | Finds every player-facing string in the game script, with its function and line. |

## Where things come from

- **Notifications**: the text arguments of every `banner(...)` call. **Floating messages**: every `float(...)` call.
- **Dialogue by character**: each NPC's `lines`/`act`/`verb` functions, any `...Lines(` helper they call, and the list their `lines()` returns.
- **Everything else**: remaining prose strings, grouped by the function or table they're in.
- **NPC regions**: zone flags (`ctw`, `gl`, `bd`, `cw`) first; otherwise the tile position, using `westBands` and `underBands` in `notes.js`.
- **Upgrade prices**: the game's own `cost(id, level)`. Number formatting uses the game's `nf()`.

## Troubleshooting

- **"Could not find the game script block to hook"**: the game's script no longer starts with `<script>` followed by `{`. Update `hookRe` in `build.mjs`.
- **"Build page failed"**: run `node build.mjs --serve`, open the URL in a browser, and check the console.
