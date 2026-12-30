import { writeFileSync } from 'fs';
/** Rigenera src/styles/themes_c_*.css: node scripts/theme_motifs/emit.mjs */
const OUT = new URL('../../src/styles/', import.meta.url).pathname;
const T = {
  crypt: ['Cripta', 'muro di mattoni, ossario lungo i margini, ragnatele e lumini'],
  forge: ['Fucina', 'lamiera rivettata, bordo incandescente, catene e braci'],
  parchment: ['Pergamena', 'orlo strappato, macchie e pieghe, una mappa e il sigillo'],
  gameboy: ['Game Boy', 'il prato di un gioco nei due verdi chiari, scocca e pulsanti'],
};
for (const [id, [nome, cosa]] of Object.entries(T)) {
  const m = (await import(`./${id}.mjs`)).default; const v = (k, n) => `  --tx-${n}: ${m[k]().svg()};`;
  const size = (() => { const w = m.wall(); return `${w.w * 2}px ${w.h * 2}px`; })();
  writeFileSync(OUT + `themes_c_${id}.css`, `/*
 * ${nome}, i motivi: ${cosa}.
 *
 * Disegni su una griglia di due pixel, un tracciato per colore. Dove finiscono
 * lo dice themes_c_motifs.css. --tx-wall passa sotto ai titoli, e i suoi colori
 * sono misurati dal test del contrasto; i --tx-edge-* stanno dove non si legge.
 */

.px.theme-${id}.rq {
${v('wall', 'wall')}
  --tx-wall-size: ${size};
${v('columnl', 'edge-left')}
${v('columnr', 'edge-right')}
${v('grip', 'edge-grip')}
${v('postl', 'edge-post-left')}
${v('postr', 'edge-post-right')}
${v('rule', 'edge-rule')}
${v('scenel', 'edge-scene-left')}
${v('scener', 'edge-scene-right')}
${v('tail', 'edge-tail')}
}

.px.theme-${id}:is(.rq, .rq-hud-host) {
${v('frame', 'edge-frame')}
}

.px.theme-${id}.rq-hud-host {
${v('sky', 'edge-sky')}
}

.px.theme-${id}.rq-toasts {
${v('niche', 'edge-niche')}
}
`);
}
const m = (await import('./plain.mjs')).default;
writeFileSync(OUT + 'themes_c_plain.css', `/*
 * Il tema di serie, un tocco solo: le lastre del pavimento appena sopra il
 * fondo e un filetto accanto ai titoli. E' la prima cosa che vede chi installa:
 * chi vuole le decorazioni le trova all'emporio.
 */

.px.rq:not([class*='theme-']) {
  --tx-wall: ${m.wall().svg()};
  --tx-edge-rule: ${m.rule().svg()};
  background-image: var(--tx-wall);
}

.px.rq:not([class*='theme-']) .rq-section-title::after {
  content: '';
  flex: 1;
  align-self: center;
  height: 14px;
  background: var(--tx-edge-rule) 0 50% / auto 14px no-repeat;
}

.px.rq:not([class*='theme-']) .rq-section-aside {
  order: 1;
}
`);
