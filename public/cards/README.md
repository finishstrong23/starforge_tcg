# Card illustrations

The dungeon loads one square WebP per card ID through `getCardArt` in [artRegistry.ts](../../src/dungeon/assets/artRegistry.ts). For instance, replacing `P-001.webp` changes Cinder Strike in the hand and the larger preview. Upgrades reuse the same image. Generated curses use `CURSE-<id>.webp`.

Export at 512 × 512, below 300 KB. Keep the action near the center and inspect at small size. Do not bake in the cost, name or rules. See [the art review](../../docs/ART_REVIEW.md) and [individual prompts](../../docs/ART_PROMPTS.md).

The display-name PNGs here are legacy artwork. The current client does not scan filenames, resolve aliases or fall back to them. Keep their names intact for archival use.
