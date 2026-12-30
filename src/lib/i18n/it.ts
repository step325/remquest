/**
 * Le frasi in italiano.
 *
 * Restano fuori i titoli di livello (Novizio, Leggenda): sono nomi propri e non
 * si traducono, come in un gioco doppiato bene. I mostri invece sono creature
 * comuni, e ognuna ha il suo nome nelle due lingue (it_monsters.ts).
 *
 * `{n}`, `{a}`, `{b}`, `{p}` sono buchi da riempire: il dizionario inglese
 * deve avere gli stessi, e un test lo verifica.
 */

import { IT_BESTIARY } from './it_bestiary';
import { IT_CHESTS } from './it_chests';
import { IT_DECOR } from './it_decor';
import { IT_FRAMES } from './it_frames';
import { IT_HATS } from './it_hats';
import { IT_LORE } from './it_lore';
import { IT_PETS } from './it_pets';
import { IT_SCENES } from './it_scenes';
import { IT_STRIKES } from './it_strikes';
import { IT_MONSTERS } from './it_monsters';
import { IT_MUSIC } from './it_music';
import { IT_PANEL } from './it_panel';
import { IT_SHOP } from './it_shop';
import { IT_THEMES } from './it_themes';

export const IT = {
  // --- Schede ---
  'tab.diario': 'Diario',
  'tab.cronache': 'Cronache',
  'tab.bestiario': 'Bestiario',
  'tab.emporio': 'Emporio',
  'tab.impostazioni': 'Impostazioni',
  'tab.aria': 'Sezioni del pannello',

  // --- Intestazione e statistiche ---
  'panel.level': 'Livello {n}',
  'panel.lifetime': 'XP totali',
  'panel.close': 'Chiudi il pannello',
  'panel.drag': 'Trascina per spostare il pannello',
  'panel.xpToNext': '{a} / {b} XP al livello {n}',
  'panel.statXp': 'XP oggi',
  'panel.statCards': 'Card fatte',
  'panel.statStreak': 'Giorni di fila',
  'panel.statBest': 'Record',
  'panel.tokensOne': '1 gettone salva-serie',
  'panel.tokensMany': '{n} gettoni salva-serie',
  'panel.tokensNote': 'assorbono una giornata saltata',

  // --- Boss ---
  'boss.section': 'Boss del giorno',
  'boss.none': 'Apri le flashcard: il boss si misura sulle card che RemNote ti mette in coda.',
  'boss.defeated': 'Boss sconfitto — obiettivo di oggi raggiunto',
  'boss.left': '{n} HP rimasti · {p}% di danno',
  'boss.hp': '{a} / {b} HP',
  'boss.cards': '{n} card',

  // --- Esami ---
  'exams.section': 'Esami in arrivo',
  'exams.error': 'Lettura degli esami non riuscita: {n}',
  'exams.noDecks': 'Nessun deck trovato nella knowledge base.{n}',
  'exams.noDates': 'Nessuna data d\'esame nei {a} rem controllati.{b}',
  'exams.unnamed': 'Esame senza nome',
  'exams.searched': '{n} rem cercati',
  'exams.unknownDate': 'data da controllare',
  'exams.today': 'oggi',
  'exams.tomorrow': 'domani',
  'exams.inDays': 'tra {n} giorni',
  'exams.past': 'passato',

  // --- Missioni e imprese ---
  'missions.section': 'Missioni giornaliere',
  'mission.cards': '{n} card completate',
  'mission.xp': '{n} XP guadagnati',
  'mission.queueClear': 'Coda svuotata',
  'mission.bossDamage': '{n} danni al boss',
  'mission.easy': '{n} card sapute al volo',
  'mission.firstWins': '{n} prime vittorie',
  'mission.combo': 'Serie di {n} colpi',
  'mission.crits': '{n} colpi critici',
  'mission.notes': '{n} XP dagli appunti',
  'feats.section': 'Imprese',
  'feat.cards': '{n} card ripassate',
  'feat.xp': '{n} XP di sempre',
  'feat.streak': 'Serie di {n} giorni',
  'feat.days': '{n} giorni di ripasso',
  'feat.combo': 'Serie di {n} colpi',
  'feat.boss': '{n} boss abbattuti',
  'feat.bossFirst': 'Primo boss abbattuto',
  'feat.bestiaryPart': '{n} mostri nel bestiario',
  'feat.bestiaryFirst': 'Primo volume del bestiario: {n} mostri',
  'feat.bestiary': 'Bestiario completo',

  // --- Cronache e bestiario ---
  'history.section': 'Ultimi 30 giorni',
  'history.day': '{a}: {b} card, {n} XP',
  'history.dayWon': ', boss abbattuto',
  'history.legend': '{a} giornate su {b} · picco di {n} card',
  'history.empty': 'Ancora nessuna giornata registrata.',
  'bestiary.section': 'Bestiario',
  'bestiary.count': '{a} abbattuti · {b} incontrati su {n}',
  'bestiary.defeated': 'Abbattuto',
  'bestiary.seen': 'Incontrato',
  'bestiary.unseen': 'Mai incontrato',

  // --- Emporio ---
  ...IT_SHOP,

  // --- Articoli in vendita ---
  'item.theme:gameboy': 'Verde tascabile',
  'item.theme:gameboy.desc': 'Quattro verdi e nient\'altro, come le console a cristalli liquidi del 1989',
  'item.theme:crypt': 'Cripta',
  'item.theme:crypt.desc': 'Viola e ossa, per chi ripassa di notte',
  'item.theme:forge': 'Fucina',
  'item.theme:forge.desc': 'Brace e ferro battuto',
  'item.theme:parchment': 'Pergamena',
  'item.theme:parchment.desc': 'Fondo chiaro e inchiostro, per chi studia di giorno',
  'item.theme:alchemy': 'Laboratorio',
  'item.theme:alchemy.desc': 'Vetreria verdina e macchie che nessuno rivendica. Il piombo è ancora piombo',
  'item.theme:volcano': 'Vulcano',
  'item.theme:volcano.desc': 'Ossidiana e lava. Vista eccellente, assicurazione pessima',
  'item.theme:cathedral': 'Cattedrale',
  'item.theme:cathedral.desc': 'Pietra chiara e vetri colorati. Qui il silenzio è compreso nel prezzo',
  'item.theme:clockwork': 'Orologeria',
  'item.theme:clockwork.desc': 'Ottone, olio e puntualità. Gli ingranaggi sono fermi: pausa sindacale',
  'item.theme:neon': 'Città al neon',
  'item.theme:neon.desc': 'Le tre di notte, due insegne accese e ancora un capitolo',
  'item.theme:terminal': 'Terminale',
  'item.theme:terminal.desc': 'Fosfori verdi su nero. Sembra che tu stia facendo qualcosa di importantissimo',
  'item.theme:hoard': 'Tesoro del drago',
  'item.theme:hoard.desc': 'Oro ovunque. Il proprietario dorme, o così ha lasciato detto',
  'item.theme:cosmos': 'Cosmo',
  'item.theme:cosmos.desc': 'Il vuoto, qualche stella e tu che ripassi. Le proporzioni aiutano',
  'item.theme:aurora': 'Aurora boreale',
  'item.theme:aurora.desc': 'Il cielo si muove piano. Fuori sono meno trenta, dentro si studia',
  'item.theme:royal': 'Sala del trono',
  'item.theme:royal.desc': 'Marmo, oro e velluto. Il trono è scomodo, ma non si dice',
  'item.pet:tome': 'Tomo volante',
  'item.pet:tome.desc': 'Un libro che ti segue e sbircia le risposte',
  'item.pet:cat': 'Gattino',
  'item.pet:cat.desc': 'Indifferente ai tuoi progressi, come da tradizione',
  'item.pet:owl': 'Gufo',
  'item.pet:owl.desc': 'Sveglio quando lo sei tu',
  'item.pet:dragonling': 'Cucciolo di drago',
  'item.pet:dragonling.desc': 'Piccolo adesso, ma prende appunti',
  'item.pet:ghostling': 'Fantasmino',
  'item.pet:ghostling.desc': 'Silenzioso, come si conviene in biblioteca',
  'item.pet:golem': 'Golem tascabile',
  'item.pet:golem.desc': 'Non si stanca mai. Nemmeno lui capisce come',
  'item.pet:fire': 'Spiritello di fuoco',
  'item.pet:fire.desc': 'Tiene acceso l\'entusiasmo, letteralmente',
  'item.pet:slime': 'Melmina azzurra',
  'item.pet:slime.desc': 'Parente pacifico del boss più comune',
  'item.token': 'Gettone salva-serie',
  'item.token.desc': 'Assorbe una giornata saltata. Si può ricomprare',

  // --- Compagno ---
  'mood.asleep': 'Sonnecchia in attesa della prima card',
  'mood.happy': 'Festeggia la giornata',
  'mood.idle': 'Ti tiene compagnia',
  'mood.days': ' · ti segue da {n} giorni',
  'mood.bosses': ' · ha visto cadere {n} boss',

  // --- Prestigio ---
  'prestige.badge': 'Prestigio {n} · dal livello {a}',

  // --- HUD della coda ---
  'hud.bossDown': 'Boss sconfitto',
  'hud.bossUnknown': 'Boss',
  'hud.level': 'Liv. {n}',
  'hud.xp': '{n} XP',
  'hud.hp': '{a} / {b} HP',
  'hud.soundOn': 'Suoni accesi',
  'hud.soundOff': 'Suoni spenti',
  'hud.soundTurnOn': 'Accendi i suoni',
  'hud.soundTurnOff': 'Spegni i suoni',
  'hud.crit': 'CRITICO!',
  'hud.streakBroken': 'SERIE INTERROTTA',

  // --- Avvisi ---
  'toast.levelup': 'LIVELLO',
  'toast.mission': 'MISSIONE',
  'toast.bossdown': 'BOSS SCONFITTO',
  'toast.halfway': 'METÀ BATTAGLIA',
  'toast.streak': 'SERIE',
  'toast.feat': 'IMPRESA',
  'toast.featBacklog': 'Imprese che avevi già superato: {n} · +{a} monete',
  'toast.streakDays': '{n} giorni di fila',
  'toast.halfwayBody': 'Il boss è a metà · +{n} monete',
  'toast.tokenSpent': 'gettone speso',
  'toast.goalReached': 'Obiettivo di oggi raggiunto',
  'toast.milestone': 'Traguardo raggiunto',
  'toast.completed': 'Completata',
  'toast.completedXp': '{a} · +{b} XP',
  'toast.recap': 'FINE SESSIONE',
  'toast.recapAlone': '{n} colpi oggi',
  'toast.recapWith': 'Tu e {a}: {b} colpi oggi',
  'toast.recapBossDown': ' · boss abbattuto',

  ...IT_PANEL,
  ...IT_MONSTERS,
  ...IT_BESTIARY,
  ...IT_CHESTS,
  ...IT_DECOR,
  ...IT_FRAMES,
  ...IT_HATS,
  ...IT_LORE,
  ...IT_MUSIC,
  ...IT_PETS,
  ...IT_SCENES,
  ...IT_STRIKES,
  ...IT_THEMES,
} as const;
