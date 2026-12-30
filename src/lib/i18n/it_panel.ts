/** Le frasi del pannello in italiano: schede e impostazioni. */

export const IT_PANEL = {
  // --- Intestazione e scheda del diario ---
  'boss.waiting': 'Qualcuno ti aspetta',
  'boss.damageDone': '{p}% di danno',
  'missions.count': '{a} su {b}',
  'missions.reward': '+{a} XP e {b} monete',
  'missions.bonus': 'Tutte e tre: +{a} XP e {b} monete',
  'missions.bonusDone': 'Tutte e tre fatte: +{a} XP e {b} monete',

  // --- Cronache ---
  'feats.count': '{a} su {b}',
  'feats.family.cards': 'Card ripassate',
  'feats.family.days': 'Giorni di ripasso',
  'feats.family.streak': 'Giorni di fila',
  'feats.family.combo': 'Colpi di fila',
  'feats.family.boss': 'Boss abbattuti',
  'feats.family.bestiary': 'Mostri raccolti',
  'feats.next': 'Prossima: {x}',
  'feats.familyDone': 'Tutte ottenute',
  'feats.earned': 'Ottenuta',
  'history.studied': 'Studiato',
  'history.wins': 'Boss abbattuto',
  'history.rest': 'Riposo',
  'history.today': 'Oggi',
  'history.sumDays': 'giornate di studio',
  'history.sumWins': 'boss abbattuti',
  'history.sumPeak': 'card nel giorno record',

  // --- Bestiario ---
  'bestiary.tiers.common': 'Comuni',
  'bestiary.tiers.uncommon': 'Non comuni',
  'bestiary.tiers.boss': 'Boss',
  'bestiary.tier.common': 'Comune',
  'bestiary.tier.uncommon': 'Non comune',
  'bestiary.tier.boss': 'Boss',
  'bestiary.tierCount': '{a} abbattuti su {b}',
  'bestiary.mystery': 'Creatura misteriosa',
  'bestiary.unseenHint': 'Lo incontrerai in una delle prossime code.',
  'bestiary.seenHint': 'Vi siete incontrati, ma è ancora in piedi.',
  'bestiary.defeatedHint': 'È caduto davanti alle tue risposte.',

  // --- Impostazioni dentro il pannello ---
  'settings.section': 'Impostazioni',
  'settings.langAuto': 'Come RemNote ({n})',
  'settings.language': 'Lingua',
  'settings.dayStart': 'La giornata comincia alle',
  'settings.dayStartNote':
    'Scegli la stessa ora che hai in RemNote: serie, boss e missioni ripartono da lì.',
  'settings.coffee': 'OFFRIMI UN CAFFÈ',
  'settings.coffeeNote': 'Remquest è gratis e resta gratis.',
  'settings.danger': 'Zona pericolosa',
  'settings.resetIntro':
    'Azzera XP, livello, monete, serie di giorni, bestiario, imprese e storico. Quello che hai studiato in RemNote non si tocca.',
  'settings.resetStart': 'AZZERA I PROGRESSI',
  'settings.resetAsk': 'Sicuro? Si perdono {a} XP di sempre, {b} monete e {n} mostri del bestiario.',
  'settings.resetConfirm': 'SÌ, CANCELLA TUTTO',
  'settings.resetCancel': 'ANNULLA',
  'settings.resetDone': 'Fatto: progressi azzerati.',
} as const;
