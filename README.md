# Loopwood: Every Morning Again

![Loopwood: Every Morning Again](release/cover.png)

A top-down pixel-art adventure about living the same morning over and over.

You wake in the Hollow Glade beside an old sundial. When its shadow reaches the mark, or your hearts run out, the morning starts again. Every token you carried is banked, and you spend them on upgrades that carry over: faster feet, a longer dawn, a sharper sword. Each loop gets you a little further: a village, a forge, a burning frontier, a frozen pass, a city of lanterns, and the question of who stopped the clock.

- **Play in your browser:** _itch.io link coming soon_
- **Made by:** Sarcasto Gaming

## Features

- An incremental time loop: short runs, permanent upgrades, and a world that opens up as you grow stronger.
- Over a dozen regions, from forest and village to desert, moor and a sunken clockwork foundry.
- Swordplay, plus spells you earn along the way: orbiting knives, chain lightning, a beam of sunlight, and an echo of yourself.
- Puzzles worked out from clues scattered through the world, with no hand-holding.
- Odd jobs and stories in the city of Varenhall, a stealthy palace, and a finale at the top of a clock tower.
- Your save lives in your browser, and you can export it as a code to back it up or move it.

## Controls

| Action | Keys |
|---|---|
| Walk | WASD or arrows (touch: hold where you want to go) |
| Talk, read, use | E or Numpad Enter |
| Strike | Space or Numpad 5 |
| Dash | Numpad 0 |
| Chain Bolt, Prism Lance, Echo Bell (once learned) | Numpad 1, 2, 3 |
| Satchel and journal | Tab |
| End the loop early and bank your purse | Hold P for 2.5 seconds |
| Upgrade screen | 1 to 6 buy, Enter starts the next loop |

Gamepads are supported. Every key and button can be changed in the game under Settings, Controls, and the in-game Tutorial tab explains each spell as it opens up.

## Running it yourself

The whole game is one file: `index.html`. Open it in any modern browser. It needs an internet connection only for its fonts.

## Tester wiki (spoilers!)

The `wiki/` folder holds a full guide for testers. It covers every region, enemy, upgrade, item, quest, character and puzzle solution, plus every line of text in the game. **It spoils the whole story**, so skip it if you want to play fresh.

The guide is generated from `index.html`. To rebuild it after changing the game, run `node wiki/build.mjs` (needs Node.js and Chrome or Edge). The built pages are in `wiki/out/`. See [wiki/README.md](wiki/README.md) for details.

## Credits

- Game design and direction: Sarcasto Gaming
- Code, writing and pixel art made with the help of Claude (Anthropic)
- Fonts: [Jacquard 12](https://fonts.google.com/specimen/Jacquard+12) and [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans), both under the SIL Open Font License, served by Google Fonts

## License

MIT. See [LICENSE](LICENSE). You may use, change and share this game, as long as you keep the copyright notice.

## QA sweep

Before each release, run `node qa/run.mjs` (needs Node.js and Chrome or Edge). It plays the game in a hidden browser at five stages of progress. It covers every character's dialogue, every quest step, the shop and bag, every region, all 50 Spire floors and 10 sanctums, every upgrade level, save codes and number formats. It prints any errors and warnings. A clean run ends with `Errors: 0`. The one known warning, `save round trip: field tl changed`, comes from the sweep's own test saves and is harmless. Add `--serve` to watch it in a browser instead.

Release routine: change the game, run the QA sweep, rebuild the wiki, rebuild `release/loopwood-itch.zip`, then commit and push.
