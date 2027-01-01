/* A slice of Manhattan on a slab. One model, two ways out: K paints it with the brush, and LN collects its edges for the line drawing. */
const MODEL=(K,SEASON)=>{
const {rr,add,sub,mul,norm,mix,hex,C,stroke,tri,surf,box,spire,line,dab,clump,nz,panes,FEET,ground,cab,LAMPS}=K;
const WIN=SEASON==='winter'||SEASON==='night',UP=[0,1,0],NO=[0,0,0];
/* ---------- a steady random of our own, so the lines and every season get the same shapes ---------- */
let sd=7;const rnd=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},R=(a,b)=>a+(b-a)*rnd();
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* ---------- lines: things, each with its box for sorting and its shapes in the order they're drawn ---------- */
const LN=[];let cur=null;const thing=(x0,x1,y0,y1,z0,z1,f)=>{const old=cur;cur={b:[x0,x1,y0,y1,z0,z1],s:[]};LN.push(cur);f();cur=old};
const pg=(p,c='')=>cur&&cur.s.push({p,c,z:1}),ln=(p,c='')=>cur&&cur.s.push({p,c,z:0});
const lbox=(x,y,z,w,h,d,c='')=>{const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,t=y+h;pg([[a,y,f],[b,y,f],[b,t,f],[a,t,f]],c);pg([[a,y,e],[a,y,f],[a,t,f],[a,t,e]],c);pg([[a,t,f],[b,t,f],[b,t,e],[a,t,e]],c)};
/* ---------- colours by season ---------- */
const SNOW=hex('#f1f2f6'),SNOW2=hex('#cdd6e8'),GRASS={winter:['#eef0f6','#d3dcec'],night:['#eef0f6','#d3dcec'],spring:['#9cc56a','#7fb157'],summer:['#6fae54','#4f9146'],fall:['#a9a552','#8d8f45']}[SEASON].map(hex);
const roofTop=(c='#a39aa6')=>({l:.3,w:.09,cov:2.7,nx:2,ny:2,col:(s,t)=>WIN?mix(SNOW2,SNOW,sm(.2,.65,nz(s*5+t*3,t*6))):mix(hex(c),mul(hex(c),.84),nz(s*4,t*5)),em:[.02,.025,.05]});
const wall=(c,{v=.14,l=.26,w=.075}={})=>({l,w,along:'v',cov:2.5,ny:4,col:(s,t)=>mix(C(c),mul(C(c),1-v*2),nz(s*9,t*13)*.9),em:mul(C(c),.05)});
/* ---------- windows, on both walls the camera sees ---------- */
const faces=(x,y,z,w,d)=>[[[x-w/2,y,z+d/2],[1,0,0],[0,0,1],w],[[x-w/2,y,z-d/2],[0,0,1],[-1,0,0],d]];
function windows(x,y,z,w,h,d,{cols,colsS=cols,rows,ww=.5,wh=.58,lit=.62,glass='#6f86a0',sill=null,cls='fine',skip=null,dy=0}){for(const[i,[o,u,n,L]]of faces(x,y,z,w,d).entries()){const k=i?colsS:cols,pw=L/k,ph=h/rows;for(let r=0;r<rows;r++)for(let c=0;c<k;c++){if(skip&&skip(i,c,r))continue;const a=(c+.5-ww/2)*pw,b=(r+.5-wh/2)*ph+dy,W=pw*ww,H=ph*wh,at=(p,q,e=0)=>add(add(add(o,mul(u,p)),[0,q,0]),mul(n,e)),on=rnd()<lit;panes(at(a,b,.012),u,W,H,1,glass,on?mul([1.15,.82,.42],R(.7,1.05)):[.03,.05,.1],1);if(sill)stroke(at(a+W/2,b-.02,.03),u,n,W*1.3,.045,C(sill),{jit:.02,em:[.06,.06,.08]});pg([at(a,b),at(a+W,b),at(a+W,b+H),at(a,b+H)],cls)}}}
/* ---------- a plain building ---------- */
function building(x,z,w,d,h,c,o={}){const y=o.y||0;FEET.push([x,z,w,d]);box(x,y,z,w,h,d,wall(c),wall(o.side||c),roofTop(o.roof));lbox(x,y,z,w,h,d);if(o.win)windows(x,y+(o.wy||0),z,w,h-(o.wy||0)-(o.top||.12),d,o.win)}
function cornice(x,y,z,w,d,c='#e6d6bd',h=.1,o=.07){box(x,y,z,w+o*2,h,d+o*2,{l:.24,w:.05,col:()=>hex(c),em:[.08,.07,.06]},undefined,roofTop());lbox(x,y,z,w+o*2,h,d+o*2)}
function waterTower(x,y,z,s=1){for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){line([x+a*.17*s,y,z+b*.17*s],[x+a*.15*s,y+.32*s,z+b*.15*s],.045*s,'#4b4252',{l:.18,cov:2.4});ln([[x+a*.17*s,y,z+b*.17*s],[x+a*.15*s,y+.32*s,z+b*.15*s]])}
 const N=16,r=.27*s,ring=(k,q)=>Array.from({length:N},(_,i)=>{const a=i/N*2*Math.PI;return[x+Math.cos(a)*r*q,y+k*s,z+Math.sin(a)*r*q]}),A=ring(.32,1),B=ring(.84,1),E=ring(.82,1.14),T=[x,y+1.12*s,z];
 for(let i=0;i<N;i++){const j=(i+1)%N;surf(A[i],sub(A[j],A[i]),sub(B[i],A[i]),{l:.28,w:.05,along:'v',cov:3,col:mix(hex('#9a6547'),hex('#bb8659'),rnd()),em:[.05,.03,.02]});const m=mul(add(E[i],E[j]),.5);surf(E[i],sub(E[j],E[i]),sub(T,m),{l:.2,w:.05,along:'v',cov:2.8,taper:1,col:WIN?(i%3?'#eef1f7':'#cfd8e8'):'#6a6070'})}
 /* its outline: the two sides and the front of the rim */const sx=p=>p[0]+p[2],by=[...A.keys()].sort((a,b)=>sx(A[a])-sx(A[b])),lo=by[0],hi=by[N-1],arc=(Q,up)=>{const o=[];for(let i=lo;;i=(i+(up?1:N-1))%N){o.push(Q[i]);if(i===hi)break}return o},low=q=>q.reduce((t,p)=>t+(p[0]-p[2])*.3756+p[1]*.847,0)/q.length,fr=Q=>{const a=arc(Q,1),b=arc(Q,0);return low(a)<low(b)?a:b};
 pg([...fr(A),...fr(B).slice().reverse()]);pg([...fr(E),T])}
/* ---------- trees: the same branches in paint and in lines ---------- */
function branches(x,z,s){const o=[],go=(p,a,t,l,n,w)=>{const q=[p[0]+Math.cos(a)*Math.sin(t)*l,p[1]+Math.cos(t)*l,p[2]+Math.sin(a)*Math.sin(t)*l];o.push([p,q,w]);if(n)for(let i=0;i<(n>2?4:2);i++)go(q,a+R(-.5,.5)+i*(n>2?1.57:2.6),Math.min(1.2,t*.7+R(.28,.62)),l*R(.6,.76),n-1,w*.62)};go([x,0,z],R(0,6),.04,.5*s,3,.085*s);return o}
const LEAF={spring:[['#f3a8c0','#fbd0dc'],['#f6bccd','#fde6ea'],['#a9cf72','#c4dd8c'],['#ee93b2','#f9c4d3']],summer:[['#4f9a48','#78b856'],['#3f8644','#62a84f'],['#68a94a','#8dc25e'],['#478f52','#6fb362']],fall:[['#d9742e','#eda13c'],['#c94f2c','#e2793a'],['#e0a935','#f2cb58'],['#b9452f','#d86a35']]}[SEASON];
function tree(x,z,s=1,k=0){const B=branches(x,z,s);for(const[a,b,w]of B)line(a,b,w,'#6a5146',{l:.24,cov:2.3});
 if(WIN){for(const[a,b,w]of B)if(w<.05*s&&rnd()<.75){const t=R(.3,1);dab(add(a,mul(sub(b,a),t)),.034*s,'#f4f6fb',{l:1.5,d:norm(sub(b,a)),em:[.03,.03,.06]})}}
 else{const[c1,c2]=LEAF[k%4];for(const[a,b,d,r]of[[0,1.34,0,.40],[-.26,1.12,.16,.31],[.28,1.14,.06,.32],[.02,1.04,.28,.29],[.06,1.18,-.27,.31]])clump(x+a*s,b*s,z+d*s,r*s,mix(hex(c1),hex(c2),rnd()),{n:Math.round(190*s),l:.15,w:.075,em:[.1,.1,.06,.2]});
  if(SEASON==='fall'||SEASON==='spring')for(let i=0;i<26;i++){const a=R(0,6.3),q=Math.sqrt(rnd())*.75*s;stroke([x+Math.cos(a)*q,.03,z+Math.sin(a)*q],[1,0,R(-1,1)],UP,.09,.06,hex(rnd()<.5?c1:c2),{jit:.06})}}
 thing(x-.3*s,x+.3*s,0,1.7*s,z-.3*s,z+.3*s,()=>{for(const[a,b]of B)ln([a,b])})}
function pine(x,z,s=1){line([x,0,z],[x,.3*s,z],.1*s,'#5f4a3f',{l:.2,cov:2.4});for(let t=0;t<5;t++){const y=(.22+t*.27)*s,r=(.44-t*.078)*s,h=.44*s;for(let i=0;i<46-t*6;i++){const a=rnd()*2*Math.PI,q=Math.sqrt(rnd()),p=[x+Math.cos(a)*r*q,y+h*(1-q),z+Math.sin(a)*r*q],dn=norm([Math.cos(a)*r,-h,Math.sin(a)*r]),n=norm([Math.cos(a)*h,r,Math.sin(a)*h]),sn=WIN&&rnd()<.42;stroke(p,dn,n,.2*s,.085*s,sn?mix(SNOW2,SNOW,rnd()):mix(hex('#2f6150'),hex('#4f8660'),rnd()),{face:1,jit:.04})}for(let i=0;i<8;i++){const a=i/8*6.2832,b=(i+1)/8*6.2832;tri([x+Math.cos(a)*r*.9,y,z+Math.sin(a)*r*.9],[x+Math.cos(b)*r*.9,y,z+Math.sin(b)*r*.9],[x,y+h*.95,z],norm([Math.cos(a),.5,Math.sin(a)]),hex('#2f6150'))}}
 thing(x-.3*s,x+.3*s,0,1.7*s,z-.3*s,z+.3*s,()=>{const q=1/Math.SQRT2,at=(a,y)=>[x+a*q,y,z+a*q],o=[];const top=(.22+4*.27+.44)*s;pg([at(-.04*s,0),at(.04*s,0),at(.04*s,.24*s),at(-.04*s,.24*s)]);const side=[];for(let t=4;t>=0;t--){const y=(.22+t*.27)*s,r=(.44-t*.078)*s;side.push([r,y],[r*.55,y+.04*s])}side.pop();pg([at(0,top),...side.map(([a,y])=>at(a,y)),...side.slice().reverse().map(([a,y])=>at(-a,y))])})}

/* ================= the slab ================= */
const X0=-6,X1=6,Z0=-4.5,Z1=4.5,TH=.32;
const pave=hex('#c3b9b8'),pave2=hex('#ada3a6'),road=hex('#74718a'),road2=hex('#625f78'),snowy=(c,x,z,k=1)=>WIN?mix(c,SNOW,sm(.5,.74,nz(x*.9+4,z*1.1)*.7+nz(x*2.6,z*2.9)*.3)*k):c;
{const e=(c)=>({l:.5,w:.1,cov:2.6,nx:10,col:(s,t)=>mix(hex(c),mul(hex(c),.82),nz(s*40,t*3)),em:[.03,.03,.06]});surf([X0,-TH,Z1],[X1-X0,0,0],[0,TH,0],e('#9b8f93'));surf([X0,-TH,Z0],[0,0,Z1-Z0],[0,TH,0],e('#857a86'))}
/* places for feet, so the ground is darker right by a wall; the buildings add their own before the ground is painted */
const GROUND=()=>{const A0=-1.02,A1=.92,CX0=-2.25,CX1=-1.25;
 ground(X0,X1,Z0,A0,0,(x,z)=>x>CX0&&x<CX1?snowy(mix(road,road2,nz(x*3,z*2)),x,z,.3):snowy(mix(pave,pave2,nz(x*1.3,z*1.3)),x,z,.85),{l:.42,w:.12,cov:2.5});
 ground(X0,X1,A0,A1,-.03,(x,z)=>snowy(mix(road,road2,nz(x*.8,z*2)),x,z,.3),{l:.7,w:.12,cov:2.6});
 const path=(x,z)=>{const q=2.9+.75*Math.sin(x*.62+.4);return Math.abs(z-q)<.26||(Math.abs(x+.15-(z-1.3)*.28)<.24&&z<q)};
 ground(X0,X1,A1,Z1,0,(x,z)=>z<1.42?snowy(mix(pave,pave2,nz(x*1.3,z*1.3)),x,z,.85):path(x,z)?snowy(mix(hex('#d6c6a8'),hex('#c5b293'),nz(x*3,z*3)),x,z,.45):mix(GRASS[0],GRASS[1],nz(x*1.6,z*1.9)),{l:.34,w:.1,cov:2.9});
 for(let x=X0+.25;x<X1;x+=.62)if(!(x>CX0-.3&&x<CX1+.3))stroke([x,-.01,-.05],[1,0,0],UP,.34,.06,hex('#f2c552'),{jit:.02,em:[.1,.07,.01]});
 for(const cx of[CX0-.45,CX1+.12])for(let i=0;i<7;i++)for(let k=0;k<2;k++)stroke([cx+.05+k*.2,-.01,A0+.16+i*.27],[1,0,0],UP,.3,.13,hex('#f6f3ee'),{jit:.02,em:[.05,.05,.07]});
 for(const z of[A0,A1])for(let x=X0;x<X1;x+=.3)if(z===A1||!(x>CX0-.15&&x<CX1))stroke([x+.15,.015,z],[1,0,0],UP,.36,.06,hex('#e3dde0'),{jit:.02});
 if(SEASON==='spring'||SEASON==='summer')for(let i=0;i<150;i++){const x=R(X0+.2,X1-.2),z=R(1.6,Z1-.15);if(!path(x,z))dab([x,.04,z],.028,['#fff6e0','#ffd95e','#f58fb0','#ffffff'][rnd()*4|0],{l:1})}};
thing(-99,99,-9,-1,-99,99,()=>{pg([[X0,0,Z0],[X0,0,Z1],[X1,0,Z1],[X1,0,Z0]]);pg([[X0,-TH,Z1],[X1,-TH,Z1],[X1,0,Z1],[X0,0,Z1]]);pg([[X0,-TH,Z0],[X0,-TH,Z1],[X0,0,Z1],[X0,0,Z0]]);
 ln([[X0,0,-1.02],[-2.25,0,-1.02]]);ln([[-1.25,0,-1.02],[X1,0,-1.02]]);ln([[X0,0,.92],[X1,0,.92]]);ln([[X0,0,1.42],[X1,0,1.42]]);ln([[-2.25,0,Z0],[-2.25,0,-1.02]]);ln([[-1.25,0,Z0],[-1.25,0,-1.02]]);
 for(let x=X0+.25;x<X1;x+=.62)if(!(x>-2.9&&x<-.7))ln([[x,0,-.05],[x+.34,0,-.05]],'fine');
 for(const cx of[-2.7,-1.13])for(let i=0;i<7;i++){const z=-.92+i*.27;pg([[cx,0,z],[cx+.36,0,z],[cx+.36,0,z+.13],[cx,0,z+.13]],'fine')}
 for(const q of[-.26,.26]){const p=[];for(let x=X0;x<=X1+.01;x+=.4)p.push([x,0,Math.min(Z1,2.9+.75*Math.sin(x*.62+.4)+q)]);ln(p,'fine')}});

/* ================= downtown side ================= */
/* brownstones: a stoop, a bay of tall windows, a heavy cornice */
function brownstone(x,w,h,c,c2){const z=-2.3,d=1.3;thing(x-w/2-.07,x+w/2,0,h+.3,z-d/2,z+d/2+.5,()=>{building(x,z,w,d,h,c,{win:{cols:3,colsS:3,rows:4,ww:.46,wh:.62,sill:c2,lit:.7,skip:(i,k,r)=>!i&&r===0&&k===2}});cornice(x,h,z,w,d,c2,.13,.05);
  const dx=x+w/3,zf=z+d/2;surf([dx-.11,.32,zf+.015],[.22,0,0],[0,.42,0],{l:.3,w:.06,along:'v',cov:3,col:()=>hex('#3f5a4c'),em:[.05,.05,.04],over:0});pg([[dx-.11,.32,zf],[dx+.11,.32,zf],[dx+.11,.74,zf],[dx-.11,.74,zf]]);
  for(let i=0;i<4;i++){const st={l:.2,w:.06,cov:2.8,col:()=>WIN?mix(hex(c2),SNOW,.5):hex(c2)};box(dx,0,zf+.38-i*.1,.32,.08*(i+1),.1,st,st,st);}
  for(let i=3;i>=0;i--)lbox(dx,0,zf+.38-i*.1,.32,.08*(i+1),.1)})}
brownstone(-5.35,1.12,2.0,'#9a5f4a','#c49a7e');brownstone(-4.2,1.12,2.2,'#b56a50','#e0c3a0');brownstone(-3.05,1.12,2.0,'#84563f','#c09274');
/* two quiet towers behind them */
thing(-5.3,-4,0,3.7,-4.35,-3.15,()=>building(-4.65,-3.75,1.3,1.15,3.3,'#8fa3c4',{side:'#7c8fb4',win:{cols:4,rows:10,ww:.66,wh:.5,glass:'#a9c3dc',lit:.5}}));
thing(-3.7,-2.5,0,5,-4.35,-3.15,()=>{building(-3.1,-3.75,1.15,1.15,3.9,'#c9b59c',{win:{cols:4,rows:11,ww:.5,wh:.56,lit:.55}});cornice(-3.1,3.9,-3.75,1.15,1.15,'#e8dcc6',.1,.04);waterTower(-3.1,4.0,-3.75,.85)});
/* the corner walk-up: a shop awning, a fire escape, a water tower */
thing(-1.05,.72,0,4.2,-3.05,-1.1,()=>{const x=-.15,z=-2.25,w=1.6,d=1.45,h=2.85;building(x,z,w,d,h,'#b9543f',{wy:.72,win:{cols:4,colsS:4,rows:4,ww:.42,wh:.6,sill:'#f1e3cf',lit:.68}});cornice(x,h,z,w,d,'#f0dfc4',.14,.07);
 for(const[o,u,n,L]of faces(x,0,z,w,d)){panes(add(add(o,mul(u,.1)),add([0,.06,0],mul(n,.015))),u,L-.2,.42,Math.round(L*2.4),'#9fc0cc',[1.2,.9,.5],.84);const m=8;for(let i=0;i<m;i++){const a=add(add(o,mul(u,i/m*L)),[0,.68,0]);surf(a,mul(u,L/m),add(mul(n,.3),[0,-.2,0]),{l:.2,w:.05,along:'v',cov:3,col:hex(i%2?'#2f7d5b':'#f6efe2'),em:[.14,.14,.1],over:0})}
  pg([add(o,mul(u,.1)),add(o,mul(u,L-.1)),add(add(o,mul(u,L-.1)),[0,.45,0]),add(add(o,mul(u,.1)),[0,.45,0])]);const A=add(o,[0,.68,0]),B=add(A,mul(u,L)),f=add(mul(n,.3),[0,-.2,0]);pg([A,B,add(B,f),add(A,f)]);for(let i=1;i<m;i++){const q=add(A,mul(u,i/m*L));ln([q,add(q,f)],'fine')}}
 /* fire escape, on the front */const zf=z+d/2;let i=0;for(let y=1.2;y<2.7;y+=.5,i++){const a=x-.38,b=x+.38;for(const q of[y,y+.16])line([a,q,zf+.16],[b,q,zf+.16],.03,'#332e42',{l:.22,cov:2.2});for(let k=0;k<=6;k++)line([a+k*.127,y,zf+.16],[a+k*.127,y+.16,zf+.16],.018,'#332e42',{l:.12});if(y>1.3)line([i%2?a+.1:b-.1,y,zf+.14],[i%2?a+.52:b-.52,y-.5,zf+.14],.035,'#332e42',{l:.2,cov:2});pg([[a,y,zf+.16],[b,y,zf+.16],[b,y+.16,zf+.16],[a,y+.16,zf+.16]]);if(y>1.3)ln([[i%2?a+.1:b-.1,y,zf+.14],[i%2?a+.52:b-.52,y-.34,zf+.14]])}
 waterTower(x+.2,h+.14,z-.1,1.05)});
/* the Empire State: steps, long vertical lines, the mast */
{const x=2.0,z=-3.0,c='#d9c9b6',s='#c2b1a8';const tier=(w,d,y,h,n,rows)=>{FEET.push([x,z,w,d]);const st=(k)=>({l:.32,w:.07,along:'v',cov:2.6,ny:6,col:(a,t)=>(a*n%1)<.5?mix(hex(k),mul(hex(k),.9),nz(a*9,t*12)):mix(hex('#8d90a8'),hex('#777a98'),nz(a*30,t*rows*1.3)),em:(a,t)=>(a*n%1)>.5&&nz(a*n*3.1,t*rows*1.7)>.45?[.95,.68,.34]:[.05,.045,.05]});box(x,y,z,w,h,d,st(c),st(s),roofTop('#cfc6c0'));lbox(x,y,z,w,h,d);for(const[o,u,,L]of faces(x,y,z,w,d))for(let i=1;i<n;i++)ln([add(add(o,mul(u,i/n*L)),[0,.05,0]),add(add(o,mul(u,i/n*L)),[0,h-.05,0])],'fine')};
 thing(x-1.1,x+1.1,0,6,z-1,z+1,()=>{tier(2.1,1.9,0,.85,8,3);tier(1.6,1.45,.85,.6,7,3);tier(1.16,1.06,1.45,2.35,6,11);tier(.84,.78,3.8,.42,4,3);tier(.54,.5,4.22,.26,3,2);
  const lit=(c,e)=>({l:.16,w:.05,along:'v',cov:3,col:()=>hex(c),em:e});box(x,4.48,z,.3,.3,.3,lit('#eef1f6',[1.1,.95,.7]),lit('#d5dcea',[.9,.76,.55]),null);lbox(x,4.48,z,.3,.3,.3);spire(x,4.78,z,.24,.06,.22,lit('#cfd9ea',[.9,.8,.6]));const q=.12;pg([[x-q,4.78,z-q],[x-q,4.78,z+q],[x,5.01,z]]);pg([[x-q,4.78,z+q],[x+q,4.78,z+q],[x,5.01,z]]);line([x,4.97,z],[x,5.55,z],.04,'#b9bfd2',{l:.2,cov:2.6,em:[.5,.5,.6]});ln([[x,4.97,z],[x,5.55,z]])})}
/* the Chrysler: a crown of arches and a needle */
{const x=4.75,z=-3.45,w=1.0,h=2.15;thing(x-.6,x+.6,0,5,z-.6,z+.6,()=>{building(x,z,w,w,h,'#bcc2d4',{side:'#a4abc4',win:{cols:5,rows:7,ww:.46,wh:.58,lit:.5}});let y=h,q=w*.84;const mt=(c)=>({l:.16,w:.05,along:'v',cov:3,col:()=>hex(c),em:[.35,.32,.26]});
  for(let i=0;i<4;i++){const hh=.27-i*.02;spire(x,y,z,q,q*.72,hh,mt('#d3dcea'),mt('#b4bfd6'));const a=q/2,b=q*.36;const arch=(f)=>{const p=[];for(let k=0;k<=8;k++){const t=k/8*Math.PI;p.push(f(-Math.cos(t)*a,Math.sin(t)*(hh+.02)))}return p};
   const F=arch((u,v)=>[x+u*(1-v/hh*.2),y+v,z+a-v/hh*(a-b)]),S=arch((u,v)=>[x-a+v/hh*(a-b),y+v,z+u*(1-v/hh*.2)]);for(const[P,n]of[[F,[0,0,1]],[S,[-1,0,0]]]){pg(P);for(let k=1;k<8;k++)dab(add(P[k],mul(n,.03)),.024,'#fff0c8',{em:[1.1,.9,.5],l:1})}y+=hh;q*=.72}
  spire(x,y,z,q,.03,.5,mt('#dfe6f1'));pg([[x-q/2,y,z-q/2],[x-q/2,y,z+q/2],[x,y+.5,z]]);pg([[x-q/2,y,z+q/2],[x+q/2,y,z+q/2],[x,y+.5,z]]);line([x,y+.45,z],[x,y+.8,z],.03,'#c9d1e2',{em:[.5,.5,.6]});ln([[x,y+.45,z],[x,y+.8,z]])})}
/* low shops in front of it, and a theatre sign */
thing(3.45,5.75,0,1.75,-2.6,-1.05,()=>{const x=4.6,z=-2.05,w=2.2,d=1.0,h=1.35;building(x,z,w,d,h,'#d0a06a',{wy:.62,win:{cols:6,colsS:3,rows:1,ww:.5,wh:.66,sill:'#fff2dc',lit:.8}});cornice(x,h,z,w,d,'#f4e6cc',.1,.05);for(const[o,u,n,L]of faces(x,0,z,w,d)){panes(add(add(o,mul(u,.08)),add([0,.05,0],mul(n,.015))),u,L-.16,.34,Math.round(L*2.2),'#9fc0cc',[1.2,.9,.5],.84);pg([add(add(o,mul(u,.08)),[0,.05,0]),add(add(o,mul(u,L-.08)),[0,.05,0]),add(add(o,mul(u,L-.08)),[0,.4,0]),add(add(o,mul(u,.08)),[0,.4,0])],'fine')}
 const zf=z+d/2,m={l:.2,w:.06,cov:2.8,col:()=>hex('#d8485a'),em:[.8,.2,.22]};box(x-.35,.44,zf+.18,1.0,.2,.36,m,m,{l:.2,w:.06,col:()=>hex('#b53a4c')});lbox(x-.35,.44,zf+.18,1.0,.2,.36);for(let a=-.45;a<=.46;a+=.1)dab([x-.35+a,.45,zf+.38],.022,'#ffe6a0',{em:[1.5,1.1,.5],l:1})});

/* ================= the avenue ================= */
const carLine=(x,z,l,h1,l2,h2,d)=>thing(x-l/2,x+l/2,0,h1+h2,z-d/2,z+d/2,()=>{lbox(x,.06,z,l,h1,d);lbox(x+.05,.06+h1,z,l2,h2,d*.88)});
for(const[x,z]of[[-4.4,-.5],[.6,-.55],[3.5,.42]]){cab(x,z,'#f5bf2c');carLine(x,z,.95,.22,.56,.19,.4)}
/* a city bus */
{const x=-.9+1.9+3.9,z=-.52;const b=c=>({l:.24,w:.06,cov:2.8,col:(s,t)=>t>.42&&t<.8&&s>.05&&s<.95?hex('#5c7288'):t<.22?hex('#2f62b0'):hex(c),em:(s,t)=>t>.42&&t<.8?[.5,.42,.3]:[.04,.04,.06]});box(x,.1,z,1.5,.58,.46,b('#eef1f5'),b('#dfe5ee'),roofTop('#e6eaf0'));for(const k of[-.5,.5])dab([x+k,.1,z+.24],.1,'#24232b',{l:1,n:[0,0,1]});thing(x-.75,x+.75,0,.7,z-.23,z+.23,()=>{lbox(x,.1,z,1.5,.58,.46);for(let i=0;i<5;i++)pg([[x-.68+i*.28,.36,z+.23],[x-.45+i*.28,.36,z+.23],[x-.45+i*.28,.58,z+.23],[x-.68+i*.28,.58,z+.23]],'fine')})}

/* ================= the park side ================= */
/* the subway: green rails round the stairs, two globes */
{const x=-4.9,z=1.2,g='#2f7a55';thing(x-.55,x+.55,0,1,z-.2,z+.2,()=>{surf([x-.5,.02,z+.17],[1,0,0],[0,0,-.34],{l:.2,w:.06,cov:3,col:()=>hex('#3a3648')});for(let i=0;i<5;i++)stroke([x-.4+i*.16,.03,z],[0,0,1],UP,.3,.05,hex('#8d869a'),{jit:.02});const P=[[x-.5,z-.18],[x+.5,z-.18],[x+.5,z+.18],[x-.5,z+.18]];for(const[a,b]of[[P[0],P[1]],[P[1],P[2]],[P[2],P[3]]])for(const y of[.1,.34]){line([a[0],y,a[1]],[b[0],y,b[1]],.035,g,{l:.2,cov:2.4,em:[.02,.1,.06]});}for(let k=0;k<=8;k++)for(const q of[-.18,.18])line([x-.5+k*.125,.05,z+q],[x-.5+k*.125,.34,z+q],.02,g,{l:.15});
  for(const q of[-.18,.18]){line([x-.5,0,z+q],[x-.5,.62,z+q],.045,g,{l:.2,cov:2.4});dab([x-.5,.7,z+q],.075,'#7fd69a',{em:[.5,1.3,.7],l:1,jit:.02});ln([[x-.5,0,z+q],[x-.5,.6,z+q]]);pg(Array.from({length:10},(_,i)=>{const a=i/10*6.2832,r=.075;return[x-.5+Math.cos(a)*r*.707,.69+Math.sin(a)*r*1.1,z+q+Math.cos(a)*r*.707]}))}
  pg([[x-.5,0,z-.18],[x+.5,0,z-.18],[x+.5,.34,z-.18],[x-.5,.34,z-.18]]);pg([[x-.5,0,z+.18],[x+.5,0,z+.18],[x+.5,.34,z+.18],[x-.5,.34,z+.18]]);for(let k=1;k<8;k++)ln([[x-.5+k*.125,.02,z+.18],[x-.5+k*.125,.32,z+.18]],'fine');LAMPS.push([x-.6,.7,z,1.2,.5,1.3,.7])})}
/* a hot dog cart under its umbrella */
{const x=-3.0,z=1.2;thing(x-.3,x+.3,0,1,z-.2,z+.2,()=>{const b={l:.18,w:.05,cov:2.8,col:()=>hex('#e9edf2')};box(x,.1,z,.5,.26,.28,b,b,{l:.18,w:.05,col:()=>hex('#c3ccd8')});for(const k of[-.14,.14])dab([x+k,.08,z+.15],.06,'#2b2a33',{l:1,n:[0,0,1]});line([x,.36,z],[x,.86,z],.03,'#8a8796');lbox(x,.1,z,.5,.26,.28);ln([[x,.36,z],[x,.7,z]]);const N=8,r=.4,E=Array.from({length:N},(_,i)=>{const a=(i+.5)/N*6.2832;return[x+Math.cos(a)*r,.68,z+Math.sin(a)*r]}),T=[x,.92,z];for(let i=0;i<N;i++){const j=(i+1)%N,m=mul(add(E[i],E[j]),.5);surf(E[i],sub(E[j],E[i]),sub(T,m),{l:.2,w:.06,along:'v',cov:3,taper:1,col:hex(i%2?'#f6efe2':'#e2574c'),em:[.1,.07,.05]})}const vis=E.map((_,i)=>i).filter(i=>{const a=(i+1)/N*6.2832;return Math.sin(a)-Math.cos(a)>-.75});for(const i of vis)pg([E[i],E[(i+1)%N],T])})}
/* the pond and its bow bridge */
const pond=(k=1)=>Array.from({length:26},(_,i)=>{const a=i/26*6.2832,r=1+.12*Math.sin(a*3+1);return[3.75+Math.cos(a)*1.5*r*k,.01,2.25+Math.sin(a)*.62*r*k]});
const POND=()=>{const ice=WIN,c=[3.75,.01,2.25];for(let i=0;i<620;i++){const a=rnd()*6.2832,q=Math.sqrt(rnd())*.97,r=(1+.12*Math.sin(a*3+1))*q,p=[c[0]+Math.cos(a)*1.5*r,.02,c[2]+Math.sin(a)*.62*r],t=nz(p[0]*2,p[2]*5);stroke(p,[1,0,R(-.08,.08)],UP,.3,.07,ice?mix(hex('#a9c6dc'),hex('#dfeaf4'),t):mix(hex('#4f93ab'),hex('#8fc7d2'),t),{jit:.03,em:[.03,.05,.09]})}for(const[i,p]of pond(1.02).entries())stroke(p,norm(sub(pond(1.02)[(i+1)%26],p)),UP,.34,.08,hex(WIN?'#f4f6fa':'#cdbf9c'),{jit:.03})};
cur=LN[0];pg(pond());cur=null;
{const x=3.55,z0=1.35,z1=3.1,N=12,w=.34,y=t=>.06+.34*Math.sin(t*Math.PI),z=t=>z0+(z1-z0)*t;thing(x-w/2,x+w/2,0,.7,z0,z1,()=>{for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N;surf([x-w/2,y(a),z(a)],[w,0,0],[0,y(b)-y(a),z(b)-z(a)],{l:.3,w:.07,cov:3,col:WIN?mix(hex('#d8cfc4'),SNOW,.5):hex('#d8c9b4')});surf([x-w/2,Math.max(0,y(a)-.13),z(a)],[0,0,z(b)-z(a)],[0,.13,0],{l:.2,w:.06,cov:3,col:hex('#cdbfae')})}
  for(const q of[w/2,-w/2]){for(let i=0;i<=N;i++){const t=i/N;line([x+q,y(t),z(t)],[x+q,y(t)+.2,z(t)],.028,'#efe7da',{l:.14});if(i)line([x+q,y(t-1/N)+.2,z(t-1/N)],[x+q,y(t)+.2,z(t)],.045,'#f3ecdf',{l:.2,cov:2.4})}const top=[],bot=[];for(let i=0;i<=N;i++){top.push([x+q,y(i/N)+.2,z(i/N)]);bot.push([x+q,Math.max(0,y(i/N)-.13),z(i/N)])}pg([...top,...bot.slice().reverse()]);ln(Array.from({length:N+1},(_,i)=>[x+q,y(i/N),z(i/N)]),'fine');if(q<0)for(let i=1;i<N;i++)ln([[x+q,y(i/N),z(i/N)],[x+q,y(i/N)+.2,z(i/N)]],'fine')}})}
/* lamps, a bench */
const parkLamp=(x,z)=>{line([x,0,z],[x,.72,z],.04,'#35463f',{l:.24,cov:2.2});dab([x,.8,z],.07,'#fff0c4',{em:[1.5,1.15,.65],l:1.15,jit:.02});LAMPS.push([x,.8,z,1.5,2.0,1.3,.55]);thing(x-.06,x+.06,0,.9,z-.06,z+.06,()=>{ln([[x,0,z],[x,.72,z]]);const q=.05;pg([[x-q,.72,z-q],[x+q,.72,z+q],[x+q*1.3,.86,z+q*1.3],[x,.93,z],[x-q*1.3,.86,z-q*1.3]])})};
for(const[x,z]of[[-5.6,2.25],[-1.9,1.25],[.55,2.45],[5.65,1.25],[2.0,4.1],[-3.2,4.1]])parkLamp(x,z);
for(const[x,z]of[[-4.55,2.15],[1.3,1.9]])thing(x-.3,x+.3,0,.35,z-.1,z+.1,()=>{const b={l:.24,w:.05,cov:2.8,col:()=>WIN?mix(hex('#8a6748'),SNOW,.35):hex('#8a6748')};box(x,.13,z,.6,.05,.18,b,b,b);surf([x-.3,.2,z-.09],[.6,0,0],[0,.17,0],b);pg([[x-.3,.2,z-.09],[x+.3,.2,z-.09],[x+.3,.37,z-.09],[x-.3,.37,z-.09]]);lbox(x,.13,z,.6,.05,.18);for(const k of[-.24,.24])ln([[x+k,0,z+.07],[x+k,.13,z+.07]])});
/* trees: one or two along the brownstones, the rest in the park */
for(const[x,z,s,k]of[[-4.75,-1.25,.72,2],[-3.6,-1.25,.68,2],[2.3,-1.35,.62,2]])tree(x,z,s,k);
for(const[x,z,s,k]of[[-5.35,3.95,1.05,0],[-4.1,3.15,1.15,1],[-2.5,3.75,1.1,3],[-1.75,2.0,1.0,0],[-.55,4.0,1.1,2],[1.5,3.3,1.05,1],[.55,3.2,.9,3],[3.1,4.05,1.0,0],[5.5,2.95,1.05,2],[4.85,3.9,1.1,3],[-3.15,2.1,.9,2]])tree(x,z,s,k);
for(const[x,z,s]of[[-5.5,2.95,.95],[-1.55,3.1,.95],[2.35,2.6,.8],[5.6,4.1,.95],[-.35,1.8,.85],[1.95,1.68,.72]])pine(x,z,s);
const coat=['#b5423a','#3f6f86','#d9a441','#6b4f7d','#e8dcc4','#486b52','#c7693f','#31405e'].map(hex),skin=['#f0c8a2','#d59f74','#8f5f43','#6d4632'].map(hex);
const person=(x,z,i,k=1)=>{const c=coat[i%8],h=.36*k;for(const q of[-.03,.03])stroke([x+q,h*.18,z],UP,[0,.3,1],h*.36,.05*k,hex('#3a3a48'),{face:1});for(let j=0;j<4;j++)stroke([x+R(-.02,.02),h*R(.5,.62),z],norm([R(-.1,.1),1,0]),norm([R(-.9,.6),.4,.8]),h*.52,.085*k,c,{face:1,jit:.03,em:mul(c,.2)});dab([x,h*.98,z],.052*k,skin[i*3%4],{l:1.05,jit:.02});stroke([x,h*1.1,z],[.7,0,.7],UP,.11*k,.06*k,WIN?coat[(i*5+2)%8]:hex('#4a3a36'),{face:1});tri([x-.05,0,z],[x+.05,0,z],[x,h*.95,z],[0,0,1],c)};
for(const[i,[x,z,k]]of[[-4.9,-1.2],[-1.75,-.6],[-1.6,-.5,.7],[.9,-1.2],[3.1,-1.25],[5.3,-1.2],[-3.45,1.25],[-2.5,1.3],[1.1,1.2],[4.2,1.2],[-2.2,2.95],[-2.0,3.0,.65],[2.75,3.45],[4.1,2.35,.95],[4.35,2.2,.7],[-.1,2.95],[-5.0,2.5]].entries())person(x,z,i,k||1);
GROUND();POND();
return LN};
