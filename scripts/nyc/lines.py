"""The line drawing, from the edges model.js collected (lines.json). render.py runs this at the end, and says where (AT)."""
import os; HERE=os.path.dirname(os.path.abspath(__file__))
import json,math
V=json.load(open(HERE+'/view.json')); L=json.load(open(AT+'/lines.json')); W=1400; k=W/(V['x1']-V['x0']); H=round(k*(V['y1']-V['y0']))
E=.56; a=math.sin(E)/math.sqrt(2); b=math.cos(E); c=1/math.sqrt(2)
def P(p): return ((p[0]+p[2])*c-V['x0'])*k, (V['y1']-((p[0]-p[2])*a+p[1]*b))*k
def behind(A,B):
    # A is drawn before B: farther along x, farther back in z, or under it
    return A[0]>=B[1]-1e-6 or A[5]<=B[4]+1e-6 or A[3]<=B[2]+1e-6
def rect(t):
    q=[P(p) for s in t['s'] for p in s['p']]; return min(x for x,_ in q),max(x for x,_ in q),min(y for _,y in q),max(y for _,y in q)
L=[t for t in L if t['s']]; R=[rect(t) for t in L]; n=len(L); pre=[set() for _ in L]
for i in range(n):
    for j in range(n):
        if i==j or R[i][1]<R[j][0] or R[j][1]<R[i][0] or R[i][3]<R[j][2] or R[j][3]<R[i][2]: continue
        ij,ji=behind(L[i]['b'],L[j]['b']),behind(L[j]['b'],L[i]['b'])
        if i==0 or (ij and not ji): pre[j].add(i)
out=[];left=set(range(n))
while left:
    r=[i for i in left if not(pre[i]&left)]
    if not r: print('cycle',len(left)); r=[min(left,key=lambda i:-(L[i]['b'][0]-L[i]['b'][5]))]
    i=max(r,key=lambda i:(L[i]['b'][0]+L[i]['b'][1])-(L[i]['b'][4]+L[i]['b'][5])); out.append(i); left.remove(i)
f=lambda v:str(round(v))
def d(p,z): return 'M'+'L'.join(f(x)+' '+f(y) for x,y in map(P,p))+('z' if z else '')
s='';
for i in out:
    run=None
    for q in L[i]['s']:
        at=(q['c'],q['z'])
        if not q['z'] and run==at: s=s[:-3]+d(q['p'],0)+'"/>'; continue   # open lines of one kind share a path
        s+='<path'+(f' class="{q["c"]}"' if q['c'] else '')+('' if q['z'] else ' fill="none"')+' d="'+d(q['p'],q['z'])+'"/>'; run=at if not q['z'] else None
open(HERE+'/../../src/assets/nyc/lines.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 {W} {H}">{s}</svg>\n'); print(n,'things',len(s),'bytes',W,H)
