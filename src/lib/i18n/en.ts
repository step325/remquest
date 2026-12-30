/**
 * The English strings.
 *
 * Level titles (Novizio, Leggenda) are proper names and stay as they are, the
 * way a well-dubbed game leaves them. Monsters are plain creatures and have a
 * name in each language (en_monsters.ts).
 *
 * The `{n}`, `{a}`, `{b}`, `{p}` holes must match the Italian ones — a test
 * checks that they do.
 */

import { EN_BESTIARY } from './en_bestiary';
import { EN_CHESTS } from './en_chests';
import { EN_DECOR } from './en_decor';
import { EN_FRAMES } from './en_frames';
import { EN_HATS } from './en_hats';
import { EN_LORE } from './en_lore';
import { EN_PETS } from './en_pets';
import { EN_SCENES } from './en_scenes';
import { EN_STRIKES } from './en_strikes';
import { EN_MONSTERS } from './en_monsters';
import { EN_MUSIC } from './en_music';
import { EN_PANEL } from './en_panel';
import { EN_SHOP } from './en_shop';
import { EN_THEMES } from './en_themes';
import type { IT } from './it';

export const EN: Record<keyof typeof IT, string> = {
  // --- Tabs ---
  'tab.diario': 'Journal',
  'tab.cronache': 'Chronicle',
  'tab.bestiario': 'Bestiary',
  'tab.emporio': 'Shop',
  'tab.impostazioni': 'Settings',
  'tab.aria': 'Panel sections',

  // --- Header and stats ---
  'panel.level': 'Level {n}',
  'panel.lifetime': 'total XP',
  'panel.close': 'Close the panel',
  'panel.drag': 'Drag to move the panel',
  'panel.xpToNext': '{a} / {b} XP to level {n}',
  'panel.statXp': 'XP today',
  'panel.statCards': 'Cards done',
  'panel.statStreak': 'Day streak',
  'panel.statBest': 'Best',
  'panel.tokensOne': '1 streak token',
  'panel.tokensMany': '{n} streak tokens',
  'panel.tokensNote': 'each one absorbs a missed day',

  // --- Boss ---
  'boss.section': 'Boss of the day',
  'boss.none': 'Open your flashcards: the boss is measured on what RemNote queues up for you.',
  'boss.defeated': 'Boss down — today\'s goal reached',
  'boss.left': '{n} HP left · {p}% damage',
  'boss.hp': '{a} / {b} HP',
  'boss.cards': '{n} cards',

  // --- Exams ---
  'exams.section': 'Exams ahead',
  'exams.error': 'Could not read the exams: {n}',
  'exams.noDecks': 'No deck found in the knowledge base.{n}',
  'exams.noDates': 'No exam date in the {a} rem checked.{b}',
  'exams.unnamed': 'Untitled exam',
  'exams.searched': '{n} rem searched',
  'exams.unknownDate': 'date to check',
  'exams.today': 'today',
  'exams.tomorrow': 'tomorrow',
  'exams.inDays': 'in {n} days',
  'exams.past': 'past',

  // --- Missions and feats ---
  'missions.section': 'Daily quests',
  'mission.cards': '{n} cards done',
  'mission.xp': '{n} XP earned',
  'mission.queueClear': 'Queue cleared',
  'mission.bossDamage': '{n} damage to the boss',
  'mission.easy': '{n} cards known at once',
  'mission.firstWins': '{n} first wins',
  'mission.combo': 'Streak of {n} hits',
  'mission.crits': '{n} critical hits',
  'mission.notes': '{n} XP from notes',
  'feats.section': 'Deeds',
  'feat.cards': '{n} cards reviewed',
  'feat.xp': '{n} XP all time',
  'feat.streak': '{n} day streak',
  'feat.days': '{n} days of review',
  'feat.combo': 'Streak of {n} hits',
  'feat.boss': '{n} bosses defeated',
  'feat.bossFirst': 'First boss defeated',
  'feat.bestiaryPart': '{n} monsters in the bestiary',
  'feat.bestiaryFirst': 'Bestiary, first volume: {n} monsters',
  'feat.bestiary': 'Full bestiary',

  // --- Chronicle and bestiary ---
  'history.section': 'Last 30 days',
  'history.day': '{a}: {b} cards, {n} XP',
  'history.dayWon': ', boss defeated',
  'history.legend': '{a} days out of {b} · peak of {n} cards',
  'history.empty': 'No day recorded yet.',
  'bestiary.section': 'Bestiary',
  'bestiary.count': '{a} defeated · {b} met out of {n}',
  'bestiary.defeated': 'Defeated',
  'bestiary.seen': 'Met',
  'bestiary.unseen': 'Never met',

  // --- Shop ---
  ...EN_SHOP,

  // --- Goods ---
  'item.theme:gameboy': 'Pocket Green',
  'item.theme:gameboy.desc': 'Four greens and nothing else, like a handheld screen from 1989',
  'item.theme:crypt': 'Crypt',
  'item.theme:crypt.desc': 'Purple and bone, for reviewing at night',
  'item.theme:forge': 'Forge',
  'item.theme:forge.desc': 'Embers and wrought iron',
  'item.theme:parchment': 'Parchment',
  'item.theme:parchment.desc': 'Light paper and ink, for studying by day',
  'item.theme:alchemy': 'Laboratory',
  'item.theme:alchemy.desc': 'Greenish glassware and stains nobody will own up to. The lead is still lead',
  'item.theme:volcano': 'Volcano',
  'item.theme:volcano.desc': 'Obsidian and lava. Excellent view, terrible insurance',
  'item.theme:cathedral': 'Cathedral',
  'item.theme:cathedral.desc': 'Pale stone and coloured glass. Silence is included in the price',
  'item.theme:clockwork': 'Clockwork',
  'item.theme:clockwork.desc': 'Brass, oil and punctuality. The gears are not turning: union break',
  'item.theme:neon': 'Neon City',
  'item.theme:neon.desc': 'Three in the morning, two signs still lit and one more chapter',
  'item.theme:terminal': 'Terminal',
  'item.theme:terminal.desc': 'Green phosphor on black. Makes you look terribly busy',
  'item.theme:hoard': 'Dragon\'s Hoard',
  'item.theme:hoard.desc': 'Gold everywhere. The owner is asleep, or so he left word',
  'item.theme:cosmos': 'Cosmos',
  'item.theme:cosmos.desc': 'The void, a few stars and you, reviewing. It helps with proportion',
  'item.theme:aurora': 'Northern Lights',
  'item.theme:aurora.desc': 'The sky moves slowly. Minus thirty outside, revision inside',
  'item.theme:royal': 'Throne Room',
  'item.theme:royal.desc': 'Marble, gold and velvet. The throne is uncomfortable, but one does not say so',
  'item.pet:tome': 'Flying tome',
  'item.pet:tome.desc': 'A book that follows you and peeks at the answers',
  'item.pet:cat': 'Kitten',
  'item.pet:cat.desc': 'Indifferent to your progress, as tradition demands',
  'item.pet:owl': 'Owl',
  'item.pet:owl.desc': 'Awake whenever you are',
  'item.pet:dragonling': 'Dragonling',
  'item.pet:dragonling.desc': 'Small for now, but taking notes',
  'item.pet:ghostling': 'Ghostling',
  'item.pet:ghostling.desc': 'Quiet, as befits a library',
  'item.pet:golem': 'Pocket golem',
  'item.pet:golem.desc': 'Never tires. He does not understand it either',
  'item.pet:fire': 'Fire sprite',
  'item.pet:fire.desc': 'Keeps the spark going, literally',
  'item.pet:slime': 'Blue slimeling',
  'item.pet:slime.desc': 'Peaceful cousin of the most common boss',
  'item.token': 'Streak token',
  'item.token.desc': 'Absorbs one missed day. Can be bought again',

  // --- Companion ---
  'mood.asleep': 'Dozing until the first card',
  'mood.happy': 'Celebrating the day',
  'mood.idle': 'Keeping you company',
  'mood.days': ' · with you for {n} days',
  'mood.bosses': ' · has seen {n} bosses fall',

  // --- Prestige ---
  'prestige.badge': 'Prestige {n} · since level {a}',

  // --- Queue HUD ---
  'hud.bossDown': 'Boss down',
  'hud.bossUnknown': 'Boss',
  'hud.level': 'Lv. {n}',
  'hud.xp': '{n} XP',
  'hud.hp': '{a} / {b} HP',
  'hud.soundOn': 'Sound on',
  'hud.soundOff': 'Sound off',
  'hud.soundTurnOn': 'Turn the sound on',
  'hud.soundTurnOff': 'Turn the sound off',
  'hud.crit': 'CRITICAL!',
  'hud.streakBroken': 'STREAK BROKEN',

  // --- Notices ---
  'toast.levelup': 'LEVEL',
  'toast.mission': 'QUEST',
  'toast.bossdown': 'BOSS DOWN',
  'toast.halfway': 'HALFWAY',
  'toast.streak': 'STREAK',
  'toast.feat': 'DEED',
  'toast.featBacklog': 'Deeds you had already earned: {n} · +{a} coins',
  'toast.streakDays': '{n} day streak',
  'toast.halfwayBody': 'The boss is halfway down · +{n} coins',
  'toast.tokenSpent': 'streak token spent',
  'toast.goalReached': 'Today\'s goal reached',
  'toast.milestone': 'Milestone reached',
  'toast.completed': 'Completed',
  'toast.completedXp': '{a} · +{b} XP',
  'toast.recap': 'SESSION OVER',
  'toast.recapAlone': '{n} hits today',
  'toast.recapWith': 'You and {a}: {b} hits today',
  'toast.recapBossDown': ' · boss down',

  ...EN_PANEL,
  ...EN_MONSTERS,
  ...EN_BESTIARY,
  ...EN_CHESTS,
  ...EN_DECOR,
  ...EN_FRAMES,
  ...EN_HATS,
  ...EN_LORE,
  ...EN_MUSIC,
  ...EN_PETS,
  ...EN_SCENES,
  ...EN_STRIKES,
  ...EN_THEMES,
};
