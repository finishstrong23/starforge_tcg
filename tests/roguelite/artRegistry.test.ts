import { statSync } from 'node:fs';
import { join } from 'node:path';
import { CARD_POOL } from '../../src/dungeon/data/cards';
import { CURSE_POOL } from '../../src/dungeon/data/curses';
import { ENEMY_POOL } from '../../src/dungeon/data/enemies';
import { RELIC_POOL } from '../../src/dungeon/data/relics';
import { POTION_POOL } from '../../src/dungeon/data/potions';
import { BLESSING_POOL } from '../../src/dungeon/data/blessings';
import {
  factionArt, factionResourceArt, getBlessingArt, getCardArt, getCombatArt,
  getEnemyArt, getPotionArt, getRelicArt, intentArt, mapNodeArt, potionEffectArt,
  riftArt, sceneArt, statusArt, uiArt,
} from '../../src/dungeon/assets/artRegistry';

// Jest runs under Node without Vite's import.meta.env.BASE_URL.
jest.mock('../../src/dungeon/assets/assetUrl', () => ({ assetUrl: (path: string) => path }));

it('resolves every dungeon illustration and icon to a nonempty public asset', () => {
  const paths = [
    ...CARD_POOL.map(card => getCardArt(card.id)),
    ...CURSE_POOL.map(curse => getCardArt('CURSE-' + curse.id)),
    ...ENEMY_POOL.map(enemy => getEnemyArt(enemy.id, enemy.isBoss)),
    ...RELIC_POOL.map(relic => getRelicArt(relic.id)),
    ...POTION_POOL.map(potion => getPotionArt(potion.id)),
    ...BLESSING_POOL.map(blessing => getBlessingArt(blessing.id)),
    ...[factionArt, factionResourceArt, intentArt, mapNodeArt, potionEffectArt,
      riftArt, sceneArt, statusArt, uiArt].flatMap(group => Object.values(group)),
  ];
  for (const path of paths) {
    const file = statSync(join(__dirname, '../../public', path));
    expect(file.isFile() && file.size > 0).toBe(true);
  }
});

it('uses distinct combat scenes and a shared boss arena', () => {
  const acts = [1, 2, 3] as const;
  expect(new Set(acts.map(act => getCombatArt(act))).size).toBe(3);
  for (const act of acts) expect(getCombatArt(act, true)).toBe(sceneArt.boss);
});
