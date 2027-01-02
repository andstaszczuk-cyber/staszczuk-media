// Mądry Sport – karuzele IG 1080x1350 (kolory i czcionka Mulish jak na madrysport.pl)
// node madry.js spec.json outDir
// spec: {"theme":"cieply|czerwony|grafit","filar":"głowa|ciało|głowa i ciało",
//   "cover":{"title":"...*wyróżnienie*...","sub":"...","art":{"type":"<VIZ z psy2>", ...}},
//   "points":[{"title":"...","body":"...","art":{...} (opcjonalnie)}],
//   "end":{"text":"...","cta":"Zapisz i ..."}}
const fs = require('fs'), path = require('path');
const { VIZ } = require('./psy2');
const F = p => 'file://' + path.join(__dirname, 'node_modules/@fontsource', p);
// kolory z madrysport.pl (4.11.2026, turkus jak na landingu Zdrowie psychiczne w sporcie): petrol #0D262C, turkus #15625F, jasny turkus #E6F2F1, mięta #BCD6D2, róż #F6CFD2, słońce #F2C14E
// nazwy motywów zostają (cieply = jasnozielony, czerwony = ciemnozielony, grafit = różowy), żeby stare spec.json dalej działały
const DG = '#0D262C', GR = '#15625F', LG = '#E6F2F1', PK = '#F6CFD2', SUN = '#F2C14E';
const TH = {
  cieply: { bg: LG, fg: DG, A: GR, onA: '#fff', mute: 'rgba(13,38,44,.72)', soft: 'rgba(13,38,44,.22)', faint: 'rgba(13,38,44,.07)', line: 'rgba(13,38,44,.16)',
    card: 'rgba(255,255,255,.75)', cardS: '#fff', fig: DG, fig2: 'rgba(13,38,44,.35)', paper: '#fff', paperInk: DG, y: GR, chip: GR, chipInk: '#fff', btn: GR, btnInk: '#fff', num: GR },
  czerwony: { bg: DG, fg: '#fff', A: SUN, onA: DG, mute: 'rgba(255,255,255,.78)', soft: 'rgba(255,255,255,.26)', faint: 'rgba(255,255,255,.08)', line: 'rgba(255,255,255,.18)',
    card: 'rgba(255,255,255,.08)', cardS: 'rgba(255,255,255,.16)', fig: '#fff', fig2: 'rgba(255,255,255,.45)', paper: '#fff', paperInk: DG, y: PK, chip: PK, chipInk: DG, btn: PK, btnInk: DG, num: PK },
  grafit: { bg: PK, fg: DG, A: GR, onA: '#fff', mute: 'rgba(13,38,44,.74)', soft: 'rgba(13,38,44,.24)', faint: 'rgba(13,38,44,.08)', line: 'rgba(13,38,44,.18)',
    card: 'rgba(255,255,255,.55)', cardS: 'rgba(255,255,255,.85)', fig: DG, fig2: 'rgba(13,38,44,.35)', paper: '#fff', paperInk: DG, y: GR, chip: GR, chipInk: '#fff', btn: DG, btnInk: '#fff', num: GR },
};
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/[„“”"]/g, '');
const rich = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>').replace(/\n/g, '<br>');
const len = s => String(s || '').replace(/\*/g, '').length;
const art = (t, a) => a && (VIZ[a.type] ? VIZ[a.type](t, a).replace(/#FCE86A/gi, t.y) : '');
const PAD = 90;

function chrome(t, spec, i, total) {
  const fil = esc((spec.filar || 'głowa i ciało').toUpperCase());
  return `<div style="position:absolute;left:${PAD}px;top:70px;display:flex;align-items:center;gap:14px">
      <div style="width:22px;height:22px;border-radius:50%;background:${t.chip}"></div>
      <div style="font-weight:800;font-size:26px;letter-spacing:5px;color:${t.fg}">${fil}</div></div>
    <div style="position:absolute;left:${PAD}px;right:${PAD}px;bottom:60px;display:flex;align-items:flex-end;justify-content:space-between;color:${t.fg}">
      <div style="font-weight:800;font-size:26px;letter-spacing:4px;line-height:1.05">MĄDRY<br>SPORT</div>
      <div style="font-weight:600;font-size:28px;opacity:.9">@madrysport.pl · ${i}/${total}</div></div>
    ${i < total ? `<div style="position:absolute;right:${PAD}px;top:70px;font-weight:800;font-size:32px;color:${t.num}">przesuń →</div>` : ''}`;
}
function cover(t, c) {
  const bg = `<svg width="1080" height="1350" style="position:absolute;inset:0;z-index:-1"><circle cx="540" cy="1180" r="520" fill="${t.chip}" opacity=".14"/><circle cx="540" cy="1180" r="370" fill="${t.chip}" opacity=".14"/></svg>`;
  const n = len(c.title), fs_ = c.size || (n <= 30 ? 130 : n <= 50 ? 110 : 94);
  return bg + `<div class="box fit" data-max="480" style="top:150px"><div class="h" data-fs="${fs_}" style="font-size:${fs_}px;color:${t.fg}">${rich(c.title)}</div>
    ${c.sub ? `<div data-fs="48" style="margin-top:26px;font-weight:600;font-size:48px;line-height:1.3;color:${t.mute}">${rich(c.sub)}</div>` : ''}</div>
    ${c.art ? `<svg class="art" viewBox="0 0 900 620" style="top:${c.artTop || 660}px;height:${c.artH || 560}px">${art(t, c.art)}</svg>` : ''}`;
}
function point(t, p, k) {
  return `<div class="box fit" data-max="${p.art ? 590 : 480}" style="top:160px">
    <div class="h" data-fs="98" style="font-size:98px;line-height:1.05;color:${t.fg}">${rich(p.title)}</div>
    <div data-fs="52" style="margin-top:32px;font-weight:600;font-size:52px;line-height:1.38;color:${t.mute}">${rich(p.body)}</div></div>
    ${p.art ? `<div style="position:absolute;left:${PAD - 30}px;right:${PAD - 30}px;top:810px;bottom:150px;border-radius:44px;background:${t.card}"></div>
      <svg class="art pa" viewBox="0 0 900 620" style="top:850px;height:310px"><g>${art(t, p.art)}</g></svg>
      <div style="position:absolute;right:${PAD}px;top:755px;width:100px;height:100px;border-radius:50%;background:${t.chip};color:${t.chipInk};font-weight:800;font-size:54px;display:flex;align-items:center;justify-content:center">${k}</div>`
    : `<svg width="1080" height="1350" style="position:absolute;inset:0;z-index:-1"><circle cx="870" cy="925" r="270" fill="${t.chip}"/><circle cx="870" cy="925" r="308" fill="none" stroke="${t.chip}" stroke-width="5" opacity=".4"/><text x="870" y="1055" text-anchor="middle" font-weight="800" font-size="370" fill="${t.chipInk}">${k}</text></svg>`}`;
}
function end(t, e) {
  return `<svg width="1080" height="1350" style="position:absolute;inset:0;z-index:-1"><circle cx="930" cy="90" r="270" fill="${t.chip}" opacity=".16"/><circle cx="930" cy="90" r="185" fill="${t.chip}" opacity=".25"/><circle cx="930" cy="90" r="100" fill="${t.chip}"/></svg>
    <div class="box" style="top:330px;bottom:190px;justify-content:center"><div class="fit" data-max="620">
    <div class="h" data-fs="${len(e.text) <= 60 ? 118 : 98}" style="font-size:${len(e.text) <= 60 ? 118 : 98}px;line-height:1.05;color:${t.fg}">${rich(e.text)}</div></div>
    ${e.cta ? `<div style="margin-top:60px;background:${t.btn};color:${t.btnInk};border-radius:999px;font-weight:800;font-size:46px;padding:32px 56px">${esc(e.cta)}</div>` : ''}</div>`;
}
function doc(t, inner) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:M;font-weight:600;src:url(${F('mulish/files/mulish-latin-ext-600-normal.woff2')});unicode-range:U+0100-024F}
  @font-face{font-family:M;font-weight:600;src:url(${F('mulish/files/mulish-latin-600-normal.woff2')})}
  @font-face{font-family:M;font-weight:800;src:url(${F('mulish/files/mulish-latin-ext-800-normal.woff2')});unicode-range:U+0100-024F}
  @font-face{font-family:M;font-weight:800;src:url(${F('mulish/files/mulish-latin-800-normal.woff2')})}
  @font-face{font-family:P;font-weight:600;src:url(${F('mulish/files/mulish-latin-ext-600-normal.woff2')});unicode-range:U+0100-024F}
  @font-face{font-family:P;font-weight:600;src:url(${F('mulish/files/mulish-latin-600-normal.woff2')})}
  @font-face{font-family:P;font-weight:800;src:url(${F('mulish/files/mulish-latin-ext-800-normal.woff2')});unicode-range:U+0100-024F}
  @font-face{font-family:P;font-weight:800;src:url(${F('mulish/files/mulish-latin-800-normal.woff2')})}
  html,body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;font-family:M}
  body{background:${t.bg}} svg text{font-family:M}
  .art{position:absolute;left:${PAD}px;width:${1080 - 2 * PAD}px;overflow:visible}
  .box{position:absolute;left:${PAD}px;right:${PAD}px;display:flex;flex-direction:column;align-items:flex-start}
  .h{font-weight:800;line-height:1.1;letter-spacing:-1px;text-wrap:balance}
  .hl{color:${t.y}}
  </style></head><body>${inner}</body></html>`;
}
async function main() {
  const [, , specPath, outDir] = process.argv;
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  const t = TH[spec.theme || 'cieply'];
  const total = 2 + spec.points.length;
  fs.mkdirSync(outDir, { recursive: true });
  const pages = [cover(t, spec.cover), ...spec.points.map((p, i) => point(t, p, i + 1)), end(t, spec.end)]
    .map((inner, i) => inner + chrome(t, spec, i + 1, total));
  const { chromium } = require('playwright');
  const g = fs.readdirSync('/opt/pw-browsers').filter(d => d.startsWith('chromium_headless_shell')).sort().reverse();
  const b = await chromium.launch({ executablePath: `/opt/pw-browsers/${g[0]}/chrome-headless-shell-linux64/chrome-headless-shell`, args: ['--no-sandbox'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const tmp = path.join(__dirname, `.tmpm-${process.pid}.html`);
  for (const [i, inner] of pages.entries()) {
    fs.writeFileSync(tmp, doc(t, inner));
    await pg.goto('file://' + tmp);
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(() => { for (const box of document.querySelectorAll('.fit')) { const max = +box.dataset.max; let k = 1;
      const h0 = box.querySelector('[data-fs]'); if (h0 && h0.querySelector('br')) { const f0 = +h0.dataset.fs; h0.style.whiteSpace = 'nowrap'; let q = 1; while (h0.scrollWidth > box.clientWidth && q > .7) { q -= .02; h0.style.fontSize = f0 * q + 'px'; } if (h0.scrollWidth > box.clientWidth) { h0.style.whiteSpace = ''; h0.style.fontSize = f0 + 'px'; } else h0.dataset.fs = f0 * q; }
      while ((box.offsetHeight > max || box.scrollWidth > box.clientWidth + 2) && k > .55) { k -= .03; box.querySelectorAll('[data-fs]').forEach(e => e.style.fontSize = e.dataset.fs * k + 'px'); } } });
    await pg.evaluate(() => document.querySelectorAll('svg.pa').forEach(v => { const b = v.querySelector('g').getBBox(); if (b.width > 20) v.setAttribute('viewBox', `${b.x - 6} ${b.y - 6} ${b.width + 12} ${b.height + 12}`); }));
    await pg.screenshot({ path: path.join(outDir, `${i + 1}.png`) });
  }
  fs.unlinkSync(tmp);
  await b.close();
}
main();
