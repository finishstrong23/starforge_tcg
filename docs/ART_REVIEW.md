# Shattered Reach art review

Baseline 2e1a206 • Vite dev server • Chrome at 1366 × 768 • seed `reach-art`

I reviewed reducer-generated snapshots in the live React views. For the two endings the browser fixture allowed ended snapshots to load just for the capture. Normal save code discards them. I also checked the hand hover, all three normal arenas and all three bosses.

## What the player sees

| Screen | Finding and design response |
| --- | --- |
| Run setup | The sunny courtyard competes with the left panel. The generic explosion repeats in a much wider crop below. Put a recognizable basalt creature in both crops and light the far right of the courtyard. |
| Draft | The oversized outlined flags and central diagram distract from the picks. Frame them with the distant ribs of an armory. |
| Blessing | The same flags sit behind three offers. Move light above the central row and use a high sanctuary. |
| Map | Small symbols recede into saturated orange cliffs. Put four routes on a quieter atmospheric vista with bright, distinct silhouettes at the nodes. |
| Combat and hover | The cards occupy about 150 px each, with a much smaller square for the actual picture. The pastel scout floats over a rendered arena. A close focal point needs to survive both scales. Act 3’s Chrono Leech shows only LCH. |
| Elite | The Sunfire Herald resembles a small lamp. Give elites a second silhouette, such as flared wings or enormous pistons. |
| Boss | The Titan, Shepherd and Starforged sit on near-identical crown tiles over the same geometric flags. Give each a different source of light, mass and posture against one monumental arena. |
| Reward and treasure | Both use the treasury. The extra chest relic sits below the cards. Keep the lower center quiet and light the vault from the sides. |
| Shop | A bright generic bazaar surrounds the wares. Carry forge metal into the stalls and leave the center in shade. |
| Rest | The leafy greenhouse is a welcome pause. Keep the greenery, with thermal water and forge masonry around it. |
| Event | A large abstract marker sits directly under the writing. Suggest a derelict relay off to one side, leaving room for all 24 stories. |
| Victory and defeat | Nearly identical flags and pedestals flatten both outcomes. Open a sunrise above the Reach on victory and bury the same structure in cold ash on defeat. |

## Baseline inventory

The live references are in `src/dungeon/assets/artRegistry.ts` except for the combat picker. Counts below refer to the original tree. The per-file inventory in the prompts follows the replacement IDs.

* **Cards** — 176 ID SVGs, 44 per faction. All resolve, but small variations on flat symbols stand in for individual illustrations. The two generated curse IDs `CURSE-void_debt` and `CURSE-glass_splinter` lack files. No TCG frames exist.
* **Opponents** — 20 standard SVGs, four elites and three bosses. Only `E3-06` is missing in the five requested pools. Summons are three name-based combat records without portrait IDs.
* **Items** — all 26 relics, 14 potions, nine effect categories and six blessings have SVG tiles. The 24 events share one backdrop. No individual event portraits are requested by the views.
* **HUD** — all nine statuses, six intents, seven map nodes, four rifts, four resources and nine general UI pieces have SVGs. The latter cover the back, two piles, gold, removal, log and three tutorial icons. All need the same edge and light treatment.
* **Factions** — the active Pyroclast SVG and three hidden PNGs are registered. The old Pyroclast and Phantom Corsairs PNGs are unused.
* **Scenes** — of 16 PNGs, the courtyard, overworld, bazaar without crystals, greenhouse without crystals, simple treasury and Pyroclast arena are live. The registry’s simple canyon is bypassed. Other unused images are three ash gardens, canyon crossing, three alternate rest locations and two alternate shops. Of ten SVGs, boss, draft, blessing, event and both endings are visible placeholders. Combat, rest, reward and shop SVGs are unused.
* **Legacy** — 26 display-name PNGs in `public/cards` have no loader. Both the hand and played powers use IDs. The old README’s name matching and list-cards command are absent. Three unregistered v2 pilot PNGs are studies. The root Luminar Acolyte and three src/assets PNGs are outside the dungeon pipeline. Legacy shell components point at remote images. Keep unrelated source material outside this pass.

## Direction — the basalt observatory

An abandoned astronomical forge ties the game together. Repeat split rings, wedge-cut stone and pinpoints of incandescent metal. Build forms from large facets, a dark contact edge and one sharp reflected rim. Use painterly atmospheric depth behind the same shapes. Keep lettering, rules and values in the UI.

| Family | Shadow / body / light | Shape language |
| --- | --- | --- |
| Pyroclast | #221927 / #e34c22 / #ffda75 | Overlapping lava scales, horn crescents, vented seams |
| Cogsmiths | #102337 / #b97542 / #62eafa | Riveted brass, machined teeth, blue arc light |
| Luminar | #30254a / #efb747 / #fff5cc | Ivory masks, concentric halos, sun rays |
| Warp Riders | #1a133f / #974be9 / #53ffe2 | Torn ellipses, displaced edges and doubled profiles |
| Surface | #243651 / #bc5938 / #ffcc80 | Wind-cut ochre spires, open turquoise distance |
| Inner Forge | #25182a / #ba3621 / #ffab44 | Furnace mouths, iron vaults and hot underlight |
| Deep Below | #10132e / #50358b / #71f6ed | Violet chasms, suspended rings, cold reflected light |

* **Cards** — one action in a square. Center the critical gesture inside the middle two thirds. Use a 6–10 px contour at 512 px and narrow bright edge breaks. Let direction show attack, enclosure show defense and recurring orbits show powers. Check at hand and preview sizes.
* **Enemies and bosses** — silhouette against local act light, readable eyes or core, close three-quarter poses. Give bosses subordinate shapes that tell the story of their phases. Keep the brightest point off the health and intent rows.
* **Relics and potions** — individual material studies, angled like objects on a workbench, with one polished edge and colored bounce. Use distinct bottle profiles and stoppers.
* **Icons** — transparent perimeter, bold negative spaces, about 2 px of dark separation at 32 px. Each silhouette must work without color. Reduce internal detail before shrinking an icon.
* **Scenes** — 16:9, distant soft values and crisp foreground edges. Light from the upper left or a visible furnace. Hold the center and bottom third quiet for the opponent, text and hand.
* **Classic collection** — standalone SVG overlays. A square opening keeps the entire card image, with an empty name rail, rules well, cost gem, rarity socket and optional paired minion plates. Keep these out of dungeon rendering.

## Delivered artwork and verification

The [prompt catalog](ART_PROMPTS.md) covers 264 WebPs, 54 interface SVGs and four frame SVGs. The new set occupies 12.24 MiB on disk. The largest card is 67,314 bytes and the largest scene is 201,124 bytes. Vite copies public files separately from the bundles measured by the performance script.

I rendered all 176 cards with their faction frames, then checked the same seeded dungeon views again. The hand and preview fill the existing image window. Compact cards retain the full square. Oil Flask and Volcano were recomposed after checking the wider crop. Chrono Leech now appears in the Deep Below and the three bosses share an eclipse arena.

The comparisons show the original above the replacement at 1366 × 768. [Setup](art-review/setup.webp) · [Map](art-review/map.webp) · [Combat](art-review/combat.webp) · [Boss](art-review/boss.webp) · [Shop](art-review/shop.webp) · [Rest](art-review/rest.webp)

### Using the classic frames

![Four classic frames with the first card of each faction](art-review/frames.webp)

Each file under `public/art/tcg/` is a standalone 640 × 896 overlay. Place the square illustration behind it at x 68, y 112, width and height 504. Overlay live text in the name rail and rules area. Center the cost at (73, 72), attack at (71, 824) and health at (569, 824). Hide the `minion-stats` group on non-minions and change the fill of `rarity-inlay` to set rarity. Use separate SVG images or namespace the internal IDs when inlining more than one frame.
