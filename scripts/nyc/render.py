"""Paints the home page's New York (src/assets/nyc/) from model.js. See README.md.

python3 render.py <folder of the midnight repo> [width]   (needs Playwright, Pillow and numpy)"""
import subprocess,time,sys,json,base64,numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image
import os,shutil,tempfile
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../src/assets/nyc'); MID=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 1400
S=['winter','spring','summer','fall','night']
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
sv=subprocess.Popen(['python3','-m','http.server','8150','-d',T],stdout=-3,stderr=-3); time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for s in S:
        g=b.new_page(); g.on('console',lambda m:print('log',m.text[:300])); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.goto('http://localhost:8150/page.html'); t=time.time()
        r=g.evaluate("""async([season,W,V])=>{const B=BRUSH;if(!B.open_())return 'nogl';const K=B.kit();const LN=MODEL(K,season);
 const G='#16151b',sk={};for(const k of['night','dawn','day','dusk'])sk[k]=[G,G,G,G,G,G];
 const c=K.done({skies:sk,suns:{night:[0,0],dawn:[0,0],day:[0,0],dusk:[0,0]},lights:{day:V.day,night:V.night}});
 const want=season==='night'?'night':'day';c.lights=c.lights.filter(l=>l.id===want);for(const l of c.lights)l.sky=new Float32Array(20);
 const H=Math.round(W*(V.y1-V.y0)/(V.x1-V.x0));B.fit(600,400,400,300);Object.assign(B.geo,{tw:W,th:H});const D=K.CAMD;B.geo.VP=B.mat.mul(B.mat.ortho(V.x0,V.x1,V.y0,V.y1,1,90),B.mat.look(D.map(v=>v*40),[0,0,0],[0,1,0]));
 const got=new Promise(r=>{window.GRAB=(id,px,w,h)=>r([px,w,h])});const S=B.Stage(c,[1]);B.jobs_.push({S,it:S.run()});while(B.jobs)B.work(true);
 const[px,w,h]=await got;let s='';for(let i=0;i<px.length;i+=32768)s+=String.fromCharCode.apply(null,px.subarray(i,i+32768));
 return {px:btoa(s),w,h,n:c.ST.length/20,LN}}""",[s,W*3,V])
        if isinstance(r,str): print(r); break
        a=np.frombuffer(base64.b64decode(r['px']),np.uint8).reshape(r['h'],r['w'],4)[::-1].copy(); m=(a[...,3]>0); a[...,3]=m*255; a[~m,:3]=0
        # premultiplied shrink, so the edges stay clean
        f=a.astype(np.float32); f[...,:3]*=f[...,3:]/255; h=r['h']//3*3; f=f[:h].reshape(h//3,3,r['w']//3,3,4).mean((1,3)); q=f[...,3:]/255; f[...,:3]=np.where(q>0,f[...,:3]/np.maximum(q,1e-4),0)
        Image.fromarray(f.clip(0,255).astype(np.uint8),'RGBA').save(f'{OUT}/{s}.webp',quality=88,method=6); json.dump(r['LN'],open(HERE+'/lines.json','w')); print(s,r['n'],'strokes',f.shape,round(time.time()-t),'s'); g.close()
sv.terminate()
import runpy; runpy.run_path(HERE+'/lines.py'); os.remove(HERE+'/lines.json'); shutil.rmtree(T)
