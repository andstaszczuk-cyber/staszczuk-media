import cairocffi as cairo, math, subprocess, sys
W,H,FPS,DUR=1080,1920,30,13.0
RED1,RED2,RED3=(0xC0/255,0x2F/255,0x3B/255),(0x9E/255,0x1F/255,0x2A/255),(0x6E/255,0x13/255,0x1D/255)
YEL=(0xF5/255,0xD3/255,0x3A/255); WHITE=(1,1,1); CREAM=(0.96,0.90,0.81)
# --- cathedral mask on half-brick grid
HC=36; BW=20; BH=20; X0=(W-HC*BW)//2+60; GROUND=1500
def inside(hc,r):
    c=hc/2.0  # brick-col units 0..18
    cx=9.0
    if c<0 or c>=18: return False
    tower = (c<4 or c>=14)
    if tower:
        if r<34: 
            # tower windows
            for wx in (2.0,16.0):
                if abs(c+0.25-wx)<0.8 and 20<=r<27: return False
            return True
        tc = 2.0 if c<4 else 16.0
        return abs(c+0.25-tc) < 2.0*(1-(r-34)/9.0)
    # nave
    if r<22:
        # door arch
        if abs(c+0.25-cx)<1.6 and (r<6 or (c+0.25-cx)**2+((r-6)*0.5)**2<1.6**2): return False
        if (c+0.25-cx)**2+((r-15)*0.5)**2<2.0**2: return False
        return True
    if r<29: return abs(c+0.25-cx) < 5.0*(1-(r-22)/7.0)+0.01
    if 29<=r<37: return abs(c+0.25-cx)<0.9*(1-(r-29)/9.0)+0.3
    return False
bricks=[]
for r in range(44):
    cells=[hc for hc in range(HC) if inside(hc,r)]
    S=set(cells); used=set()
    for hc in cells:
        if hc in used: continue
        pair = (hc%2==r%2)
        if pair and hc+1 in S:
            bricks.append((r,hc,2)); used|={hc,hc+1}
        else:
            bricks.append((r,hc,1)); used.add(hc)
bricks.sort(key=lambda b:(b[0],b[1]))
N=len(bricks)
def bxy(b):
    r,hc,n=b; return X0+hc*BW, GROUND-(r+1)*BH, n*BW, BH
# timing
TA0,TA1=0.4,2.4         # first brick carried
TB0,TB1=4.2,9.6         # the rest
def appear_time(i):
    if i==0: return TA1
    u=(i)/(N-1)
    return TB0+(TB1-TB0)*(u**0.6)
def ease(t): return t*t*(3-2*t)
FX,FY=135,GROUND
PILE=(62,GROUND-12)
def text(ctx,lines,y,size,alpha):
    if alpha<=0: return
    ctx.select_font_face('Inter',cairo.FONT_SLANT_NORMAL,cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(size)
    for i,parts in enumerate(lines):
        tw=sum(ctx.text_extents(p)[4] for p,_ in parts)
        x=(W-tw)/2
        for p,col in parts:
            ctx.set_source_rgba(*col,alpha); ctx.move_to(x,y+i*size*1.22); ctx.show_text(p); x+=ctx.text_extents(p)[4]
def brick(ctx,x,y,w,h,col,a=1):
    ctx.set_source_rgba(*col,a); ctx.rectangle(x+1.5,y+1.5,w-3,h-3); ctx.fill()
def figure(ctx,hand,bend):
    ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.set_source_rgb(*WHITE); ctx.set_line_width(14)
    hip=(FX,FY-110); neck=(FX+bend*40,FY-215); head=(FX+bend*55,FY-255)
    ctx.move_to(FX-35,FY); ctx.line_to(*hip); ctx.line_to(FX+35,FY); ctx.stroke()
    ctx.move_to(*hip); ctx.line_to(*neck); ctx.stroke()
    ctx.arc(head[0],head[1],30,0,2*math.pi); ctx.fill()
    # yellow headband accent
    ctx.set_source_rgb(*YEL); ctx.set_line_width(9); ctx.arc(head[0],head[1],30,math.pi*1.05,math.pi*1.95); ctx.stroke()
    sh=(neck[0],neck[1]+12)
    ctx.set_source_rgb(*WHITE); ctx.set_line_width(13)
    # two-segment arm, elbow below line
    mx,my=(sh[0]+hand[0])/2,(sh[1]+hand[1])/2
    d=math.hypot(hand[0]-sh[0],hand[1]-sh[1]); L=170
    k=math.sqrt(max(0,(L/2)**2-(d/2)**2))
    nx,ny=-(hand[1]-sh[1])/max(d,1),(hand[0]-sh[0])/max(d,1)
    if ny<0: nx,ny=-nx,-ny
    el=(mx+nx*k,my+ny*k)
    ctx.move_to(*sh); ctx.line_to(*el); ctx.line_to(*hand); ctx.stroke()
    # back arm
    ctx.move_to(*sh); ctx.line_to(sh[0]-35,sh[1]+70); ctx.line_to(sh[0]-30,sh[1]+130); ctx.stroke()
def frame(t):
    s=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H); ctx=cairo.Context(s)
    g=cairo.RadialGradient(W/2,H*0.35,50,W/2,H*0.5,H*0.8)
    g.add_color_stop_rgb(0,*RED1); g.add_color_stop_rgb(0.5,*RED2); g.add_color_stop_rgb(1,*RED3)
    ctx.set_source(g); ctx.paint()
    # ground
    ctx.set_source_rgba(1,1,1,0.35); ctx.set_line_width(4); ctx.move_to(60,GROUND+2); ctx.line_to(W-60,GROUND+2); ctx.stroke()
    # pile
    for i,(dx,dy) in enumerate([(-30,0),(6,0),(-12,-18)]):
        brick(ctx,PILE[0]+dx-18,GROUND-18+dy,36,18,CREAM)
    # placed bricks
    for i,b in enumerate(bricks):
        ta=appear_time(i)
        if i==0 and t<ta: continue
        if t<ta: break
        x,y,w,h=bxy(b); u=min(1,(t-ta)/0.15)
        col=YEL if i==0 else CREAM
        brick(ctx,x,y-(1-u)*14,w,h,col,u)
    # figure + hand
    tgt=bxy(bricks[0]); tx,ty=tgt[0]+tgt[2]/2,tgt[1]+tgt[3]/2
    if t<TA0: hand=(FX+40,FY-140); bend=0; carry=False
    elif t<TA1:
        u=(t-TA0)/(TA1-TA0)
        if u<0.3:  # bend to pile
            v=ease(u/0.3); hand=(FX+40+(PILE[0]-FX-40)*v,FY-140+(PILE[1]-FY+140)*v); bend=-0.6*v; carry=False
        else:
            v=ease((u-0.3)/0.7); bx=PILE[0]+(tx-PILE[0])*v; by=PILE[1]+(ty-PILE[1])*v-120*math.sin(math.pi*v)
            hand=(bx,by); bend=-0.6+0.9*v; carry=True
    elif t<TB0: hand=(FX+120,FY-120); bend=0.3; carry=False
    elif t<TB1+0.3:
        # rhythmic placing, speeding up
        ph=((t-TB0)**1.4)*1.6; v=0.5-0.5*math.cos(2*math.pi*ph)
        hand=(PILE[0]+(FX+150-PILE[0])*v, PILE[1]+(FY-200-PILE[1])*v); bend=-0.5+0.8*v; carry=v>0.15
    else: hand=(FX+40,FY-140); bend=0; carry=False
    if carry: brick(ctx,hand[0]-18,hand[1]-9,36,18,YEL if t<TA1 else CREAM)
    figure(ctx,hand,bend)
    # counter
    if t>=TA1:
        placed=sum(1 for i in range(N) if appear_time(i)<=t)
        day=1 if t<TB0 else max(1,round(365*placed/N))
        ctx.select_font_face('Inter',cairo.FONT_SLANT_NORMAL,cairo.FONT_WEIGHT_BOLD); ctx.set_font_size(38)
        lab=f'dzień {day}'; ctx.set_source_rgba(*YEL,1); e=ctx.text_extents(lab)
        ctx.move_to(W/2+70-e[4]/2,GROUND+70); ctx.show_text(lab)
    a1=min(1,max(0,(t-2.6)/0.5))
    text(ctx,[[('Z jednej cegły',WHITE)],[('nie powstanie ',WHITE),('katedra.',YEL)]],260,74,a1)
    a2=min(1,max(0,(t-9.9)/0.5))
    text(ctx,[[('Ale z powtarzalnego',WHITE)],[('stawiania cegieł ',WHITE),('już tak.',YEL)]],500,74,a2)
    return s.get_data()
out=sys.argv[1]
if len(sys.argv)>2:
    for ts in sys.argv[2:]:
        s=cairo.ImageSurface.create_for_data(bytearray(frame(float(ts))),cairo.FORMAT_ARGB32,W,H); s.write_to_png(f'/home/claude/cegla/k{ts}.png')
    sys.exit()
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgra','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for i in range(int(DUR*FPS)): p.stdin.write(bytes(frame(i/FPS)))
p.stdin.close(); p.wait()
