// Relacje IG z danymi (liczba + komentarz). node relacja-dane.js '<spec>' out.png
// spec: {kicker, big, bigSub, items:[{n,t}], t1,hl,t2, sub, sticker (tekst nad miejscem na naklejkę), src}
const path=require('path');const {render}=require('./kit');
const o=JSON.parse(process.argv[2]);
const F=p=>'file://'+path.join(__dirname,'node_modules/@fontsource',p);
const font=['400','600','700','800'].map(w=>`@font-face{font-family:Pop;font-weight:${w};src:url(${F(`poppins/files/poppins-latin-ext-${w}-normal.woff2`)});unicode-range:U+0100-024F}@font-face{font-family:Pop;font-weight:${w};src:url(${F(`poppins/files/poppins-latin-${w}-normal.woff2`)})}`).join('')+['600','700'].map(w=>`@font-face{font-family:Pop;font-weight:${w};font-style:italic;src:url(${F(`poppins/files/poppins-latin-ext-${w}-italic.woff2`)});unicode-range:U+0100-024F}@font-face{font-family:Pop;font-weight:${w};font-style:italic;src:url(${F(`poppins/files/poppins-latin-${w}-italic.woff2`)})}`).join('');
const Y='#F4B63A',esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
const hl=s=>esc(s).replace(/\*(.+?)\*/g,`<span style="color:${Y}">$1</span>`).replace(/_(.+?)_/g,'<em style="font-style:italic;font-weight:700">$1</em>');
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${font}*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Pop;color:#fff;background:radial-gradient(120% 60% at 50% 0%,#D32B3B 0%,#C42332 35%,#7E1222 100%);position:relative}</style></head><body>
<div style="position:absolute;inset:40px;border:6px solid ${Y};border-radius:40px"></div>
<div style="position:absolute;left:100px;right:100px;top:${o.top||300}px">
<span style="display:inline-block;background:${Y};color:#14161C;font:800 32px Pop;letter-spacing:4px;padding:16px 36px;border-radius:30px;corner-shape:squircle">${esc(o.kicker)}</span>
${o.big?`<div style="margin-top:40px;font:800 ${o.bigSize||300}px/1 Pop;color:${Y};letter-spacing:-8px">${esc(o.big)}</div><div style="margin-top:20px;font:700 60px/1.2 Pop">${hl(o.bigSub)}</div>`:''}
${o.t1||o.hl?`<div style="margin-top:56px;font:800 86px/1.1 Pop">${hl(o.t1)}</div>`:''}
${o.sub?`<div style="margin-top:36px;font:600 44px/1.4 Pop;color:rgba(255,255,255,.92)">${hl(o.sub)}</div>`:''}
${(o.items||[]).length?`<div style="margin-top:50px;display:grid;gap:30px">${o.items.map(it=>`<div style="display:flex;gap:30px;align-items:center;background:rgba(20,22,28,.45);border-radius:28px;padding:30px 36px">${it.n?`<div style="flex:none;width:${o.nW||250}px;font:800 ${o.nSize||92}px/1 Pop;color:${Y}">${esc(it.n)}</div>`:''}<div style="font:600 40px/1.3 Pop">${hl(it.t)}</div></div>`).join('')}</div>`:''}
</div>
${o.sticker?`<div style="position:absolute;left:100px;right:100px;bottom:${o.stickerBottom||560}px;text-align:center;font:700 44px/1.3 Pop">${hl(o.sticker)}</div>`:''}
${o.src?`<div style="position:absolute;left:0;right:0;bottom:150px;text-align:center;font:400 26px Pop;opacity:.7">${esc(o.src)}</div>`:''}
<div style="position:absolute;left:0;right:0;bottom:90px;text-align:center;font:700 30px Pop;letter-spacing:6px;opacity:.9">@PSYCHOLOGSPORTU</div></body></html>`;
render(html,process.argv[3],1080,1920).then(()=>console.log('ok'));
