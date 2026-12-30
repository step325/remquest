/** The panel strings in English: tabs and settings. */

import type { IT_PANEL } from './it_panel';

export const EN_PANEL: Record<keyof typeof IT_PANEL, string> = {
  // --- Header and journal tab ---
  'boss.waiting': 'Someone is waiting for you',
  'boss.damageDone': '{p}% damage',
  'missions.count': '{a} of {b}',
  'missions.reward': '+{a} XP and {b} coins',
  'missions.bonus': 'All three: +{a} XP and {b} coins',
  'missions.bonusDone': 'All three done: +{a} XP and {b} coins',

  // --- Chronicle ---
  'feats.count': '{a} of {b}',
  'feats.family.cards': 'Cards reviewed',
  'feats.family.days': 'Days of review',
  'feats.family.streak': 'Day streak',
  'feats.family.combo': 'Hits in a row',
  'feats.family.boss': 'Bosses down',
  'feats.family.bestiary': 'Monsters collected',
  'feats.next': 'Next: {x}',
  'feats.familyDone': 'All earned',
  'feats.earned': 'Earned',
  'history.studied': 'Studied',
  'history.wins': 'Boss down',
  'history.rest': 'Rest',
  'history.today': 'Today',
  'history.sumDays': 'days studied',
  'history.sumWins': 'bosses down',
  'history.sumPeak': 'cards on the best day',

  // --- Bestiary ---
  'bestiary.tiers.common': 'Common',
  'bestiary.tiers.uncommon': 'Uncommon',
  'bestiary.tiers.boss': 'Bosses',
  'bestiary.tier.common': 'Common',
  'bestiary.tier.uncommon': 'Uncommon',
  'bestiary.tier.boss': 'Boss',
  'bestiary.tierCount': '{a} of {b} defeated',
  'bestiary.mystery': 'Mystery creature',
  'bestiary.unseenHint': 'You will meet it in one of your next queues.',
  'bestiary.seenHint': 'You have met, but it is still standing.',
  'bestiary.defeatedHint': 'It fell to your answers.',

  // --- Settings inside the panel ---
  'settings.section': 'Settings',
  'settings.langAuto': 'Same as RemNote ({n})',
  'settings.language': 'Language',
  'settings.dayStart': 'The day starts at',
  'settings.dayStartNote':
    'Pick the hour you use in RemNote: streak, boss and quests start over then.',
  'settings.coffee': 'BUY ME A COFFEE',
  'settings.coffeeNote': 'Remquest is free and stays free.',
  'settings.danger': 'Danger zone',
  'settings.resetIntro':
    'Wipes XP, level, coins, streak, bestiary, deeds and history. What you have studied in RemNote is untouched.',
  'settings.resetStart': 'WIPE MY PROGRESS',
  'settings.resetAsk': 'Sure? You lose {a} lifetime XP, {b} coins and {n} monsters in the bestiary.',
  'settings.resetConfirm': 'YES, WIPE IT ALL',
  'settings.resetCancel': 'CANCEL',
  'settings.resetDone': 'Done: progress wiped.',
};
