/** The shop: sign, shelves, tiles and buttons. */

import type { IT_SHOP } from './it_shop';

export const EN_SHOP: Record<keyof typeof IT_SHOP, string> = {
  'shop.section': 'Shop',
  'shop.coins': '{n} coins',
  'shop.next': 'Next unlock',
  'shop.nextNow': 'You can take it now · {n} coins',
  'shop.nextMissing': '{a} coins short of {b}',
  'shop.sign': 'The Gold Coin',
  'shop.purse': 'Purse',
  'shop.earnHint': 'Coins come from quests, bosses and deeds: nothing here expires.',
  'shop.hint': 'Pick an item to see it up close.',
  'shop.shelf.companion': 'Companions',
  'shop.shelf.theme': 'Themes',
  'shop.shelf.token': 'Provisions',
  'shop.shelfCount': '{a} of {b}',
  'shop.shelfCountAria': 'you own {a} of {b}',
  'shop.rarity.common': 'Common',
  'shop.rarity.rare': 'Rare',
  'shop.rarity.epic': 'Epic',
  'shop.rarity.legendary': 'Legendary',
  'shop.reset.theme': 'DEFAULT',
  'shop.reset.themeAria': 'Default theme',
  'shop.reset.companion': 'NONE',
  'shop.reset.companionAria': 'None of the companions',

  // The tiles: a few letters, one line
  'shop.tile.short': '{n} more',
  'shop.tile.buy': 'in reach',
  'shop.tile.owned': 'yours',
  'shop.tile.worn': 'in use',
  'shop.tile.full': 'maxed out',

  // The button under the chosen item
  'shop.buy': 'BUY',
  'shop.buyAria': 'Buy {x} for {n} coins',
  'shop.missing': '{n} TO GO',
  'shop.missingAria': '{x}: {n} to go',
  'shop.wear': 'WEAR',
  'shop.wearAria': 'Wear {x}',
  'shop.takeOff': 'TAKE OFF',
  'shop.takeOffAria': 'Take off {x}',
  'shop.full': 'YOU ALREADY HOLD THE MOST',
};
