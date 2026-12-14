const {chromium}=require('/home/claude/staszczuk-media/tools/node_modules/playwright');
const path='/home/claude/staszczuk-media/tools/node_modules/@fontsource/';
const ff=(fam,dir,w,st)=>['latin','latin-ext'].map(s=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};src:url(data:font/woff2;base64,${require('fs').readFileSync(path+dir+'/files/'+dir+'-'+s+'-'+w+'-'+st+'.woff2').toString('base64')});${s=='latin-ext'?'unicode-range:U+0100-024F,U+1E00-1EFF;':''}}`).join('');
const fonts=ff('PF','playfair-display',700,'normal')+ff('PF','playfair-display',700,'italic')+ff('PF','playfair-display',900,'normal')+ff('M','mulish',400,'normal')+ff('M','mulish',600,'normal')+ff('M','mulish',800,'normal');
const html=`<html><head><style>${fonts}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 30%,#C02F3B 0%,#9E1F2A 50%,#6E131D 100%);font-family:M;color:#fff;position:relative;overflow:hidden}
.snow{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.18) 2px,transparent 3px),radial-gradient(circle,rgba(255,255,255,.10) 1.5px,transparent 2.5px);background-size:120px 120px,70px 70px;background-position:0 0,35px 50px}
.kick{position:absolute;top:250px;left:0;right:0;text-align:center;font-weight:800;letter-spacing:.32em;font-size:30px;color:#F5D33A}
.kick:before,.kick:after{content:"";display:inline-block;width:70px;height:3px;background:#F5D33A;vertical-align:middle;margin:0 22px}
h1{position:absolute;top:320px;left:70px;right:70px;text-align:center;font-family:PF;font-weight:900;font-size:104px;line-height:1.02}
h1 em{font-style:italic;font-weight:700;color:#F5D33A}
.card{position:absolute;top:640px;left:120px;width:840px;height:520px;background:#FBF5EC;border-radius:18px;transform:rotate(-3deg);box-shadow:0 40px 80px rgba(0,0,0,.35);color:#201F25;display:flex;overflow:hidden}
.card .side{width:270px;background:#201F25;color:#F5D33A;padding:44px 30px;display:flex;flex-direction:column;justify-content:space-between}
.card .side .b{font-size:17px;letter-spacing:.22em;font-weight:800;color:#D9D7D3}
.card .side .n{white-space:nowrap;font-family:PF;font-size:92px;font-weight:900;line-height:1;margin-bottom:14px}
.card .side .s{font-size:22px;font-weight:600;color:#fff}
.card .main{flex:1;padding:50px 44px;position:relative}
.card .main:before{content:"";position:absolute;inset:18px;border:2px solid #B8862F;border-radius:8px}
.card .t1{font-family:PF;font-size:64px;font-weight:900;line-height:1}
.card .t2{font-family:PF;font-style:italic;font-size:30px;color:#8E1B26;margin-top:12px}
.card .ln{border-bottom:2px solid #c9b79b;height:50px;margin-top:22px;font-size:18px;color:#8a7d6b;padding-top:22px;font-weight:600;letter-spacing:.1em}
.bow{position:absolute;top:610px;left:860px;width:120px;height:120px;transform:rotate(12deg)}
.list{position:absolute;top:1235px;left:110px;right:110px;font-size:38px;line-height:1.28;font-weight:600}
.list div{margin-bottom:26px;padding-left:66px;position:relative}
.list div:before{content:"";position:absolute;left:0;top:10px;width:36px;height:36px;border-radius:50%;background:#F5D33A}
.list b{color:#F5D33A;font-weight:800}
.pill{position:absolute;top:1650px;left:50%;transform:translateX(-50%);background:#F5D33A;color:#201F25;font-weight:800;font-size:40px;padding:22px 46px;border-radius:60px;white-space:nowrap}
</style></head><body><div class="snow"></div>
<div class="kick">PREZENT NA ŚWIĘTA</div>
<h1>Pod choinkę<br>coś <em>dla głowy</em></h1>
<div class="card"><div class="side"><div class="b">STASZCZUK<br>SPORT TEAM</div><div><div class="n">1–5</div><div class="s">sesji po 60 minut<br>online</div></div></div>
<div class="main"><div class="t1">Voucher<br>prezentowy</div><div class="t2">na trening mentalny z psychologiem sportu</div><div class="ln">DLA</div><div class="ln">OD</div></div></div>
<svg class="bow" viewBox="0 0 100 100"><path d="M50 50 C20 10,0 30,20 50 C0 70,20 90,50 50Z" fill="#F5D33A"/><path d="M50 50 C80 10,100 30,80 50 C100 70,80 90,50 50Z" fill="#F5D33A"/><circle cx="50" cy="50" r="10" fill="#B8862F"/></svg>
<div class="list"><div>Dla zawodnika, który przed startem <b>spina się bardziej, niż trzeba</b></div><div>PDF do wydruku <b>od razu po zakupie</b>, zdążysz nawet w Wigilię</div><div>Ważny <b>12 miesięcy</b>, termin obdarowany wybiera sam</div></div>
<div class="pill">sklep.andrzejstaszczuk.pl</div>
</body></html>`;
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(html,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:process.argv[2]});await b.close();})();
