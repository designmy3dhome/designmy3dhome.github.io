// Camera places that suit this house, for the page, the thumbnails and the PDFs.
import * as H from './house.js';
import {VARS} from './facade.js';
const B=H.BOX,cx=(B[0]+B[2])/2,cy=(B[1]+B[3])/2,w=B[2]-B[0],d=B[3]-B[1],top=Math.max(VARS.HT||0,H.TOP),s=Math.max(w/324,top/262*(w<280?.67:.8),.8),q=Math.max(d/630,top/262*.8,.55);
export const SG=H.roadAt('right')?1:H.roadAt('left')?-1:VARS.right?1:-1;
const y0=B[1],mz=top*.42;
export const AT={corner:{at:[cx+SG*(w/2+316*s),y0-500*s,205*s],to:[cx+SG*16,y0+120*s,mz],fov:40},low:{at:[cx+SG*(w/2+236*s),y0-520*s,78],to:[cx+SG*26,y0+90*s,mz*1.05],fov:44},left:{at:[cx-SG*(w/2+330*s),y0-560*s,190*s],to:[cx-SG*6,y0+120*s,mz],fov:42,clear:1},
 front:{at:[cx,y0-800*s,mz+10],to:[cx,y0,mz+4],wide:45},right:{at:[B[2]+1010*q,cy,mz+80*q],to:[cx,cy,mz-10],wide:44,clear:1},rear:{at:[cx,B[3]+1010*s,mz+80*s],to:[cx,B[3]-120,mz-8],wide:32,clear:1},leftside:{at:[B[0]-1010*q,cy,mz+80*q],to:[cx,cy,mz-10],wide:44,clear:1},rearc:{at:[cx+SG*640*s,B[3]+630*s,330*s],to:[cx,B[3]-240*s,mz-10],fov:38,clear:1},top:{at:[cx+SG*300*s,y0-330*s,980*Math.max(s,q)],to:[cx,cy-10,mz*.5],fov:44,clear:1}};
export const FLY={Front:[[cx+20,y0-640*s,175*s],[cx,y0+60,mz+4]],Corner:[[cx+SG*(w/2+356*s),y0-470*s,240*s],[cx+SG*13,y0+120*s,mz-8]],Side:[[SG>0?B[2]+640*q:B[0]-640*q,cy+15,250*Math.max(q,.8)],[cx,cy-5,mz-18]],Rear:[[cx-SG*310*s,B[3]+450*s,420*s],[cx,B[3]-230*s,mz-28]],Above:[[cx+SG*458*s,y0-260*s,620*Math.max(s,q)],[cx,cy-50,mz+30]]};
const road=k=>H.roadAt(k)?.name;
export const NAMES={Front:(road('down')||'Road')+' front',Corner:'Corner',Side:(road(SG>0?'right':'left')||H.compass(SG>0?'right':'left')+' side')+(road(SG>0?'right':'left')?' side':''),Rear:'Rear',Above:'From above'};
export const PLAN_AT=i=>{const [a,b,c,e]=H.PB,k=Math.max((c-a)/444,(e-b)/660);return[[(a+c)/2-14,b+60*k-0,H.FLOORS[i].z+1040*k],[(a+c)/2-14,(b+e)/2-45*k,H.FLOORS[i].z]]};
export {cx,cy,s,q,top};
