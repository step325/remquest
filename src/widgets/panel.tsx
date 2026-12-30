import { renderWidget } from '@remnote/plugin-sdk';
import { useRef } from 'react';
import { MAX_STREAK_TOKENS } from '../lib/gamification';
import { translator } from '../lib/i18n/index';
import { levelProgress } from '../lib/levels';
import { prestigeFor } from '../lib/prestige';
import { themeClass } from '../lib/shop';
import { Section } from '../ui/components';
import { gearOf } from '../ui/gear';
import { CloseButton } from '../ui/panel_buttons';
import { PanelGrip } from '../ui/panel_grip';
import { PanelHeader } from '../ui/panel_header';
import { SettingsPanel } from '../ui/settings_panel';
import { ShopPanel } from '../ui/shop_panel';
import { BestiaryTab } from '../ui/tab_bestiario';
import { ChronicleTab } from '../ui/tab_cronache';
import { JournalTab } from '../ui/tab_diario';
import { RefugeTab } from '../ui/tab_rifugio';
import { TabBar, type TabId } from '../ui/tabs';
import { usePanelState } from '../ui/use_panel_state';

function Panel() {
  const state = usePanelState();
  const { day, streak, wallet, tab, lang } = state;
  const t = translator(lang);
  const level = levelProgress(streak.lifetimeXp);
  const prestige = prestigeFor(level.level);

  const scroller = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLElement>(null);

  /** La scheda nuova si apre dal suo inizio, non da dove si era scesi nell'altra */
  const onPick = (id: TabId) => {
    const box = scroller.current;
    const bar = content.current?.previousElementSibling;
    if (box && content.current && bar instanceof HTMLElement) {
      box.scrollTop = Math.min(box.scrollTop, content.current.offsetTop - bar.offsetHeight);
    }
    state.setTab(id);
  };

  return (
    // `px` porta palette, font e primitive condivise con l'HUD della coda:
    // le due schermate devono sembrare lo stesso gioco.
    <div className={`px rq ${themeClass(wallet)} ${prestige.className}`.trim()}>
      {/* Il riquadro fluttuante non ha una barra del titolo di RemNote: quella
          da cui si trascina, e la × per chiudere, sono roba nostra. Stanno
          fuori da cio' che scorre, cosi' la barra di scorrimento comincia sotto. */}
      <div className="rq-titlebar">
        <PanelGrip t={t} />
        <CloseButton t={t} />
      </div>

      <div className="rq-scroll" ref={scroller}>
        <PanelHeader
          level={level}
          prestige={prestige}
          day={day}
          streak={streak}
          companion={wallet.companion}
          gear={gearOf(wallet)}
          lang={lang}
          t={t}
        />
        <TabBar active={tab} onPick={onPick} t={t} />

        <main className="rq-content" ref={content}>
          {tab === 'diario' && <JournalTab state={state} t={t} />}
          {tab === 'rifugio' && (
            <RefugeTab state={state} onShop={() => onPick('emporio')} t={t} />
          )}
          {tab === 'cronache' && <ChronicleTab state={state} t={t} />}
          {tab === 'bestiario' && <BestiaryTab state={state} t={t} />}
          {tab === 'emporio' && (
            <Section title={t('shop.section')}>
              <ShopPanel
                t={t}
                wallet={wallet}
                tokens={streak.tokens}
                maxTokens={MAX_STREAK_TOKENS}
                onBuy={state.onBuy}
                onWear={state.onWear}
              />
            </Section>
          )}
          {tab === 'impostazioni' && (
            <SettingsPanel
              lang={lang}
              chosen={state.chosenLang}
              onLang={state.setLang}
              dayStart={state.dayStart}
              onDayStart={state.setDayStart}
              lifetimeXp={streak.lifetimeXp}
              coins={wallet.coins}
              monsters={state.collected.defeated}
              onReset={state.onReset}
              t={t}
            />
          )}
        </main>
      </div>
    </div>
  );
}

renderWidget(Panel);
