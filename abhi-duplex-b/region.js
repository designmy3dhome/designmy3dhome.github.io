// Areas made of rectangles: join them, cut holes, and read their outline back as straight runs.
export class Region{
 constructor(add=[],cut=[]){const X=new Set,Y=new Set;for(const r of[...add,...cut]){X.add(r[0]);X.add(r[2]);Y.add(r[1]);Y.add(r[3])}const u=s=>[...s].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.01);this.xs=u(X);this.ys=u(Y);
  this.nx=Math.max(0,this.xs.length-1);this.ny=Math.max(0,this.ys.length-1);this.c=new Uint8Array(this.nx*this.ny);const inn=(R,x,y)=>R.some(r=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]);
  for(let j=0;j<this.ny;j++)for(let i=0;i<this.nx;i++){const x=(this.xs[i]+this.xs[i+1])/2,y=(this.ys[j]+this.ys[j+1])/2;if(inn(add,x,y)&&!inn(cut,x,y))this.c[j*this.nx+i]=1}}
 at(i,j){return i>=0&&j>=0&&i<this.nx&&j<this.ny&&!!this.c[j*this.nx+i]}
 has(x,y){const f=(a,v)=>{if(!a.length||v<a[0]||v>a[a.length-1])return -1;let i=0;while(i<a.length-2&&v>a[i+1])i++;return i};return this.at(f(this.xs,x),f(this.ys,y))}
 rects(){const o=[],d=new Uint8Array(this.c.length),n=this.nx;for(let j=0;j<this.ny;j++)for(let i=0;i<n;i++){if(!this.at(i,j)||d[j*n+i])continue;let e=i;while(this.at(e+1,j)&&!d[j*n+e+1])e++;let f=j;const ok=q=>{for(let k=i;k<=e;k++)if(!this.at(k,q)||d[q*n+k])return false;return true};while(f+1<this.ny&&ok(f+1))f++;for(let q=j;q<=f;q++)for(let k=i;k<=e;k++)d[q*n+k]=1;o.push([this.xs[i],this.ys[j],this.xs[e+1],this.ys[f+1]])}return o}
 // outline runs: ax 'x' lies on x=c. dir points out of the area.
 edges(){const o=[],push=(ax,c,dir,a,b)=>{const l=o[o.length-1];if(l&&l.ax===ax&&l.c===c&&l.dir===dir&&Math.abs(l.u1-a)<.01)l.u1=b;else o.push({ax,c,dir,u0:a,u1:b})};
  for(let j=0;j<=this.ny;j++)for(const s of[-1,1])for(let i=0;i<this.nx;i++)if(s<0?this.at(i,j)&&!this.at(i,j-1):this.at(i,j-1)&&!this.at(i,j))push('y',this.ys[j],s,this.xs[i],this.xs[i+1]);
  for(let i=0;i<=this.nx;i++)for(const s of[-1,1])for(let j=0;j<this.ny;j++)if(s<0?this.at(i,j)&&!this.at(i-1,j):this.at(i-1,j)&&!this.at(i,j))push('x',this.xs[i],s,this.ys[j],this.ys[j+1]);return o}
 get area(){return this.rects().reduce((a,r)=>a+(r[2]-r[0])*(r[3]-r[1]),0)}
 box(){return[this.xs[0],this.ys[0],this.xs[this.nx],this.ys[this.ny]]}}
export const sub=(u0,u1,cuts)=>{let L=[[u0,u1]];for(const[a,b]of cuts)L=L.flatMap(([p,q])=>b<=p||a>=q?[[p,q]]:[[p,a],[b,q]].filter(r=>r[1]-r[0]>.5));return L};
