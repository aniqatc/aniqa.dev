"""Paints the home page's New York (src/assets/nyc/) from model.js. See README.md.

python3 render.py <folder of the midnight repo> [width] [seasons]   (needs Playwright, Pillow and numpy)"""
import subprocess,time,sys,json,base64,math,numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
import os,shutil,socket,tempfile
SS=2  # painted this much bigger, then shrunk, for clean edges
with socket.socket() as k: k.bind(('',0)); PORT=k.getsockname()[1]
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../src/assets/nyc'); MID=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 1200
S=(sys.argv[3].split(',') if len(sys.argv)>3 else ['winter','spring','summer','fall'])
# 28 Midnights' brush, opened up a little: no sky behind, the finished picture handed back, and its lists of strokes
b=open(os.path.join(MID,'brush.js')).read()
def swap(a,c):
    global b
    assert b.count(a)==1,'brush.js has changed: '+a[:50]
    b=b.replace(a,c)
swap("o.flip?g.clearColor(0,0,0,0):g.clearColor(l.hz[0],l.hz[1],l.hz[2],.25)","g.clearColor(0,0,0,0)")
swap("g.bindVertexArray(null);drop(air);g.deleteFramebuffer(f);","g.bindVertexArray(null);drop(air);if(window.GRAB){g.bindFramebuffer(g.FRAMEBUFFER,f);g.finish();const px=new Uint8Array(x.w*x.h*4);g.readPixels(0,0,x.w,x.h,g.RGBA,g.UNSIGNED_BYTE,px);window.GRAB(l.id,px,x.w,x.h)}g.deleteFramebuffer(f);")
swap("const api={YEAR,","const api={kit,Stage,open_,jobs_:jobs,mat,YEAR,")
swap("HANDS,LAMPS,done}}","HANDS,LAMPS,done,raw:{ST,TR,TS,LV,LM}}}")
T=tempfile.mkdtemp(); open(T+'/brush.js','w').write(b); shutil.copy(HERE+'/model.js',T); open(T+'/page.html','w').write('<!doctype html><script src="brush.js"></script><script src="model.js"></script>')
V=json.load(open(HERE+'/view.json')); H=round(W*(V['y1']-V['y0'])/(V['x1']-V['x0'])); K=W/(V['x1']-V['x0'])
E=.56; A,B_,C_=math.sin(E)/math.sqrt(2),math.cos(E),1/math.sqrt(2)
def P(x,y,z): return ((x+z)*C_-V['x0'])*K,(V['y1']-((x-z)*A+y*B_))*K
# the room each lane takes up (x0 x1 y0 y1 z0 z1). What stands in front of it is painted over whatever moves in it
LANES=dict(north=[-6,6,0,.44,-1.27,-1.03],road=[-6,6,0,.74,-1.02,.92],south=[2.4,5.5,0,.44,1.1,1.4],pond1=[2.45,3.3,0,.36,1.95,2.7],pond2=[3.8,5.15,0,.36,1.8,2.75],drive=[-6,6,0,1.62,3.34,4.0])
sv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',T],stdout=-3,stderr=-3); time.sleep(1)
import atexit; atexit.register(sv.terminate)
JS="""async([season,W,V,pass,box,times])=>{const B=BRUSH;if(!B.open_())return 'nogl';const K=B.kit(),LN=MODEL(K,season),raw=K.raw,mv=LN.movers,bb=[];
 const D=K.CAMD,c1=Math.SQRT1_2,e=.56,a1=Math.sin(e)*c1,b1=Math.cos(e);
 for(const m of mv){let q=[9e9,-9e9,9e9,-9e9];for(let i=m.a[0];i<m.b[0];i+=20){const[x,y,z]=raw.ST.slice(i,i+3),r=Math.max(raw.ST[i+3],raw.ST[i+7]),X=(x+z)*c1,Y=(x-z)*a1+y*b1;q=[Math.min(q[0],X-r),Math.max(q[1],X+r),Math.min(q[2],Y-r),Math.max(q[3],Y+r)]}bb.push(q)}
 /* keep only what this pass is about */
 const keep=(m)=>pass==='whole'?m.f===0&&m.name!=='puff':pass.startsWith('only')&&mv.indexOf(m)===+pass.slice(4);
 const only=pass.startsWith('only');for(const[k,A]of[[0,raw.ST],[1,raw.TR],[2,raw.TS]]){const out=[];let p=0;for(const m of mv){if(!only)for(let i=p;i<m.a[k];i++)out.push(A[i]);if(keep(m))for(let i=m.a[k];i<m.b[k];i++)out.push(A[i]);p=m.b[k]}if(!only)for(let i=p;i<A.length;i++)out.push(A[i]);A.length=0;for(const v of out)A.push(v)}
 if(pass==='lane'){const[x0,x1,y0,y1,z0,z1]=box,m=[1,0,1],q=(a,b,c,d,n)=>{K.tri(a,b,c,n,m,[1,0,1]);K.tri(a,c,d,n,m,[1,0,1])};q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]);q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0])}
 const G='#16151b',sk={};for(const k of['night','dawn','day','dusk'])sk[k]=[G,G,G,G,G,G];
 const c=K.done({skies:sk,suns:{night:[0,0],dawn:[0,0],day:[0,0],dusk:[0,0]},lights:V.lights});c.lights=c.lights.filter(l=>times.includes(l.id));
 for(const l of c.lights)l.sky=new Float32Array(20);
 const H=Math.round(W*(V.y1-V.y0)/(V.x1-V.x0)),crop=pass.startsWith('only')&&box;B.fit(600,400,400,300);Object.assign(B.geo,{tw:W,th:H});B.geo.VP=B.mat.mul(B.mat.ortho(V.x0,V.x1,V.y0,V.y1,1,90),B.mat.look(D.map(v=>v*40),[0,0,0],[0,1,0]));
 const out={};let w,h;window.GRAB=(id,px,a,b)=>{w=a;h=b;if(crop){/* l t r b, from the top; the pixels come from the bottom up */const[l,t,r,d]=crop;w=r-l;h=d-t;const q=new Uint8Array(w*h*4);for(let y=0;y<h;y++){const row=b-d+y;if(row<0||row>=b)continue;q.set(px.subarray((row*a+l)*4,(row*a+r)*4),y*w*4)}px=q}let s='';for(let i=0;i<px.length;i+=32768)s+=String.fromCharCode.apply(null,px.subarray(i,i+32768));out[id]=btoa(s)};const S=B.Stage(c,[1,0,0,0]);B.jobs_.push({S,it:S.run()});while(B.jobs)B.work(true);
 return {px:out,w,h,n:c.ST.length/20,LN:[...LN],mv:mv.map((m,i)=>({...m,bb:bb[i]}))}}"""
TIMES=['dawn','day','dusk','night']
def shrink(a):
    # premultiplied, so the edges stay clean: colours are times their alpha, 0 to 1
    f=a.astype(np.float32)/255; h=f.shape[0]//SS*SS; f=f[:h].reshape(h//SS,SS,a.shape[1]//SS,SS,4).mean((1,3)); return f
def save(f,path,q=88):
    a=f[...,3:]; o=np.where(a>1e-4,f[...,:3]/np.maximum(a,1e-4),0); Image.fromarray((np.concatenate([o,a],2).clip(0,1)*255).round().astype(np.uint8),'RGBA').save(path,quality=q,method=6)
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def paint(season,what,box=None,times=TIMES):
        g=br.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.goto('http://localhost:%d/page.html'%PORT); r=g.evaluate(JS,[season,W*SS,V,what,box,times]); g.close(); assert isinstance(r,dict),r
        px={}
        for t,d in r['px'].items():
            a=np.frombuffer(base64.b64decode(d),np.uint8).reshape(r['h'],r['w'],4)[::-1].copy(); m=a[...,3]>0; a[...,3]=m*255; a[~m,:3]=0; px[t]=a
        return r,px
    for s in S:
        t0=time.time(); r,px=paint(s,'static'); base={t:shrink(a) for t,a in px.items()}
        for t in TIMES: save(base[t],f'{OUT}/{s}-{t}.webp')
        mv=r['mv']; json.dump(r['LN'],open(T+'/lines.json','w')); json.dump(mv,open(T+'/movers.json','w'))
        whole={t:shrink(a) for t,a in paint(s,'whole')[1].items()}
        # ---------- what moves, cut out with its shadow, side by side in one picture per light ----------
        cut=[]
        for m in mv:
            x0,x1,y0,y1=m['bb']; g=.1; sh=0 if m['name'] in('puff','stack') else .75 if m.get('l',.4)>.5 else .25
            # shadows fall back and to either side, never toward us
            cut.append([max(0,math.floor((x0-g-sh-V['x0'])*K)),max(0,math.floor((V['y1']-y1-g-sh*.35)*K)),min(W,math.ceil((x1+g+sh-V['x0'])*K)),min(H,math.ceil((V['y1']-y0+g)*K))])
        for i,m in enumerate(mv):  # both steps of the horse get the same frame
            same=[cut[j] for j,q in enumerate(mv) if q['name']==m['name']]; cut[i]=[min(c[0] for c in same),min(c[1] for c in same),max(c[2] for c in same),max(c[3] for c in same)]
        alone=[{t:shrink(a) for t,a in paint(s,'only%d'%i,[v*SS for v in cut[i]])[1].items()} for i in range(len(mv))]
        pos=[];x=y=row=0;AW=1000
        for i in sorted(range(len(cut)),key=lambda i:-(cut[i][3]-cut[i][1])):
            w,h=cut[i][2]-cut[i][0],cut[i][3]-cut[i][1]
            if x+w>AW: x,y,row=0,y+row+2,0
            pos.append((i,x,y)); x+=w+2; row=max(row,h)
        AH=y+row; spot={i:(a,b) for i,a,b in pos}; INK=np.array([40,38,92],np.float32)/255
        for t in TIMES:
            at=np.zeros((AH,AW,4),np.float32); solid=np.zeros((H,W),np.float32)
            for i,m in enumerate(mv):
                l,u,rr,d=cut[i]
                if m['f']==0 and m['name']!='puff': solid[u:d,l:rr]=np.maximum(solid[u:d,l:rr],alone[i][t][...,3])
            for i,m in enumerate(mv):
                l,u,rr,d=cut[i]; spr=alone[i][t].copy()
                if m['name'] not in('puff','stack'):
                    first=next(j for j,q in enumerate(mv) if q['name']==m['name'] and q['f']==0); mine=alone[first][t][...,3]>.02; B0,W0=base[t][u:d,l:rr,:3],whole[t][u:d,l:rr,:3]
                    k=((B0-W0)/np.maximum(B0-INK,.08)).mean(2); k[(solid[u:d,l:rr]>.02)|(base[t][u:d,l:rr,3]<.5)|(k<.06)]=0; k=np.minimum(k,.85)
                    # only the shadow that touches it: a neighbour's is not its own
                    near=mine.copy(); dark=(k>0)|mine
                    for _ in range(4000):
                        g=near.copy(); g[2:]|=near[:-2]; g[:-2]|=near[2:]; g[:,2:]|=near[:,:-2]; g[:,:-2]|=near[:,2:]; g[1:]|=near[:-1]; g[:-1]|=near[1:]; g[:,1:]|=near[:,:-1]; g[:,:-1]|=near[:,1:]; g&=dark
                        if (g==near).all(): break
                        near=g
                    k[~near]=0
                    if m['f']==1: k[mine]=.3*(spr[...,3][mine]<.02)
                    a=spr[...,3:]; spr=np.concatenate([spr[...,:3]+(1-a)*k[...,None]*INK,a+(1-a)*k[...,None]],2)
                X,Y=spot[i]; at[Y:Y+d-u,X:X+rr-l]=spr
            save(at,f'{OUT}/{s}-{t}-life.webp',86)
        # ---------- where something stands in front of each lane ----------
        fronts={};img=[];y=0
        for n,bx in LANES.items():
            a=paint(s,'lane',bx,['day'])[1]['day'].astype(np.int32); R_,G_,B2=a[...,0],a[...,1],a[...,2]; see=((R_>60)&(B2>60)&(G_<.35*np.minimum(R_,B2))).astype(np.float32)
            h=see.shape[0]//SS*SS; see=see[:h].reshape(h//SS,SS,-1,SS).mean((1,3)); x0,x1,y0,y1,z0,z1=bx
            poly=[P(x0,y0,z0),P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x1,y1,z0),P(x0,y1,z0)]; im=Image.new('L',(W*2,H*2)); ImageDraw.Draw(im).polygon([(a*2,b*2) for a,b in poly],fill=255); ins=np.asarray(im.resize((W,H),Image.BOX),np.float32)/255
            hide=np.clip(ins-see,0,1); hide[ins<.99]=0; ys,xs=np.where(hide>.1)
            if not len(ys): continue
            l,u,rr,d=int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1; fronts[n]=[l,u,rr-l,d-u,0,y]; img.append(hide[u:d,l:rr]); y+=d-u+2
        MW=max(a.shape[1] for a in img); fm=np.zeros((y,MW,4),np.float32); y=0
        for a in img: fm[y:y+a.shape[0],:a.shape[1],3]=a; y+=a.shape[0]+2
        save(fm,f'{OUT}/{s}-front.webp',60)
        life={'size':[W,H],'unit':K,'sprites':[dict(name=m['name'],lane=m['lane'],f=m['f'],at=[*spot[i],cut[i][2]-cut[i][0],cut[i][3]-cut[i][1]],off=[round(cut[i][0]-P(m['x'],0,m['z'])[0],1),round(cut[i][1]-P(m['x'],0,m['z'])[1],1)]) for i,m in enumerate(mv)],'fronts':fronts}
        json.dump(life,open(f'{OUT}/{s}-life.json','w'),separators=(',',':')); print(s,len(mv),'movers',(AW,AH),round(time.time()-t0),'s',flush=True)
sv.terminate()
import runpy; runpy.run_path(HERE+'/lines.py',{'AT':T}); shutil.rmtree(T)
