/** Il Rifugio: la stanza del compagno, coi trofei e le cose comprate. */

import { useEffect, useState } from 'react';
import type { Lang, StringKey, Translate } from '../lib/i18n/index';
import { companionMood } from '../lib/mood';
import { type Hung, type Metal, type Phase, type Stay, petStay, phaseAt, trophiesOf } from '../lib/refuge';
import { itemNameKey } from '../lib/shop';
import { Section } from './components';
import { monsterName } from './monster_name';
import { RefugeGoods } from './refuge_goods';
import { RefugeRoom } from './refuge_room';
import { useDepartment } from './shop_memory';
import { TrophyShelf } from './refuge_trophies';
import type { PanelState } from './use_panel_state';

/** Il pannello puo' restare aperto per ore: la luce deve accorgersene */
function usePhase(): Phase {
  const [phase, setPhase] = useState(() => phaseAt(new Date().getHours()));
  useEffect(() => {
    const clock = setInterval(() => setPhase(phaseAt(new Date().getHours())), 60_000);
    return () => clearInterval(clock);
  }, []);
  return phase;
}

const LIGHT: Record<Phase, StringKey> = {
  morning: 'refuge.light.morning',
  day: 'refuge.light.day',
  evening: 'refuge.light.evening',
  night: 'refuge.light.night',
};

const PET: Record<Stay, StringKey> = {
  bed: 'refuge.pet.bed',
  roam: 'refuge.pet.roam',
  party: 'refuge.pet.party',
};

const KIND: Record<Metal, StringKey> = {
  plain: 'refuge.trophy.plain',
  gold: 'refuge.trophy.gold',
  season: 'refuge.trophy.season',
};

function trophyLine(trophy: Hung, lang: Lang, t: Translate): string {
  if (!trophy.day) return t(KIND[trophy.metal]);
  // Mezzogiorno: a mezzanotte un fuso a ovest mostrerebbe il giorno prima
  const day = new Date(`${trophy.day}T12:00:00`).toLocaleDateString(lang, { dateStyle: 'long' });
  return t('refuge.trophy.day', { kind: t(KIND[trophy.metal]), day });
}

export function RefugeTab({ state, onShop, t }: { state: PanelState; onShop: () => void; t: Translate }) {
  const { wallet, day, collection, lang } = state;
  const [, setDepartment] = useDepartment();
  const phase = usePhase();
  const stay = petStay(day);
  const trophies = trophiesOf(state.trophies, collection);
  const [page, setPage] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const trophy = trophies.find((x) => x.id === picked);

  const toShop = () => {
    setDepartment('rifugio');
    onShop();
  };
  const guest =
    wallet.companion === ''
      ? t('refuge.pet.none')
      : t(PET[stay], { name: t(itemNameKey(wallet.companion)) });

  return (
    <>
      <Section title={t('refuge.section')} aside={t('refuge.trophies', { n: trophies.length })}>
        <RefugeRoom
          wallet={wallet}
          phase={phase}
          stay={stay}
          mood={companionMood(day)}
          label={t('refuge.roomAria')}
        >
          <TrophyShelf
            trophies={trophies}
            page={page}
            picked={picked}
            onPage={(next) => {
              setPage(next);
              setPicked(null);
            }}
            onPick={(id) => setPicked(picked === id ? null : id)}
            t={t}
          />
        </RefugeRoom>
        <div className="rq-room-note" aria-live="polite">
          <span className="rq-room-note-name">
            {trophy ? monsterName(t, trophy.foe) : t(LIGHT[phase])}
          </span>
          <span>{trophy ? trophyLine(trophy, lang, t) : guest}</span>
          {!trophy && trophies.length === 0 && <span>{t('refuge.trophies.none')}</span>}
        </div>
      </Section>
      <Section title={t('refuge.goods')}>
        <RefugeGoods wallet={wallet} onWear={state.onWear} onShop={toShop} t={t} />
      </Section>
    </>
  );
}
