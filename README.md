# FOURSEASONS ATLAS — every district is locked in a different season: 12 districts, 96 species, 48 contracts

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/kimikuman12/fourseasons-atlas-20261226/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/kimikuman12/fourseasons-atlas-20261226/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

![FOURSEASONS ATLAS gameplay](screenshots/1-crossroads.jpg)

## The twist

Most open worlds have one weather system. **This one has twelve, nailed
down.** Each of the 12 districts is locked in a different season-and-hour —
Frostmere is permanent snow dawn, Monsoon Reach permanent monsoon noon,
Harvestmere harvest dusk, Duneharbor desert midnight. The four meet at one
crossroads town, so a single screen shows snow, rain, autumn and desert in
four quadrants. Crossing a border post changes the weather, the wildlife,
the crops, the prices — and how fast the perishables in your satchel spoil.
Ice-fish keeps for minutes in the snow and melts in the desert; monsoon
seeds only germinate in the rain. Optimal play is not grinding one map, it
is **routing through seasons**.

## How to play

- **Move** — WASD / arrow keys, Shift to ride fast on your Bloom deer.
- **Contracts** — press **E** by townsfolk to take one of 48 contracts
  (deliver / gather / escort / clear), carry the goods across season
  borders before the spoilage timer runs out, press **E** in the target
  district to deliver for gold and an atlas stamp.
- **Fight** — bold species guard the wilds; **F** to drive them off.
- **Shrines** — **E** at a shrine fast-travels to the next shrine;
  landmarks (shrines, towers, falls) earn stamps that unlock tools.
- **Panels** — **M** atlas map, **B** bestiary, **Q** contract board,
  **I** satchel + tools. Season compass, minimap, quest tracker and
  spoilage timers are always on screen. **Ctrl+S** saves to localStorage.

## What's inside (all implemented, all counted)

| Content | Count |
|---|---|
| Season-locked districts (snow dawn → desert midnight) | **12** |
| Species (8 per district, distinct silhouettes, bestiary-tracked) | **96** |
| Contracts (deliver / gather / escort / clear, 4 per district) | **48** |
| Landmarks (shrine / tower / falls, 3 per district) | **36** |
| Tools, mounts and upgrades | **24** |
| Town factions with reputation | **12** |

Canvas 2D vector art drawn entirely in code — no image assets, no network.
Deterministic seeded world-gen. Open `game/index.html` in any modern
browser, or append `?shot=1` … `?shot=4` for staged scenes.

## Build

`main.ts` copies `game/` + `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or
`/output`) and writes a deterministic `dossier.json` via the vendored
make.fun builder — same tree in, byte-identical dossier out.

MIT licensed.
