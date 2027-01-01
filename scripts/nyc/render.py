"""Paints the home page's New York (src/assets/nyc/) from model.js. See README.md.

python3 render.py <folder of the midnight repo> [width]   (needs Playwright, Pillow and numpy)"""
import subprocess,time,sys,json,base64,numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image
import os,shutil,socket,tempfile
SS=2  # painted this much bigger, then shrunk, for clean edges
with socket.socket() as k: k.bind(('',0)); PORT=k.getsockname()[1]
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../src/assets/nyc'); MID=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 1400
S=(sys.argv[3].split(',') if len(sys.argv)>3 else ['winter','spring','summer','fall'])
# 28 Midnights' brush, opened up a little: no sky behind, and the finished picture handed back
b=open(os.path.join(MID,'brush.js')).read()
def swap(a,c):
    global b
    assert b.count(a)==1,'brush.js has changed: '+a[:50]
    b=b.replace(a,c)
swap("o.flip?g.clearColor(0,0,0,0):g.clearColor(l.hz[0],l.hz[1],l.hz[2],.25)","g.clearColor(0,0,0,0)")
swap("g.bindVertexArray(null);drop(air);g.deleteFramebuffer(f);","g.bindVertexArray(null);drop(air);if(window.GRAB){g.bindFramebuffer(g.FRAMEBUFFER,f);g.finish();const px=new Uint8Array(x.w*x.h*4);g.readPixels(0,0,x.w,x.h,g.RGBA,g.UNSIGNED_BYTE,px);window.GRAB(l.id,px,x.w,x.h)}g.deleteFramebuffer(f);")
swap("const api={YEAR,","const api={kit,Stage,open_,jobs_:jobs,mat,YEAR,")
T=tempfile.mkdtemp(); open(T+'/brush.js','w').write(b); shutil.copy(HERE+'/model.js',T); open(T+'/page.html','w').write('<!doctype html><script src="brush.js"></script><script src="model.js"></script>')
V=json.load(open(HERE+'/view.json'))
sv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',T],stdout=-3,stderr=-3); time.sleep(1)
import atexit; atexit.register(sv.terminate)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for s in S:
        g=b.new_page(); g.on('console',lambda m:None); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.goto('http://localhost:%d/page.html'%PORT); t=time.time()
        r=g.evaluate("""async([season,W,V])=>{const B=BRUSH;if(!B.open_())return 'nogl';const K=B.kit();const LN=MODEL(K,season);
 const G='#16151b',sk={};for(const k of['night','dawn','day','dusk'])sk[k]=[G,G,G,G,G,G];
 const c=K.done({skies:sk,suns:{night:[0,0],dawn:[0,0],day:[0,0],dusk:[0,0]},lights:V.lights});
 for(const l of c.lights)l.sky=new Float32Array(20);
 const H=Math.round(W*(V.y1-V.y0)/(V.x1-V.x0));B.fit(600,400,400,300);Object.assign(B.geo,{tw:W,th:H});const D=K.CAMD;B.geo.VP=B.mat.mul(B.mat.ortho(V.x0,V.x1,V.y0,V.y1,1,90),B.mat.look(D.map(v=>v*40),[0,0,0],[0,1,0]));
 const out={};let w,h;window.GRAB=(id,px,a,b)=>{w=a;h=b;let s='';for(let i=0;i<px.length;i+=32768)s+=String.fromCharCode.apply(null,px.subarray(i,i+32768));out[id]=btoa(s)};const S=B.Stage(c,[1,0,0,0]);B.jobs_.push({S,it:S.run()});while(B.jobs)B.work(true);
 return {px:out,w,h,n:c.ST.length/20,lamps:c.LAMPS.length,LN}}""",[s,W*SS,V])
        if isinstance(r,str): print(r); break
        for t_,data in r['px'].items():
            a=np.frombuffer(base64.b64decode(data),np.uint8).reshape(r['h'],r['w'],4)[::-1].copy(); m=(a[...,3]>0); a[...,3]=m*255; a[~m,:3]=0
            # premultiplied shrink, so the edges stay clean
            f=a.astype(np.float32); f[...,:3]*=f[...,3:]/255; h=r['h']//SS*SS; f=f[:h].reshape(h//SS,SS,r['w']//SS,SS,4).mean((1,3)); q=f[...,3:]/255; f[...,:3]=np.where(q>0,f[...,:3]/np.maximum(q,1e-4),0)
            Image.fromarray(f.clip(0,255).astype(np.uint8),'RGBA').save(f'{OUT}/{s}-{t_}.webp',quality=88,method=6)
        json.dump(r['LN'],open(T+'/lines.json','w')); print(s,r['n'],'strokes',r['lamps'],'lamps',f.shape,round(time.time()-t),'s'); g.close()
sv.terminate()
import runpy; runpy.run_path(HERE+'/lines.py',{'AT':T}); shutil.rmtree(T)
