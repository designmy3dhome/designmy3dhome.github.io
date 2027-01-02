// Builds the 3D house from the plan. Inches: x to the right of the plan, y away from the main road, z up.
import * as THREE from 'three';
import {Batch,box,soft,cyl,prism,face} from './geo.js';
import {finish,look} from './finishes.js';
import {lit,finer} from './light.js';
import {MODELS,PROPS} from './props.js';
import {street,shrubs,car as carBody} from './street.js';
import {Region,sub} from './region.js';
import * as PLAN from './plan.js';
import {furnish,splashes} from './furnish.js';
export * from './plan.js';
const {D,ROOMS,WALLS,OUT,OPEN,FLOORS,N,zOf,built,slab,deck,flights,GROUND,PLOT,PB,BOX,TOP}=PLAN;
const M=(color,roughness=.6,metalness=0,o={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...o});
// changeable colours: name, default
export const GROUPS={sofa:['Sofa','#cfc6b6'],bed:['Bed covers','#7f97a6'],curtain:['Curtains','#b9a58a'],rug:['Rug','#7f9c93'],wood:['Wood furniture','#7b5233'],wardrobe:['Wardrobe shutters','#efe6d6'],kitchen:['Kitchen shutters','#6f7f78'],counter:['Kitchen counter','#33363a'],maindoor:['Main and puja doors','#54351f'],doors:['Room doors','#7f5838'],bathdoor:['Bath doors','#e9e6df'],window:['Window frames','#2b2e31'],car:['Car','#8f9aa3']};
for(const k in D.colours||{})if(GROUPS[k])GROUPS[k][1]=D.colours[k];
export const group={};
for(const k in GROUPS){const wood=['wood','maindoor','doors'].includes(k),cloth=['sofa','bed','curtain','rug'].includes(k);
 const m=group[k]=k==='car'?new THREE.MeshPhysicalMaterial({color:GROUPS[k][1],roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.04}):M(GROUPS[k][1],k==='counter'?.16:cloth?.95:.42);if(wood)look(m,'grain',k==='wood'?1:.85);else if(cloth)look(m,k==='rug'?'wool':'cloth');if(k==='curtain')m.side=THREE.DoubleSide;if(k!=='car')lit(m);m.userData={group:k}}
export const glass=M('#cfe3ea',.05,0,{transparent:true,opacity:.12,depthWrite:false,envMapIntensity:1.1});
export const glow=M('#fff',1,0,{emissive:'#ffe2b0',emissiveIntensity:1});
export const led=M('#fff',1,0,{emissive:'#ffd9a0',emissiveIntensity:1.6});led.userData={role:'led'};
export const trimW=lit(M('#f7f4ee',.6)),steel=lit(M('#c4c8cc',.28,.9)),dark=lit(M('#2d2f33',.5,.3)),skirt=lit(M('#efeae0',.45)),gold=lit(M('#c79a45',.3,.85));
const fixed={};export const fx=(c,r=.55,m=0)=>fixed[c+r+m]??=lit(M(c,r,m));
const lampShade=M('#f3e3c4',.95,0,{emissive:'#ffcf8e',emissiveIntensity:.5});lampShade.userData={shade:1};
const copy=(k,c)=>look(M(c),k);
let PM;export const props=()=>PM??={wood:group.wood,quilt:group.bed,sofa:group.sofa,rug:group.rug,wardrobe:group.wardrobe,kitchen:group.kitchen,counter:group.counter,gold,glow,white:lit(M('#fdfdfb',.2)),caseW:lit(M('#d8c3a0',.6)),mirror:lit(M('#cddbe0',.06,.3)),accent:lit(look(M('#b5714f'),'velvet')),mount:lit(M('#f7f4ec',.9)),border:lit(look(M('#d9d2c0'),'wool')),quilt2:lit(look(M('#c9bba6'),'velvet')),head:lit(look(M('#b7a48c'),'velvet')),linen:lit(look(M('#f5f2ea'),'cloth')),pillow:lit(look(M('#d9cdb9'),'cloth')),metal:lit(M('#8d6f43',.32,.9)),brass:lit(M('#c9963f',.24,.9)),chrome:lit(M('#e3e6e8',.1,1)),steel:lit(M('#aeb3b7',.34,.75)),black:lit(M('#17181a',.35,.2)),dglass:lit(M('#20262a',.05,.2)),cer:lit(M('#fbfbf8',.09)),stone:lit(M('#2f3236',.16)),screen:lit(M('#07080a',.07,.1)),flute:lit(copy('panel','#8a6244')),shade:lampShade};
export const baked=[];   // everything that carries saved light, in a fixed order
const keepLight=(parent,B,max=20)=>{const n=parent.children.length;B.flush(parent);for(const o of parent.children.slice(n))if(o.material.customProgramCacheKey?.()==='lit-point'){o.geometry=finer(o.geometry,max);baked.push(o)}};
const own={};export const tinted=[];
// one copy of a ready-made model; indoors it carries saved light
function model(parent,name,x,y,z,a=0,s=1,o={}){for(const{g,m}of MODELS[name]){const key=name+m.name+(o.out?'o':'');let mt=own[key];if(!mt){mt=own[key]=m.clone();mt.side=m.side;if(name==='chair.dining')mt.color.setRGB(4.2,3.7,3.2);if(name==='table.side-tall')mt.color.setRGB(2,1.8,1.6);if(/glass/.test(m.name)){mt.transparent=true;mt.opacity=.12;mt.depthWrite=false;mt.roughness=.05}if(/globe/.test(m.name)){mt.emissive=new THREE.Color('#ffe0ad');mt.emissiveIntensity=1.2;mt.userData={shade:1}}if(!o.out)lit(mt)}
  const q=new THREE.Mesh(g.clone().rotateZ(a).scale(s,s,s).translate(x,y,z),mt);q.castShadow=!mt.transparent;q.receiveShadow=true;Object.assign(q.userData,mt.userData);q.userData.it=IT;parent.add(q);if(!o.out&&!mt.transparent)baked.push(q)}}
export const seg=(b,mat,ax,c0,c1,u0,z0,u1,z1)=>b.add(mat,ax==='x'?box(c0,u0,z0,c1,u1,z1):box(u0,c0,z0,u1,c1,z1));
export const poly=(pts,z0,z1,holes=[])=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));for(const h of holes)s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(...p))));return new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false}).translate(0,0,z0)};
export const doors=[],fans=[],gates=[],lamps=[],portals=[];
export const surf=new Map();   // 'bed1.east' -> meshes
export const outer={main:[],second:[],tower:[]};   // outside faces that an elevation paints
export const fanMat=M('#f7ead2',.5,0,{emissive:'#ffe2b8',emissiveIntensity:0});
export const compoundMat=look(M('#e6dfd2',.9),'plaster');
export const deckMat=finish('conc','#d9d4ca',false);
// ---------- pieces that can be moved: each point remembers its piece while the furniture is merged
let IT=0;const NAMES=[''];const as=n=>{if(!n){IT=0;return}IT=NAMES.indexOf(n);if(IT<0)IT=NAMES.push(n)-1};
export const blocks=[];
export let G=null;
export function build(root){
 const g=G={};for(const k of['shell','roof','ceilings','furniture','caps','site','ceilingExtra','fansG']){g[k]=new THREE.Group();g[k].name=k;root.add(g[k])}
 const reg=(key,mesh,parent)=>{mesh.userData.key=key;mesh.receiveShadow=mesh.castShadow=true;if(!surf.has(key))surf.set(key,[]);surf.get(key).push(mesh);parent.add(mesh)};
 const sk=new Batch(),b=new Batch(),gl=new Batch();
 for(const[k,s,ax,c,dir,u0,u1,h,z]of WALLS){const R=ROOMS[k];reg(k+'.'+s,new THREE.Mesh(face(ax,c,dir,[[u0,z,u1,R.ceil]],h)),g.shell);
  if(R.t==='stair')continue;let u=u0;for(const q of[...h.filter(q=>q[1]<=z+.1).sort((a,b)=>a[0]-b[0]),[u1,0,u1]]){if(q[0]-u>1)seg(sk,skirt,ax,Math.min(c,c+dir*.5),Math.max(c,c+dir*.5),u,z,q[0],z+4);u=Math.max(u,q[2])}}
 const well=i=>flights.filter(f=>f.s.floor===i-1).flatMap(f=>PLAN.holeOf(f.s));
 for(const k in ROOMS){const r=ROOMS[k],F=new Region(r.fl,well(r.level)).rects(),C=new Region(r.ce,well(r.level+1)).rects();if(F.length)reg(k+'.floor',new THREE.Mesh(face('z',r.z,1,F)),g.shell);if(C.length)reg(k+'.ceiling',new THREE.Mesh(face('z',r.ceil,-1,C)),g.ceilings)}
 // outside walls
 const outMesh=(role,geo,cast=true)=>{const m=new THREE.Mesh(geo);m.userData.role=role;m.castShadow=cast;m.receiveShadow=true;outer[role].push(m);g.shell.add(m);return m};
 for(const o of OUT)outMesh(o.role,face(o.ax,o.c,o.dir,[[o.u0,o.z0,o.u1,o.z1]],o.holes));
 // slabs: the edge takes the wall colour, the top is a terrace or balcony floor
 for(let i=1;i<=N;i++){const z1=zOf(i),z0=FLOORS[i-1].ceil,S=slab[i];for(const e of PLAN.rim[i].edges())outMesh(i===N&&N>1?'tower':'main',face(e.ax,e.c,e.dir,[[e.u0,z0,e.u1,z1]]));
  const under=new Region(S.rects(),FLOORS[i-1].built).rects();if(under.length)outMesh('second',face('z',z0,-1,under)).userData.soffit=i;
  const dk=deck[i].rects();if(dk.length){const m=new THREE.Mesh(face('z',z1+.05,1,dk),i<N&&deck[i].area<9000?finish('matt','#e6dfd2',false):deckMat);m.castShadow=m.receiveShadow=true;g.shell.add(m)}
  // a dark core keeps light from leaking between floors
  const inn=new Region(S.rects().map(r=>r)).rects();const core=new Batch();for(const r of inn)core.add(coreM,box(r[0]+1,r[1]+1,z0+.4,r[2]-1,r[3]-1,z1-.3));core.flush(g.shell);
  const W=well(i);if(W.length)for(const e of new Region(W).edges()){const geo=face(e.ax,e.c,-e.dir,[[e.u0,z0,e.u1,z1]]),R=PLAN.roomsOn(i-1).find(r=>r.t==='stair'&&W.some(q=>r.reg.has((q[0]+q[2])/2,(q[1]+q[3])/2)));if(R)reg(R.id+'.shaft',new THREE.Mesh(geo),g.shell);else g.shell.add(new THREE.Mesh(geo,finish('paint','#f3ede0',false)))}}
 // ---------- openings
 const fr=group.window;
 for(const o of OPEN){const{ax,c,u0,u1,z0,z1}=o,lo=o.lo.c,hi=o.hi.c;
  {const t=.4,q=(...a)=>seg(b,trimW,ax,lo-.05,hi+.05,...a);q(u0,z0,u0+t,z1);q(u1-t,z0,u1,z1);q(u0,z1-t,u1,z1);if(o.win)seg(b,trimW,ax,lo-1,hi+1,u0-1,z0-.6,u1+1,z0+.4)}
  const od=o.out?o.outDir:1,face_=od>0?hi:lo,cw=face_-od*3;   // the frame sits near the outside
  if(o.win||o.k==='french'){const q=(...a)=>seg(b,fr,ax,cw-1.2,cw+1.2,...a),n=o.n||(u1-u0>100?6:u1-u0>66?4:u1-u0>40?3:u1-u0>26?2:1);
   if(o.k==='grille'){for(let u=u0+2;u<u1;u+=4.9)seg(b,fr,ax,cw-.5,cw+.5,u-.4,z0,u+.4,z1);q(u0,z0,u1,z0+2);q(u0,z1-2,u1,z1)}
   else{q(u0,z0,u0+1.8,z1);q(u1-1.8,z0,u1,z1);q(u0,z0,u1,z0+1.8);q(u0,z1-1.8,u1,z1);for(let i=1;i<n;i++){const u=u0+(u1-u0)*i/n;q(u-1,z0,u+1,z1)}
    if(o.k==='french'){seg(gl,glass,ax,cw-.15,cw+.15,u0+1,z0+1,(u0+u1)/2,z1-1)}else seg(gl,glass,ax,cw-.15,cw+.15,u0+1,z0+1,u1-1,z1-1);
    if(o.k==='window'&&o.grill!==false&&(D.grills??true))for(let z=z0+5;z<z1-3;z+=5)seg(b,dark,ax,cw-od*1.9,cw-od*1.5,u0+1,z,u1-1,z+.4)}
   const inn=od>0?o.lo:o.hi,R=ROOMS[inn.room];if(o.out)portals.push({ax,c:inn.c+(od>0?-1:1)*6,d:-od,u0,u1,z0,z1,k:o.k});
   // curtains
   if(R&&/bed|living|hall|dining|study/.test(R.t)&&u1-u0>=28&&o.k!=='vent'&&o.curtain!==false){const d=od>0?-1:1,ci=inn.c+d*3,w=inn.face,A=Math.max(w?w[5]:u0-9,u0-9)+.5,E=Math.min(w?w[6]:u1+9,u1+9)-.5,b0=o.k==='french'?z0+1:z0-6,L=z1+6-b0;
    for(const[a,e]of[[A,u0+(u1-u0)*.2],[u1-(u1-u0)*.2,E]]){const cg=new THREE.PlaneGeometry(e-a,L,48,1),p=cg.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+(a+e)/2,z=p.getY(i)+b0+L/2,k=Math.sin(u*1.5)*1.2;ax==='x'?p.setXYZ(i,ci+k,u,z):p.setXYZ(i,u,ci+k,z)}cg.computeVertexNormals();b.add(group.curtain,cg)}
    const rod=new THREE.CylinderGeometry(.6,.6,E-A,10);b.add(gold,ax==='x'?rod.translate(ci,(A+E)/2,z1+6.5):rod.rotateZ(Math.PI/2).translate((A+E)/2,ci,z1+6.5))}}
  else if(o.k!=='arch'||o.frame){const q=(...a)=>seg(b,group.maindoor,ax,lo-.4,hi+.4,...a);q(u0,z0,u0+2,z1);q(u1-2,z0,u1,z1);q(u0,z1-2,u1,z1)}
  if(o.g&&o.k!=='shutter')leaf(o)
  if(o.k==='shutter'){const s=new Batch();for(let z=z0;z<z1-8;z+=3.2)seg(s,steel,ax,cw-.6,cw+.6,u0,z,u1,z+2.8);seg(s,steel,ax,cw-4,cw+4,u0-2,z1-9,u1+2,z1);keepLight(g.shell,s)}}
 function leaf(o){const{ax,u0,u1,z0,z1,g:kind}=o,wide=u1-u0-4.25,two=o.two||wide>46,inR=o.into?null:(()=>{const a=ROOMS[o.lo.room],e=ROOMS[o.hi.room];if(!a)return 1;if(!e)return -1;if(o.k==='puja')return /puja/.test(a.t)?1:-1;const pub=r=>/living|hall|dining|passage|stair/.test(r.t);return pub(a)&&!pub(e)?1:pub(e)&&!pub(a)?-1:/puja|store|dress/.test(a.t)?1:-1})();
  const into=o.into?{up:1,right:1,down:-1,left:-1}[o.into]:inR,pos=into>0?o.hi.c:o.lo.c,W=o[into>0?'hi':'lo'].face;
  let h=o.hinge==='a'?0:o.hinge==='b'?1:W&&(Math.abs((W[6]??W.u1)-u1)<Math.abs((W[5]??W.u0)-u0))?1:0;
  const one=(h,w)=>{const u=h?u1-2.1:u0+2.1,a=ax==='y'?(h?180:0):(h?270:90),sw=88*(ax==='y'?into:-into)*(h?-1:1),O=new THREE.Group();O.position.set(ax==='y'?u:pos,ax==='y'?pos:u,z0);const s=sw<0?1:-1,B=new Batch(),m=group[kind],H=z1-z0-2.5;
   const y0=s>0?0:-1.5,y1=y0+1.5;B.add(m,box(0,y0,0,w,y1,H));const pan=(a,e)=>{for(const f of[y0-.35,y1-.05])B.add(m,box(4,f,a,w-4,f+.4,a+1.3),box(4,f,e-1.3,w-4,f+.4,e),box(4,f,a,5.3,f+.4,e),box(w-5.3,f,a,w-4,f+.4,e))};
   if(kind!=='bathdoor'){pan(5,33);pan(43,H-4);if(kind==='maindoor')pan(35,41)}
   B.add(gold,box(w-4,y0-2,36,w-2.6,y0,37.4),box(w-7.5,y0-2.4,36,w-2.6,y0-1.5,37.4),box(w-4,y1,36,w-2.6,y1+2,37.4),box(w-7.5,y1+1.5,36,w-2.6,y1+2.4,37.4));
   const t=a*Math.PI/180;keepLight(O,B);O.userData={a:t,sw:sw*Math.PI/180,t:0,c:[O.position.x+Math.cos(t)*w/2,O.position.y+Math.sin(t)*w/2,z0],w,level:o.level,o};O.rotation.z=t;doors.push(O);g.shell.add(O)};
  if(two){one(0,wide/2-.05);one(1,wide/2-.05)}else one(h,wide)}
 keepLight(g.shell,b);keepLight(g.shell,sk);gl.flush(g.shell);
 // ---------- stairs
 for(const F of flights){const st=new Batch(),stone=lit(finish(D.stairStone||'greyg','#e8dfd3',false)),bx=(t0,w0,t1,w1,a,e)=>{const r=F.R(t0,w0,t1,w1);return box(r[0],r[1],a,r[2],r[3],e)};
  for(const[t0,w0,t1,w1,z]of F.steps){const lowT=t0<t1;st.add(stone,bx(t0-.6,w0,t1,w1,z-F.rise-6,z))}for(const[t0,w0,t1,w1,z]of F.lands)if(z<zOf(F.s.floor+1)-1)st.add(stone,bx(t0,w0,t1,w1,z-6,z));else st.add(stone,bx(t0,w0,t1,w1,z-6,z));
  for(const[[ta,wa],[tb,wb],za,zb]of F.rails){const n=Math.max(2,Math.round(Math.abs(tb-ta)/10)),a=F.P(ta,wa),e=F.P(tb,wb),P=t=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t];for(let i=0;i<=n;i++){const p=P((i+.02)/(n+.04)),z=za+(zb-za)*i/n;st.add(steel,cyl(...p,z-4,z+33,.8,.8,8))}
   for(const h of[33,18]){const v0=new THREE.Vector3(...a,za+h),v1=new THREE.Vector3(...e,zb+h),L=v0.distanceTo(v1),q=new THREE.CylinderGeometry(h>20?.95:.4,h>20?.95:.4,L,10);q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v1.clone().sub(v0).normalize()));q.translate(...v0.add(v1).multiplyScalar(.5).toArray());st.add(steel,q)}}
  // a rail round the opening upstairs, except where the stair arrives and where a wall stands
  const i=F.s.floor+1,z=zOf(i),W=new Region(PLAN.holeOf(F.s));for(const e of W.edges()){const s=PLAN.sideOf(e.ax,e.dir);if(s===F.s.start&&!(F.s.short&&Math.abs(e.c-({down:F.s.r[1],up:F.s.r[3],left:F.s.r[0],right:F.s.r[2]})[s])<1)&&(F.s.type||'dog')!=='straight')continue;if((F.s.type||'dog')==='straight'&&s==={down:'up',up:'down',left:'right',right:'left'}[F.s.start])continue;
   const free=sub(e.u0,e.u1,WALLS.filter(w=>w[9]===i&&w[2]===e.ax&&Math.abs(w[3]-e.c)<7).map(w=>[w[5],w[6]]));for(const[u0,u1]of free){const m=(u0+u1)/2,p=e.c+e.dir*8,x=e.ax==='x'?p:m,y=e.ax==='x'?m:p;if(i<N&&!built[i].has(x,y)&&!deck[i].has(x,y))continue;if(i===N&&!deck[N].has(x,y))continue;seg(st,steel,e.ax,e.c-.8,e.c+.8,u0,z+34,u1,z+36);for(let u=u0+2;u<u1;u+=5)st.add(steel,e.ax==='x'?cyl(e.c,u,z,z+34,.8,.8,8):cyl(u,e.c,z,z+34,.8,.8,8));blocks.push(e.ax==='x'?[e.c-1,u0,e.c+1,u1,z,z+36]:[u0,e.c-1,u1,e.c+1,z,z+36])}}
  keepLight(g.shell,st)}
 // ---------- the cut through the walls that the open plan shows
 for(const[i,f]of FLOORS.entries()){const R=new Region(f.built,PLAN.roomsOn(i).flatMap(r=>r.ce)),m=new THREE.Mesh(face('z',f.ceil-3,1,R.rects()),capM);m.userData.level=i;g.caps.add(m)}
 // ---------- furniture
 const F=new Batch(),plain=F.add.bind(F),Q=props();F.add=(m,...gs)=>{plain(m,...gs);for(const q of F.m.get(m).slice(-gs.length))q.setAttribute('it',new THREE.BufferAttribute(new Float32Array(q.attributes.position.count).fill(IT),1));return F};IT=0;NAMES.length=1;
 const block=(x0,y0,x1,y1,z0,z1)=>{const q=[x0,y0,x1,y1,z0,z1];q.it=IT;blocks.push(q)};
 const ctx={as,block,reg,g,fx,steel,put:(n,x,y,z,a,s,o)=>model(g.furniture,n,x,y,z,a,s,o),
  // parts of a piece, turned by the unit vector [dx,dy] of its own x direction
  pc:(L,x,y,z,[dx,dy]=[1,0])=>{const m4=new THREE.Matrix4().set(dx,-dy,0,x,dy,dx,0,y,0,0,1,z,0,0,0,1);for(const[m,q]of L){const n=q.index?q.toNonIndexed():q;n.userData.uv=q.userData.uv;F.add(m,n.applyMatrix4(m4))}},Q,P:PROPS};
 furnish(ctx);as();splashes(ctx);
 // outside plants, basin and other loose pieces
 for(const p of D.plants||[]){ctx.put(p.big?'plant.floor-02':'plant.floor-tall',p.at[0],p.at[1],p.z||0,p.at[0],p.s||1.15,{out:1});block(p.at[0]-8,p.at[1]-8,p.at[0]+8,p.at[1]+8,p.z||0,(p.z||0)+40)}
 keepLight(g.furniture,F,15);
 // ---------- fans, false ceilings and lamps
 const ceilPaint=lit(look(M('#fdfcf9'),'paint')),fc=new THREE.Group(),fb=new Batch(),lt=new Batch();fc.name='fc';
 for(const k in ROOMS){const R=ROOMS[k],L=R.reg.rects().sort((a,b)=>(b[2]-b[0])*(b[3]-b[1])-(a[2]-a[0])*(a[3]-a[1])),r=L[0],w=r[2]-r[0],d=r[3]-r[1],C=R.ceil,sq=w*d/144;if(R.t==='lift')continue;const big=/living|hall|dining|bed|study/.test(R.t)&&w>78&&d>78;
  if(R.t==='stair'){const F=flights.some(f=>f.s.floor===R.level&&R.reg.has((f.s.r[0]+f.s.r[2])/2,(f.s.r[1]+f.s.r[3])/2));if(F){lamps.push([(r[0]+r[2])/2,(r[1]+r[3])/2,C-24,10]);continue}}
  if(big){const n=w>d*1.45||d>w*1.45?2:1,[x0,y0,x1,y1]=r,e=20;R.fc=1;
   fb.add(ceilPaint,poly([[x0+.1,y0+.1],[x1-.1,y0+.1],[x1-.1,y1-.1],[x0+.1,y1-.1]],C-7,C-4.5,[[[x0+e,y0+e],[x1-e,y0+e],[x1-e,y1-e],[x0+e,y1-e]]]));fb.add(glow,poly([[x0+e-3,y0+e-3],[x1-e+3,y0+e-3],[x1-e+3,y1-e+3],[x0+e-3,y1-e+3]],C-4,C-3,[[[x0+e-1,y0+e-1],[x1-e+1,y0+e-1],[x1-e+1,y1-e+1],[x0+e-1,y1-e+1]]]));
   const nx=Math.max(1,Math.round(w/50)),ny=Math.max(1,Math.round(d/50));for(let i=0;i<nx;i++)for(const y of[y0+10,y1-10])fb.add(glow,cyl(x0+(i+.5)*w/nx,y,C-7.3,C-7,4.5));for(let i=1;i<ny-1;i++)for(const x of[x0+10,x1-10])fb.add(glow,cyl(x,y0+(i+.5)*d/ny,C-7.3,C-7,4.5));
   for(let i=0;i<n;i++){const t=(i+.5)/n,x=w>d?x0+w*t:(x0+x1)/2,y=w>d?(y0+y1)/2:y0+d*t;lamps.push([x,y,C-20,Math.min(16,6+sq*.06/n*1.6)]);const f=new THREE.Group();f.position.set(x,y,C-16);f.userData.c=C;const B=new Batch();B.add(fanMat,cyl(0,0,-3,2,9,7),cyl(0,0,2,16,1.2));for(let j=0;j<3;j++)B.add(fanMat,box(4,-3,-.4,25,3,.1).rotateZ(j*2.094));B.flush(f);f.traverse(o=>{o.castShadow=false});fans.push(f);g.fansG.add(f)}}
  else{const n=Math.max(1,Math.round(Math.max(w,d)/90));for(let i=0;i<n;i++){const t=(i+.5)/n,x=w>d?r[0]+w*t:(r[0]+r[2])/2,y=w>d?(r[1]+r[3])/2:r[1]+d*t;lt.add(glow,cyl(x,y,C-1.2,C,9));lamps.push([x,y,C-16,Math.max(6,Math.min(16,5+sq*.11))])}}
  for(const q of L.slice(1))if((q[2]-q[0])*(q[3]-q[1])>3000){lt.add(glow,cyl((q[0]+q[2])/2,(q[1]+q[3])/2,C-1.2,C,8));lamps.push([(q[0]+q[2])/2,(q[1]+q[3])/2,C-16,7])}}
 keepLight(fc,fb,24);
 // lights under porch and balcony roofs
 for(let i=1;i<=N;i++)for(const r of new Region(slab[i].rects(),FLOORS[i-1].built).rects()){const w=r[2]-r[0],d=r[3]-r[1];if(w<40||d<40)continue;const nx=Math.max(1,Math.round(w/70)),ny=Math.max(1,Math.round(d/70));for(let a=0;a<nx;a++)for(let e=0;e<ny;e++)lt.add(glow,cyl(r[0]+(a+.5)*w/nx,r[1]+(e+.5)*d/ny,FLOORS[i-1].ceil-1,FLOORS[i-1].ceil-.1,5));poolAt.push([(r[0]+r[2])/2,(r[1]+r[3])/2,FLOORS[i-1].ceil-12,w*d])}
 lt.flush(g.ceilingExtra);g.ceilingExtra.add(fc);
 site(g.site);return g}
const coreM=M('#cfcac0',.95),capM=M('#4a4644',.9);
export const poolAt=[];
// ---------- the plot
export const gateRuns=(D.gates||[]).map(q=>({...q}));
export const carAt=D.car===false?null:(D.car||null);
function site(g){const ctx=new THREE.Group(),arn=new THREE.Group();ctx.name='context';arn.name='around';ctx.add(arn);g.add(ctx);const b=new Batch(),far=new Batch(),near=new Batch(),dk=M('#33383c',.4,.6),H=D.wall??60;
 b.add(finish(D.paving||'paver','#ffffff',false),poly(PLOT,-6,0));
 // boundary wall with gates. A gate names the plot edge it is on by a point close to it.
 for(let i=0;i<PLOT.length;i++){const a=PLOT[i],e=PLOT[(i+1)%PLOT.length],L=Math.hypot(e[0]-a[0],e[1]-a[1]),ux=(e[0]-a[0])/L,uy=(e[1]-a[1])/L,mx=(a[0]+e[0])/2-uy*3,my=(a[1]+e[1])/2+ux*3,s=PLAN.inPoly(mx,my,PLOT)?1:-1,cut=[];
  for(const q of gateRuns){const t=(q.at[0]-a[0])*ux+(q.at[1]-a[1])*uy,d=Math.abs(-(q.at[0]-a[0])*uy+(q.at[1]-a[1])*ux);if(d<9&&t>0&&t<L){cut.push([t-q.w/2,t+q.w/2]);const o=[a[0]+ux*(t-q.w/2)-uy*s*2.5,a[1]+uy*(t-q.w/2)+ux*s*2.5],G=new THREE.Group();G.position.set(...o,0);G.rotation.z=Math.atan2(uy,ux);const room=t-q.w/2>q.w?-1:L-t-q.w/2>q.w?1:-1;G.userData={w:q.w,x:o[0],y:o[1],dx:ux*room*(q.w-6),dy:uy*room*(q.w-6),cx:q.at[0],cy:q.at[1],t:0};gates.push(G);g.add(G)}}
  // the house itself closes the line where it stands on the boundary
  if(H)for(const[p,q]of sub(0,L,cut)){const X=t=>[a[0]+ux*t,a[1]+uy*t],A=X(p),E=X(q),n=[-uy*s*5,ux*s*5];for(const[u,v]of H&&Math.min(Math.abs(ux),Math.abs(uy))<.001?sub(p,q,onLine(a,ux,uy,s)):[[p,q]]){const A=X(u),E=X(v);b.add(compoundMat,poly([A,E,[E[0]+n[0],E[1]+n[1]],[A[0]+n[0],A[1]+n[1]]],0,H));caps.push([A,E,n])}}}
 // raised floors and steps
 const stone=finish(D.stepStone||'greyg',D.stepStone?'#ffffff':'#5b5956',false);
 for(const q of GROUND){if(q.up){const n=q.n||Math.max(1,Math.round((q.z||18)/6)-1),y=q.up==='up'||q.up==='down',L=y?q.r[3]-q.r[1]:q.r[2]-q.r[0],r=(q.z||18)/(n+1);for(let i=0;i<n;i++){const t=L*i/n,z=r*(i+1);b.add(stone,q.up==='up'?box(q.r[0],q.r[1]+t,0,q.r[2],q.r[3],z):q.up==='down'?box(q.r[0],q.r[1],0,q.r[2],q.r[3]-t,z):q.up==='right'?box(q.r[0]+t,q.r[1],0,q.r[2],q.r[3],z):box(q.r[0],q.r[1],0,q.r[2]-t,q.r[3],z))}q.L=L;q.nn=n;q.rr=r}else b.add(stone,box(q.r[0],q.r[1],0,q.r[2],q.r[3],q.z))}
 for(const c of D.columns||[]){const s=(c.s||9)/2,i=c.floor||0,z0=i?zOf(i):0,m=box(c.at[0]-s,c.at[1]-s,z0,c.at[0]+s,c.at[1]+s,FLOORS[i].ceil),o=new THREE.Mesh(m);const Bq=new Batch().add(compoundMat,m);Bq.flush(g);blocks.push([c.at[0]-s,c.at[1]-s,c.at[0]+s,c.at[1]+s,z0,z0+90])}
 street(ctx,arn,far,near);far.flush(ctx);near.flush(arn);shrubs(g);
 if(carAt){const A=new Batch();carBody(A,group.car);const h=new THREE.Group();A.flush(h);const a=(carAt.turn||0)*Math.PI/180;h.position.set(carAt.at[0],carAt.at[1],0);h.rotation.z=a;g.add(h);const c=Math.abs(Math.cos(a))>.7;blocks.push(c?[carAt.at[0]-31,carAt.at[1]-85,carAt.at[0]+31,carAt.at[1]+85,0,58]:[carAt.at[0]-85,carAt.at[1]-31,carAt.at[0]+85,carAt.at[1]+31,0,58])}
 b.flush(g)}
export const caps=[];
const onLine=(a,ux,uy,s)=>OUT.filter(o=>o.level===0&&(Math.abs(ux)>.5?o.ax==='y'&&Math.abs(o.c-a[1])<3:o.ax==='x'&&Math.abs(o.c-a[0])<3)).map(o=>Math.abs(ux)>.5?(ux>0?[o.u0-a[0],o.u1-a[0]]:[a[0]-o.u1,a[0]-o.u0]):(uy>0?[o.u0-a[1],o.u1-a[1]]:[a[1]-o.u1,a[1]-o.u0]));
// ---------- moving pieces
export const items=new Map();   // name -> {g, x, y, foot, box, blocks, meshes}
export function split(G){const by=new Map(),put=(k,m)=>(by.get(k)||by.set(k,[]).get(k)).push(m);
 for(const m of[...G.children]){const a=m.geometry?.attributes.it;if(!a){if(m.userData.it)put(m.userData.it,m);continue}
  const g=m.geometry,n=g.index?g.index.count:a.count,at=i=>g.index?g.index.getX(i):i,L=new Map();for(let i=0;i<n;i+=3){const k=a.getX(at(i));(L.get(k)||L.set(k,[]).get(k)).push(at(i),at(i+1),at(i+2))}
  G.remove(m);for(const[k,ix]of L){const map=new Map(),old=[],I=ix.map(v=>{let j=map.get(v);if(j===undefined){j=old.length;map.set(v,j);old.push(v)}return j}),q=new THREE.BufferGeometry();for(const nm in g.attributes)if(nm!=='it'){const s=g.attributes[nm],z=s.itemSize,A=new s.array.constructor(old.length*z);old.forEach((v,j)=>{for(let c=0;c<z;c++)A[j*z+c]=s.array[v*z+c]});q.setAttribute(nm,new THREE.BufferAttribute(A,z,s.normalized))}q.setIndex(I);const o=new THREE.Mesh(q,m.material);o.castShadow=m.castShadow;o.receiveShadow=m.receiveShadow;Object.assign(o.userData,m.userData);G.add(o);if(k)put(k,o)}}
 for(const[k,ms]of by){const g=new THREE.Group(),B=new THREE.Box3();for(const m of ms){m.geometry.computeBoundingBox();B.union(m.geometry.boundingBox)}const bl=blocks.filter(q=>q.it===k).map(q=>({q,o:[...q]}));
  const f=bl.length?[Math.min(...bl.map(b=>b.o[0])),Math.min(...bl.map(b=>b.o[1])),Math.max(...bl.map(b=>b.o[2])),Math.max(...bl.map(b=>b.o[3]))]:[B.min.x,B.min.y,B.max.x,B.max.y],x=(f[0]+f[2])/2,y=(f[1]+f[3])/2;
  for(const m of ms){m.geometry.translate(-x,-y,0);g.add(m)}g.position.set(x,y,0);G.add(g);const n=NAMES[k];g.userData.item=n;g.name=n;const level=Math.max(0,FLOORS.findLastIndex(q=>B.min.z>q.z-4));items.set(n,{n,g,x,y,level,foot:f.map((v,i)=>v-(i%2?y:x)),z0:B.min.z,z1:B.max.z,blocks:bl,meshes:ms,out:0});const it=items.get(n);it.out=outside(it,x,y,0)}}
// how much of a piece would stand in a wall
export function outside(it,x,y,deg){const[a,b,c,d]=it.foot,R=PLAN.roomsOn(it.level).filter(r=>r.t!=='stair').flatMap(r=>r.ce),t=deg*Math.PI/180,C=Math.cos(t),S=Math.sin(t),e=1.2,nx=Math.max(2,Math.ceil((c-a)/7)),ny=Math.max(2,Math.ceil((d-b)/7));let o=0;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const u=a+e+(c-a-2*e)*i/nx,v=b+e+(d-b-2*e)*j/ny,X=x+u*C-v*S,Y=y+u*S+v*C;if(!R.some(r=>X>=r[0]-.1&&X<=r[2]+.1&&Y>=r[1]-.1&&Y<=r[3]+.1))o++}return o}
export function setItem(n,p){const it=items.get(n),[x,y,deg]=p||[it.x,it.y,0],t=deg*Math.PI/180,C=Math.cos(t),S=Math.sin(t);it.g.position.set(x,y,0);it.g.rotation.z=t;for(const{q,o}of it.blocks){const X=[],Y=[];for(const[a,b]of[[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]]){const u=a-it.x,v=b-it.y;X.push(x+u*C-v*S);Y.push(y+u*S+v*C)}q[0]=Math.min(...X);q[1]=Math.min(...Y);q[2]=Math.max(...X);q[3]=Math.max(...Y)}}
// ---------- walking: where a person can stand
const inR=(x,y,r)=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3];
const FREE=FLOORS.map((f,i)=>[...PLAN.roomsOn(i).flatMap(r=>r.ce),...OPEN.filter(o=>o.level===i&&!o.win&&o.k!=='shutter').map(o=>o.ax==='x'?[o.c-15,o.u0-1,o.c+15,o.u1+1]:[o.u0-1,o.c-15,o.u1+1,o.c+15]),...flights.filter(q=>q.s.floor===i||q.s.floor===i-1).map(q=>q.s.r)]);
const roadBox=(()=>{const w=300;return[PB[0]-500,PB[1]-170,PB[2]+500,PB[3]+500]})();
const levelAt=z=>{let i=0;while(i<N&&z>zOf(i+1)-34)i++;return i};
function open(x,y,z){const i=levelAt(z);if(i<N&&built[i].has(x,y))return FREE[i].some(r=>inR(x,y,r));
 if(i>0){if(deck[i].has(x,y)||flights.some(q=>(q.s.floor===i-1||q.s.floor===i)&&inR(x,y,q.s.r)))return true;return false}
 if(flights.some(q=>q.s.floor===0&&inR(x,y,q.s.r)))return true;
 if(PLAN.inPoly(x,y,PLOT)){const E=5.2;for(let k=0;k<PLOT.length;k++){const a=PLOT[k],e=PLOT[(k+1)%PLOT.length],L=Math.hypot(e[0]-a[0],e[1]-a[1]),t=((x-a[0])*(e[0]-a[0])+(y-a[1])*(e[1]-a[1]))/L,d=Math.abs((x-a[0])*(e[1]-a[1])-(y-a[1])*(e[0]-a[0]))/L;if(d<E&&!atGate(x,y))return false}return true}
 return atGate(x,y)||PLAN.roads.some(r=>r.side==='down'?y<PB[1]-9&&y>PB[1]-160&&x>PB[0]-250&&x<PB[2]+250:r.side==='up'?y>PB[3]+9&&y<PB[3]+160&&x>PB[0]-250&&x<PB[2]+250:r.side==='left'?x<PB[0]-9&&x>PB[0]-160&&y>PB[1]-250&&y<PB[3]+250:x>PB[2]+9&&x<PB[2]+160&&y>PB[1]-250&&y<PB[3]+250)}
const atGate=(x,y)=>gateRuns.some(q=>Math.hypot(q.at[0]-x,q.at[1]-y)<q.w/2+2);
function surfaces(x,y){const s=[],ins=built[0].has(x,y);if(!ins){s.push(0);for(const q of GROUND)if(inR(x,y,q.r)){if(q.up){const t={up:y-q.r[1],down:q.r[3]-y,right:x-q.r[0],left:q.r[2]-x}[q.up];s.push(q.rr*(1+Math.min(q.nn-1,Math.floor(t/q.L*q.nn))))}else s.push(q.z)}}else{const R=PLAN.roomsOn(0).find(r=>r.z!==FLOORS[0].z&&(r.reg.has(x,y)||OPEN.some(o=>o.rooms.includes(r.id)&&o.path&&inR(x,y,o.path))));s.push(R?R.z:FLOORS[0].z)}
 for(const F of flights)if(inR(x,y,F.s.r)){const h=F.h(...F.inv(x,y));if(h!==null)s.push(h)}
 for(let i=1;i<=N;i++)if(slab[i].has(x,y))s.push(zOf(i));return s}
const ring=[[0,0],[7,0],[-7,0],[0,7],[0,-7],[5,5],[-5,5],[5,-5],[-5,-5]];
let furn=true;export const setFurn=v=>furn=v;
// the height to stand at, or null if something is in the way
export function stand(x,y,z){let best=-1e9;const S=surfaces(x,y);for(const s of S)if(s<=z+10.5&&s>best)best=s;if(best<z-20)return null;for(const s of S)if(s>best+.5&&s<best+66)return null;
 for(const[a,b]of ring)if(!open(x+a,y+b,best))return null;
 for(const q of blocks){if(!furn&&q.it!==undefined&&q[4]>=1)continue;if(q[5]<best+6||q[4]>best+62)continue;const dx=Math.max(q[0]-x,0,x-q[2]),dy=Math.max(q[1]-y,0,y-q[3]);if(dx*dx+dy*dy<36)return null}
 return best}
const key=(i,j,z)=>i+','+j+','+Math.round(z/60);
export function path(from,to){const G=6,s=[Math.round(from[0]/G),Math.round(from[1]/G)],e=[Math.round(to[0]/G),Math.round(to[1]/G)];
 const Q=[[s[0],s[1],from[2],null]],seen=new Set([key(...s,from[2])]);
 for(let h=0;h<Q.length&&h<60000;h++){const c=Q[h];if(Math.abs(c[0]-e[0])<=1&&Math.abs(c[1]-e[1])<=1&&Math.abs(c[2]-to[2])<12){const o=[[...to]];let n=c;while(n){o.unshift([n[0]*G,n[1]*G,n[2]]);n=n[3]}o[0]=[...from];return smooth(o)}
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const i=c[0]+a,j=c[1]+b;const z=stand(i*G,j*G,c[2]);if(z===null)continue;const q=key(i,j,z);if(seen.has(q))continue;seen.add(q);Q.push([i,j,z,c])}}
 return null}
function flood(from){const G=6,Q=[[Math.round(from[0]/G),Math.round(from[1]/G),from[2]]],seen=new Map([[key(...Q[0]),Q[0]]]);for(let h=0;h<Q.length&&h<90000;h++){const c=Q[h];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=c[0]+a,j=c[1]+b,z=stand(i*G,j*G,c[2]);if(z===null)continue;const q=key(i,j,z);if(seen.has(q))continue;const n=[i,j,z];seen.set(q,n);Q.push(n)}}return[...seen.values()].map(c=>[c[0]*G,c[1]*G,c[2]])}
function clear(a,b){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/4);let z=a[2];for(let i=1;i<=n;i++){z=stand(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,z);if(z===null)return false}return Math.abs(z-b[2])<11}
function smooth(p){const o=[p[0]];let i=0;while(i<p.length-1){let j=Math.min(p.length-1,i+60);while(j>i+1&&!clear(p[i],p[j]))j--;o.push(p[j]);i=j}return o}
export const roomAt=(x,y,z)=>{const i=levelAt(z);for(const k in ROOMS)if(ROOMS[k].level===i&&ROOMS[k].reg.has(x,y))return k;if(flights.some(q=>(q.s.floor===i||q.s.floor===i-1)&&inR(x,y,q.s.r)))return'stair';if(i>0)return deck[i]?.has(x,y)?(i>=N-1&&deck[i].area>8000?'terrace':'balcony'):null;return built[0].has(x,y)?null:'porch'};
// ---------- good places to stand: from there the room looks best, and people can walk to them
export const SPOTS={},unreached=[];
const crosses=(p,e,q)=>{let a=0,b=.82;for(const k of[0,1]){const d=e[k]-p[k];if(Math.abs(d)<1e-6){if(p[k]<q[k]||p[k]>q[k+2])return false;continue}const m=(q[k]-p[k])/d,n=(q[k+2]-p[k])/d;a=Math.max(a,Math.min(m,n));b=Math.min(b,Math.max(m,n))}return a<b};
export function findSpots(){const mainD=OPEN.find(o=>o.k==='main')||OPEN.find(o=>!o.win&&o.out)||OPEN[0],od=mainD.outDir||-1,cm=(mainD.u0+mainD.u1)/2,face_=od>0?mainD.hi.c:mainD.lo.c;let st=null;
 for(let d=70;d>14&&!st;d-=8)for(const s of[0,-20,20]){const x=mainD.ax==='y'?cm+s:face_+od*d,y=mainD.ax==='y'?face_+od*d:cm+s;for(const z of[0,FLOORS[mainD.level].z]){const h=stand(x,y,z);if(h!==null&&h<=FLOORS[mainD.level].z+1){st=[x,y,h];break}}if(st)break}
 st??=[cm,PB[1]-40,0];SPOTS.porch={n:'Entrance',at:st,look:mainD.ax==='y'?[cm,face_]:[face_,cm],pit:-.02};const R=flood(st);
 for(const k in ROOMS){const r=ROOMS[k];if(r.t==='lift')continue;const inn=R.filter(p=>Math.abs(p[2]-r.z)<2&&r.reg.has(p[0],p[1]));const bx=r.reg.box(),cx=r.look?r.look[0]:r.focus?r.focus[0]:(bx[0]+bx[2])/2,cy=r.look?r.look[1]:r.focus?r.focus[1]:(bx[1]+bx[3])/2;
  if(!inn.length){unreached.push(k);const p=[(bx[0]+bx[2])/2,(bx[1]+bx[3])/2,r.z];SPOTS[k]={n:r.n,at:r.at?[...r.at,r.z]:p,look:[cx,cy+1],pit:-.2};continue}
  if(r.t==='stair'){const F=flights.find(f=>f.s.floor===r.level);SPOTS[k]={n:r.n,at:inn[0],look:F?[(F.s.r[0]+F.s.r[2])/2,(F.s.r[1]+F.s.r[3])/2]:[cx,cy],pit:.12};continue}
  let best=null,bs=-1e9;for(const p of inn){const d=Math.hypot(p[0]-cx,p[1]-cy),e=Math.min(p[0]-bx[0],bx[2]-p[0],p[1]-bx[1],bx[3]-p[1]);let s=-Math.abs(d-140)*.7+Math.min(e,14)*1.5;const dx=cx-p[0],dy=cy-p[1];s-=blocks.some(q=>q[5]>r.z+58&&q[4]<r.z+60&&Math.hypot(Math.max(q[0]-p[0],0,p[0]-q[2]),Math.max(q[1]-p[1],0,p[1]-q[3]))<26)?45:0;for(const q of blocks)if(q[5]>r.z+50&&q[4]<r.z+60&&q[2]-q[0]>9&&crosses(p,[cx,cy],q))s-=90;if(s>bs){bs=s;best=p}}
  // a small puja room is seen from its doorway
  if(r.t==='puja'&&!r.at&&r.reg.area<4200){const o=OPEN.find(q=>q.rooms.includes(k)&&!q.win);if(o){const m=(o.u0+o.u1)/2,c=R.filter(p=>Math.abs(p[2]-r.z)<2&&!r.reg.has(p[0],p[1])&&Math.abs((o.ax==='x'?p[1]:p[0])-m)<7).map(p=>[Math.abs((o.ax==='x'?p[0]:p[1])-o.c),p]).filter(q=>q[0]>14&&q[0]<44).sort((a,b)=>b[0]-a[0])[0];if(c){SPOTS[k]={n:r.n,at:c[1],look:[cx,cy],pit:-.08};continue}}}
  const small=/bath|toilet|utility|dress|kitchen|store|puja/.test(r.t);SPOTS[k]={n:r.n,at:r.at?[...r.at,r.z]:best,look:[cx,cy],pit:r.t==='puja'?-.08:small?-.28:-.09}}
 for(let i=1;i<=N;i++){const P=R.filter(p=>Math.abs(p[2]-zOf(i))<2&&deck[i].has(p[0],p[1]));if(!P.length)continue;const t=roomAt(...P[0])==='terrace'?'terrace':'balcony',front=P.reduce((a,p)=>p[1]<a[1]?p:a);const id=t+(SPOTS[t]?i:'');const nm=t==='terrace'?'Terrace':'Balcony';SPOTS[id]={n:nm+(SPOTS[t]?' '+i:''),at:t==='terrace'?P[Math.floor(P.length/2)]:front,look:[front[0],front[1]-200],pit:-.08}}
 return SPOTS}
