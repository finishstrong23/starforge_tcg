# Shattered Reach art manifest

The [per-file prompt catalog](docs/ART_PROMPTS.md) lists the sizes, paths and briefs for all current art. See [visual review and style guide](docs/ART_REVIEW.md) for the baseline inventory and composition rules.

| Set | Count | Location relative to public |
| --- | ---: | --- |
| Faction cards and curses | 178 | `cards/{id}.webp` |
| Standard and elite opponents | 25 | `art/dungeon/enemies/{id}.webp` |
| Bosses | 3 | `art/dungeon/bosses/{id}.webp` |
| Faction portraits | 4 | `art/dungeon/factions/{faction}.webp` |
| Backgrounds | 14 | `art/dungeon/backgrounds/{scene}.webp` |
| Relics and potions | 40 | `art/dungeon/{relics,potions}/{id}.webp` |
| HUD, resources, intents, effects, blessings, rifts and map | 54 | SVGs in `art/dungeon/{ui,status,potions/effects,blessings,rifts,map}` |
| Standalone frames | 4 | `art/tcg/{faction}.svg` |

[The registry](src/dungeon/assets/artRegistry.ts) is the source of runtime URLs. Run `npm test -- --runInBand tests/roguelite/artRegistry.test.ts` to check coverage. Classic frames are deliberately separate from the dungeon.
