// Rolka czat (Rozmowa) 1080x1920 z panelu Rolki z sesji, ten sam rysunek co przycisk Pobierz wideo.
// Użycie: node rolka-czat.js spec.json out.mp4
// spec: {hook, s, end, cta, m:[["z"|"p","tekst"],...]}
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
const F = p => 'file://' + path.join(__dirname, 'node_modules/@fontsource/mulish/files', p);
const fontCss = ['400', '500', '600', '700', '800'].filter(w => fs.existsSync(path.join(__dirname, 'node_modules/@fontsource/mulish/files', `mulish-latin-${w}-normal.woff2`))).map(w => `
@font-face{font-family:Mulish;font-weight:${w};src:url(${F(`mulish-latin-ext-${w}-normal.woff2`)}) format('woff2');unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Mulish;font-weight:${w};src:url(${F(`mulish-latin-${w}-normal.woff2`)}) format('woff2')}`).join('\n');

const drawJs = `
const C={screen:"#0f1114",brand:"#d0584f",brandInk:"#ffffff",ink:"#eef0f3",muted:"#9aa1ad",athlete:"#2b2f37",line:"#2e323a"};
const F={body:'"Mulish", sans-serif',disp:'"Mulish", sans-serif'};
function timeline(r){let t=2600;const fade=t;t+=500;const ev=[];
 r.m.forEach(m=>{const ty=Math.min(1400,450+m[1].length*10);ev.push({m,typeAt:t,showAt:t+ty});t+=ty+Math.min(3400,900+m[1].length*24)});
 const endAt=t+400;return{fade,endAt,total:endAt+4500,ev};}
function wrapText(ctx,text,maxW){const out=[];String(text).split("\\n").forEach(par=>{let line="";par.split(/\\s+/).filter(Boolean).forEach(w=>{const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t});out.push(line)});return out;}
function drawCover(ctx,r,isEnd,alpha){if(alpha<=0)return;ctx.save();ctx.globalAlpha=alpha;
 ctx.fillStyle=C.screen;ctx.fillRect(0,0,360,640);const pad=28,W=360-pad*2;
 ctx.font="800 30px "+F.disp;const h=wrapText(ctx,isEnd?r.end:r.hook,W);
 let sub=[],subFont="400 15px "+F.body;
 if(isEnd&&r.cta){ctx.font=subFont;sub=wrapText(ctx,r.cta,W-15)}else if(!isEnd){ctx.font=subFont;sub=wrapText(ctx,r.s,W)}
 const bh=16+14+h.length*31.5+(sub.length?14+sub.length*21.75:0);let y=Math.max(pad,(500-bh)/2);
 ctx.textBaseline="top";ctx.fillStyle=C.brand;ctx.font="600 12px "+F.body;ctx.letterSpacing="1.4px";
 ctx.fillText((isEnd?"Wniosek":"Rozmowa z zawodnikiem").toUpperCase(),pad,y);ctx.letterSpacing="0px";
 y+=30;ctx.fillStyle=C.ink;ctx.font="800 30px "+F.disp;h.forEach(l=>{ctx.fillText(l,pad,y);y+=31.5});
 if(sub.length){y+=14;ctx.font=subFont;
  if(isEnd){ctx.fillStyle=C.brand;ctx.fillRect(pad,y,3,sub.length*21.75);ctx.fillStyle=C.ink;sub.forEach(l=>{ctx.fillText(l,pad+15,y);y+=21.75})}
  else{ctx.fillStyle=C.muted;sub.forEach(l=>{ctx.fillText(l,pad,y);y+=21.75})}}
 ctx.fillStyle=C.ink;ctx.font="700 13px "+F.body;ctx.fillText("@psychologsportu",pad,y+22);
 ctx.restore();}
function drawFrame(ctx,r,tl,ms){ctx.fillStyle=C.screen;ctx.fillRect(0,0,360,640);ctx.textBaseline="alphabetic";
 const LG=document.getElementById("lg");const lw=36*LG.naturalWidth/LG.naturalHeight;ctx.drawImage(LG,20,15,lw,36);
 ctx.fillStyle=C.ink;ctx.font="700 14px "+F.body;ctx.fillText("Staszczuk Sport App",46,30);
 ctx.fillStyle=C.muted;ctx.font="400 11px "+F.body;ctx.fillText("rozmowa z zawodnikiem",46,46);
 ctx.fillStyle=C.line;ctx.fillRect(0,63,360,1);
 const side=32.4,maxB=(360-side*2)*0.8,top=72,bottom=500;const items=[];
 tl.ev.forEach(e=>{if(ms>=e.showAt)items.push({k:"b",e});else if(ms>=e.typeAt)items.push({k:"t",e})});
 let y=bottom;
 for(let i=items.length-1;i>=0;i--){const it=items[i],who=it.e.m[0];
  if(it.k==="t"){const w=44,h=32;y-=h;if(y<top)break;const x=who==="p"?360-side-w:side;
   ctx.fillStyle=who==="p"?C.brand:C.athlete;ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.fill();
   for(let d=0;d<3;d++){const a=.25+.75*Math.abs(Math.sin((ms/1000-d*.15)*Math.PI));ctx.globalAlpha=a;ctx.fillStyle=who==="p"?C.brandInk:C.ink;ctx.beginPath();ctx.arc(x+13+d*9,y+16,3,0,Math.PI*2);ctx.fill()}
   ctx.globalAlpha=1;y-=9;continue;}
  ctx.font=(who==="p"?500:400)+" 15px "+F.body;const lines=wrapText(ctx,it.e.m[1],maxB-26);
  let tw=0;lines.forEach(l=>tw=Math.max(tw,ctx.measureText(l).width));
  ctx.font="700 10px "+F.body;ctx.letterSpacing=".6px";const label=who==="p"?"PSYCHOLOG":"ZAWODNIK";tw=Math.max(tw,ctx.measureText(label).width);ctx.letterSpacing="0px";
  const w=Math.min(maxB,tw+26),h=18+15+lines.length*20.7;y-=h;if(y<top)break;
  const age=ms-it.e.showAt,p=Math.min(1,age/280),ease=1-Math.pow(1-p,3);const x=who==="p"?360-side-w:side;
  ctx.save();ctx.globalAlpha=ease;ctx.translate(0,(1-ease)*8);
  ctx.fillStyle=who==="p"?C.brand:C.athlete;ctx.beginPath();ctx.roundRect(x,y,w,h,who==="p"?[18,18,5,18]:[18,18,18,5]);ctx.fill();
  const fg=who==="p"?C.brandInk:C.ink;
  ctx.globalAlpha=ease*.65;ctx.fillStyle=fg;ctx.font="700 10px "+F.body;ctx.letterSpacing=".6px";ctx.fillText(label,x+13,y+19);ctx.letterSpacing="0px";
  ctx.globalAlpha=ease;ctx.font=(who==="p"?500:400)+" 15px "+F.body;lines.forEach((l,j)=>ctx.fillText(l,x+13,y+39+j*20.7));
  ctx.restore();y-=9;}
 const a1=ms<tl.fade?1:Math.max(0,1-(ms-tl.fade)/400);drawCover(ctx,r,false,a1);
 const a2=ms<tl.endAt?0:Math.min(1,(ms-tl.endAt)/400);drawCover(ctx,r,true,a2);}
`;

(async () => {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}body{margin:0}</style></head><body><canvas id="c" width="1080" height="1920"></canvas><img id="lg" src="data:image/png;base64,${fs.readFileSync(path.join(__dirname,'logo-ssa-emblem.png')).toString('base64')}"><span style="font-family:Mulish;font-weight:800">ąę</span><span style="font-family:Mulish;font-weight:500">ąę</span><span style="font-family:Mulish">ąę</span><script>${drawJs}</script></body></html>`;
  const tmp = path.join(__dirname, '.rolka-czat.tmp.html');
  fs.writeFileSync(tmp, html);
  const { chromium } = require('playwright');
  let exe;
  try { for (const d of fs.readdirSync('/opt/pw-browsers').sort().reverse()) for (const c of [`/opt/pw-browsers/${d}/chrome-linux64/chrome`, `/opt/pw-browsers/${d}/chrome-linux/chrome`, `/opt/pw-browsers/${d}/chrome-linux/headless_shell`]) if (!exe && fs.existsSync(c)) exe = c; } catch (e) {}
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const pg = await b.newPage();
  await pg.goto('file://' + tmp);
  await pg.evaluate(async () => { for (const w of [400, 500, 600, 700, 800]) await document.fonts.load(w + ' 15px Mulish', 'ąęż'); });
  const total = await pg.evaluate(r => { window.R = r; window.TL = timeline(r); window.X = document.getElementById('c').getContext('2d'); return TL.total; }, spec);
  const fps = 30, n = Math.ceil(total / 1000 * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    const d = await pg.evaluate(ms => { X.setTransform(3, 0, 0, 3, 0, 0); drawFrame(X, R, TL, ms); return document.getElementById('c').toDataURL('image/jpeg', 0.92).slice(23); }, i * 1000 / fps);
    if (!ff.stdin.write(Buffer.from(d, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
  fs.unlinkSync(tmp);
  console.log('ok', out, (total / 1000).toFixed(1) + 's', n + ' klatek');
})();
