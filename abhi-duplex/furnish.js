// Furniture. house.json can list the pieces; rooms without a list are arranged here, by the walls, doors and windows they have.
import * as THREE from 'three';
import * as PLAN from './plan.js';
import {face} from './geo.js';
import {Region,sub} from './region.js';
import {lit} from './light.js';
const {D,ROOMS,WALLS,OPEN,flights}=PLAN;
const DIR={up:[0,1],down:[0,-1],left:[-1,0],right:[1,0]},OPP={up:'down',down:'up',left:'right',right:'left'};
// which way a piece looks -> the unit vector of its own x direction
const xdir=f=>{const[a,b]=DIR[f];return[-b,a]};
const foot=(c,f,w,d)=>f==='up'||f==='down'?[c[0]-w/2,c[1]-d/2,c[0]+w/2,c[1]+d/2]:[c[0]-d/2,c[1]-w/2,c[0]+d/2,c[1]+w/2];
const hit=(a,b,e=.2)=>a[0]<b[2]-e&&a[2]>b[0]+e&&a[1]<b[3]-e&&a[3]>b[1]+e;
export const RECORDS=[];
export function furnish(ctx){const given=D.furniture||[];for(const k in ROOMS){const R=ROOMS[k];if(R.empty)continue;const mine=given.filter(r=>r.room===k);const L=mine.length||D.bare?.includes(k)?mine:auto(R);for(const r of L){r.room=k;RECORDS.push(r)}}
 const used={};for(const r of RECORDS){const R=ROOMS[r.room],m=MAKE[r.it];if(!m)throw Error('Unknown piece '+r.it);let n=m.fixed?null:`${r.name||m.n}, ${R.n}`;if(n){used[n]=(used[n]||0)+1;if(used[n]>1)n=`${r.name||m.n} ${used[n]}, ${R.n}`}ctx.as(n);const w=r.w||m.w,d=r.d||m.d,X=xdir(r.face||'down'),Y=[-X[1],X[0]],o=[r.c[0]-X[0]*w/2-Y[0]*d/2,r.c[1]-X[1]*w/2-Y[1]*d/2];
  const at=(u,v)=>[o[0]+X[0]*u+Y[0]*v,o[1]+X[1]*u+Y[1]*v],f=foot(r.c,r.face||'down',w,d);m.make({...ctx,r,R,w,d,z:R.z+(r.z||0),at,X,o,ang:Math.atan2(X[1],X[0]),pc:(L,dz=0,u=0,v=0)=>ctx.pc(L,...at(u,v),R.z+(r.z||0)+dz,X),put:(n,u,v,dz,a=0,s=1)=>ctx.put(n,...at(u,v),R.z+(r.z||0)+dz,a+Math.atan2(X[1],X[0]),s)});
  if(m.h)ctx.block(...f,R.z+(m.z0||0),R.z+m.h)}
 for(const k in ROOMS){const L=RECORDS.filter(r=>r.room===k&&/^(tv|bed|sofa|table|altar|counter|wc|wardrobe|desk)$/.test(r.it));if(L.length)ROOMS[k].focus=[L.reduce((a,r)=>a+r.c[0],0)/L.length,L.reduce((a,r)=>a+r.c[1],0)/L.length]}}
// ---------- every piece: name, width, depth, height for walking round it, and how it is made
let ART;const art=(c,i)=>(ART??=[0,1,2].map(k=>lit(new THREE.MeshStandardMaterial({map:c.P.print(k),roughness:.8}))))[i%3];
export const MAKE={
 sofa:{n:'Sofa',w:72,d:34,h:31,make:c=>c.pc(c.P.sofa(c.Q),.5)},
 tv:{n:'TV unit',w:104,d:17.6,h:96,make:c=>{c.pc(c.P.tvWall(c.Q,c.w));c.put('decor.vase-ceramic',c.w*.12,7,21.6,0,1);if(c.w>80)c.put('decor.vase-tall',c.w*.2,6,21.6,0,.7);c.put('plant.table',c.w*.92,8,21.6,1.2,1.3)}},
 coffee:{n:'Coffee table',w:47,d:22,h:16,make:c=>{c.put('table.coffee-rect',c.w/2,c.d/2,.5,Math.PI/2);c.put('decor.vase-ceramic',c.w*.35,c.d*.4,15.8,0,.75);c.put('decor.vase-brass',c.w*.48,c.d*.62,15.8,0,.55)}},
 rug:{n:'Rug',w:107,d:90,h:0,make:c=>c.pc(c.P.rugOf(c.Q,c.w,c.d))},
 sidetable:{n:'Side table',w:16,d:16,h:30,make:c=>{c.put('table.side-tall',8,8,0);if(c.r.top==='plant')c.put('plant.table',8,8,30,.6,1.35);else c.put('decor.vase-tall',8,8,30,0,1)}},
 plant:{n:'Plant',w:18,d:18,h:42,make:c=>c.put('plant.floor-tall',9,9,0,.5,c.r.s||1.25)},
 table:{n:'Dining table',w:62,d:33,h:30,make:c=>{c.pc(c.P.tableOf(c.Q,c.w,c.d));c.put('decor.vase-tall',c.w/2,c.d/2,30,0,1);c.as();if(!c.r.nolamp)c.put('light.pendant-modern',c.w/2,c.d/2,76,0,1.15)}},
 chair:{n:'Dining chair',w:17,d:18,h:37,make:c=>c.put('chair.dining',8.5,9,0,0,.97)},
 deskchair:{n:'Chair',w:18,d:18,h:37,make:c=>c.put('chair.dining',9,9,0,0,.97)},
 bed:{n:'Bed',w:72,d:80,h:24,make:c=>c.pc(c.P.bed(c.w,c.d,c.Q))},
 bedside:{n:'Bedside table',w:18,d:17,h:18,make:c=>{c.put('table.side-low',9,9,0,0,.86);c.pc(c.P.bedLamp(9,9,18.6,c.Q))}},
 wardrobe:{n:'Wardrobe',w:84,d:24,h:96,make:c=>c.pc(c.P.wardrobe(c.Q,c.w,c.d,c.r.h||96))},
 dresser:{n:'Dresser',w:36,d:16,h:76,make:c=>c.pc(c.P.dresser(c.Q,c.w,c.d))},
 desk:{n:'Desk',w:44,d:24,h:30,make:c=>c.pc(c.P.desk(c.Q,c.w,c.d))},
 shelves:{n:'Shelves',w:48,d:12,h:84,make:c=>c.pc(c.P.shelves(c.Q,c.w,c.d,c.r.h||84))},
 fridge:{n:'Fridge',w:28,d:28,h:66,make:c=>c.pc(c.P.fridge(c.Q))},
 washer:{n:'Washing machine',w:24,d:24,h:34,make:c=>c.pc(c.P.washer(c.Q))},
 counter:{fixed:1,n:'Counter',w:96,d:24,h:34,make:c=>c.pc(c.P.counter(c.Q,c.w,{sink:c.r.sink??null,hob:c.r.hob??null}))},
 uppers:{fixed:1,n:'Wall cabinets',w:60,d:12.5,h:0,make:c=>c.pc(c.P.uppers(c.Q,c.w),57)},
 chimney:{fixed:1,n:'Chimney',w:24,d:18,h:0,make:c=>c.pc(c.P.chimney(c.Q),62)},
 altar:{fixed:1,n:'Puja mandir',w:59,d:18,h:84,make:c=>c.pc(c.P.altar(c.Q,c.w))},
 wc:{fixed:1,n:'WC',w:15,d:26,h:32,make:c=>c.pc(c.P.wc(c.Q).map(([m,g])=>[m,g.clone().rotateZ(Math.PI).translate(15,25.6,0)]))},
 basin:{fixed:1,n:'Basin',w:20,d:17,h:34,make:c=>{c.pc(c.P.basin(c.Q));if(!c.r.nomirror)c.pc(c.P.wallMirror(c.Q),44,0,c.d-.6)}},
 shower:{fixed:1,n:'Shower',w:12,d:12,h:0,make:c=>c.pc(c.P.shower(c.Q))},
 porchbasin:{fixed:1,n:'Wash basin',w:16,d:14,h:34,make:c=>c.pc(c.P.porchBasin(c.Q))},
 picture:{fixed:1,n:'Picture',w:22,d:1.2,h:0,make:c=>c.pc(c.P.frame(c.w,c.w*1.32,c.Q,art(c,c.r.i||0)),54,c.w/2,c.d)}};
// ---------- arranging a room
function auto(R){const out=[],B=R.reg.box(),keep=[],W=WALLS.filter(w=>w[0]===R.id).map(w=>({ax:w[2],c:w[3],dir:w[4],u0:w[5],u1:w[6],holes:w[7],face:w[2]==='y'?(w[4]>0?'up':'down'):(w[4]>0?'right':'left')})),area=R.reg.area/144;
 const mine=OPEN.filter(o=>o.rooms?.includes(R.id));for(const o of mine){if(o.win)continue;const s=o.lo.room===R.id?o.lo:o.hi,d=s===o.lo?-1:1,ext=o.ax==='x'?B[2]-B[0]:B[3]-B[1],deep=o.k==='puja'?10:Math.min(ext*.62,o.k==='arch'?30:o.k==='french'?22:36);keep.push(o.ax==='x'?[Math.min(s.c,s.c+d*deep),o.u0-1,Math.max(s.c,s.c+d*deep),o.u1+1]:[o.u0-1,Math.min(s.c,s.c+d*deep),o.u1+1,Math.max(s.c,s.c+d*deep)])}
 for(const f of flights){if(f.s.floor===R.level||f.s.floor===R.level-1){const r=f.s.r,s=f.s.start,e=30;keep.push([r[0]-(s==='left'?e:0),r[1]-(s==='down'?e:0),r[2]+(s==='right'?e:0),r[3]+(s==='up'?e:0)])}}
 // passages that must stay open: straight lines between the doors
 const busy=[],inside=r=>{const e=.05;for(let i=0;i<=6;i++)for(let j=0;j<=6;j++)if(!R.reg.has(r[0]+e+(r[2]-r[0]-2*e)*i/6,r[1]+e+(r[3]-r[1]-2*e)*j/6))return false;return true},free=(r,soft)=>inside(r)&&!busy.some(b=>hit(r,b))&&!(!soft&&keep.some(b=>hit(r,b)));
 // a person must still be able to walk between all doors and open sides of the room
 const gates=[];for(const o of mine){if(o.win)continue;const s=o.lo.room===R.id?o.lo:o.hi,d=s===o.lo?-1:1,m=(o.u0+o.u1)/2;gates.push(o.ax==='x'?[s.c+d*11,m]:[m,s.c+d*11])}
 for(const o of PLAN.roomsOn(R.level)){if(o===R)continue;for(const p of R.ce)for(const q of o.ce){const x0=Math.max(p[0],q[0]),x1=Math.min(p[2],q[2]),y0=Math.max(p[1],q[1]),y1=Math.min(p[3],q[3]);if(Math.abs(x1-x0)<1&&y1-y0>24)gates.push([x0+(p[0]>q[0]-1&&Math.abs(p[0]-x0)<1?11:-11),(y0+y1)/2]);else if(Math.abs(y1-y0)<1&&x1-x0>24)gates.push([(x0+x1)/2,y0+(Math.abs(p[1]-y0)<1?11:-11)])}}
 const walkable=(extra=[])=>{if(gates.length<2&&!extra.length)return true;const all=[...busy,...extra],g=5,k=7.5,ok=(x,y)=>R.reg.has(x,y)&&[[k,0],[-k,0],[0,k],[0,-k]].every(([a,b])=>R.reg.has(x+a,y+b)||keep.some(q=>x+a>q[0]-9&&x+a<q[2]+9&&y+b>q[1]-9&&y+b<q[3]+9))&&!all.some(b=>x>b[0]-6.5&&x<b[2]+6.5&&y>b[1]-6.5&&y<b[3]+6.5);const nx=Math.ceil((B[2]-B[0])/g),ny=Math.ceil((B[3]-B[1])/g),near=p=>{let m=null,md=1e9;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const x=B[0]+i*g,y=B[1]+j*g,d=Math.hypot(x-p[0],y-p[1]);if(d<md&&d<20&&ok(x,y)){md=d;m=[i,j]}}return m};const N=gates.map(near);if(!N.length)return true;if(N.some(n=>!n))return false;const seen=new Set([N[0].join()]),Q=[N[0]];for(let h=0;h<Q.length;h++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=Q[h][0]+a,j=Q[h][1]+b,s=i+','+j;if(i<0||j<0||i>nx||j>ny||seen.has(s)||!ok(B[0]+i*g,B[1]+j*g))continue;seen.add(s);Q.push([i,j])}return N.every(n=>seen.has(n.join()))};
 const add=(it,c,face,w,d,more={})=>{const r=foot(c,face,w,d);out.push({it,c:c.map(v=>Math.round(v*10)/10),face,w,d,...more});if(!more.flat)busy.push(r);return r};
 const mid=(w,u,d)=>w.ax==='y'?[u,w.c+w.dir*d/2]:[w.c+w.dir*d/2,u];
 // the best place for a piece against a wall
 const fit=(w,d,h,score,o={})=>{const L=[];for(const q of W){if(q.u1-q.u0<w-.1)continue;for(let u=q.u0+w/2+(o.gap||0);u<=q.u1-w/2-(o.gap||0)+.01;u+=Math.min(3,Math.max(.5,(q.u1-q.u0-w)/2||3))){if(q.holes.some(k=>k[0]<u+w/2-.5&&k[2]>u-w/2+.5&&k[1]<R.z+h))continue;const c=mid(q,u,d),r=foot(c,q.face,w,d);if(!free(r))continue;const cl=o.clear??24,f=foot(mid(q,u,2*d+cl),q.face,w*.8,cl-1),ok=inside(f)&&!busy.some(b=>hit(f,b));const s=(ok?0:-(o.hard?1e6:60))+score(q,u,c,r);if(s>-1e5)L.push({s,q,u,c,r})}}L.sort((a,b)=>b.s-a.s);return L.find((x,i)=>i<60&&(o.pass||walkable([x.r])))||null};
 const dDoor=c=>Math.min(300,...keep.map(k=>Math.hypot(Math.max(k[0]-c[0],0,c[0]-k[2]),Math.max(k[1]-c[1],0,c[1]-k[3]))));
 const winAt=(q,u,w)=>q.holes.some(k=>k[1]>R.z+20&&k[0]<u+w/2&&k[2]>u-w/2);
 const T=R.t;
 if(T==='living'||T==='hall'){const wide=[104,88,72,60,48];let best=null;const TV=[];for(const tw of wide){for(const q of W)for(let u=q.u0+tw/2;u<=q.u1-tw/2+.1;u+=4){if(q.holes.some(k=>k[0]<u+tw/2&&k[2]>u-tw/2))continue;const c=mid(q,u,17.6),r=foot(c,q.face,tw,17.6);if(!free(r))continue;
    // a sofa looking at it, against the far wall or floating
    for(const du of[0,-12,12,-24,24])for(const gap of[126,114,102,92,82,72,64,56,50]){const sc=mid(q,u+du,2*(17.6+gap)+34),sr=foot(sc,OPP[q.face],72,34);if(!free(sr))continue;const back=foot(mid(q,u+du,2*(17.6+gap+34)+8),q.face,60,7),wall=!inside(back),path=wall||inside(foot(mid(q,u+du,2*(17.6+gap+34)+30),q.face,60,29));const s=tw*.6+(wall?46:path?10:-40)-Math.abs(du)*.5-Math.abs(gap-98)*.35+(q.u1-q.u0)*.05;TV.push({s,q,u,tw,c,sc,gap,du,r,sr})}}TV.sort((a,b)=>b.s-a.s);best=TV.find((x,i)=>i<80&&walkable([x.r,x.sr]))||null;TV.length=0;if(best)break}
  if(best){const{q,u,tw,c,sc,gap,du}=best;add('tv',c,q.face,tw,17.6);add('sofa',sc,OPP[q.face],72,34,{name:'Sofa'});const m=mid(q,u+du,2*(17.6+gap)-2*Math.min(40,gap*.42));
   const rw=Math.min(107,110),rd=Math.min(90,gap-6),rc=mid(q,u+du,2*(17.6+gap)-rd+16),rr=foot(rc,q.face,rw,rd);if(inside(rr))add('rug',rc,q.face,rw,rd,{flat:1});if(gap>62)add('coffee',m,q.face,47,22);
   // a second sofa at one side of the table
   let two=null;for(const s of[-1,1])for(const off of[0,-8,8,14,-14]){const v=u+du+s*(23.5+20+17),dd=2*(17.6+gap)-2*36-off*2,cc=mid(q,v,dd),f=q.ax==='y'?(s>0?'left':'right'):(s>0?'down':'up');const r2=foot(cc,f,72,34);if(!free(r2))continue;const near=foot(q.ax==='y'?[cc[0]+s*22,cc[1]]:[cc[0],cc[1]+s*22],f,60,8);const sc2=(inside(near)?0:30)-Math.abs(off);if((!two||sc2>two.s)&&walkable([r2]))two={s:sc2,cc,f}}
   if(two&&area>130)add('sofa',two.cc,two.f,72,34,{name:'Sofa'})}
  if(!best)for(let i=0;i<(area>150?2:1);i++){const s=fit(72,34,31,(q,u,c)=>(winAt(q,u,72)?6:0)+dDoor(c)*.2,{clear:30});if(!s)break;add('sofa',s.c,s.q.face,72,34);const m=mid(s.q,s.u,2*(34+16)+22),r=foot(m,s.q.face,47,22);if(free(r)){add('coffee',m,s.q.face,47,22);best=best||{q:s.q};const rc=mid(s.q,s.u,2*30+70),rr=foot(rc,s.q.face,96,70);if(inside(rr))add('rug',rc,s.q.face,96,70,{flat:1})}}
  const st=fit(16,16,30,(q,u,c)=>-Math.min(...busy.map(b=>Math.hypot(Math.max(b[0]-c[0],0,c[0]-b[2]),Math.max(b[1]-c[1],0,c[1]-b[3])))),{clear:10});if(st&&best)add('sidetable',st.c,st.q.face,16,16);
  const pl=fit(18,18,60,(q,u,c)=>-Math.min(u-q.u0,q.u1-u)*2+dDoor(c)*.1,{clear:8});if(pl)add('plant',pl.c,pl.q.face,18,18);
  const pic=fit(48,2,90,(q,u)=>(winAt(q,u,48)?-900:0)-Math.abs(u-(q.u0+q.u1)/2)*.3+(best&&q.face===OPP[best.q.face]?40:0),{clear:2});if(pic&&!winAt(pic.q,pic.u,48))for(const s of[-13,13])out.push({it:'picture',c:mid(pic.q,pic.u+s,1.2),face:pic.q.face,w:22,d:1.2,i:s>0?1:0})}
 else if(T==='dining'){let best=null;const TB=[];for(const[f,w,d]of[['down',62,33],['right',62,33],['down',48,30],['right',48,30]]){const hor=f==='down',X=hor?w:d,Y=hor?d:w;for(let x=B[0]+X/2+6;x<=B[2]-X/2-6;x+=4)for(let y=B[1]+Y/2+6;y<=B[3]-Y/2-6;y+=4){const r=[x-X/2,y-Y/2,x+X/2,y+Y/2];if(!free(r))continue;const L=hor?[[x-w/4,y-d/2-9,'up'],[x+w/4,y-d/2-9,'up'],[x-w/4,y+d/2+9,'down'],[x+w/4,y+d/2+9,'down'],[x-w/2-9,y,'right'],[x+w/2+9,y,'left']]:[[x-d/2-9,y-w/4,'right'],[x-d/2-9,y+w/4,'right'],[x+d/2+9,y-w/4,'left'],[x+d/2+9,y+w/4,'left'],[x,y-w/2-9,'up'],[x,y+w/2+9,'down']];const ok=L.filter(q=>free([q[0]-9,q[1]-9,q[0]+9,q[1]+9]));const s=ok.length*30+w-Math.hypot(x-(B[0]+B[2])/2,y-(B[1]+B[3])/2)*.6;TB.push({s,x,y,f,w,d,ok,r})}}
  const cr=q=>[q[0]-9,q[1]-9,q[0]+9,q[1]+9];TB.sort((a,b)=>b.s-a.s);for(let i=0,n=0;i<TB.length&&n<140&&!best;i+=2,n++){const t=TB[i];if(walkable([t.r,...t.ok.map(cr)]))best=t;else{const k=t.ok.filter((q,j)=>walkable([t.r,...t.ok.filter((_,m)=>m!==j).map(cr)]));const less=t.ok.filter(q=>q!==k[0]);if(k.length&&less.length>=3)best={...t,ok:less}}}if(!best)for(const t of TB.slice(0,400).filter((_,i)=>i%7===0)){const v=t.ok.slice(0,t.f==='down'||t.f==='right'?4:2);if(walkable([t.r])&&v.length){best={...t,ok:v.filter(q=>walkable([t.r,cr(q)]))};break}}
  if(best){add('table',[best.x,best.y],best.f,best.w,best.d);for(const q of best.ok)add('chair',[q[0]+(q[2]==='right'?5:q[2]==='left'?-5:0),q[1]+(q[2]==='up'?5:q[2]==='down'?-5:0)],q[2],17,18,{flat:1})}
  const bs=fit(20,17,40,(q,u,c)=>dDoor(c)*.2-Math.min(u-q.u0,q.u1-u),{clear:22});if(bs&&!winAt(bs.q,bs.u,20)&&R.wash!==false)add('basin',bs.c,bs.q.face,20,17)}
 else if(T==='bed'){let b=null;for(const[w,d]of area>105?[[72,80],[62,78],[48,76],[38,76]]:[[62,78],[48,76],[38,76]]){for(const side of[2,1,0]){const ex=side*19;b=fit(w+ex+(side===1?0:0),d,47,(q,u,c)=>(winAt(q,u,w)?6:0)+dDoor(c)*.25-Math.abs(u-(q.u0+q.u1)/2)*.4,{clear:22,hard:side>0});if(b){const u=b.u+(side===1?9.5:0),cc=mid(b.q,u,d);add('bed',cc,b.q.face,w,d);for(const s of side===2?[-1,1]:side===1?[-1]:[])add('bedside',mid(b.q,u+s*(w/2+9.6),17),b.q.face,18,17);break}}if(b)break}
  for(const w of[96,84,72,60,48,36]){const q=fit(w,24,96,(q,u,c)=>-Math.min(u-w/2-q.u0,q.u1-u-w/2)*2+dDoor(c)*.05,{clear:22,hard:1});if(q&&!winAt(q.q,q.u,w)){add('wardrobe',q.c,q.q.face,w,24);break}}
  const ds=fit(36,16,76,(q,u,c)=>-Math.min(u-q.u0,q.u1-u),{clear:22,hard:1});if(ds&&!winAt(ds.q,ds.u,36)&&area>95)add('dresser',ds.c,ds.q.face,36,16);if(area>165){const dk=fit(44,24,30,(q,u,c)=>(winAt(q,u,44)?30:0),{clear:26,hard:1});if(dk){add('desk',dk.c,dk.q.face,44,24)}}
  const p=fit(24,2,90,(q,u,c)=>(b&&q===b.q?-20:0)-Math.abs(u-(q.u0+q.u1)/2),{clear:2});if(p&&!winAt(p.q,p.u,26))out.push({it:'picture',c:mid(p.q,p.u,1.2),face:p.q.face,w:22,d:1.2,i:R.level+2})}
 else if(T==='kitchen'){const run=q=>{const cut=keep.filter(k=>{const r=q.ax==='y'?[k[1],k[3],k[0],k[2]]:[k[0],k[2],k[1],k[3]];const a=Math.min(q.c,q.c+q.dir*24),e=Math.max(q.c,q.c+q.dir*24);return r[0]<e-.5&&r[1]>a+.5}).map(k=>q.ax==='y'?[k[0],k[2]]:[k[1],k[3]]);return sub(q.u0,q.u1,cut).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]))[0]};
  const L=W.map(q=>({q,r:run(q)})).filter(o=>o.r&&o.r[1]-o.r[0]>=30).map(o=>({...o,len:o.r[1]-o.r[0],win:o.q.holes.some(k=>k[1]>R.z+20&&k[0]<o.r[1]&&k[2]>o.r[0])})).sort((a,b)=>(b.win*40+b.len)-(a.win*40+a.len));
  if(L.length){const A=L[0];let[a0,a1]=A.r;const N2=L.slice(1).find(o=>{if(o.q.ax===A.q.ax)return false;const corner=[o.r[0],o.r[1]].some(v=>Math.abs(v-A.q.c)<1);const reach=Math.abs(o.q.c-a0)<1||Math.abs(o.q.c-a1)<1;return corner&&reach});
   const deep=Math.min(...(A.q.ax==='y'?[B[3]-B[1]]:[B[2]-B[0]]));const winU=A.q.holes.filter(k=>k[1]>R.z+20&&k[0]<a1&&k[2]>a0).map(k=>(k[0]+k[2])/2)[0];
   const fr0=28,place=(q,p0,p1,o={})=>{const w=p1-p0,flip=q.face==='down'||q.face==='right'?0:1;const loc=u=>u===null||u===undefined?undefined:(xdir(q.face)[q.ax==='y'?0:1]>0?u-p0:p1-u);const s=loc(o.sink),h=loc(o.hob);add('counter',mid(q,(p0+p1)/2,24),q.face,w,24,{...(s!==undefined?{sink:Math.max(13,Math.min(w-13,s))}:{}),...(h!==undefined?{hob:Math.max(16,Math.min(w-16,h))}:{})});
     for(const[x0,x1]of sub(p0,p1,q.holes.filter(k=>k[1]>R.z+20).map(k=>[k[0]-2,k[2]+2])))if(x1-x0>=18){let X0=x0,X1=x1;if(o.hob>X0+13&&o.hob<X1-13&&o.hob!==undefined){out.push({it:'chimney',c:mid(q,o.hob,18),face:q.face,w:24,d:18});for(const[u,v]of sub(X0,X1,[[o.hob-12.5,o.hob+12.5]]))if(v-u>=14)out.push({it:'uppers',c:mid(q,(u+v)/2,12.5),face:q.face,w:v-u,d:12.5})}else out.push({it:'uppers',c:mid(q,(X0+X1)/2,12.5),face:q.face,w:X1-X0,d:12.5})}
     (R.splash??=[]).push([q.ax,q.c+q.dir*.4,q.dir,p0,p1,q.holes])};
   // room for the fridge at one end of the long run if nothing else is free
   let sinkU=winU??(a0+a1)/2,hobU;const second=N2&&deep>=66;let f=null;
   if(second){const lowEnd=Math.abs(N2.r[0]-A.q.c)<1,b0=lowEnd?N2.r[0]+24:N2.r[0],b1=lowEnd?N2.r[1]:N2.r[1]-24;hobU=b1-b0>=34?undefined:sinkU>(a0+a1)/2?a0+22:a1-22;place(A.q,a0,a1,{sink:sinkU,hob:hobU});if(b1-b0>=24){const cut=Math.min(b1-b0,96),q0=lowEnd?b0:b1-cut,q1=lowEnd?b0+cut:b1;place(N2.q,q0,q1,b1-b0>=34?{hob:(q0+q1)/2}:{})}}
   else{f=a1-a0>112;const farHi=sinkU<(a0+a1)/2;if(f){farHi?a1-=30:a0+=30}hobU=farHi?a1-24:a0+24;if(Math.abs(hobU-sinkU)<28)sinkU=farHi?Math.max(a0+14,hobU-34):Math.min(a1-14,hobU+34);place(A.q,a0,a1,{sink:sinkU,hob:a1-a0>62?hobU:undefined})}
   const fr=fit(28,28,66,(q,u,c)=>-Math.min(u-q.u0,q.u1-u)*.8-Math.hypot(c[0]-(B[0]+B[2])/2,c[1]-(B[1]+B[3])/2)*.05,{clear:20});if(fr)add('fridge',fr.c,fr.q.face,28,28)}}
 else if(T==='bath'||T==='toilet'){const far=c=>dDoor(c);const wc=fit(16,26,40,(q,u,c)=>far(c)*.6-Math.abs(u-(q.u0+q.u1)/2)*.1+((q.u1-q.u0)<=Math.min(B[2]-B[0],B[3]-B[1])+1?14:0),{clear:18});if(wc)add('wc',wc.c,wc.q.face,15,26);
  const ba=fit(20,17,72,(q,u,c)=>-far(c)*.5-Math.min(u-q.u0,q.u1-u)*.1,{clear:18});if(ba)add('basin',ba.c,ba.q.face,20,17);
  if(T==='bath'){const sh=fit(12,12,90,(q,u,c)=>far(c)*.8+(wc?Math.hypot(c[0]-wc.c[0],c[1]-wc.c[1])*.4:0),{clear:24});if(sh)add('shower',sh.c,sh.q.face,12,12)}}
 else if(T==='puja'){for(const w of[59,48,40,32]){const a=fit(w,18,60,(q,u,c)=>dDoor(c)-Math.abs(u-(q.u0+q.u1)/2)*2,{clear:14});if(a){add('altar',a.c,a.q.face,w,18);break}}}
 else if(T==='utility'){const a=fit(24,24,36,(q,u,c)=>dDoor(c)*.3-Math.min(u-q.u0,q.u1-u),{clear:16});if(a)add('washer',a.c,a.q.face,24,24)}
 else if(T==='store'){for(const w of[60,48,36,24]){const a=fit(w,12,84,(q,u,c)=>dDoor(c)*.3,{clear:16});if(a){add('shelves',a.c,a.q.face,w,12);break}}}
 else if(T==='dress'){for(const w of[84,72,60,48,36]){const a=fit(w,w>50?18:16,96,()=>0,{clear:22,hard:1});if(a){add('wardrobe',a.c,a.q.face,w,w>50?18:16);break}}const s=fit(36,12,84,()=>0,{clear:18});if(s)add('shelves',s.c,s.q.face,36,12)}
 else if(T==='study'){const a=fit(48,24,30,(q,u,c)=>(winAt(q,u,48)?30:0)+dDoor(c)*.1,{clear:28});if(a){add('desk',a.c,a.q.face,48,24);const c=mid(a.q,a.u-4,24*2+14);add('deskchair',c,OPP[a.q.face],18,18,{flat:1})}const s=fit(48,12,84,(q,u,c)=>dDoor(c)*.1,{clear:22});if(s)add('shelves',s.c,s.q.face,48,12)}
 else if(T==='passage'&&area>30){const p=fit(18,18,60,(q,u,c)=>dDoor(c)*.2-Math.min(u-q.u0,q.u1-u)*2,{clear:24,hard:1});if(p)add('plant',p.c,p.q.face,18,18)}
 return out}
// tiles behind the kitchen counter
export function splashes(ctx){for(const k in ROOMS){const R=ROOMS[k];if(D.furniture?.some(r=>r.room===k&&r.it==='counter'))R.splash=D.furniture.filter(r=>r.room===k&&r.it==='counter').map(r=>{const v=r.face==='up'||r.face==='down',c=v?r.c[1]+(r.face==='up'?-12:12):r.c[0]+(r.face==='right'?-12:12),dir=r.face==='up'||r.face==='right'?1:-1,u=v?r.c[0]:r.c[1];const w=WALLS.find(q=>q[0]===k&&q[2]===(v?'y':'x')&&Math.abs(q[3]-c)<2);return[v?'y':'x',c+dir*.4,dir,u-r.w/2,u+r.w/2,w?w[7]:[]]});
  for(const[ax,c,dir,u0,u1,h]of R.splash||[])ctx.reg(k+'.splash',new THREE.Mesh(face(ax,c,dir,[[u0,R.z+33.3,u1,R.z+57]],h)),ctx.g.shell)}}
