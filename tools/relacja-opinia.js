const path=require('path'),fs=require('fs');const {render}=require('/home/claude/staszczuk-media/tools/kit');
const F=p=>'file://'+path.join('/home/claude/staszczuk-media/tools/node_modules/@fontsource',p);
const font=['400','600','700','800'].map(w=>`@font-face{font-family:Pop;font-weight:${w};src:url(${F(`poppins/files/poppins-latin-ext-${w}-normal.woff2`)});unicode-range:U+0100-024F}@font-face{font-family:Pop;font-weight:${w};src:url(${F(`poppins/files/poppins-latin-${w}-normal.woff2`)})}`).join('');
const it=`@font-face{font-family:Pop;font-weight:700;font-style:italic;src:url(${F('poppins/files/poppins-latin-ext-700-italic.woff2')});unicode-range:U+0100-024F}@font-face{font-family:Pop;font-weight:700;font-style:italic;src:url(${F('poppins/files/poppins-latin-700-italic.woff2')})}`;const Y='#F4B63A';const img='data:image/png;base64,'+fs.readFileSync(process.argv[2]).toString('base64');
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${font}${it}*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Pop;color:#fff;background:radial-gradient(120% 60% at 50% 0%,#D32B3B 0%,#C42332 35%,#7E1222 100%);position:relative}</style></head><body>
<div style="position:absolute;inset:40px;border:6px solid ${Y};border-radius:40px"></div>
<div style="position:absolute;left:100px;right:100px;top:240px">
<span style="display:inline-block;background:${Y};color:#14161C;font:800 32px Pop;letter-spacing:4px;padding:16px 36px;border-radius:30px;corner-shape:squircle">EBOOK</span>
<div style="margin-top:50px;font:800 88px/1.1 Pop">Jak zdobywać <span style="color:${Y}">sponsorów</span></div>
<div style="margin-top:30px;font:600 42px/1.4 Pop;color:rgba(255,255,255,.92)">Lista firm, pierwszy kontakt, oferta, spotkanie i umowa. Krok po kroku.</div>
<div style="margin-top:70px;font:700 34px Pop;letter-spacing:3px;color:${Y}">TAK TO DZIAŁA W PRAKTYCE</div>
<div style="margin-top:24px;background:#fff;border-radius:40px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.35);transform:rotate(-1.5deg)"><img src="${img}" style="width:100%;display:block;border-radius:30px"></div>
<div style="margin-top:30px;font:italic 700 36px/1.35 Pop;color:rgba(255,255,255,.9)">Wiadomość od zawodniczki, z którą pracuję</div>
</div>
<div style="position:absolute;left:100px;right:100px;bottom:470px;text-align:center;font:700 44px/1.3 Pop">Twój pierwszy sponsor? <span style="color:${Y}">Link poniżej</span></div>
<div style="position:absolute;left:0;right:0;bottom:90px;text-align:center;font:700 30px Pop;letter-spacing:6px;opacity:.9">@PSYCHOLOGSPORTU</div></body></html>`;
render(html,process.argv[3],1080,1920).then(()=>console.log('ok'));
