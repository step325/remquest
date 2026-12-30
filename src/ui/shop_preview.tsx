/**
 * L'anteprima vera di quello che si compra: l'articolo al lavoro, non la figura
 * in vetrina. Usa gli stessi pezzi della striscia e dell'intestazione, quindi
 * non puo' promettere niente di diverso da quello che si ottiene.
 */

import { itemNameKey } from '../lib/shop';
import { themeClassById } from '../lib/themes';
import { ArtSprite } from './art/art_sprite';
import { chestArt } from './art/goods_chests';
import { Companion } from './hud';
import { MusicPreview } from './shop_listen';
import { ItemArt, type ShopProps, ThemeWindow } from './shop_parts';
import type { Preview } from './shop_preview_kind';
import { CrestPreview, SoundPreview } from './shop_preview_parts';
import { RoomPreview } from './shop_preview_room';
import { StagePreview, StrikePreview } from './shop_stage';

/** Chi prova gli accessori quando un compagno ancora non c'e' */
const MODEL = 'pet:cat';

function HatPreview({ id, shop: { t, wallet } }: { id: string; shop: ShopProps }) {
  const pet = wallet.companion || MODEL;
  return (
    <>
      <Companion id={pet} hat={id} hitSeq={0} mood="idle" scale={5} />
      {wallet.companion === '' && (
        <span className="rq-preview-note">{t('shop.preview.model', { x: t(itemNameKey(MODEL)) })}</span>
      )}
    </>
  );
}

/** Prima e dopo: chiuso com'e' quando cade, aperto com'e' per il resto della giornata */
function ChestPreview({ id }: { id: string }) {
  const { closed, open } = chestArt(id);
  return (
    <>
      <ArtSprite art={closed} size={56} />
      <ArtSprite art={open} size={72} />
    </>
  );
}

export function ItemPreview({ item, worn, shop }: Preview) {
  switch (item.kind) {
    case 'scene':
      return <StagePreview scene={item.id} shop={shop} />;
    case 'strike':
      return <StrikePreview id={item.id} shop={shop} />;
    case 'hat':
      return <HatPreview id={item.id} shop={shop} />;
    case 'chest':
      return <ChestPreview id={item.id} />;
    case 'frame':
      return <CrestPreview id={item.id} t={shop.t} />;
    case 'sound':
      return <SoundPreview item={item} t={shop.t} />;
    case 'music':
      // Una chiave per brano: passando a un altro, quello di prima si ferma
      return <MusicPreview key={item.id} item={item} t={shop.t} />;
    case 'decor':
      return <RoomPreview item={item} shop={shop} />;
    case 'theme':
      return (
        <>
          <ItemArt item={item} size={64} />
          <ThemeWindow />
        </>
      );
    default:
      return <ItemArt item={item} size={64} worn={worn} />;
  }
}

/** Il tema in vendita veste la nicchia; gli altri la lasciano com'e' */
export const previewSkin = ({ item }: Pick<Preview, 'item'>): string =>
  item.kind === 'theme' ? ` px ${themeClassById(item.id)}` : '';
