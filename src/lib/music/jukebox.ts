/**
 * Il giradischi: prepara un brano, lo ripete senza stacco, sfuma fra uno e l'altro.
 *
 * Il browser lascia suonare solo l'iframe che ha ricevuto un clic: per questo
 * `play` va chiamato dal pulsante, e il motore nascosto non puo' farlo al posto
 * suo. Provato: li' il contesto resta sospeso qualunque cosa si clicchi.
 */

import { RATE } from './dsp';
import { TRACKS } from './index';
import { render } from './render';

export type JukeState = 'stopped' | 'loading' | 'playing';

/** Le tacche del volume, dal silenzio quasi pieno al livello del brano */
export const VOLUMES: readonly number[] = [0.12, 0.25, 0.45, 0.7, 1];
export const DEFAULT_VOLUME = 2;

export function validVolume(value: unknown): number {
  return typeof value === 'number' && VOLUMES[value] !== undefined ? value : DEFAULT_VOLUME;
}

/** Il brano dopo, fra quelli che si hanno; in fondo si ricomincia */
export function nextTrack(owned: readonly string[], current: string): string {
  const mine = Object.keys(TRACKS).filter((id) => owned.includes(id));
  return mine[(mine.indexOf(current) + 1) % mine.length] ?? '';
}

const FADE = 0.6;

const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

export class Jukebox {
  private ctx: AudioContext | null = null;
  private volume: GainNode | null = null;
  private level = VOLUMES[DEFAULT_VOLUME];
  private live: { source: AudioBufferSourceNode; fader: GainNode } | null = null;
  /** L'ultimo brano preparato: rifarlo a ogni pausa costerebbe secondi */
  private ready: { id: string; buffer: AudioBuffer } | null = null;
  /** Cambia a ogni richiesta: chi arriva tardi si accorge di non servire piu' */
  private turn = 0;

  constructor(private readonly onState: (state: JukeState) => void) {}

  setVolume(step: number): void {
    this.level = VOLUMES[validVolume(step)];
    if (this.ctx && this.volume) this.volume.gain.setTargetAtTime(this.level, this.ctx.currentTime, 0.05);
  }

  private open(): AudioContext {
    if (this.ctx) return this.ctx;
    const ctx = new AudioContext();
    this.volume = ctx.createGain();
    this.volume.gain.value = this.level;
    this.volume.connect(ctx.destination);
    this.ctx = ctx;
    return ctx;
  }

  private async prepare(ctx: AudioContext, id: string): Promise<AudioBuffer> {
    if (this.ready?.id === id) return this.ready.buffer;
    const loop = await render(id, TRACKS[id], breathe);
    const buffer = ctx.createBuffer(2, loop[0].length, RATE);
    loop.forEach((side, n) => buffer.getChannelData(n).set(side));
    this.ready = { id, buffer };
    return buffer;
  }

  /** Suona un brano; quello di prima continua finche' il nuovo non e' pronto */
  async play(id: string): Promise<void> {
    if (!TRACKS[id]) return this.stop();
    const turn = ++this.turn;
    // Subito, dentro il clic: dopo un'attesa il browser non lo conterebbe piu'
    const ctx = this.open();
    void ctx.resume();
    this.onState('loading');
    await breathe();
    const buffer = await this.prepare(ctx, id);
    if (turn !== this.turn) return;
    // Senza il clic il browser tiene tutto zitto: meglio dirlo che fingere
    if (ctx.state !== 'running') return this.stop();
    this.fadeOut();
    const source = ctx.createBufferSource();
    const fader = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    fader.gain.setValueAtTime(0, ctx.currentTime);
    fader.gain.linearRampToValueAtTime(1, ctx.currentTime + FADE);
    source.connect(fader).connect(this.volume!);
    source.start();
    this.live = { source, fader };
    this.onState('playing');
  }

  private fadeOut(): void {
    if (!this.live || !this.ctx) return;
    const { source, fader } = this.live;
    const now = this.ctx.currentTime;
    fader.gain.cancelScheduledValues(now);
    fader.gain.setTargetAtTime(0, now, FADE / 4);
    source.stop(now + FADE);
    this.live = null;
  }

  stop(): void {
    this.turn++;
    this.fadeOut();
    this.onState('stopped');
  }
}
