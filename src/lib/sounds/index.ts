/** Tutti i pacchetti di suoni, e quale nota spetta a chi. */

import type { FxKind } from '../fx';
import { BELLS } from './bells';
import { CHIP } from './chip';
import { FLUTE } from './flute';
import type { Note, SoundPack } from './note';
import { SYNTH } from './synth';
import { TYPEWRITER } from './typewriter';

/** Identificativo d'articolo -> pacchetto; quello di serie non e' in vendita */
export const SOUND_PACKS: Readonly<Record<string, SoundPack>> = {
  'sound:bells': BELLS,
  'sound:flute': FLUTE,
  'sound:synth': SYNTH,
  'sound:typewriter': TYPEWRITER,
};

/** Cosa si ascolta in vetrina: la card di tutti i giorni, il critico, la festa */
export const PREVIEW_KINDS: readonly FxKind[] = ['hit', 'crit', 'levelup'];

/** Le note di un evento; un pacchetto sconosciuto suona come quello di serie */
export function soundNotes(kind: string, pack: string): readonly Note[] | undefined {
  const notes = SOUND_PACKS[pack] ?? CHIP;
  return Object.hasOwn(notes, kind) ? notes[kind as FxKind] : undefined;
}
