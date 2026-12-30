/**
 * I temi in vendita e quanto sono rari.
 *
 * Il prezzo non sta qui: lo decide la rarita', in un posto solo, cosi' il
 * bilanciamento si ritocca senza scorrere ventiquattro articoli.
 */

export const RARITIES = ['common', 'rare', 'epic', 'legendary'] as const;
export type Rarity = (typeof RARITIES)[number];

export const THEME_RARITY = {
  'theme:crypt': 'common',
  'theme:forge': 'common',
  'theme:ocean': 'common',
  'theme:forest': 'common',
  'theme:desert': 'common',
  'theme:snow': 'common',
  'theme:autumn': 'common',
  'theme:gameboy': 'rare',
  'theme:parchment': 'rare',
  'theme:sakura': 'rare',
  'theme:swamp': 'rare',
  'theme:library': 'rare',
  'theme:tavern': 'rare',
  'theme:observatory': 'rare',
  'theme:alchemy': 'rare',
  'theme:volcano': 'epic',
  'theme:cathedral': 'epic',
  'theme:clockwork': 'epic',
  'theme:neon': 'epic',
  'theme:terminal': 'epic',
  'theme:hoard': 'legendary',
  'theme:cosmos': 'legendary',
  'theme:aurora': 'legendary',
  'theme:royal': 'legendary',
} as const satisfies Record<string, Rarity>;

export type ThemeId = keyof typeof THEME_RARITY;
export const THEME_IDS = Object.keys(THEME_RARITY) as ThemeId[];
