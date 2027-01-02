# tworzy family2.js, carousel2.js, madry2.js (układ v2, 2.01.2027) z obecnych szablonów
import re
def sub(s,a,b,n=1):
    assert a in s,('BRAK',a[:70]); return s.replace(a,b) if n==0 else s.replace(a,b,n)
FIT='''await p.evaluate(() => { for (const box of document.querySelectorAll('.fit')) { const max = +box.dataset.max; let k = 1;
      const h0 = box.querySelector('[data-fs]'); if (h0 && h0.querySelector('br')) { const f0 = +h0.dataset.fs; h0.style.whiteSpace = 'nowrap'; let q = 1; while (h0.scrollWidth > box.clientWidth && q > .7) { q -= .02; h0.style.fontSize = f0 * q + 'px'; } if (h0.scrollWidth > box.clientWidth) { h0.style.whiteSpace = ''; h0.style.fontSize = f0 + 'px'; } else h0.dataset.fs = f0 * q; }
      while ((box.offsetHeight > max || box.scrollWidth > box.clientWidth + 2) && k > .55) { k -= .03; box.querySelectorAll('[data-fs]').forEach(e => e.style.fontSize = e.dataset.fs * k + 'px'); } } });'''
# ---------- RODZINA
s=open('family.js').read()
s=sub(s,"const BG = {","let BG = {"); s=sub(s,"const INK =","let INK ="); s=sub(s,"const ACC =","let ACC =")
s=sub(s,".a{color:${ACC}}",".a{color:var(--a)} .t{-webkit-text-stroke:2.2px currentColor;paint-order:stroke} .b{-webkit-text-stroke:.7px currentColor}")
s=sub(s,"font-size:26px;opacity:.7\">@sport","font-size:30px;opacity:.85\">@sport")
s=sub(s,"function slide(s, i) {","""const P0 = { BG, INK, ACC };
const TINT = { cream: '#E9DFC4', khaki: '#D6D3A6', white: '#F7E6E3' }[spec.bg || 'cream'];
const blob = f => `<svg viewBox="0 0 900 560" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M70,90 C190,-10 420,40 560,25 C730,5 880,70 885,240 C892,420 800,545 600,540 C430,535 330,560 190,535 C50,510 0,400 12,270 C18,190 20,130 70,90 Z" fill="${f}"/></svg>`;
const pic = (name, n) => `<div style="position:relative;flex:1;min-height:0;margin-top:44px;display:flex;align-items:center;justify-content:center">${blob(TINT)}<div style="position:relative;height:78%;display:flex">${name ? doodle(name, '100%') : `<div class="a t" style="font-size:380px;line-height:1;align-self:center">${n}</div>`}</div></div>`;
function slide(s, i) {
  ({ BG, INK, ACC } = P0);
  const sw = total > 1 ? `<div style="position:absolute;right:70px;bottom:44px;font-size:34px" class="a b">przesuń →</div>` : '';
  const ft = foot(i).replace('class="c" style="', 'class="c" style="text-align:left;');
  if (s.kind === 'cover' && ['doodle', 'marker'].includes(s.layout)) {
    const mk = s.layout === 'marker', hc = spec.bg === 'khaki' ? '#F4F1E6' : '#FCE86A';
    const txt = mk ? qq(s.text).replace(/\\*([^*]+)\\*/g, (m, x) => '*' + x.split('\\n').join('*\\n*') + '*').replace(/&/g, '&amp;').split('\\n').map(l => l.replace(/\\*(.+?)\\*/g, `<span style="background:linear-gradient(transparent 50%,${hc} 50%,${hc} 94%,transparent 94%);padding:0 10px;margin-left:-10px">$1</span>`)).join('<br>') : hl(s.text);
    const ic = s.icon || (spec.slides.find(x => x.kind === 'end') || {}).icon || (spec.slides.find(x => x.icon) || {}).icon;
    return `<div style="position:absolute;left:80px;right:80px;top:100px;bottom:130px;display:flex;flex-direction:column">
      <div class="fit" data-max="600"><div class="t" data-fs="${len(s.text) < 45 ? 124 : 104}" style="font-size:${len(s.text) < 45 ? 124 : 104}px;line-height:1.2">${txt}</div></div>${pic(ic, '?')}</div>${sw}${ft}`;
  }
  if (s.kind === 'point') {
    const n = spec.slides.slice(0, i + 1).filter(x => x.kind === 'point').length;
    return `<div style="position:absolute;left:80px;right:80px;top:84px;bottom:130px;display:flex;flex-direction:column">
      <div class="fit" data-max="${s.icon ? 700 : 760}"><div style="position:relative;width:132px;height:132px;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 132 132" style="position:absolute;inset:0"><path d="M66,6 C104,4 128,32 126,68 C124,104 98,128 62,126 C28,124 4,98 7,62 C10,28 34,8 66,6 Z" fill="${ACC}"/></svg><span class="t" style="position:relative;color:#fff;font-size:78px;line-height:1">${n}</span></div>
      <div class="t" data-fs="92" style="font-size:92px;line-height:1.14;margin:30px 0 28px">${hl(s.title)}</div>
      <div class="b" data-fs="60" style="font-size:60px;line-height:1.36">${hl(s.body)}</div></div>${pic(s.icon, n)}</div>${ft}`;
  }
  if (s.kind === 'end') {
    BG = '#9E3236'; INK = '#FFFFFF'; ACC = '#FCE86A';
    return `<style>body{background:linear-gradient(180deg,#AE4549,#7A2423)!important;color:#fff!important;--a:#FCE86A!important}</style>
      <div style="position:absolute;left:80px;right:80px;top:110px;bottom:130px;display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;gap:56px">
      ${s.icon ? `<div style="height:380px;display:flex">${doodle(s.icon, 380)}</div>` : ''}
      <div class="fit" data-max="520"><div class="t" data-fs="${len(s.text) < 60 ? 100 : 86}" style="font-size:${len(s.text) < 60 ? 100 : 86}px;line-height:1.2">${hl(s.text)}</div></div>
      <div class="t" style="background:#FCE86A;color:#5A1A1A;-webkit-text-stroke:1px;font-size:46px;line-height:1.25;padding:26px 46px;border-radius:40px 46px 38px 48px;text-wrap:balance">${hl(s.cta || 'Zapisz na później i wyślij innemu rodzicowi.')}</div></div>${ft}`;
  }
  return slideOld(s, i).replace(/font-size:30px" class="a"/, 'font-size:34px" class="a b"');
}
function slideOld(s, i) {""")
s=sub(s,"let BG = {","let BG = {"); 
s=sub(s,"html,body{margin:0;","html,body{--a:${ACC};margin:0;")
s=sub(s,"const b = sv.querySelector('g')","if (sv.getAttribute('height') === '100%') sv.setAttribute('height', sv.parentElement.clientHeight);\n      const b = sv.querySelector('g')")
s=sub(s,"await p.evaluate(() => document.fonts.ready);","await p.evaluate(() => document.fonts.ready);\n    "+FIT)
# okladki lista i dymki: grubsza i wieksza kreska pisma
s=sub(s,"font-size:66px\">${hl(t)}</span>","font-size:68px\" class=\"b\">${hl(t)}</span>")
s=sub(s,'<div style="font-size:80px;line-height:1.2;margin-bottom:50px">','<div class="t" style="font-size:98px;line-height:1.16;margin-bottom:56px">')
s=sub(s,'text-align:center;font-size:68px;line-height:1.25;margin-top:40px"','text-align:center;font-size:82px;line-height:1.2;margin-top:50px" class="t"')
s=sub(s,'padding:26px 44px;font-size:66px;','padding:34px 50px;font-size:74px;-webkit-text-stroke:.8px;')
s=sub(s,'<div style="font-size:70px;line-height:1.2;position:relative;opacity:.75;','<div class="t" style="font-size:92px;line-height:1.15;position:relative;opacity:.8;')
s=sub(s,'<div style="font-size:82px;line-height:1.2">${hl(s.new)}</div>','<div class="t" style="font-size:118px;line-height:1.14;text-wrap:balance">${hl(s.new)}</div>')
s=sub(s,'<div style="font-size:52px;line-height:1.3;opacity:.85">','<div class="b" style="font-size:60px;line-height:1.3">')
s=sub(s,'<svg width="60" height="80" style="align-self:center"','<svg width="96" height="128" style="align-self:center"')
open('family2.js','w').write(s)
# ---------- SEDZIA
s=open('carousel.js').read()
s=sub(s,"function slideHtml(s, i) {","""// linie boiska w tle i duża ikona w kole
const pitch = `<svg width="1080" height="1350" style="position:absolute;inset:0;opacity:.07" fill="none" stroke="currentColor" stroke-width="6"><circle cx="1080" cy="850" r="250"/><path d="M1080 0V1350"/></svg>`;
const on = t => t === THEMES.yellow || t === THEMES.cream ? '#FFFFFF' : '#2B1515';
const disc = (t, name, size, inner) => `<div class="acc-bg" style="flex:none;width:${size}px;height:${size}px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:${on(t)}">${name ? icon(name, Math.round(size * .56), 'x') : inner}</div>`;
function slideHtml(s, i) {
  const t = themeOf(s);
  const sw = total > 1 ? `<div style="position:absolute;right:80px;bottom:150px;font-weight:800;font-size:34px" class="acc">przesuń →</div>` : '';
  if (s.kind === 'cover' && s.style === 'icon') {
    return `${pitch}<div style="position:absolute;left:80px;right:80px;top:100px;bottom:230px;display:flex;flex-direction:column;justify-content:space-between">
      ${disc(t, s.icon, 460)}<div class="fit" data-max="500"><div data-fs="${len(s.text) < 40 ? 128 : 104}" style="font-weight:800;font-size:${len(s.text) < 40 ? 128 : 104}px;line-height:1.05;letter-spacing:-2px;text-wrap:balance">${hl(s.text)}</div></div></div>${sw}${footer(i)}`;
  }
  if (s.kind === 'cover' && s.style === 'left') {
    const ic = (spec.slides.find(x => x.icon) || {}).icon, f = len(s.text) < 30 ? 158 : len(s.text) < 55 ? 126 : 100;
    return `${pitch}<div style="position:absolute;left:80px;right:80px;top:110px;display:flex;align-items:center;justify-content:space-between">
      <div class="acc-bg" style="color:${on(t)};font-weight:800;font-size:30px;letter-spacing:5px;padding:16px 30px;border-radius:12px">${s.label || 'Z BOISKA'}</div>${ic ? disc(t, ic, 250) : ''}</div>
      <div class="fit" data-max="760" style="position:absolute;left:80px;right:80px;bottom:250px"><div data-fs="${f}" style="font-weight:800;font-size:${f}px;line-height:1.02;letter-spacing:-3px;text-wrap:balance">${hl(s.text)}</div></div>${sw}${footer(i)}`;
  }
  if (s.kind === 'point') {
    const n = spec.slides.slice(0, i + 1).filter(x => x.kind === 'point').length, N = spec.slides.filter(x => x.kind === 'point').length;
    const bar = Array.from({ length: N }, (_, k) => `<div class="${k < n ? 'acc-bg' : ''}" style="flex:1;height:12px;border-radius:6px;${k < n ? '' : 'background:currentColor;opacity:.2'}"></div>`).join('');
    return `${pitch}<div style="position:absolute;left:80px;right:80px;top:84px;display:flex;gap:14px">${bar}</div>
      <div class="fit" data-max="690" style="position:absolute;left:80px;right:80px;top:150px">
        <div data-fs="94" style="font-weight:800;font-size:94px;line-height:1.06;letter-spacing:-2px;margin-bottom:34px;text-wrap:balance">${hl(s.title)}</div>
        <div data-fs="54" style="font-weight:500;font-size:54px;line-height:1.36">${hl(s.body)}</div></div>
      <div style="position:absolute;left:80px;right:80px;bottom:170px;display:flex;align-items:flex-end;justify-content:space-between">
        <div class="acc" style="font-family:Raj;font-weight:700;font-size:400px;line-height:.72;letter-spacing:-10px">${n}</div>${s.icon ? disc(t, s.icon, 340) : ''}</div>${footer(i)}`;
  }
  if (s.kind === 'end') {
    return `${pitch}<div style="position:absolute;left:80px;right:80px;top:120px;bottom:240px;display:flex;flex-direction:column;justify-content:center;gap:60px">
      <div class="acc-bg" style="flex:none;width:130px;height:180px;border-radius:16px;transform:rotate(9deg)"></div>
      <div class="fit" data-max="620"><div data-fs="${len(s.text) < 70 ? 112 : 92}" style="font-weight:800;font-size:${len(s.text) < 70 ? 112 : 92}px;line-height:1.06;letter-spacing:-2px;text-wrap:balance">${hl(s.text)}</div></div>
      <div class="acc-bg" style="align-self:flex-start;max-width:760px;width:fit-content;color:${on(t)};font-weight:800;font-size:38px;line-height:1.25;padding:28px 42px;border-radius:20px;text-wrap:balance">${hl(s.cta || 'Zapisz na później i wyślij komuś, komu się przyda.')}</div></div>${footer(i)}`;
  }
  return slideOld(s, i).replace(/font-weight:500;font-size:30px" class="acc"/, 'font-weight:800;font-size:34px" class="acc"');
}
function slideOld(s, i) {""")
s=sub(s,'font-size:22px;opacity:.85">@','font-size:28px;opacity:.95">@')
s=sub(s,"await p.evaluate(() => document.fonts.ready);","await p.evaluate(() => document.fonts.ready);\n    "+FIT)
open('carousel2.js','w').write(s)
# ---------- MADRY
s=open('madry.js').read()
a=s.index("function point(t, p, k) {"); b=s.index("function doc(t, inner) {")
s=s[:a]+"""function point(t, p, k) {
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
"""+s[b:]
s=sub(s,"n <= 30 ? 112 : n <= 50 ? 96 : 82","n <= 30 ? 130 : n <= 50 ? 110 : 94")
s=sub(s,"font-size:42px;line-height:1.4;color:${t.mute}","font-size:48px;line-height:1.3;color:${t.mute}")
s=sub(s,"function cover(t, c) {\n","""function cover(t, c) {
  const bg = `<svg width="1080" height="1350" style="position:absolute;inset:0;z-index:-1"><circle cx="540" cy="1180" r="520" fill="${t.chip}" opacity=".14"/><circle cx="540" cy="1180" r="370" fill="${t.chip}" opacity=".14"/></svg>`;
""")
s=sub(s,"return `<div class=\"box\" style=\"top:170px\"><div class=\"h\" style=\"","return bg + `<div class=\"box fit\" data-max=\"480\" style=\"top:150px\"><div class=\"h\" data-fs=\"${fs_}\" style=\"")
s=sub(s,'<div style="margin-top:32px;font-weight:600;font-size:48px','<div data-fs="48" style="margin-top:26px;font-weight:600;font-size:48px')
s=sub(s,"top:${c.artTop || 640}px;height:${c.artH || 520}px","top:${c.artTop || 660}px;height:${c.artH || 560}px")
s=sub(s,'font-size:22px;opacity:.8">@madry','font-size:28px;opacity:.9">@madry'); s=sub(s,"font-weight:600;font-size:24px;color:${t.num}","font-weight:800;font-size:32px;color:${t.num}")
s=sub(s,"await pg.evaluate(() => document.fonts.ready);","await pg.evaluate(() => document.fonts.ready);\n    "+FIT.replace('await p.','await pg.')+"\n    await pg.evaluate(() => document.querySelectorAll('svg.pa').forEach(v => { const b = v.querySelector('g').getBBox(); if (b.width > 20) v.setAttribute('viewBox', `${b.x - 6} ${b.y - 6} ${b.width + 12} ${b.height + 12}`); }));")
s=sub(s,'/chrome-linux/headless_shell','/chrome-headless-shell-linux64/chrome-headless-shell')
open('madry2.js','w').write(s)
