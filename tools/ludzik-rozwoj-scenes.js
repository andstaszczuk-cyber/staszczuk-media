// Sceny rolki JTD: Trzy pompki (nastawienie na rozwój). Dokleja się po ludzik-przetrenowanie-lib.js.
function pushup(px,py,s,dn){// px,py: dłonie na ziemi; dn 0 góra, 1 dół
 const sh=[px,py-lerp(170,70,dn)*s],ft=[px+360*s,py],hip=[lerp(sh[0],ft[0],0.55),lerp(sh[1],ft[1],0.55)];
 line([ft,hip,sh],WH,16);const el=[px+lerp(10,70,dn)*s,py-lerp(85,35,dn)*s];line([sh,el,[px,py]],WH,16);
 x.lineWidth=14;x.strokeStyle=WH;x.beginPath();x.arc(sh[0]-70*s,sh[1]-30*s,48*s,0,7);x.stroke();return sh}
function pill(t,xx,yy,a,col){const sv=x.globalAlpha;x.globalAlpha*=a;x.font='800 44px Pop';const w=x.measureText(t).width+70;x.fillStyle=col||Y;rr(xx,yy-44,w,76,38);x.fill();x.fillStyle='#14161C';x.textAlign='left';x.fillText(t,xx+35,yy+10);x.globalAlpha=sv}
function counter(n,cx2,cy2,lab){x.fillStyle=Y;x.font='800 150px Pop';x.textAlign='center';x.fillText(String(n),cx2,cy2);x.font='600 32px Pop';x.fillStyle=WH;x.fillText(lab,cx2,cy2+50)}
const SC2={
 push(l,d){const T=1.3,n=Math.min(3,Math.floor(l/T));let dn;if(l<3*T)dn=Math.abs(Math.sin(l/T*Math.PI));else dn=1;
  const sh=pushup(280,GY,1,dn);if(l>=3*T){x.fillStyle=WH;x.font='600 36px Pop';x.textAlign='center';x.fillText('nie dam rady…',sh[0]+120,GY-200)}
  counter(n,820,1080,'pompki')},
 label(l,d){const m=man({x:380,y:GY,hands:[[-100,140],[100,140]]});x.fillStyle=Y;rr(m.neck[0]-45,m.neck[1]+40,90,90,16);x.fill();x.fillStyle='#14161C';x.font='800 64px Pop';x.textAlign='center';x.fillText('3',m.neck[0],m.neck[1]+108);
  const p=ease(cl(l/0.5));x.save();x.translate(770,880);x.rotate(-0.12);x.scale((1.6-0.6*p)*0.8,(1.6-0.6*p)*0.8);x.globalAlpha*=p;x.strokeStyle=WH;x.lineWidth=8;rr(-250,-60,500,120,16);x.stroke();x.fillStyle=WH;x.font='800 46px Pop';x.fillText('TRZYPOMPKOWIEC',0,16);
  const c=ease(cl((l-2.6)/0.6));if(c>0)line([[-270,50],[-270+540*c,50-110*c]],Y,16);x.restore()},
 jar(l,d){const sw=Math.sin(l*2)*4;man({x:540+sw,y:GY-10,s:0.75,hands:[[-80,-40],[80,-40]]});x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=10;rr(330,880,420,500,50);x.stroke();x.fillStyle=Y;rr(310,850,460,50,16);x.fill();
  x.fillStyle=WH;x.font='600 38px Pop';x.textAlign='center';x.fillText('tyle masz i koniec',540,1440)},
 sprout(l,d){const m=man({x:330,y:GY,s:0.85,hands:[[-100,140],[130,60]]});const g=ease(cl(l/(d-1)));const px=760,top=GY-lerp(20,330,g);
  line([[px,GY],[px,top]],'#8FD18B',14);for(let q=0;q<4;q++){const ly=GY-60-q*80;if(ly<top)break;const sd=q%2?1:-1;x.fillStyle='#8FD18B';x.beginPath();x.ellipse(px+sd*50,ly,52,24,sd*-0.5,0,7);x.fill()}
  x.fillStyle='#6b3a1f';rr(px-90,GY-10,180,40,12);x.fill();bubble(m.head[0]-120,m.head[1]+110,'JESZCZE NIE…',cl((l-0.6)/0.5))},
 grow(l,d){pushup(170,GY,0.55,Math.abs(Math.sin(l*2.2)));const bars=[['dziś',3],['+1 mies.',8],['+3 mies.',15]];
  bars.forEach((b,k)=>{const p=ease(cl((l-0.5-k*1.4)/0.8));if(p<=0)return;const bx=520+k*170,h=b[1]*26*p;x.fillStyle=k==2?Y:WH;rr(bx,GY-h,110,h,12);x.fill();x.fillStyle=WH;x.font='800 52px Pop';x.textAlign='center';x.fillText(String(Math.round(b[1]*p)),bx+55,GY-h-20);x.font='600 34px Pop';x.fillText(b[0],bx+55,GY+75)})},
 mind(l,d){const m=man({x:300,y:GY,hands:[[-100,140],[100,140]]});const [hx,hy]=m.head;x.save();x.translate(hx,hy);x.rotate(l*1.5);x.fillStyle=Y;for(let q=0;q<8;q++){x.rotate(Math.PI/4);x.fillRect(-7,-38,14,14)}x.beginPath();x.arc(0,0,26,0,7);x.fill();x.fillStyle='#C9222F';x.beginPath();x.arc(0,0,10,0,7);x.fill();x.restore();
  ['uwaga','emocje','rozmowa ze sobą'].forEach((t,k)=>pill(t,500,1000+k*130,cl((l-0.5-k*1.1)/0.4)))},
 craft(l,d){const kk=Math.abs(Math.sin(l*3.2));const m=man({x:300,y:GY,feet:[[-70,0],[lerp(60,110,kk),-lerp(0,90,kk)]],hands:[[-120,90],[120,90]]});x.fillStyle=WH;x.beginPath();x.arc(410,GY-120-260*kk,34,0,7);x.fill();x.strokeStyle=Y;x.lineWidth=5;x.beginPath();x.arc(410,GY-120-260*kk,34,0,7);x.stroke();
  ['technika','taktyka','czytanie gry'].forEach((t,k)=>pill(t,560,1000+k*130,cl((l-0.5-k*1.1)/0.4)))},
 fall(l,d){const up=ease(cl((l-2.2)/0.9));if(up<0.5){const a=1-up*2;x.globalAlpha*=a;line([[260,GY],[440,GY-10],[600,GY]],WH,16);line([[440,GY-10],[460,GY-70]],WH,14);x.lineWidth=14;x.strokeStyle=WH;x.beginPath();x.arc(660,GY-30,48,0,7);x.stroke();x.globalAlpha/=a}
  else{const a=(up-0.5)*2;x.globalAlpha*=a;man({x:440,y:GY,hands:[[-100,140],[150,-60]]});x.globalAlpha/=a}
  const ia=cl((l-1)/0.5);x.globalAlpha*=ia;x.fillStyle=Y;x.beginPath();x.arc(800,1020,90,0,7);x.fill();x.fillStyle='#14161C';x.font='800 120px Pop';x.textAlign='center';x.fillText('i',800,1062)},
 insp(l,d){x.fillStyle=WH;rr(560,GY-200,300,220,14);x.fill();x.fillStyle='#C9222F';x.font='800 80px Pop';x.textAlign='center';x.fillText('1',710,GY-60);
  const m1=man({x:710,y:GY-200,s:0.75,hands:[[-120,-140],[120,-140]]});x.fillStyle=Y;x.beginPath();x.arc(m1.neck[0],m1.neck[1]+70,24,0,7);x.fill();
  const m2=man({x:300,y:GY,s:0.8,hands:[[-90,130],[70,-60]]});const a=cl((l-1.2)/0.5);const sv=x.globalAlpha;x.globalAlpha*=a;const bx=m2.head[0],by=m2.head[1]-150;x.fillStyle=Y;x.beginPath();x.arc(bx,by,46,0,7);x.fill();rr(bx-22,by+38,44,36,8);x.fill();
  for(let q=0;q<5;q++){const an=-Math.PI+q*Math.PI/4;line([[bx+Math.cos(an)*66,by+Math.sin(an)*66],[bx+Math.cos(an)*96,by+Math.sin(an)*96]],Y,8)}x.globalAlpha=sv},
 endp(l,d){const T=1.0,n=3+Math.floor(l/T);pushup(260,GY,1,Math.abs(Math.sin(l/T*Math.PI)));counter(n,820,1080,'pompki')}
};
const _scene0=scene;scene=function(k,l,d){if(SC2[k])return SC2[k](l,d);_scene0(k,l,d)};
// Napisy: *żółte*, _pochylone_ (myśli zawodnika). Nadpisuje txt z biblioteki.
txt=function(s,a,dy){x.globalAlpha=a;x.textAlign='left';x.textBaseline='alphabetic';const FN=it=>(it?'italic ':'')+'800 70px Pop';
 const words=[];let yel=false,it=false;for(const part of s.split('*')){part.split(' ').forEach((w,j)=>{if(!w)return;let o=w;const st=o.startsWith('_');if(st){o=o.slice(1);it=true}const en=/_[?.,!:]*$/.test(o);if(en)o=o.replace(/_([?.,!:]*)$/,'$1');const wi=it;if(en)it=false;
  if(j==0&&/^[?.,!:]/.test(o)&&words.length&&!part.startsWith(' ')){words[words.length-1].push([o,yel,wi])}else words.push([o,yel,wi])});yel=!yel}
 const mw=(t,i)=>{x.font=FN(i);return x.measureText(t).width};const wl=w=>mw(w[0],w[2])+(w[3]?mw(w[3][0],w[3][2]):0);
 const lines=[[]];let lw=0;const maxW=900,sp=mw(' ',false);for(const w of words){const ww=wl(w);if(lw+ww>maxW&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push(w);lw+=ww+sp}
 const LH=86,y0=330+dy;lines.forEach((ln,i)=>{const tw=ln.reduce((s,w)=>s+wl(w),0)+sp*(ln.length-1);let xx=W/2-tw/2;for(const w of ln){x.font=FN(w[2]);x.fillStyle=w[1]?Y:WH;x.fillText(w[0],xx,y0+i*LH);let ex=x.measureText(w[0]).width;if(w[3]){x.font=FN(w[3][2]);x.fillStyle=w[3][1]?Y:WH;x.fillText(w[3][0],xx+ex,y0+i*LH);ex+=x.measureText(w[3][0]).width}xx+=ex+sp}});x.globalAlpha=1};
