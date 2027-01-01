"""The line drawing, from the edges model.js collected (lines.json, movers.json). render.py runs this at the end, and says
where (AT). It comes out in slices, back to front, so the traffic and the carriage can drive between them."""
import os; HERE=os.path.dirname(os.path.abspath(__file__))
import json,math
V=json.load(open(HERE+'/view.json')); ALL=json.load(open(AT+'/lines.json')); MV=json.load(open(AT+'/movers.json')); W=1400; k=W/(V['x1']-V['x0']); H=round(k*(V['y1']-V['y0']))
E=.56; a=math.sin(E)/math.sqrt(2); b=math.cos(E); c=1/math.sqrt(2)
def P(p): return ((p[0]+p[2])*c-V['x0'])*k, (V['y1']-((p[0]-p[2])*a+p[1]*b))*k
def behind(A,B):
    # A is drawn before B: farther along x, farther back in z, or under it
    return A[0]>=B[1]-1e-6 or A[5]<=B[4]+1e-6 or A[3]<=B[2]+1e-6
f=lambda v:str(round(v))
def d(p,z): return 'M'+'L'.join(f(x)+' '+f(y) for x,y in map(P,p))+('z' if z else '')
def draw(things):
    s=''
    for t in things:
        run=None
        for q in t['s']:
            at=(q['c'],q['z'])
            if not q['z'] and run==at: s=s[:-3]+d(q['p'],0)+'"/>'; continue   # open lines of one kind share a path
            s+='<path'+(f' class="{q["c"]}"' if q['c'] else '')+('' if q['z'] else ' fill="none"')+' d="'+d(q['p'],q['z'])+'"/>'; run=at if not q['z'] else None
    return s
# what moves is drawn apart from the rest, each around the spot it stands on
movers={}; gone=set()
for m in MV:
    r=range(m['a'][3],m['b'][3]); 
    if m.get('noline') or not len(r): continue
    gone|=set(r)
    if m['f']: continue
    things=[ALL[i] for i in r if ALL[i]['s']]; q=[P(p) for t in things for s in t['s'] for p in s['p']]; x0,x1=math.floor(min(x for x,_ in q))-3,math.ceil(max(x for x,_ in q))+3; y0,y1=math.floor(min(y for _,y in q))-3,math.ceil(max(y for _,y in q))+3; X,Y=P([m['x'],0,m['z']])
    movers[m['name']]={'lane':m['lane'],'box':[x0,y0,x1-x0,y1-y0],'home':[m['x'],m['z']],'svg':draw(things)}
# the rest, in order, with each lane standing in for whatever drives in it
LANES=dict(down=[-7,7,0,.7,-.8,-.24],up=[-7,7,0,.7,.16,.72],drive=[-7,7,0,1.3,3.34,4.0])
L=[t for i,t in enumerate(ALL) if t['s'] and i not in gone]+[{'b':v,'s':[],'lane':n} for n,v in LANES.items()]
def rect(t):
    B=t['b']; q=[P(p) for s in t['s'] for p in s['p']] or [P([x,y,z]) for x in B[:2] for y in B[2:4] for z in B[4:]]; return min(x for x,_ in q),max(x for x,_ in q),min(y for _,y in q),max(y for _,y in q)
R=[rect(t) for t in L]; n=len(L); pre=[set() for _ in L]
for i in range(n):
    for j in range(n):
        if i==j or R[i][1]<R[j][0] or R[j][1]<R[i][0] or R[i][3]<R[j][2] or R[j][3]<R[i][2]: continue
        ij,ji=behind(L[i]['b'],L[j]['b']),behind(L[j]['b'],L[i]['b'])
        if i==0 or (ij and not ji): pre[j].add(i)
slices=[[]];order=[];left=set(range(n))
while left:
    r=[i for i in left if not(pre[i]&left)]
    if not r: print('cycle',len(left)); r=[min(left,key=lambda i:-(L[i]['b'][0]-L[i]['b'][5]))]
    i=max(r,key=lambda i:(L[i]['b'][0]+L[i]['b'][1])-(L[i]['b'][4]+L[i]['b'][5])); left.remove(i)
    if 'lane' in L[i]: order.append(L[i]['lane']); slices.append([])
    else: slices[-1].append(L[i])
out={'size':[W,H],'slices':[draw(s) for s in slices],'lanes':order,'movers':movers}
json.dump(out,open(HERE+'/../../src/assets/nyc/lines.json','w'),separators=(',',':')); print(n,'things',[len(s) for s in slices],order,sum(map(len,out['slices'])),'bytes')
