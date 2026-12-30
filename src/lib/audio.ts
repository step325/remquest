/**
 * Suoni generati sul momento.
 *
 * Nessun file audio: solo oscillatori e fruscio con un inviluppo, niente da
 * scaricare. Le melodie stanno in src/lib/sounds, una cartella per tutti i
 * pacchetti; qui c'e' solo chi le fa suonare.
 *
 * Il contesto audio parte sospeso finche' l'utente non tocca *questa* pagina:
 * cliccare i pulsanti di RemNote non basta, perche' il widget vive in un
 * iframe suo. Da qui la regola: si accende con il pulsante nell'HUD, e quel
 * clic e' anche il gesto che sblocca il contesto.
 */

import { PREVIEW_KINDS, soundNotes } from './sounds/index';
import { playNote } from './sounds/note';

let context: AudioContext | null = null;

/** Il contesto audio, creato alla prima richiesta */
function audioContext(): AudioContext | null {
  if (context) return context;
  const Ctor =
    typeof window !== 'undefined'
      ? window.AudioContext ?? (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      : undefined;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

/**
 * Sblocca l'audio. Va chiamata da un gestore di clic: e' il gesto dell'utente
 * che il browser aspetta prima di lasciar suonare qualcosa.
 */
export function unlockAudio(): void {
  const ctx = audioContext();
  if (ctx && ctx.state === 'suspended') void ctx.resume();
}

/**
 * Suona la melodia di un evento; senza melodia non fa niente.
 * `pack` e' il pacchetto comprato, vuoto quello di sempre.
 */
export function playSound(kind: string, pack = ''): void {
  const notes = soundNotes(kind, pack);
  const ctx = audioContext();
  if (!notes || !ctx || ctx.state !== 'running') return;
  for (const note of notes) playNote(ctx, ctx.destination, note, ctx.currentTime);
}

/** Silenzio fra un assaggio e l'altro, in secondi */
const PREVIEW_GAP = 0.25;

/** L'uscita dell'assaggio in corso: staccarla lo zittisce */
let preview: GainNode | null = null;

/**
 * Fa sentire un pacchetto in vetrina: una card, un critico, un livello.
 *
 * Va chiamata dal clic sul pulsante d'ascolto, che sblocca anche l'audio di
 * quella pagina: suona pure a suoni spenti, perche' chi preme lo ha chiesto.
 * Un secondo clic ricomincia da capo invece di accavallarsi.
 */
export async function previewSound(id: string): Promise<void> {
  const ctx = audioContext();
  if (!ctx) return;
  preview?.disconnect();
  const out = ctx.createGain();
  preview = out;
  if (ctx.state === 'suspended') await ctx.resume();
  // Durante l'attesa puo' essere arrivato un altro clic: vince quello
  if (preview !== out) return;
  out.connect(ctx.destination);

  let zero = ctx.currentTime;
  for (const kind of PREVIEW_KINDS) {
    const notes = soundNotes(kind, id) ?? [];
    for (const note of notes) playNote(ctx, out, note, zero);
    zero += Math.max(0, ...notes.map((n) => n.at + n.len)) + PREVIEW_GAP;
  }
}
