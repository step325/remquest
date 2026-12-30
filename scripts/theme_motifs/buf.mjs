// Tela a pixel: si disegna su una griglia, esce un SVG a rettangoli fusi
export class Buf {
  constructor(w, h) { this.w = w; this.h = h; this.p = Array.from({ length: h }, () => Array(w).fill(null)); }
  set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y][x] = c; return this; }
  wrap(x, y, c) { return this.set(((x % this.w) + this.w) % this.w, ((y % this.h) + this.h) % this.h, c); }
  r(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); return this; }
  line(x0, y0, x1, y1, c, dash = 0) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) if (!dash || i % (dash * 2) < dash) this.set(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c); return this; }
  pl(pts, c, dash) { for (let i = 1; i < pts.length; i++) this.line(...pts[i - 1], ...pts[i], c, dash); return this; }
  disc(cx, cy, r, c, ry = r) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if (((x - cx) / (r + .3)) ** 2 + ((y - cy) / (ry + .3)) ** 2 <= 1) this.set(x, y, c); return this; }
  ring(cx, cy, r, c, a0 = 0, a1 = 360, ry = r) { for (let a = a0; a <= a1; a += 3) this.set(cx + r * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180), c); return this; }
  st(map, pal, x, y, o = {}) { const m = map.trim().split('\n').map((s) => s.trim()); m.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.' && pal[ch]) this.set(x + (o.flip ? row.length - 1 - i : i), y + (o.up ? m.length - 1 - j : j), pal[ch]); })); return this; }
  over(b, x = 0, y = 0) { b.p.forEach((row, j) => row.forEach((c, i) => c && this.set(x + i, y + j, c))); return this; }
  flip() { this.p.forEach((r) => r.reverse()); return this; }
  svg(scale = 2) {
    const by = {}, seen = this.p.map((r) => r.map(() => false));
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const c = this.p[y][x]; if (!c || seen[y][x]) continue;
      let w = 1; while (x + w < this.w && this.p[y][x + w] === c && !seen[y][x + w]) w++;
      let h = 1; while (y + h < this.h && this.p[y + h].slice(x, x + w).every((v, i) => v === c && !seen[y + h][x + i])) h++;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) seen[y + j][x + i] = true;
      (by[c] ??= { r: [], l: [] })[h === 1 ? 'l' : 'r'].push(h === 1 ? `M${x} ${y}h${w}` : `M${x} ${y}h${w}v${h}h-${w}z`);
    }
    const esc = (c) => c.replace('#', '%23');
    const paths = Object.entries(by).map(([c, { r, l }]) => (r.length ? `<path fill='${esc(c)}' d='${r.join('')}'/>` : '') + (l.length ? `<path stroke='${esc(c)}' d='${l.join('')}' transform='translate(0 .5)'/>` : '')).join('');
    return `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='${this.w * scale}' height='${this.h * scale}' viewBox='0 0 ${this.w} ${this.h}' shape-rendering='crispEdges'>${paths}</svg>")`;
  }
}
export const rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
