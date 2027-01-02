// Reads house.json and works out walls, openings, slabs, stairs and names. Inches; the main road is at the bottom of the plan (small y).
import {Region,sub} from './region.js';
export const D=await (await fetch(globalThis.HOUSE_JSON||'house.json')).json();
export const ft=v=>{const s=v<0?'-':'';v=Math.round(Math.abs(v)*2)/2;const f=Math.floor(v/12),i=v-f*12;return`${s}${f}'-${Math.floor(i)}${i%1?'½':''}"`};
export const FLOORS=D.floors,N=FLOORS.length;
{let z=D.plinth??18;for(const f of FLOORS){f.z=f.z??z;f.h=f.h??120;f.slab=f.slab??6;f.ceil=f.z+f.h;z=f.ceil+f.slab;f.open=f.open||[];f.openings=f.openings||[]}}
export const TOP=FLOORS[N-1].ceil+FLOORS[N-1].slab;
export const zOf=i=>i<N?FLOORS[i].z:TOP;
const SIDE=['up','right','down','left'],COMP=['North','East','South','West'];
export const compass=s=>COMP[(SIDE.indexOf(s)-SIDE.indexOf(D.north||'up')+4)%4];
export const sideOf=(ax,dir)=>ax==='y'?(dir>0?'up':'down'):(dir>0?'right':'left');
export const built=FLOORS.map(f=>new Region(f.built));
const roofed=FLOORS.map(f=>f.open.filter(o=>o.roof));   // porches with a slab on top
// stairs run from one floor to the next; the slab above them is open
export const stairs=(D.stairs||[]).map(s=>({...s,floor:s.floor||0}));
// the hole above a stair: its own rectangle, or `void` (one rectangle or several)
export const holeOf=s=>s.void?(Array.isArray(s.void[0])?s.void:[s.void]):[s.r];
const wells=i=>stairs.filter(s=>s.floor===i-1).flatMap(holeOf);
// slab i carries floor i. slab N is the top roof.
export const slab=Array.from({length:N+1},(_,i)=>i===0?null:new Region([...FLOORS[i-1].built,...roofed[i-1].flatMap(o=>o.r),...(i<N?[...FLOORS[i].built,...FLOORS[i].open.flatMap(o=>o.r)]:[]),...((i<N?FLOORS[i].slabExtra:0)||[])],wells(i)));
// the same without the stair holes: its outline is what shows outside
export const rim=Array.from({length:N+1},(_,i)=>i===0?null:new Region([...slab[i].rects(),...wells(i)]));
// open air floor: terraces and balconies
export const deck=Array.from({length:N+1},(_,i)=>i===0?null:new Region(slab[i].rects(),[...(i<N?FLOORS[i].built:[]),...wells(i)]));
// ---------- rooms
const DEF={living:['ivory','paint'],hall:['ivory','paint'],dining:['ivory','paint'],passage:['ivory','paint'],kitchen:['greyg','paint'],utility:['matt','paint'],store:['matt','paint'],puja:['white','paint','#fbf0d8'],bed:['oak','paint'],study:['oak','paint'],dress:['oak','paint'],bath:['matt','tile','#dfe8ea'],toilet:['matt','tile','#dfe8ea'],stair:['greyg','paint'],lift:['blackg','paint']};
export const ROOMS={};
FLOORS.forEach((f,i)=>{for(const r of f.rooms){const d=DEF[r.t]||DEF.hall,b=r.r.reduce((a,q)=>(q[2]-q[0])*(q[3]-q[1])>(a[2]-a[0])*(a[3]-a[1])?q:a);ROOMS[r.id]={id:r.id,n:r.n,t:r.t,level:i,s:r.s||`${ft(b[2]-b[0])} × ${ft(b[3]-b[1])}`,ce:r.r,fl:[...r.r],z:r.z??f.z,ceil:f.ceil,f:r.f||d[0],wf:r.wf||d[1],w:r.w||d[2]||'#f3ede0',look:r.look,at:r.at,reg:new Region(r.r)}}});
export const roomsOn=i=>Object.values(ROOMS).filter(r=>r.level===i);
// ---------- wall faces, seen from inside each room
export const WALLS=[],SIDES={floor:'Floor',ceiling:'Ceiling',splash:'Kitchen backsplash',shaft:'Stair opening'};
for(const k in ROOMS){const R=ROOMS[k],oth=roomsOn(R.level).filter(o=>o!==R),segs=[];
 for(const e of R.reg.edges()){const cuts=[];for(const o of oth)for(const q of o.ce){const c=e.ax==='x'?(e.dir>0?q[0]:q[2]):(e.dir>0?q[1]:q[3]);if(Math.abs(c-e.c)<1)cuts.push(e.ax==='x'?[q[1],q[3]]:[q[0],q[2]])}for(const[a,b]of sub(e.u0,e.u1,cuts))segs.push({...e,u0:a,u1:b})}
 const by={};for(const s of segs.sort((a,b)=>(b.u1-b.u0)-(a.u1-a.u0))){const n=compass(sideOf(s.ax,s.dir)).toLowerCase(),L=by[n]??=[];let i=L.findIndex(c=>Math.abs(c-s.c)<1&&true);if(i<0)i=L.push(s.c)-1;const key=n+(i?i+1:'');SIDES[key]=n[0].toUpperCase()+n.slice(1)+' wall'+(i?' '+(i+1):'');WALLS.push([k,key,s.ax,s.c,-s.dir,s.u0,s.u1,[],R.z,R.level])}}
// ---------- outside faces, floor by floor
export const OUT=[];
FLOORS.forEach((f,i)=>{for(const e of built[i].edges()){const cuts=[];
  const z0=i?f.z:0,m=(e.u0+e.u1)/2;OUT.push({level:i,...e,z0,z1:f.ceil,holes:[],side:sideOf(e.ax,e.dir)})}});
// split where a porch or balcony roof starts, so that sheltered walls can take their own colour
{const L=[];for(const o of OUT){const S=slab[o.level+1],pts=new Set([o.u0,o.u1]);for(const v of o.ax==='x'?S.ys:S.xs)if(v>o.u0+1&&v<o.u1-1)pts.add(v);const P=[...pts].sort((a,b)=>a-b);let cur=null;for(let i=0;i+1<P.length;i++){const m=(P[i]+P[i+1])/2,p=o.c+o.dir*14,sh=o.ax==='x'?S.has(p,m):S.has(m,p);if(cur&&cur.shade===sh)cur.u1=P[i+1];else L.push(cur={...o,u0:P[i],u1:P[i+1],holes:[],shade:sh})}}OUT.length=0;OUT.push(...L);
 for(const o of OUT)o.role=o.level===N-1&&N>1&&built[o.level].area<built[0].area*.45?'tower':o.shade?'second':'main'}
// ---------- openings. wall 'x' is a wall lying on x=at; from..to runs along it
const KIND={main:{h:84,g:'maindoor'},door:{h:84,g:'doors'},bath:{h:84,g:'bathdoor'},puja:{h:84,g:'maindoor',two:1},arch:{h:84},french:{h:84,glass:1},window:{sill:48,h:84,win:1},vent:{sill:60,h:84,win:1},grille:{sill:42,h:96,win:1},shutter:{h:90,g:'maindoor'}};
export const OPEN=[];
// a doorway starts at the lower of the two floors it joins
const baseZ=(o,f,i)=>{const m=(o.from+o.to)/2,L=roomsOn(i).filter(r=>r.z!==f.z&&[-10,10].some(d=>o.wall==='x'?r.reg.has(o.at+d,m):r.reg.has(m,o.at+d))).map(r=>r.z);return L.length?Math.min(...L):f.z};
FLOORS.forEach((f,i)=>{for(const o of f.openings){const K=KIND[o.k];if(!K)throw Error('Unknown opening '+o.k);const mid=(o.from+o.to)/2,q={...K,...o,level:i,ax:o.wall,c:o.at,u0:o.from,u1:o.to,z0:(o.sill??K.sill)===undefined?baseZ(o,f,i):f.z+(o.sill??K.sill),z1:f.z+(o.head??K.h)};
  let a=null,b=null;const see=(c,room,face)=>{const d=c-q.c;if(d<=.01&&d>-16&&(!a||c>a.c))a={c,room,face};if(d>=-.01&&d<16&&(!b||c<b.c))b={c,room,face}};
  for(const w of WALLS)if(w[2]===q.ax&&w[9]===i&&w[5]<mid&&w[6]>mid&&(w[4]>0?w[3]>=q.c-.01:w[3]<=q.c+.01))see(w[3],w[0],w);
  for(const w of OUT)if(w.level===i&&w.ax===q.ax&&w.u0<mid&&w.u1>mid&&(w.dir>0?w.c>=q.c-.01:w.c<=q.c+.01))see(w.c,null,w);
  if(!a||!b){(globalThis.PLAN_ERRORS??=[]).push(`${f.id}: ${o.k} at ${o.wall}=${o.at}, ${o.from}..${o.to} is not in a wall`);continue}
  q.lo=a;q.hi=b;const H=[q.u0,q.z0,q.u1,q.z1];for(const s of[a,b])for(const w of WALLS)if(w[2]===q.ax&&w[9]===i&&Math.abs(w[3]-s.c)<.02&&w[5]<q.u1&&w[6]>q.u0&&w[4]===(s===a?-1:1))w[7].push(H);
  for(const s of[a,b])for(const w of OUT)if(w.level===i&&w.ax===q.ax&&Math.abs(w.c-s.c)<.02&&w.u0<q.u1&&w.u1>q.u0)w.holes.push(H);
  q.out=!a.room||!b.room;q.outDir=!b.room?1:-1;q.rooms=[a.room,b.room].filter(Boolean);
  // the floor runs on through a doorway
  if(!q.win){q.path=q.ax==='x'?[a.c,q.u0,b.c,q.u1]:[q.u0,a.c,q.u1,b.c];const r=ROOMS[a.room||b.room];if(r&&b.c-a.c>.1)r.fl.push(q.path)}
  OPEN.push(q)}});
// ---------- stairs as flights with a height at every point
export const flights=[];
for(const s of stairs){const z0=s.z0??zOf(s.floor),z1=zOf(s.floor+1),H=z1-z0,[x0,y0,x1,y1]=s.r,along=s.start==='down'||s.start==='up'?'y':'x',L=along==='y'?y1-y0:x1-x0,W=along==='y'?x1-x0:y1-y0,n=s.n||Math.round(H/6.8),r=H/n;
 // local frame: t runs away from the first step, w to the right of someone going up
 const P=(t,w)=>{const p={down:[x0+w,y0+t],up:[x1-w,y1-t],left:[x0+t,y1-w],right:[x1-t,y0+w]}[s.start];return p},R=(t0,w0,t1,w1)=>{const a=P(t0,w0),b=P(t1,w1);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
 const inv=(x,y)=>({down:[y-y0,x-x0],up:[y1-y,x1-x],left:[x-x0,y1-y],right:[x1-x,y-y0]})[s.start];
 const F={s,z0,z1,n,rise:r,P,R,inv,steps:[],lands:[],rails:[]};
 if((s.type||'dog')==='straight'){const g=L/n;for(let i=0;i<n;i++)F.steps.push([i*g,0,(i+1)*g,W,z0+r*(i+1)]);F.h=(t,w)=>z0+H*Math.min(1,Math.max(0,(t+g*.5)/L));F.rails=[[[0,W],[L,W],z0+r,z1]]}
 else{const gap=s.gap??3,fw=(W-gap)/2,n1=s.n1||Math.ceil((n-1)/2),n2=n-1-n1,right=(s.turn||'right')==='right',A=right?[0,fw]:[W-fw,W],B=right?[W-fw,W]:[0,fw],land=Math.max(30,s.landing||fw),g=(L-land)/Math.max(n1,n2),zl=z0+r*(n1+1);
  for(let i=0;i<n1;i++)F.steps.push([L-land-(n1-i)*g,A[0],L-land-(n1-i-1)*g,A[1],z0+r*(i+1)]);F.lands.push([L-land,0,L,W,zl]);for(let i=0;i<n2;i++)F.steps.push([L-land-(i+1)*g,B[0],L-land-i*g,B[1],zl+r*(i+1)]);
  const e=L-land-n2*g;if(e>1&&!s.short)F.lands.push([0,B[0],e,B[1],z1]);F.mid=[A,B];
  F.h=(t,w)=>{if(t>=L-land)return zl;const inA=w>=A[0]&&w<=A[1],inB=w>=B[0]&&w<=B[1];if(inA){const q=t-(L-land-n1*g);return q<0?z0:Math.min(zl,z0+r*(q/g+.6))}if(inB){const q=L-land-t;if(s.short&&q>n2*g+.5)return null;return Math.min(z1,zl+r*(q/g+.4))}return null};
  const ia=right?A[1]:A[0],ib=right?B[0]:B[1];F.rails=[[[L-land-n1*g,ia],[L-land,ia],z0+r,zl],[[L-land,ib],[L-land-n2*g,ib],zl+r*.5,z1]]}
 flights.push(F)}
// ---------- places outside at ground level
export const GROUND=D.ground||[];   // {r, z} raised floors; {r, z, up:'up', n} steps rising towards that side
export const PLOT=D.plot,roads=D.roads||[{side:'down',name:'Road'}],roadAt=s=>roads.find(r=>r.side===s);
export const BOX=(()=>{const B=new Region([...slab.slice(1).flatMap(s=>s.rects()),...FLOORS[0].built]).box();return B})();
export const PB=(()=>{const X=PLOT.map(p=>p[0]),Y=PLOT.map(p=>p[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]})();
export const FACT={plot:D.plotText||`${ft(PB[2]-PB[0])} × ${ft(PB[3]-PB[1])} plot`,place:D.place||''};
export const inPoly=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
