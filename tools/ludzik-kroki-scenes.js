// Sceny rolki JTD: Kroisz cel na kawałki. Ładować po ludzik-rozwoj-scenes.js.
const ST={x0:200,x1:920,top:820,n:6};
function stepXY(i){const sw=(ST.x1-ST.x0)/ST.n,sh=(GY-ST.top)/ST.n;return [ST.x0+i*sw+sw/2,GY-i*sh]}
function stairs(a){const sv=x.globalAlpha;x.globalAlpha*=a;const sw=(ST.x1-ST.x0)/ST.n,sh=(GY-ST.top)/ST.n;
 for(let i=1;i<ST.n;i++){x.fillStyle='rgba(255,255,255,.18)';x.fillRect(ST.x0+i*sw,GY-i*sh,ST.x1-ST.x0-i*sw,sh)}
 x.strokeStyle=WH;x.lineWidth=8;x.beginPath();x.moveTo(ST.x0,GY);for(let i=1;i<ST.n;i++){x.lineTo(ST.x0+i*sw,GY-(i-1)*sh);x.lineTo(ST.x0+i*sw,GY-i*sh)}x.lineTo(ST.x1,GY-(ST.n-1)*sh);x.stroke();
 flag(ST.x1-40,GY-(ST.n-1)*sh);x.globalAlpha=sv}
function flag(fx,fy){line([[fx,fy],[fx,fy-170]],WH,8);x.fillStyle=Y;x.beginPath();x.moveTo(fx,fy-170);x.lineTo(fx+110,fy-135);x.lineTo(fx,fy-100);x.fill()}
function mountain(a){const sv=x.globalAlpha;x.globalAlpha*=a;x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(320,GY);x.lineTo(660,800);x.lineTo(990,GY);x.fill();x.strokeStyle=WH;x.lineWidth=8;x.stroke();flag(660,800);
 x.fillStyle=WH;x.font='800 34px Pop';x.textAlign='center';x.fillText('MISTRZOSTWO',660,1000);x.globalAlpha=sv}
function meter(v,lab){x.strokeStyle=WH;x.lineWidth=8;rr(900,860,90,460,20);x.stroke();const h=420*cl(v);x.fillStyle=v<0.35?'#FFFFFF':Y;rr(910,1310-h,70,h,14);x.fill();
 x.save();x.translate(870,1090);x.rotate(-Math.PI/2);x.fillStyle=WH;x.font='800 32px Pop';x.textAlign='center';x.fillText(lab,0,0);x.restore()}
const SC3={
 mount(l,d){mountain(ease(cl(l/0.8)));man({x:190,y:GY,s:0.6,hands:[[-80,120],[90,-20]]})},
 freeze(l,d){mountain(1);const sh=Math.sin(l*30)*3;const m=man({x:190+sh,y:GY,s:0.6,hands:[[-40,-170],[40,-170]]});
  for(let q=0;q<3;q++){const a=cl((l-0.5-q*0.4)/0.3);if(a>0){x.globalAlpha=a;x.fillStyle=WH;x.font='800 60px Pop';x.textAlign='center';x.fillText('!',m.head[0]-60+q*60,m.head[1]-110-q*10);x.globalAlpha=1}}},
 drop(l,d){man({x:380,y:GY,s:0.85,hands:[[-60,180],[60,180]]});meter(lerp(0.85,0.15,ease(cl((l-0.5)/2.5))),'MOTYWACJA')},
 slice(l,d){const p=ease(cl((l-1)/2.5)),N=5,bw=600,bh=260,bx=270,by=GY-bh;man({x:150,y:GY,s:0.6,hands:[[-60,120],[70,-10]]});
  for(let k=0;k<N;k++){const off=(k-(N-1)/2)*34*p;x.fillStyle=k==0&&p>0.9?Y:WH;rr(bx+k*bw/N+off+4,by,bw/N-8,bh,14);x.fill()}
  const kx=bx+bw/N*(1+Math.min(3,Math.floor(l/0.9)));if(p<1){line([[kx,by-120],[kx,by+40]],Y,10)}},
 steps(l,d){stairs(1);const [sx,sy]=stepXY(0);man({x:sx,y:sy,s:0.55,hands:[[-80,110],[80,-40]]});
  const a=cl((l-0.8)/0.5);x.globalAlpha=a;x.fillStyle=Y;rr(sx-70,GY+30,140,60,30);x.fill();x.fillStyle='#14161C';x.font='800 34px Pop';x.textAlign='center';x.fillText('DZIŚ',sx,GY+72);x.globalAlpha=1},
 season(l,d){const p=ease(cl((l-1.8)/1.2));const C=7,R=5,cs=104,gx=540-C*cs/2,gy=850;x.fillStyle=WH;x.font='800 38px Pop';x.textAlign='center';x.globalAlpha=1-p;x.fillText('SEZON',540,gy-40);x.globalAlpha=1;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const hi=(r==2&&c==3);if(!hi){x.globalAlpha=1-p;x.fillStyle='rgba(255,255,255,.75)';rr(gx+c*cs+6,gy+r*cs+6,cs-12,cs-12,12);x.fill();x.globalAlpha=1}
   else{const s=lerp(cs-12,400,p),cx2=lerp(gx+c*cs+cs/2,540,p),cy2=lerp(gy+r*cs+cs/2,1110,p);x.fillStyle=Y;rr(cx2-s/2,cy2-s/2,s,s,lerp(12,40,p));x.fill();
    if(p>0.6){x.globalAlpha=cl((p-0.6)/0.4);x.fillStyle='#14161C';x.font='800 54px Pop';x.fillText('TRENING',cx2,cy2-30);x.font='600 40px Pop';x.fillText('1 zadanie',cx2,cy2+40);x.globalAlpha=1}}}},
 check(l,d){const its=['rozgrzewka','technika','5 serii','notatka'];its.forEach((t,k)=>{const a=cl((l-0.4-k*1)/0.4);const yy=920+k*120;x.strokeStyle=WH;x.lineWidth=7;rr(140,yy-40,70,70,12);x.stroke();
   x.fillStyle=WH;x.font='800 46px Pop';x.textAlign='left';x.fillText(t,240,yy+12);if(a>0)line([[150,yy-5],[170+20*a,yy+20*a],[170+20*a+40*a,yy-30*a]],Y,12)});
  meter(lerp(0.2,0.9,ease(cl((l-0.4)/4.2))),'MOTYWACJA')},
 climb(l,d){stairs(1);const t=cl(l/(d-1.2))*(ST.n-1),i=Math.floor(t),f=t-i;const a=stepXY(i),b=stepXY(Math.min(ST.n-1,i+1));const top=t>=ST.n-1;
  const px=lerp(a[0],b[0],f),py=lerp(a[1],b[1],f)-Math.sin(f*Math.PI)*40;man({x:top?ST.x1-150:px,y:py,s:0.55,hands:top?[[-90,-150],[90,-150]]:[[-80,100],[80,100]]})},
 endk(l,d){stairs(1);const t=(l*0.9)%(ST.n-1),i=Math.floor(t),f=t-i;const a=stepXY(i),b=stepXY(i+1);man({x:lerp(a[0],b[0],f),y:lerp(a[1],b[1],f)-Math.sin(f*Math.PI)*40,s:0.55,hands:[[-80,100],[80,100]]})}
};
const _scene1=scene;scene=function(k,l,d){if(SC3[k])return SC3[k](l,d);_scene1(k,l,d)};
