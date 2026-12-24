import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{$ as t,A as n,B as r,C as i,Cn as a,Ct as o,Dn as s,En as c,F as l,Fn as u,G as d,Gt as f,H as p,Hn as m,Ht as h,I as g,In as _,J as v,Jt as y,K as b,L as x,Ln as S,M as C,Mn as w,Nn as T,O as E,On as D,Pn as O,Q as k,Qn as A,Qt as j,R as M,Rn as N,S as ee,Sn as te,St as ne,Tn as re,Tt as ie,U as ae,Ut as oe,V as se,Vn as P,Vt as ce,W as le,Wt as ue,Xn as de,Xt as fe,Y as pe,Yn as me,Yt as he,Z as ge,Zt as _e,_n as ve,bn as ye,ct as be,en as xe,er as Se,et as Ce,f as we,fr as Te,ft as Ee,gn as De,gt as Oe,ht as ke,ir as Ae,it as je,j as Me,k as Ne,kn as Pe,mn as Fe,mt as Ie,nn as Le,nr as Re,nt as ze,or as F,q as Be,qn as Ve,qt as He,rn as Ue,rr as We,rt as Ge,s as Ke,st as qe,tn as Je,tr as Ye,tt as Xe,ut as Ze,v as Qe,vn as $e,w as et,wn as tt,wt as nt,x as rt,xn as it,yn as at,z as ot}from"./qualityStore-DiXhqhvx.js";import{n as st,o as ct}from"./vendor-react-UAvA8Vvi.js";import{$ as lt,A as ut,B as dt,Bt as I,Ct as ft,D as pt,Dt as mt,Et as ht,F as L,G as gt,H as _t,Ht as vt,J as yt,K as R,L as bt,Lt as xt,M as St,Mt as Ct,N as wt,O as z,Ot as Tt,P as Et,Q as Dt,R as Ot,Rt as kt,S as At,St as jt,T as B,U as Mt,V as Nt,Vt as Pt,W as Ft,X as It,Y as Lt,_ as Rt,_t as zt,a as Bt,at as Vt,b as V,bt as Ht,ct as Ut,d as Wt,dt as Gt,ft as Kt,g as qt,gt as Jt,ht as Yt,i as Xt,it as Zt,j as Qt,jt as $t,k as en,lt as tn,m as nn,n as rn,nt as H,o as an,ot as on,pt as sn,q as cn,r as ln,rt as U,st as W,t as un,v as G,wt as dn,x as fn,xt as pn,y as K,yt as mn,z as hn,zt as gn}from"./vendor-three-DTi0aJ0W.js";import{D as _n,F as vn,H as yn,I as bn,J as xn,K as Sn,N as Cn,O as wn,P as Tn,S as En,V as Dn,X as On,Z as kn,a as An,c as jn,ct as Mn,d as Nn,dt as Pn,f as Fn,h as In,j as Ln,k as Rn,l as zn,lt as Bn,m as Vn,mt as Hn,n as Un,nt as Wn,o as Gn,ot as Kn,p as qn,pt as Jn,s as Yn,st as Xn,u as Zn,ut as Qn,v as $n,x as er,y as tr}from"./packageStore-CsGYTAZB.js";import{C as nr,D as rr,E as ir,F as ar,M as or,P as sr,S as cr,a as lr,c as ur,j as dr,w as fr}from"./gltfSweep-B63rPQY-.js";import{c as pr,n as mr,o as hr,s as gr}from"./vendor-r3f-CHuYvr6y.js";import{_ as _r,b as vr,c as yr,f as br,g as xr,h as Sr,m as Cr,n as wr,o as Tr,p as Er,r as Dr,t as Or,u as kr,v as Ar,y as jr}from"./worldCamera-Dk-aTbTX.js";import{d as Mr,i as Nr}from"./useTrimSheets-BNGr6EcX.js";var q=e(ct(),1);function Pr(e,t,n){let{min:r,max:i,spacingM:a,loopLengthM:o=0}=n,s=Math.min(e.int(r,i),t.length),c=t.slice();for(let t=c.length-1;t>0;t--){let n=e.int(0,t);[c[t],c[n]]=[c[n],c[t]]}let l=(e,t)=>{let n=Math.abs(e-t);return o>0?Math.min(n,o-n):n},u=[];for(let e of c){if(u.length>=s)break;u.some(t=>l(t.sM,e.sM)<a)||u.push(e)}return u.sort((e,t)=>e.sM-t.sM)}var Fr=`snowmobile`,Ir=[2.2,2.6],Lr=[10,13,16],Rr=1.1,zr=52,Br=.7,Vr=1.7,Hr=450,Ur=.14,Wr=4,Gr=1,Kr=5,qr=10,Jr=3200,Yr=2,Xr=36,Zr=32,Qr=(e,t)=>e*100003+t;function $r(e){let{route:t,world:n}=e,r=t.lengthM;if(r<1420)return[];let i=F(e.seed,`event:snowmobile`),a=He(),o=y(),s=m(),c=t.widthM/2+Vr+1+1,l=new Map,u=(e,t,n)=>{let r=Math.ceil(n/Zr),i=Math.floor(e/Zr),a=Math.floor(t/Zr);for(let o=i-r;o<=i+r;o++)for(let i=a-r;i<=a+r;i++){let r=Qr(o,i),a=l.get(r);a?a.push({x:e,z:t,r:n}):l.set(r,[{x:e,z:t,r:n}])}};for(let t of e.landmarks)u(t.x,t.z,Math.max(t.footprintM,1)+Kr+Br);for(let t of e.setPieces)u(t.x,t.z,Math.max(t.radiusM,1.5)+Kr+Br);for(let t of e.keepOut??[])u(t.x,t.z,t.radiusM+Vr+2);let d=(t,r)=>{if(e.excluded?.(t,r)||(n.sample(t,r,a),a.trackDistanceM<a.trailHalfWidthM+1.7+2.5)||rt(n,t,r,a.heightM)>.03||et(n,t,r,1.7)||n.waterways&&(n.waterways.streamCap(t,r,0,o),o.streamDistanceM<o.streamHalfBedM+4))return!1;let i=l.get(Qr(Math.floor(t/Zr),Math.floor(r/Zr)));if(i)for(let e of i){let n=e.x-t,i=e.z-r;if(n*n+i*i<e.r*e.r)return!1}return!0},f=Math.floor(r/qr),p=Math.ceil(260/qr),h=[];for(let e of Lr)if(!(e-Rr<c))for(let a of[-1,1]){let o=new Uint8Array(f),c=NaN;for(let i=0;i<f;i++){let l=i*qr;if(l<Hr||l>r-Hr){c=NaN;continue}t.sampleAt(l,s);let u=s.position.x+s.right.x*a*e,f=s.position.z+s.right.z*a*e,p=n.heightAt(u,f)-s.position.y,m=Math.abs(p)<=Wr,h=Number.isNaN(c)||Math.abs(p-c)<=Gr;c=p,!m||!h||Math.abs(s.gradient)>Ur||d(u,f)&&(o[i]=1)}let l=0;for(let t=0;t<f;t++){if(l=o[t]?l+1:0,l<53)continue;let n=(t-p)*qr;h.push({sM:n,side:a,offsetM:e,score:e+i.next()*2})}}h.sort((e,t)=>e.score-t.score);let g=new Map;for(let e of h){let t=Math.round(e.sM/40);g.has(t)||g.set(t,e)}return Pr(i,[...g.values()].sort((e,t)=>e.sM-t.sM),{min:0,max:Yr,spacingM:Jr,...t.loop?{loopLengthM:r}:{}}).map((e,n)=>{let r=i.next()<.5?1:-1,a=Ir[i.int(0,Ir.length-1)],o=[],c=[],l=[],u=[],d=i.range(0,Math.PI*2);for(let n=0;n<=65;n++){let r=e.sM-260+n*8;t.sampleAt(t.wrap(r),s);let i=e.side*(e.offsetM+Rr*Math.sin(r%1e6/zr*Math.PI*2+d));o.push(s.position.x+s.right.x*i),c.push(s.position.z+s.right.z*i),l.push(t.wrap(r)),u.push(i)}return{id:`skoter-${n}`,type:Fr,sM:e.sM,aheadM:260/a+20,behindM:260/a+20,side:e.side,offsetM:e.offsetM,dir:r,ratio:a,xs:o,zs:c,ss:l,lats:u}})}var ei=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)};function ti(e,t,n){let r=e.xs.length-1,i=Math.min(Math.max(t/8,0),r-1e-6),a=Math.floor(i),o=(e.xs[a+1]-e.xs[a])*n,s=(e.zs[a+1]-e.zs[a])*n;return Math.atan2(-s,o)}function ni(e,t){let n=e-t;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n}function ri(e,t,n,r,i){let a=vr(t,e.sM,n),o=260/e.ratio,s=260+e.dir*e.ratio*a,c=Math.abs(a)<=o;i.visible=c;let l=Math.min(Math.max(s,0),520),u=l/8,d=Math.min(Math.floor(u),e.xs.length-2),f=u-d;i.x=e.xs[d]+(e.xs[d+1]-e.xs[d])*f,i.z=e.zs[d]+(e.zs[d+1]-e.zs[d])*f,i.sM=e.ss[d],i.lateralM=e.lats[d]+(e.lats[d+1]-e.lats[d])*f,i.radiusM=Vr,i.yaw=ti(e,l,e.dir);let p=e.dir===1?s:520-s;i.fadeIn=ei(p/Xr),i.fadeOut=ei((520-p)/Xr),i.moving=c;let m=Math.cos(i.yaw),h=-Math.sin(i.yaw),g=r(i.x+m*1.2,i.z+h*1.2),_=r(i.x-m*1.2,i.z-h*1.2),v=r(i.x-h*.6,i.z+m*.6),y=r(i.x+h*.6,i.z-m*.6);i.y=r(i.x,i.z);let b=.012*Math.sin(s*.8+e.sM);i.pitch=Math.atan2(g-_,2.4)+b;let x=ni(ti(e,Math.min(l+6,520),e.dir),ti(e,Math.max(l-6,0),e.dir));return i.roll=Math.atan2(v-y,1.2)*.5+Math.max(-.2,Math.min(.2,-x*.6))*(e.dir===1?1:-1),i}function ii(e,t){return{id:Fr,quality:ai,nearM:260,createState:e=>({visible:!1,sM:e.sM,lateralM:e.side*e.offsetM,radiusM:Vr,x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fadeIn:0,fadeOut:1,moving:!1}),evaluate:(n,r,i)=>ri(n,e,r.sM,t,i)}}var ai={low:{near:1,far:0,beams:!1},medium:{near:1,far:0,beams:!1},high:{near:2,far:0,beams:!1},ultra:{near:2,far:0,beams:!1}},oi=1.4,si=[[-.3,-.06],[0,0],[.62,.5],[1.55,.5],[2.2,1],[3.45,1],[4.4,.62],[5.4,.12],[6.1,-.06]],ci=si[si.length-1][0],li=3,ui=4,di=.8,fi=new Set([`start-arch`,`finish-portal`,`section-gate`]),pi=1.4,mi=.2;function hi(e){if(e<=si[0][0])return si[0][1];for(let t=1;t<si.length;t++){let[n,r]=si[t];if(e>n)continue;let[i,a]=si[t-1],o=(e-i)/(n-i);return a+(r-a)*o*o*(3-2*o)}return si[si.length-1][1]}function gi(e,t=[],n=[]){let r=new Map;for(let t of e){if(t.kind!==`fence`)continue;let e=`${t.trailId}:${Math.sign(t.lateralM)}`,n=r.get(e)??[];n.push(t),r.set(e,n)}let i=e.filter(e=>e.footprintM>0),a=e.filter(e=>fi.has(e.kind)&&e.spanM>0).flatMap(e=>[-1,1].map(t=>({x:e.x+t*Math.cos(e.yaw)*(e.spanM/2),z:e.z-t*Math.sin(e.yaw)*(e.spanM/2)}))),o=n.filter(e=>e.radiusM>0),s=P(),c=(e,n)=>i.some(t=>Math.hypot(t.x-e,t.z-n)<t.footprintM+di)||a.some(t=>Math.hypot(t.x-e,t.z-n)<pi)||o.some(t=>Math.hypot(t.x-e,t.z-n)<t.radiusM+di)||t.some(t=>t.mayBeWithin(e,n,t.widthM)&&t.nearest(e,n,s,t.widthM).distanceM<t.widthM/2+di),l=[];for(let e of r.values()){e.sort((e,t)=>e.sM-t.sM);let t=[],n=-1/0,r=!1,i=e=>{if(t.length>=2){let n=_i(t,r,e);n.some(e=>e.factor>0)&&l.push({rings:n})}t=[],r=e};for(let r of e){r.sM-n>ui&&i(!1),n=r.sM;let e=Math.sign(r.lateralM)||1,a=e*Math.cos(r.yaw),o=-e*Math.sin(r.yaw),s=r.x+a*oi,l=r.z+o*oi;[.4,1.2,2.2,3.4,4.6,5.6].every(e=>!c(s+a*e,l+o*e))?t.push({x:s,z:l,ox:a,oz:o,factor:1}):i(!0)}i(!1)}return l}function _i(e,t,n){let r=(e,t)=>{let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;return{x:e.x+n/i*li,z:e.z+r/i*li,ox:e.ox,oz:e.oz,factor:0}},i=e.map(e=>({...e}));return t?i[0].factor=0:i.unshift(r(e[0],e[1])),n?i[i.length-1].factor=0:i.push(r(e[e.length-1],e[e.length-2])),i}function vi(e,t,n){let r=0;for(let i of e){let e=i.rings;for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.x-a.x,c=o.z-a.z,l=s*s+c*c;if(l===0)continue;let u=((t-a.x)*s+(n-a.z)*c)/l;if(u<-.1||u>1.1)continue;let d=Math.min(Math.max(u,0),1),f=a.x+s*d,p=a.z+c*d,m=a.ox+(o.ox-a.ox)*d,h=a.oz+(o.oz-a.oz)*d,g=Math.hypot(m,h)||1,_=m/g,v=h/g,y=(t-f)*_+(n-p)*v;if(y<0||y>ci)continue;let b=Math.max(hi(y),0)*(a.factor+(o.factor-a.factor)*d);b>r&&(r=b)}}return r}function yi(e,t){let n=si[0][0],r=Math.round((ci-n)/mi)+1,i=e.reduce((e,t)=>e+t.rings.length,0);if(i===0)return null;let a=new Float32Array(i*r*3),o=[],s=0;for(let i of e){let e=s;for(let e of i.rings)for(let i=0;i<r;i++){let o=n+(ci-n)*i/(r-1),c=e.x+e.ox*o,l=e.z+e.oz*o,u=hi(o),d=u>0?u*e.factor:u;a.set([c,t(c,l)+(e.factor>0?d:si[0][1]),l],s*3),s++}for(let t=0;t+1<i.rings.length;t++)for(let n=0;n+1<r;n++){let a=e+t*r+n,s=a+r,c=i.rings[t],l=i.rings[t+1],u=l.x-c.x,d=l.z-c.z;u*c.oz-d*c.ox>0?o.push(a,a+1,s,a+1,s+1,s):o.push(a,s,a+1,a+1,s,s+1)}}let c=new V;return c.setAttribute(`position`,new K(a,3)),c.setIndex(o),c.computeVertexNormals(),c.computeBoundingSphere(),c}var bi=[`clap`,`wave`,`cowbell`,`flag`,`idle`,`grill`,`walk`,`sit`,`serve`],xi={low:{enabled:!1,density:0,climbs:0,cowbells:!1,walkers:0,maxDistanceM:0,lod0M:0},medium:{enabled:!0,density:.5,climbs:2,cowbells:!1,walkers:1,maxDistanceM:260,lod0M:45},high:{enabled:!0,density:1,climbs:3,cowbells:!0,walkers:2,maxDistanceM:450,lod0M:80},ultra:{enabled:!0,density:1.45,climbs:4,cowbells:!0,walkers:3,maxDistanceM:800,lod0M:150}};function Si(e){return xi[e]??xi.high}var Ci={morning:.6,midday:1,afternoon:.9,evening:.4,night:.15},wi=[`#b8282d`,`#1f3d7a`,`#2f6b45`,`#e0a92a`,`#6b2f7a`,`#d8642a`,`#2a8a8c`,`#e6e2d8`,`#30343c`,`#8a1f3a`,`#4f86c6`,`#5b6a3a`,`#c84a7e`,`#7a4a2a`,`#d6d63a`,`#3a4f6e`],Ti=[`#1b1d22`,`#22283a`,`#2e2f33`,`#3a3328`,`#1d2a24`,`#45474d`],Ei=[`#c7322b`,`#f1ede4`,`#e8b730`,`#24477f`,`#2f7a4a`,`#e07aa8`,`#ff7a1a`,`#1b1d22`,`#7a2f8a`,`#5fb0e0`,`#9a3a2a`,`#e6e6e6`],Di=[`#e2b393`,`#c48d6a`,`#7b4f37`],Oi=[`#2a221c`,`#b07a3a`,`#e8e0d0`,`#5a4636`],ki=[`#f2d21a`,`#ff7a1a`],Ai=[`Granbodarna`,`Myrkontrollen`,`Fjällstugan`,`Ripbacken`];function ji(e){return e.jacket<0?ki[(-e.jacket-1)%ki.length]:wi[e.jacket%wi.length]}var Mi=75,Ni=20,Pi=1.9,Fi=1.5,Ii=[.85,.7,.5],Li=1.05,Ri=[2.6,4.2],zi=[.55,.8],Bi=70*Math.PI/180,Vi=150,Hi=.4,Ui=.3,Wi=25*Math.PI/180,Gi=.62,Ki=.5,qi=.4,Ji=.06,Yi=.1,Xi=.6,Zi=60,Qi=.05,$i=500,ea=250,ta=24,na=24,ra=[1.2,3.2],ia={x:2.9,z:0};function aa(e){let t=Math.cos(e.rotationY),n=Math.sin(e.rotationY);return{x:e.x+(ia.x*t+ia.z*n)*e.scale,z:e.z+(-ia.x*n+ia.z*t)*e.scale}}function oa(e,t){let n=[];for(let r of t){if(!r.assetId.startsWith(`shelter`))continue;let t=Ia(e,r.x,r.z,8);t.dM<=260&&n.push({piece:r,sM:t.sM})}return n}var sa={x:3.1,z:-1.6},ca=160,la=-.3,ua=[2,2.9],da=1.3,fa=9,pa=1.4,ma=5,ha=28,ga=[2,5],_a=[.55,.85],va=2.6,ya=420,ba=[1.05,1.35],xa=1.5,Sa=40,Ca=150,wa=140,Ta=9e3,Ea=6e3,Da=1500,Oa=1.4,ka=2.35,Aa=.8;function ja(e,t,n){for(let r=0;r<e.count;r++)if(Math.hypot(e.bases[r*3]-t,e.bases[r*3+2]-n)<.9)return!0;return!1}function Ma(e,t){let n=[];for(let t of e.clusters)n.push({x:t.x,z:t.z,radiusM:t.radiusM+3});for(let t of e.fires)n.push({x:t.x,z:t.z,radiusM:6});for(let t of e.stations)for(let e of t.tables)n.push({x:e.x,z:e.z,radiusM:6});let r=m();for(let i of e.walkers)for(let e=i.fromM;e<=i.toM;e+=15)t.sampleAt(t.wrap(e),r),n.push({x:r.position.x+r.right.x*i.lateralM,z:r.position.z+r.right.z*i.lateralM,radiusM:4});return n}function Na(e){return e.sections.filter(t=>t.kind===`sprint`&&t.toM>=e.lengthM-30).map(e=>({fromM:Math.max(e.fromM,e.toM-wa),toM:e.toM}))}function Pa(e,t,n,r=!0){let i=t===`stadium`||t===`stand`?r?[[`clap`,.3],[`wave`,.18],[`flag`,.16],[`cowbell`,n?.16:0],[`idle`,.2]]:[[`clap`,.3],[`wave`,.12],[`flag`,.08],[`cowbell`,n?.1:0],[`idle`,.4]]:[[`clap`,.3],[`wave`,.2],[`flag`,.08],[`cowbell`,n?.24:0],[`idle`,.18]],a=i.reduce((e,[,t])=>e+t,0),o=e.next()*a;for(let[e,t]of i)if(o-=t,o<=0)return e;return`idle`}function Fa(e,t,n,r,i,a,o=e.next()<.12){return{x:t,y:r,z:n,yaw:i,action:a,phase:e.next(),heightScale:o?e.range(.56,.7):Math.min(Math.max(e.gaussian(1,.045),.9),1.1),jacket:e.int(0,wi.length-1),pants:e.int(0,Ti.length-1),hat:e.int(0,Ei.length-1),skin:e.int(0,Di.length-1),temper:e.next()}}function Ia(e,t,n,r=4){let i={x:0,z:0},a=1/0,o=0;for(let s=0;s<=e.lengthM;s+=r){e.positionXZ(s,i);let r=Math.hypot(i.x-t,i.z-n);r<a&&(a=r,o=s)}for(let s=o-r;s<=o+r;s+=.5){e.positionXZ(s,i);let r=Math.hypot(i.x-t,i.z-n);r<a&&(a=r,o=e.wrap(s))}return{sM:o,dM:a}}var La=[`granskogsslingan`,`faltslingan`,`t1`],Ra=.6;function za(e,t,n,r=[]){return e.some(e=>{let r=e.footprintM>0?e.footprintM+Aa:e.kind===`fence`?0:.9;return r>0&&Math.hypot(e.x-t,e.z-n)<r})||r.some(e=>e.radiusM>0&&Math.hypot(e.x-t,e.z-n)<e.radiusM+Aa)}function Ba(e,t,n){let r={x:0,z:0},i=m(),a=new Map;for(let o of t){if(o.kind!==`fence`)continue;let t=1/0,s=0;for(let i=n-Vi;i<=n+Vi;i+=1){e.positionXZ(e.wrap(i),r);let n=Math.hypot(r.x-o.x,r.z-o.z);n<t&&(t=n,s=i)}if(t>e.widthM/2+3)continue;e.sampleAt(e.wrap(s),i);let c=Math.sign((o.x-i.position.x)*i.right.x+(o.z-i.position.z)*i.right.z)||1,l=a.get(c)??[1/0,-1/0];a.set(c,[Math.min(l[0],s),Math.max(l[1],s)])}return a}function Va(e,t,n){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n}function Ha(e,t,n,r,i,a,o){let s=Math.sign(r.lateralM)||1,c=()=>s*(r.first?e.range(0,Ui):e.range(-.3,Ui)),l=(e,t)=>n(e,t)&&o.every(n=>Math.hypot(n.x-e,n.z-t)>=Ki),u=-1/0;for(let n=r.fromM;n<=r.toM;n+=r.spacingM){if(e.next()>r.fill)continue;let d=n+e.range(-.4,Hi);if(d<u+Gi)continue;if(e.next()<Yi){let n=e.next()<.6?2:3,f=[];for(let i=0;i<n;i++){let a=n===3&&i===1?.45:e.range(0,.15);f.push(t(d+i*.62,r.lateralM+s*a+c()*.5))}if(!f.every(e=>l(e.x,e.z)))continue;let p=f.reduce((e,t)=>e+t.x,0)/n,m=f.reduce((e,t)=>e+t.z,0)/n;f.forEach((t,s)=>{let c=Va(t.yaw,Math.atan2(p-t.x,m-t.z),Xi),l=s===0&&e.next()<.35?Pa(e,i,a,r.first):`idle`;o.push(Fa(e,t.x,t.z,t.y,c+e.range(-.15,.15),l,s===n-1&&e.next()<.33))}),u=d+(n-1)*.62;continue}let f=t(d,r.lateralM+c());if(!l(f.x,f.z))continue;let p=f.yaw+e.range(-Wi,Wi),m=Pa(e,i,a,r.first),h=e.next()<(r.first?qi:Ji);o.push(Fa(e,f.x,f.z,f.y,p,m,h)),u=d}}function Ua(e,t,n,r,i,a,o,s,c){let l=Math.round((e.next()<.5?1:2)*s),u=o-a;for(let o=0;o<l;o++){let s=a+u*((o+e.range(.2,.8))/l),d=r*(i+e.range(...Ri)),f=e.int(3,5),p=2*Bi/(f-1),m=Math.max(e.range(...zi),.6/(2*Math.sin((p-.1)/2))),h=t(s,d),g=[];for(let n=0;n<f;n++){let i=-Bi+p*n+e.range(-.05,.05);g.push(t(s+Math.sin(i)*m,d+r*Math.cos(i)*m))}let _=(e,t)=>n(e,t)&&c.every(n=>Math.hypot(n.x-e,n.z-t)>=Ki);g.every(e=>_(e.x,e.z))&&g.forEach((t,n)=>{let r=Math.atan2(h.x-t.x,h.z-t.z)+e.range(-.08,.08),i=n===0&&e.next()<.5?`wave`:`idle`;c.push(Fa(e,t.x,t.z,t.y,r,i,n===f-1&&e.next()<.3))})}}function Wa(e){let t=e.spectators,n=Math.max(t.length,1),r=t.reduce((e,t)=>e+t.x,0)/n,i=t.reduce((e,t)=>e+t.y,0)/n,a=t.reduce((e,t)=>e+t.z,0)/n,o=t.reduce((e,t)=>Math.max(e,Math.hypot(t.x-r,t.y-i,t.z-a)),0)+2;return{...e,x:r,y:i,z:a,radiusM:o}}function Ga(e){let t=Si(e.quality),n={clusters:[],fires:[],walkers:[],stations:[]};if(!t.enabled)return n;let{route:r,heightAt:i}=e,a=P(),o=(t,n)=>(e.trails??[]).some(e=>e.mayBeWithin(t,n,e.widthM)&&e.nearest(t,n,a,e.widthM).distanceM<e.widthM/2+Ra),s=(t,n)=>za(e.landmarks,t,n,e.setPieces)||o(t,n),c=t.density*Ci[e.timeOfDay],l=(t,n)=>!s(t,n)&&!e.excluded?.(t,n)&&!(e.lamps&&ja(e.lamps,t,n)),u=r.widthM/2,d=m(),f=(e,t)=>{r.sampleAt(e,d);let n=d.position.x+d.right.x*t,a=d.position.z+d.right.z*t,o=Math.sign(t)||1,s=Math.atan2(-o*d.right.x,-o*d.right.z);return{x:n,z:a,y:i(n,a),yaw:s}},p=F(e.seed,`crowd`),h=gi(e.landmarks,e.trails,e.setPieces),g=null,_=1;for(let i of e.landmarks.filter(e=>e.kind===`lodge`)){let a=Ia(r,i.x,i.z);if(a.dM>Vi)continue;g=a.sM,r.sampleAt(a.sM,d),_=Math.sign((i.x-d.position.x)*d.right.x+(i.z-d.position.z)*d.right.z)||1;let o=[],s=Ba(r,e.landmarks,a.sM),m=(e,t)=>{let n=f(e,t);return n.y+=vi(h,n.x,n.z),n};for(let n of[-1,1]){let r=s.size?s.get(n):void 0;if(s.size&&!r)continue;let i=Math.max(a.sM-Mi,r?r[0]+.5:-1/0),d=Math.min(a.sM+Ni,r?r[1]:1/0);for(let e=0;e<Ii.length;e++)Ha(p,m,l,{fromM:i+e%2*.5,toM:d,spacingM:Li,lateralM:n*(u+Pi+e*Fi),fill:Ii[e]*c,first:e===0},`stadium`,t.cowbells,o);Ua(F(e.seed,`crowd-stadium-groups-${n}`),m,l,n,u+Pi+(Ii.length-1)*Fi,i,d,c,o)}o.length&&n.clusters.push(Wa({id:`stadium-${n.clusters.length}`,kind:`stadium`,sM:a.sM,spectators:o}));break}let v=(e,t)=>{let n=Math.abs(e-t);return r.loop?Math.min(n,r.lengthM-n):n},y=F(e.seed,`crowd-stands`);for(let i of e.stands??Na(r)){if(g!==null&&(v(g,i.fromM)<Ca||v(g,i.toM)<Ca))continue;let e=i.side?[i.side]:[-1,1],a=i.rows??2,o=i.firstRowM??Pi,s=(i.fill??1)*c;for(let c=i.fromM;c<i.toM-1;c+=Sa){let d=Math.min(c+Sa,i.toM),p=[];for(let n of e)for(let e=0;e<a;e++)Ha(y,f,l,{fromM:c+e%2*.7,toM:d,spacingM:xa,lateralM:n*(u+o+e*Fi),fill:(e===0?.85:.5)*s,first:e===0},`stand`,t.cowbells,p);p.length&&n.clusters.push(Wa({id:`stand-${n.clusters.length}`,kind:`stand`,sM:r.wrap((c+d)/2),spectators:p}))}}if(r.lengthM>=Ta){let i=F(e.seed,`crowd-stations`),a=Math.max(1,Math.round(r.lengthM/Ea)-1);for(let e=1;e<=a;e++){let o=r.lengthM*e/(a+1),s=o,l=1/0;for(let e=o-Da;e<=o+Da;e+=20){let t=0;for(let n=-15;n<=15;n+=5)t=Math.max(t,Math.abs(r.gradientAt(r.wrap(e+n))));t<l-.002&&(l=t,s=e)}let d=r.wrap(s),p=[],m=[];for(let e of[-1,1]){let t=e*2.2/2,n=f(d+t,1*(u+Oa));p.push({x:n.x,y:n.y,z:n.z,yaw:n.yaw});for(let e of[-.5,.45]){let n=f(d+t+e,1*(u+ka)),r=Fa(i,n.x,n.z,n.y,n.yaw,`serve`,!1);r.jacket=-1-m.length%ki.length,m.push(r)}}let h=Math.round(8*c);for(let e=0;e<h;e++){let e=f(d+i.range(4,14)*(i.next()<.5?-1:1),1*(u+i.range(1.4,3))),n=e.yaw+i.range(-.4,.4);m.push(Fa(i,e.x,e.z,e.y,n,Pa(i,`climb`,t.cowbells)))}n.stations.push({name:Ai[(e-1)%Ai.length],sM:d,tables:p}),n.clusters.push(Wa({id:`station-${n.clusters.length}`,kind:`station`,sM:d,spectators:m}))}}let b=F(e.seed,`crowd-climbs`),x=[],S=Zi;for(let e=S/2;e<=r.lengthM-(r.loop?0:S/2);e+=10){let t=0;for(let n=-3;n<=3;n++)t+=r.gradientAt(r.wrap(e+n*S/6));x.push({sM:e,g:t/7})}x.sort((e,t)=>t.g-e.g);let C=[],w=(e,t)=>{let n=Math.abs(e-t);return r.loop?Math.min(n,r.lengthM-n):n},T=t=>{let n={x:0,z:0};return r.positionXZ(t,n),(e.trails??[]).some(e=>La.includes(e.id)&&e.mayBeWithin(n.x,n.z,e.widthM)&&e.nearest(n.x,n.z,a,e.widthM).distanceM<e.widthM/2+Ra)};for(let e of x){if(C.length>=t.climbs||e.g<Qi)break;T(e.sM)||C.some(t=>w(t,e.sM)<$i)||g!==null&&w(g,e.sM)<ea||C.push(e.sM)}C.sort((e,t)=>e-t);for(let i of C){let a=i+S/4,o=b.next()<.5?-1:1,l=[],d=Math.round(na*c),p=0;for(;l.length<d&&p++<d*4;){let n=b.next()<.68?o:-o,r=a+b.range(-24,ta),i=b.range(ra[0],ra[1]),c=Math.min(1+Math.floor(b.next()*3.2),d-l.length);for(let a=0;a<c;a++){let o=f(r+a*b.range(.7,1.1),n*(u+i+b.range(-.3,.4)));s(o.x,o.z)||e.excluded?.(o.x,o.z)||l.some(e=>Math.hypot(e.x-o.x,e.z-o.z)<.7)||l.push(Fa(b,o.x,o.z,o.y,o.yaw+b.range(-.35,.35),Pa(b,`climb`,t.cowbells)))}}l.length&&n.clusters.push(Wa({id:`climb-${n.clusters.length}`,kind:`climb`,sM:r.wrap(a),spectators:l}))}let E=F(e.seed,`crowd-fires`);for(let{piece:t,sM:a}of oa(r,e.setPieces)){let e=Math.cos(t.rotationY),r=Math.sin(t.rotationY),o=(n,i)=>({x:t.x+(n*e+i*r)*t.scale,z:t.z+(-n*r+i*e)*t.scale}),s=aa(t);n.fires.push({...s,y:i(s.x,s.z)});let l=o(ia.x+.95,ia.z+.55),u=o(sa.x,sa.z),d=e=>Math.atan2(s.x-e.x,s.z-e.z),f=[Fa(E,l.x,l.z,i(l.x,l.z),d(l),`grill`,!1),Fa(E,u.x,u.z,i(u.x,u.z),d(u),`sit`,!1)];if(c>.7){let e=o(ia.x+.4,ia.z+1.3);f.push(Fa(E,e.x,e.z,i(e.x,e.z),d(e),`grill`,!0))}n.clusters.push(Wa({id:`shelter-${n.clusters.length}`,kind:`shelter`,sM:a,spectators:f}))}let D=F(e.seed,`crowd-market`),O=u+1.2;for(let a of e.setPieces){if(!a.assetId.startsWith(`market-`))continue;let s=Ia(r,a.x,a.z,8);if(s.dM>ca)continue;let c=Math.cos(a.rotationY),l=Math.sin(a.rotationY),u=(e,t)=>({x:a.x+(e*c+t*l)*a.scale,z:a.z+(-e*l+t*c)*a.scale}),d=e.setPieces.filter(e=>e!==a),f=u(0,la),p=[Fa(D,f.x,f.z,i(f.x,f.z),a.rotationY,`serve`,!1)],m=Math.round(1+D.next()*2*Math.min(t.density,1));for(let t=0;t<m;t++){let t=u(D.range(-1.3,da),D.range(ua[0],ua[1]));if(Ia(r,t.x,t.z,4).dM<O||za(e.landmarks,t.x,t.z,d)||o(t.x,t.z))continue;let n=a.rotationY+Math.PI+D.range(-.4,.4);p.push(Fa(D,t.x,t.z,i(t.x,t.z),n,`idle`,D.next()<.3))}n.clusters.push(Wa({id:`market-${n.clusters.length}`,kind:`market`,sM:s.sM,spectators:p}))}let k=F(e.seed,`crowd-town`);for(let t of e.towns??[]){let e=[],a=[];for(let e of t.streets){let t=e.points;if(!t)continue;let n=[],r=e.setbackM-pa,i=fa/Math.max(c,.05);for(let e=1;e<t.length;e++){let[a,o]=t[e-1],[s,c]=t[e],l=Math.hypot(s-a,c-o),u=(s-a)/l,d=(c-o)/l;for(let e=k.range(0,i);e<l;e+=i*k.range(.7,1.3)){let t=(k.next()<.5?-1:1)*r*k.range(.75,1);n.push({x:a+u*e-d*t,z:o+d*e+u*t})}}a.push({id:e.id,list:n})}let o=[],l=Math.round(ma*Math.min(c,1.5));for(let e=0;e<l*6&&o.length<l;e++){let e=k.range(0,2*Math.PI),n=ha*Math.sqrt(k.next());o.push({x:t.x+Math.cos(e)*n,z:t.z+Math.sin(e)*n})}a.push({id:`torget`,list:o});for(let{id:o,list:c}of a){let a=[];for(let t of c){if(s(t.x,t.z)||e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<4))continue;let n=k.int(ga[0],ga[1]),r=k.range(_a[0],_a[1]),o=k.range(0,2*Math.PI),c=[];for(let e=0;e<n;e++){let a=o+e/n*2*Math.PI+k.range(-.25,.25),l=t.x+Math.sin(a)*r,u=t.z+Math.cos(a)*r;if(s(l,u))continue;let d=k.next()<.2?`wave`:`idle`,f=e===n-1&&k.next()<.33;c.push(Fa(k,l,u,i(l,u),a+Math.PI,d,f))}c.length<2||(e.push(t),a.push(...c))}if(!a.length)continue;let l=a.reduce((e,t)=>e+t.x,0)/a.length,u=a.reduce((e,t)=>e+t.z,0)/a.length;n.clusters.push(Wa({id:`town-${t.id}-${o}`,kind:`town`,sM:Ia(r,l,u,8).sM,spectators:a}))}}let A=F(e.seed,`crowd-walkers`),j=g??0,M=j+40,N=1/0;for(let e=j+40;e<=j+1400&&!(!r.loop&&e+ya>r.lengthM);e+=40){let t=0;for(let n=e;n<=e+ya;n+=20)t=Math.max(t,Math.abs(r.gradientAt(r.wrap(n))));t<N-.004&&(N=t,M=e)}let ee=-_;for(let e=0;e<t.walkers;e++){let t=e%2==0?`dog`:`pulka`,r=Fa(A,0,0,0,0,`walk`,!1),i=t===`pulka`?Fa(A,0,0,0,0,`sit`,!0):null;n.walkers.push({id:`walker-${e+1}`,kind:t,fromM:M,toM:M+ya,lateralM:ee*(u+va+e%2*.9),speedMps:A.range(ba[0],ba[1]),offsetM:A.range(0,2*ya),person:r,child:i,dogColor:A.int(0,Oi.length-1)})}return n}function Ka(e,t,n={sM:0,direction:1}){let r=e.toM-e.fromM,i=((e.offsetM+e.speedMps*t)%(2*r)+2*r)%(2*r);return i<r?(n.sM=e.fromM+i,n.direction=1):(n.sM=e.toM-(i-r),n.direction=-1),n}var J=st(),qa=`/app/assets/characters`;function Ja(e){return{lod0:`${qa}/askadare-meshy${e?`-512`:``}.glb`,lod1:`${qa}/askadare-meshy-lod1.glb`}}var Ya=.1,Xa=.17,Za=.9,Qa=[{id:`hejare`,backpack:!0,mug:!1,scale:1,vest:null,clips:[`Cheer`,`Wave`]},{id:`utan`,backpack:!1,mug:!1,scale:1,vest:null,clips:[`Idle`,`Wave`]},{id:`funktionar`,backpack:!1,mug:!0,scale:1,vest:ki[0]??null,clips:[`Offer`]},{id:`barn`,backpack:!1,mug:!1,scale:.62,vest:null,clips:[`Cheer`,`Idle`]}];function $a(e){return Qa.find(t=>t.id===e)}function eo(e,t,n,r,i,a){let o=new B(n??`#ffffff`),s=new B(r??`#ffffff`),c=new I(+!!n,+!!r,0);e.onBeforeCompile=e=>{e.uniforms.uMask={value:t},e.uniforms.uJacket={value:o},e.uniforms.uHat={value:s},e.uniforms.uOn={value:c},e.uniforms.uFill={value:i},e.uniforms.uStraps={value:+!!a},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uMask;
uniform vec3 uJacket;
uniform vec3 uHat;
uniform vec3 uOn;
uniform float uFill;
uniform float uStraps;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  vec3 mk = texture2D(uMask, vMapUv).rgb;
  vec3 base = diffuseColor.rgb;
  float lum = dot(base, vec3(0.2126, 0.7152, 0.0722));
  // Jackans orange är mycket mättad och har nästan inget blått; hudens, hårets och halsdukens orange har det. Mössans blå
  // har mer blått än rött, medan snöflingorna (vita) och huden inte har det.
  float rj = (base.r - base.g) / max(base.r, 1e-3);
  float jacketness = smoothstep(0.4, 0.55, rj) * (1.0 - smoothstep(0.06, 0.12, base.b / max(base.r, 1e-3)));
  float bluish = smoothstep(0.3, 0.5, (base.b - base.r) / max(base.b, 1e-3));
  float wJ = mk.r * jacketness * uOn.x;
  float wH = mk.g * bluish * uOn.y;
  vec3 jac = uJacket * min(lum / ${Ya.toFixed(3)}, 1.6);
  vec3 hat = uHat * min(lum / ${Xa.toFixed(3)}, 1.6);
  // Remmarna (maskens blå kanal) är målade i färgbilden: i former utan ryggsäck målas de över med jackans färg.
  float wS = mk.b * uStraps;
  vec3 jacS = uOn.x > 0.5 ? uJacket : vec3(0.45, 0.055, 0.007);
  diffuseColor.rgb = mix(mix(mix(base, jac, wJ), hat, wH), jacS, wS);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += (diffuseColor.rgb * 0.85 + vec3(0.14, 0.14, 0.17)) * uFill;`)},e.customProgramCacheKey=()=>`askadare-recolor`,e.needsUpdate=!0}function to(e){let t=null,n=null;return e.traverse(e=>{let r=e.material;r?.map&&(t=r.map,n=r.aoMap)}),{color:t,mask:n}}function no(e,t,n,r){let{kind:i}=r,a=i.vest??r.jacket,o=r.clip===`Cheer`||r.clip===`Wave`,s=[],c=null,l=null;return{lods:e.map(e=>{let u=an(e);u.traverse(e=>{let t=e;if(!t.isMesh)return;t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1,e.name.startsWith(`Ryggsack`)&&(t.visible=i.backpack),e.name.startsWith(`Mugg`)&&(t.visible=i.mug);let o=t.material;e.name.startsWith(`Mugg`)?(l||(l=o.clone(),s.push(l)),t.material=l):(c||(c=o.clone(),c.map=n.color,c.aoMap=null,c.roughness=.85,c.metalness=0,n.mask&&eo(c,n.mask,a,r.hat,r.fill,!i.backpack),s.push(c)),t.material=c)}),u.scale.setScalar(r.scale*i.scale);let d=new qt(u),f=t.find(e=>e.name===r.clip)??t[0],p=t.find(e=>e.name===`Idle`);return{root:u,mixer:d,action:d.clipAction(f),idle:o&&p?d.clipAction(p):null,head:u.getObjectByName(`Head`)??null,neck:u.getObjectByName(`Neck`)??null,neckTurn:0,headTurn:0}}),materials:s,speed:r.speed,phase:r.phase,clip:r.clip,reacts:o,react:0}}function ro(e){for(let t of e.lods)t.mixer.stopAllAction(),t.root.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()});for(let t of e.materials)t.dispose()}function io(e){e.neck&&e.neck.rotateY(-e.neckTurn),e.head&&e.head.rotateY(-e.headTurn),e.neckTurn=0,e.headTurn=0}function ao(e,t,n,r,i){if(io(t),t.action.isRunning()||t.action.play(),t.idle&&(t.idle.isRunning()||t.idle.play(),t.action.setEffectiveWeight(e.react),t.idle.setEffectiveWeight(1-e.react)),t.mixer.setTime((n+e.phase)*e.speed),t.head&&t.neck){let e=t.root.position,n=Math.atan2(r-e.x,i-e.z)-t.root.rotation.y,a=Math.max(-.9,Math.min(Za,Math.atan2(Math.sin(n),Math.cos(n))));t.neckTurn=a*.3,t.headTurn=a*.7,t.neck.rotateY(t.neckTurn),t.head.rotateY(t.headTurn)}}function oo(e,t,n){e.react+=(t-e.react)*n}function so(e,t){e.lods.forEach((e,n)=>{e.root.visible=n===t})}function co(e,t,n,r,i){for(let a of e.lods)a.root.position.set(t,n,r),a.root.rotation.y=i}var lo=80,uo=1.2,fo=400,po=3,mo=6,ho=40,go=.85,_o=[4,7],vo=.8,yo=5,bo=.85,xo=30,So=30,Co=34,wo=[[1.555,2.449,.019],[1.356,3.037,-1.244],[.775,2.778,-.711],[-.828,3.806,-.876],[-1.263,4.524,.132],[-.437,4.655,.708],[.087,5.284,.66]],To=52,Eo=20,Do=3,Oo=450,ko=120,Ao=28,jo=110,Mo=35,No=[2,4];function Po(e,t,n){let r=1/0,i=0,a={x:0,z:0};for(let o=0;o<=e.lengthM;o+=5){e.positionXZ(o,a);let s=Math.hypot(a.x-t,a.z-n);s<r&&(r=s,i=o)}return{sM:i,distanceM:r}}function Fo(e){let t={birds:[],crows:[],foxes:[],herds:[]};if(e.quality===`low`)return t;let{route:n}=e,r=n.lengthM,i=m(),a=(e,t)=>{let i=Math.abs(e-t);return n.loop?Math.min(i,r-i):i},o=F(e.seed,`wildlife`),s=[];for(let e=lo;e<=r-lo;e+=10){let t=0;for(let r=-40;r<lo/2;r+=5)n.sampleAt(n.wrap(e+r),i),t+=i.curvature*5;s.push({sM:e,turn:t})}s.sort((e,t)=>Math.abs(t.turn)-Math.abs(e.turn));let c=[];for(let e of s){if(c.length>=mo||Math.abs(e.turn)<uo)break;c.some(t=>a(t.sM,e.sM)<fo)||c.push(e)}let l=Pr(o,c,{min:Math.min(1,c.length),max:po,spacingM:fo,...n.loop?{loopLengthM:r}:{}}).map(e=>({...e,sM:Math.min(Math.max(e.sM+o.range(-40,ho),0),r)}));for(let r of l.sort((e,t)=>e.sM-t.sM)){n.sampleAt(n.wrap(r.sM),i);let a=t=>e.heightAt(i.position.x+i.right.x*t*8,i.position.z+i.right.z*t*8),s=a(-1)<a(1)?-1:1,c=o.int(3,5);t.birds.push({id:`ripor-${t.birds.length+1}`,sM:r.sM,side:s,birds:Array.from({length:c},()=>({alongM:o.range(-3,4),lateralM:s*(n.widthM/2+o.range(2.5,6)),heading:o.range(-.5,.5),phase:o.next()}))})}for(let a of e.setPieces.filter(e=>e.assetId===`crowtree-a`)){let o=1/0,s=0,c={x:0,z:0};for(let e=0;e<=r;e+=5){n.positionXZ(e,c);let t=Math.hypot(c.x-a.x,c.z-a.z);t<o&&(o=t,s=e)}n.sampleAt(n.wrap(s),i);let l=Math.hypot(a.x-i.position.x,a.z-i.position.z)||1,u=F(e.seed,`wildlife-crows:${Math.round(a.x)}:${Math.round(a.z)}`);if(u.next()>=go)continue;let d=wo.map(e=>({q:e,k:u.next()})).sort((e,t)=>e.k-t.k).slice(0,u.int(_o[0],_o[1])).map(e=>e.q),f=Math.cos(a.rotationY),p=Math.sin(a.rotationY);t.crows.push({id:`kråkor-${t.crows.length+1}`,sM:s,awayX:(a.x-i.position.x)/l,awayZ:(a.z-i.position.z)/l,tangentX:i.tangent.x,tangentZ:i.tangent.z,reach:o<120,crows:d.map(([e,t,n])=>({x:a.x+(e*f+n*p)*a.scale,y:a.y+t*a.scale,z:a.z+(-e*p+n*f)*a.scale,yaw:u.range(-Math.PI,Math.PI),phase:u.next(),heading:u.range(-.5,.5)}))})}for(let r of e.crowPerches??[]){let a=F(e.seed,`wildlife-crows:perch:${r.id}`);if(a.next()>=r.chance)continue;let o=Math.min(a.int(r.count[0],r.count[1]),r.points.length),s=r.points.map(e=>({p:e,k:a.next()})).sort((e,t)=>e.k-t.k).slice(0,o).map(e=>e.p),c=s.reduce((e,t)=>e+t[0],0)/s.length,l=s.reduce((e,t)=>e+t[2],0)/s.length,u=Po(n,c,l);n.sampleAt(n.wrap(u.sM),i);let d=Math.hypot(c-i.position.x,l-i.position.z)||1;t.crows.push({id:`kråkor-${t.crows.length+1}`,sM:u.sM,awayX:(c-i.position.x)/d,awayZ:(l-i.position.z)/d,tangentX:i.tangent.x,tangentZ:i.tangent.z,reach:u.distanceM<120,crows:s.map(([e,t,n])=>({x:e,y:t,z:n,yaw:a.range(-Math.PI,Math.PI),phase:a.next(),heading:a.range(-.5,.5)}))})}let u=t=>{n.sampleAt(n.wrap(t),i);let r=i.position.y,a=0;for(let t of[-30,-20,-10,10,20,30]){let n=i.position.x+i.right.x*t,o=i.position.z+i.right.z*t;a=Math.max(a,Math.abs(e.heightAt(n,o)-r))}return a},d=[];for(let e=r*.15;e<=r*.85;e+=50){if(Math.abs(e/r-.5)<.08||l.some(t=>a(t.sM,e)<300)||u(e)>=Do)continue;let t=0;for(let r=-100;r<=100;r+=20)t+=Math.abs(n.gradientAt(n.wrap(e+r)));d.push({sM:e,score:t*10+u(e)})}d.sort((e,t)=>e.score-t.score);let f=o.next()<.5?-1:1,p=d.length?d.slice(0,yo)[o.int(0,Math.min(yo,d.length)-1)]:void 0;p&&o.next()<vo&&t.foxes.push({id:`raven`,sM:p.sM,side:f});let h=e.setPieces.filter(e=>e.assetId.startsWith(`reindeer`)),g=[];for(let e of h){let t=g.find(t=>Math.hypot(t[0].x-e.x,t[0].z-e.z)<ko);t?t.push(e):g.push([e])}let _={x:0,z:0},v=(e,t)=>{let i=1/0;for(let a=0;a<=r;a+=10)n.positionXZ(a,_),i=Math.min(i,Math.hypot(_.x-e,_.z-t));return i};for(let i of g){let a=i.reduce((e,t)=>e+t.x,0)/i.length,o=i.reduce((e,t)=>e+t.z,0)/i.length,s=1/0,c=0,l=0;for(let e=0;e<=r;e+=5){n.positionXZ(e,_);let t=Math.hypot(_.x-a,_.z-o);t<s&&(s=t,c=_.x,l=_.z)}if(s>Oo)continue;let u=(a-c)/(s||1),d=(o-l)/(s||1),f=F(e.seed,`wildlife-herd:${Math.round(a)}:${Math.round(o)}`),p=[],m=f.next()<bo?f.int(No[0],No[1]):0;for(let e=0;e<m*6&&p.length<m;e++){let e=f.range(.5,.8)*s,t=f.range(-25,25),n=a-u*e-d*t,r=o-d*e+u*t;v(n,r)<Ao||i.some(e=>Math.hypot(e.x-n,e.z-r)<6)||p.some(e=>Math.hypot(e.x-n,e.z-r)<4)||p.push({x:n,z:r,phase:f.next(),heading:f.range(-Math.PI,Math.PI)})}p.length&&t.herds.push({id:`renar-${t.herds.length+1}`,animals:p,fleeX:u,fleeZ:d})}return t}function Io(e,t,n){let r=n-t;if(!e.loop)return r;let i=e.lengthM,a=(r%i+i)%i;return a>i/2&&(a-=i),a}var Lo=m();function Ro(e,t,n,r,i,a){let o=t.birds[n],s=Io(e,r,t.sM+o.alongM);e.sampleAt(e.wrap(t.sM+o.alongM),Lo);let c=Lo,l=Math.min(Math.max((24+o.phase*4-s)/xo,0),2),u=t.side,d=l*16,f=l*10*(1+o.heading),p=c.position.x+c.right.x*o.lateralM,m=c.position.z+c.right.z*o.lateralM;a.x=p+c.right.x*u*d+c.tangent.x*f,a.z=m+c.right.z*u*d+c.tangent.z*f;let h=i(p,m),g=l>0?4.5*Math.sin(Math.min(l,1)*Math.PI*.5)+3*Math.max(l-1,0):0,_=l>0?i(a.x,a.z)+1.5*Math.min(l*4,1):-1/0;a.y=Math.max(h+.05+g,_);let v=c.right.x*u*16+c.tangent.x*10,y=c.right.z*u*16+c.tangent.z*10;return a.yaw=l>0?Math.atan2(v,y):Math.atan2(c.tangent.x,c.tangent.z)+o.heading*3,a.scale=l>=1.6||s<-60?0:1,a.motion=l>0?`fly`:`perch`,a}function zo(e,t,n,r,i,a){let o=t.crows[n],s=t.reach?Io(e,r,t.sM):1/0,c=Math.min(Math.max((So+o.phase*8-s)/Co,0),2.4),l=c*22*(1+o.heading*.6),u=c*14*(1+o.heading),d=Math.sin(c*5+o.phase*6.28)*2*Math.min(c,1);a.x=o.x+t.awayX*l+t.tangentX*u-t.awayZ*d,a.z=o.z+t.awayZ*l+t.tangentZ*u+t.awayX*d;let f=c>0?7*Math.sin(Math.min(c,1)*Math.PI*.5)+4*Math.max(c-1,0):0,p=c>0?i(a.x,a.z)+2.5*Math.min(c*4,1):-1/0;a.y=Math.max(o.y+f,p);let m=t.awayX*22*(1+o.heading*.6)+t.tangentX*14*(1+o.heading),h=t.awayZ*22*(1+o.heading*.6)+t.tangentZ*14*(1+o.heading),g=Math.min(Math.max(c/.25,0),1),_=Math.atan2(m,h)-o.yaw;return _=((_+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,a.yaw=o.yaw+_*g,a.scale=c>=2||s<-90?0:1,a.motion=c>0?`flap`:`roost`,a}var Bo=m();function Vo(e,t,n){let r=(To-Io(e,n,t.sM))/36;return-t.side*Eo*(1-2*Math.min(Math.max(r,0),1.6))}function Ho(e,t,n,r,i){let a=Io(e,n,t.sM);e.sampleAt(e.wrap(t.sM),Bo);let o=Bo,s=(To-a)/36,c=Vo(e,t,n);i.x=o.position.x+o.right.x*c,i.z=o.position.z+o.right.z*c,i.y=r(i.x,i.z);let l=t.side;return i.yaw=Math.atan2(o.right.x*l,o.right.z*l),i.scale=a>130||s>1.6||a<-20?0:1,i.motion=s>0?`trot`:`graze`,i}function Uo(e,t,n,r,i,a){let o=e.animals[t],s=Math.hypot(o.x-r.x,o.z-r.z),c=Math.min(Math.max((jo-s)/70,0),1),l=c*c*(3-2*c),u=2*Math.PI/90,d=o.heading+(n+o.phase*90)*u,f=Math.cos(d)*3,p=Math.sin(d)*3;a.x=o.x+f*(1-l)+e.fleeX*Mo*l,a.z=o.z+p*(1-l)+e.fleeZ*Mo*l,a.y=i(a.x,a.z);let m=-Math.sin(d),h=Math.cos(d);return a.yaw=Math.atan2(m*(1-l)+e.fleeX*l*3,h*(1-l)+e.fleeZ*l*3),a.scale=1,a.motion=l>=.98?`graze`:l>.05?`trot`:`amble`,a}var Wo=[`crowd`,`walker`,`ptarmigan`,`crow`,`fox`,`reindeer`],Go=25,Ko=.3,qo=.5,Jo=.5,Yo=()=>({x:0,y:0,z:0,yaw:0,scale:0,motion:`graze`}),Xo=()=>({visible:!0,sM:0,lateralM:1/0,radiusM:0});function Zo(e){let{route:t,heightAt:n}=e;return[{id:`crowd`,quality:Ar,marginM:Jo,createState:e=>({visible:!0,sM:e.cluster.sM,lateralM:e.nearestLateralM,radiusM:Ko}),evaluate:(e,t,n)=>n},{id:`walker`,quality:Ar,marginM:Jo,createState:e=>({...Xo(),lateralM:e.walker.lateralM,radiusM:Ko,direction:1}),evaluate(e,t,n){return Ka(e.walker,t.timeS,n),n}},{id:`ptarmigan`,quality:Ar,createState:e=>{let t=1/0;for(let n of e.flock.birds)Math.abs(n.lateralM)<Math.abs(t)&&(t=n.lateralM);return{...Xo(),sM:e.flock.sM,lateralM:t,radiusM:qo,poses:e.flock.birds.map(Yo)}},evaluate(e,r,i){for(let a=0;a<i.poses.length;a++)Ro(t,e.flock,a,r.distanceM,n,i.poses[a]);return i}},{id:`crow`,quality:Ar,createState:e=>({...Xo(),sM:e.flock.sM,poses:e.flock.crows.map(Yo)}),evaluate(e,r,i){for(let a=0;a<i.poses.length;a++)zo(t,e.flock,a,r.distanceM,n,i.poses[a]);return i}},{id:`fox`,quality:Ar,nearM:Go,createState:e=>({...Xo(),sM:e.run.sM,radiusM:qo,poses:[Yo()]}),evaluate(e,r,i){return Ho(t,e.run,r.distanceM,n,i.poses[0]),i.lateralM=Vo(t,e.run,r.distanceM),i.visible=i.poses[0].scale>0,i}},{id:`reindeer`,quality:Ar,createState:e=>({...Xo(),poses:e.herd.animals.map(Yo)}),evaluate(e,t,r){for(let i=0;i<r.poses.length;i++)Uo(e.herd,i,t.timeS,t,n,r.poses[i]);return r}}]}function Qo(e,t,n){let r=[],i={aheadM:1/0,behindM:1/0};for(let n of t.clusters)r.push({id:n.id,type:`crowd`,sM:n.sM,...i,cluster:n,nearestLateralM:$o(e,n)});for(let e of t.walkers)r.push({id:e.id,type:`walker`,sM:e.fromM,...i,walker:e});for(let e of n.birds)r.push({id:e.id,type:`ptarmigan`,sM:e.sM,...i,flock:e});for(let e of n.crows)r.push({id:e.id,type:`crow`,sM:e.sM,...i,flock:e});for(let e of n.foxes)r.push({id:e.id,type:`fox`,sM:e.sM,aheadM:131,behindM:21,run:e});for(let e of n.herds)r.push({id:e.id,type:`reindeer`,sM:0,...i,herd:e});return r}function $o(e,t){let n=m(),r=1/0,i=t.radiusM+60;for(let a of t.spectators){let o=0,s=NaN;for(let r=0;r<5;r++){e.sampleAt(e.wrap(t.sM+o),n);let r=a.x-n.position.x,c=a.z-n.position.z,l=r*n.tangent.x+c*n.tangent.z;if(Math.abs(l)<=.05){s=r*n.right.x+c*n.right.z;break}if(o+=l,Math.abs(o)>i)break}Number.isNaN(s)&&(s=es(e,t.sM,i,a.x,a.z,n)),Math.abs(s)<Math.abs(r)&&(r=s)}return r}function es(e,t,n,r,i,a){let o=1/0;for(let s=-n;s<=n;s+=1){e.sampleAt(e.wrap(t+s),a);let n=r-a.position.x,c=i-a.position.z;if(Math.abs(n*a.tangent.x+c*a.tangent.z)>.6)continue;let l=n*a.right.x+c*a.right.z;Math.abs(l)<Math.abs(o)&&(o=l)}return o}var ts=`dogpulka`,ns=300,rs=.035,is=1500,as=3,os=600,ss=.45,cs=.5,ls=.5;function us(e){let{route:t,setPieces:n}=e,r=F(e.seed,`event:dogpulka`),i=m(),a=t.widthM/2,o=ds(n),s=[];for(let n=os;n+ns<t.lengthM-os;n+=50){let c=(r.next()<.5?-1:1)*(a+va+.4),l=!0;for(let e=n;e<=n+ns&&l;e+=10)Math.abs(t.gradientAt(e))>rs&&(l=!1);for(let r=n;r<=n+ns&&l;r+=10){t.sampleAt(r,i);let n=i.position.x+i.right.x*c,a=i.position.z+i.right.z*c;(Math.abs(e.heightAt(n,a)-i.position.y)>ls||e.excluded?.(n,a)||o.near(n,a))&&(l=!1)}l&&s.push({sM:n+ns/2,from:n,lateralM:c})}let c=[];for(let e of Pr(r,s,{min:0,max:as,spacingM:is})){let t=Fa(r,0,0,0,0,`walk`,!1),n=Fa(r,0,0,0,0,`sit`,!0);c.push({id:`pulka-hund-${c.length}`,type:ts,sM:e.from+ns/2,aheadM:500,behindM:270,walker:{id:`pulka-hund-${c.length}`,kind:`pulka`,fromM:e.from,toM:e.from+ns,lateralM:e.lateralM,speedMps:r.range(ba[0],ba[1]),offsetM:r.range(0,2*ns),person:t,child:n,dogColor:r.int(0,Oi.length-1)}})}return c}function ds(e){let t=new Map;for(let n of e){let e=Math.max(n.radiusM,1.5)+2.5;for(let r=Math.floor((n.x-e)/16);r<=Math.floor((n.x+e)/16);r++)for(let i=Math.floor((n.z-e)/16);i<=Math.floor((n.z+e)/16);i++){let e=`${r}:${i}`,a=t.get(e);a?a.push(n):t.set(e,[n])}}return{near:(e,n)=>(t.get(`${Math.floor(e/16)}:${Math.floor(n/16)}`)??[]).some(t=>Math.hypot(t.x-e,t.z-n)<Math.max(t.radiusM,1.5)+2.5)}}var fs={id:ts,quality:{low:{near:1,far:0,beams:!1},medium:{near:1,far:0,beams:!1},high:{near:2,far:0,beams:!1},ultra:{near:2,far:0,beams:!1}},marginM:cs,createState:e=>({visible:!0,sM:e.walker.fromM,lateralM:e.walker.lateralM,radiusM:ss,direction:1}),evaluate(e,t,n){return Ka(e.walker,t.timeS,n),n}},ps=320,ms=90,hs=38,gs=85,_s=4,vs=340,ys=6,bs=.25,xs=7,Ss=2,Cs=2500,ws=1.2;function Ts(e){let{route:t,heightAt:n,setPieces:r}=e,i=m(),a=m(),o=[];for(let s=540;s<t.lengthM-200;s+=40){t.sampleAt(s,i);let c=!0;t.sampleAt(s-vs,a);let l=i.position.x-a.position.x,u=i.position.z-a.position.z,d=Math.hypot(l,u);for(let e=20;e<vs&&c;e+=20)t.sampleAt(s-e,a),Math.abs(((a.position.x-i.position.x)*u-(a.position.z-i.position.z)*l)/d)>ys&&(c=!1);let f=[!0,!0];for(let t=-85;t<=gs&&c;t+=8){let a=i.position.x+i.right.x*t,o=i.position.z+i.right.z*t,s=n(a,o);Math.abs(s-i.position.y)>xs&&(c=!1),e.excluded?.(a,o)&&(c=!1);for(let e of r)if(De(e.assetId)){let t=e.x-i.position.x,n=e.z-i.position.z,r=t*i.right.x+n*i.right.z,a=t*i.tangent.x+n*i.tangent.z;Math.abs(r)<=gs&&Math.abs(a)<_s&&(c=!1)}else Math.hypot(e.x-a,e.z-o)<Math.max(e.radiusM,2)+6&&(c=!1);Math.abs(t)>=8&&Math.abs(t)<=46&&rt(e.world,a,o,s)>bs&&(f[t<0?0:1]=!1)}c&&!f[0]&&!f[1]&&(c=!1),c&&o.push({id:``,type:`elk`,sM:s,aheadM:470,behindM:150,toSide:f[0]&&f[1]?Ae(e.seed,Math.round(s),17)<.5?-1:1:f[0]?-1:1})}let s=Pr(F(e.seed,`event:elk`),o,{min:0,max:Ss,spacingM:Cs,...t.loop?{loopLengthM:t.lengthM}:{}});return s.forEach((e,t)=>e.id=`alg-${t}`),s}var Es=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)};function Ds(e,t,n,r,i,a){let o=vr(t,n,e.sM),s=e.toSide,c=Es((ps-o)/120),l=Es((ms-o)/50),u=-s*hs+2*s*hs*c+s*47*l,d=14*l,f=c>0&&c<1||l>0&&l<1;t.sampleAt(t.wrap(e.sM+d),i),a.sM=t.wrap(e.sM+d),a.lateralM=u,a.x=i.position.x+i.right.x*u,a.z=i.position.z+i.right.z*u,a.y=r(a.x,a.z),a.motion=f?`walk`:`stand`;let p,m;return l>0?(p=i.right.x*s+i.tangent.x*.3,m=i.right.z*s+i.tangent.z*.3):c>0&&c<1?(p=i.right.x*s,m=i.right.z*s):(p=-i.tangent.x-i.right.x*s*(c>=1?.8:-.8),m=-i.tangent.z-i.right.z*s*(c>=1?.8:-.8)),a.yaw=Math.atan2(-m,p),a.visible=!0,a}var Os={low:{near:1,far:0,beams:!1},medium:{near:1,far:0,beams:!1},high:{near:1,far:0,beams:!1},ultra:{near:2,far:0,beams:!1}};function ks(e,t){let n=m();return{id:`elk`,quality:Os,nearM:160,createState:e=>({visible:!0,sM:e.sM,lateralM:-e.toSide*hs,radiusM:ws,x:0,y:0,z:0,yaw:0,motion:`stand`}),evaluate:(r,i,a)=>Ds(r,e,i.sM,t,n,a)}}var As=`treesnow`,js=330,Ms=12,Ns=25,Ps=16,Fs=2.5,Is=7,Ls=70,Rs=30,zs=.3,Bs=.75,Vs=4.5;function Hs(e){let{route:t,world:n}=e,r=F(e.seed,`event:treesnow`),i=n.profile.vegetation.trees,a=i.map(e=>e.assetId.startsWith(`spruce`)&&e.role!==`small`);if(!a.some(Boolean))return[];let o=n.profile.vegetation.treeClearanceM,s=t.widthM/2,c=Qe(n),l=m(),u=Ns,d=[],f=new Map,p=Math.max(js,t.lengthM/Ms),h=(e,t)=>Math.floor((e-t)/128),g=(e,t)=>h(e-41,c.originX)===h(e+41,c.originX)&&h(t-41,c.originZ)===h(t+41,c.originZ);for(let e=p/2;e<t.lengthM;e+=p){let n=Math.min(Math.max(e+r.range(-.3,zs)*p,0),t.lengthM-1),i=n;for(let e=0;e<=80;e+=10){if(t.sampleAt(t.wrap(n+e),l),g(l.position.x,l.position.z)){i=t.wrap(n+e);break}if(t.sampleAt(t.wrap(n-e),l),g(l.position.x,l.position.z)){i=t.wrap(n-e);break}}t.sampleAt(i,l);let a={sM:i,x:l.position.x,z:l.position.z,tx:l.tangent.x,tz:l.tangent.z,rx:l.right.x,rz:l.right.z,best:null,bestGap:1/0};d.push(a);let o=Math.floor((a.x-41-c.originX)/128),s=Math.floor((a.x+41-c.originX)/128),u=Math.floor((a.z-41-c.originZ)/128),m=Math.floor((a.z+41-c.originZ)/128);for(let e=o;e<=s;e++)for(let t=u;t<=m;t++){let n=`${e}:${t}`,r=f.get(n);r?r.push(a):f.set(n,[a])}}let _=s+o+Math.min(...i.map(e=>e.crownRadiusM))*.5,v=(e,t,n,r=Ps)=>{let i=t-e.x,a=n-e.z,o=Math.abs(i*e.rx+a*e.rz);return Math.abs(i*e.tx+a*e.tz)<=u&&o<=Math.min(r,Ps)&&o>=_};for(let[e,r]of f){let[l,u]=e.split(`:`).map(Number),d=ee(n,c,{ix:l,iz:u},(e,t,n,c)=>{if(!a[n])return!1;let l=i[n];if(l.heightM*c<Is)return!1;let u=s+o+l.crownRadiusM*c+Fs;return r.some(n=>v(n,e,t,u))});for(let e=0;e<d.count;e++){let c=d.kinds[e];if(!a[c])continue;let l=e*7,u=d.instances[l],f=d.instances[l+2],p=d.instances[l+4],m=i[c],h=m.heightM*d.variants[e*3];if(h<Is)continue;let g=m.crownRadiusM*p;for(let e of r){if(!v(e,u,f))continue;let r=u-e.x,i=f-e.z,a=r*e.rx+i*e.rz;if(n.approxTrackDistance(u,f)<Math.abs(a)-2)continue;let c=Math.abs(a)-s-g-o;if(c>Fs||c>=e.bestGap)continue;let p=Math.sign(a)||1;e.bestGap=c,e.best={id:``,type:As,sM:t.wrap(e.sM+r*e.tx+i*e.tz),aheadM:Ls,behindM:Rs,x:u,y:d.instances[l+1],z:f,heightM:h,crownM:g,dirX:-e.rx*p,dirZ:-e.rz*p,lateralM:a,offsetS:0}}}}let y=[];for(let e of d)e.best&&(r.next()>=Bs||(e.best.id=`snogran-${y.length}`,e.best.offsetS=r.range(0,9),y.push(e.best)));return y}function Us(e,t,n){let r=Math.floor((t-e.offsetS)/9);return n.puff=r,n.puffStartS=e.offsetS+r*9,n}var Ws={id:As,quality:{low:{near:1,far:0,beams:!1},medium:{near:2,far:0,beams:!1},high:{near:3,far:0,beams:!1},ultra:{near:4,far:0,beams:!1}},createState:e=>({visible:!0,sM:e.sM,lateralM:e.lateralM,radiusM:e.crownM,puffStartS:-1/0,puff:0}),evaluate:(e,t,n)=>Us(e,t.timeS,n)},Gs=`icefisher`,Ks=[20,24,17,28],qs=15,Js=700,Ys=3,Xs=10,Zs=450,Qs=300,$s=80,ec=14,tc=46,nc=3.5,rc=.6,ic=.75,ac=.32,oc=1;function sc(e){let{route:t,world:n,setPieces:r}=e,i=F(e.seed,`event:icefisher`),a=m(),o=Pe(),s=[];for(let e=0;e<t.lengthM;e+=Xs){t.sampleAt(e,a);let c=i.next()<.5?-1:1;for(let t of Ks){let l=t*c,u=a.position.x+a.right.x*l,d=a.position.z+a.right.z*l;if(n.sampleRegions(u,d,o).iceEdgeM>-10||n.approxTrackDistance(u,d)<qs||r.some(e=>Math.hypot(e.x-u,e.z-d)<Math.max(e.radiusM,1)+6))continue;let f=Math.atan2(a.right.x*c,a.right.z*c),p=(i.next()<.5?1:-1)*Math.PI*.5;s.push({id:``,type:Gs,sM:e,aheadM:Zs,behindM:Qs,x:u,z:d,yaw:f+p+i.range(-.5,.5),lateralM:l,phase:i.next(),seed:i.next()});break}}let c=Pr(i,s,{min:1,max:Ys,spacingM:Js,...t.loop?{loopLengthM:t.lengthM}:{}});return c.forEach((e,t)=>e.id=`pimplare-${t}`),c}function cc(e,t,n,r){let i=((t+e.phase*$s)%$s+$s)%$s,a=Math.sin(e.yaw),o=Math.cos(e.yaw);if(r.x=e.x,r.z=e.z,r.y=n(e.x,e.z),r.yaw=e.yaw,r.holeX=e.x+a*rc,r.holeZ=e.z+o*rc,r.holeY=n(r.holeX,r.holeZ),r.fishX=r.holeX,r.fishY=-1,r.fishZ=r.holeZ,i<ec)r.action=`drill`,r.actionPhase=i/ec,r.augerX=r.holeX,r.augerZ=r.holeZ,r.augerY=r.holeY-.4*r.actionPhase,r.augerSpin=i*Math.PI*2;else{let s=i-tc,c=Math.floor((t+e.phase*$s)/$s);if(Ae(Math.floor(e.seed*1e6),c)<.6&&s>=0&&s<nc){r.action=`catch`,r.actionPhase=s/nc;let e=Math.sin(Math.min(r.actionPhase*1.6,1)*Math.PI*.5);r.fishX=r.holeX+(o*ac-a*rc*.6)*e,r.fishZ=r.holeZ+(-a*ac-o*rc*.6)*e,r.fishY=r.holeY+1.35*e}else r.action=`jig`,r.actionPhase=(i-ec)/66;r.augerX=r.holeX+o*ic,r.augerZ=r.holeZ-a*ic,r.augerY=n(r.augerX,r.augerZ)-.15,r.augerSpin=e.seed*Math.PI*2}return r}var lc={low:{near:1,far:0,beams:!1},medium:{near:2,far:0,beams:!1},high:{near:3,far:0,beams:!1},ultra:{near:3,far:0,beams:!1}};function uc(e){return{id:Gs,quality:lc,createState:e=>({visible:!0,sM:e.sM,lateralM:e.lateralM,radiusM:oc,x:e.x,y:0,z:e.z,yaw:e.yaw,action:`jig`,actionPhase:0,holeX:e.x,holeY:0,holeZ:e.z,augerX:e.x,augerY:0,augerZ:e.z,augerSpin:0,fishX:e.x,fishY:-1,fishZ:e.z}),evaluate:(t,n,r)=>cc(t,n.timeS,e,r)}}var dc=`skilift`,fc=3.6,pc=1.1,mc=2.4,hc=[`lifttbar-c3`,`lifttbar-c3b`,`lifttbar-c3c`],gc=1.5,_c=4,vc=1.6,yc=3,bc=5.5,xc=6,Sc=1.24;function Cc(e,t=0,n=0){let r=e.find(e=>e.assetId.startsWith(`liftdrive`)),i=e.find(e=>e.assetId.startsWith(`lifttop`));if(!r||!i)return[];let a=Math.cos(r.rotationY),o=-Math.sin(r.rotationY),s=e=>(e.x-r.x)*a+(e.z-r.z)*o,c=e.filter(e=>e.assetId.startsWith(`liftpost`)).sort((e,t)=>s(e)-s(t)),l=e.filter(e=>e.assetId.startsWith(`liftrope`)).sort((e,t)=>s(e)-s(t)),u=[r,...c,i].map(e=>({alongM:s(e),ropeY:e.y+fc})),d=u.slice(0,-1).map((e,t)=>{let n=l[t];return n?Number(n.assetId.replace(`liftrope-`,``).replace(`p`,`.`)):u[t+1].ropeY-e.ropeY});return[{id:`slapliften`,type:dc,sM:t,aheadM:1/0,behindM:1/0,x:r.x,z:r.z,rotationY:r.rotationY,lengthM:s(i),nodes:u,rises:d,salt:n===0?0:(n>>>0)%2147483647+1}]}function wc(e,t){let n=e.nodes,r=0;for(;r<n.length-2&&t>n[r+1].alongM;)r++;let i=n[r],a=n[r+1],o=Math.min(Math.max((t-i.alongM)/(a.alongM-i.alongM||1),0),1);return i.ropeY+e.rises[r]*o}function Tc(e){return 2*e.lengthM+2*Math.PI*pc}function Ec(e,t,n,r){let i=Math.cos(e.rotationY),a=Math.sin(e.rotationY);r.x=e.x+t*i+n*a,r.z=e.z-t*a+n*i}function Dc(e,t,n){let r=e.lengthM,i=Math.PI*pc,a,o,s;if(t<r)a=t,o=pc,s=0;else if(t<r+i){let e=(t-r)/pc;a=r+Math.sin(e)*pc,o=Math.cos(e)*pc,s=e}else if(t<2*r+i)a=r-(t-r-i),o=-1.1,s=Math.PI;else{let e=(t-2*r-i)/pc;a=-Math.sin(e)*pc,o=-Math.cos(e)*pc,s=Math.PI+e}Ec(e,a,o,n),n.y=wc(e,a),n.yaw=e.rotationY+s,n.scale=1}function Oc(e,t,n,r=0){let i=Math.imul(e+1,668265261)^Math.imul(t+7,374761393)^Math.imul(n+3,2654435761)^(r===0?0:Math.imul(r,2246822507));return i=Math.imul(i^i>>>15,739982445),i^=i>>>13,(i>>>0)/4294967296}function kc(e,t,n=0){let r=Oc(e,t,0,n);return r<.3?0:r<.8?1:2}function Ac(e,t,n,r){let i=Tc(e),a=i/14,o=e.lengthM-_c,s=e.rotationY,c=Math.atan2(Math.cos(s),-Math.sin(s));for(let s=0;s<14;s++){let l=s*a+mc*t,u=(l%i+i)%i,d=Math.floor(l/i),f=r.bars[s];Dc(e,u,f),u>=gc&&u<o&&kc(s,d,e.salt)>0&&(f.scale=Sc);for(let t=0;t<2;t++){let l=r.riders[s*2+t];l.scale=0;let f=(t===0?-1:1)*.42,p=(i-u+gc)%i,m=u<gc?d:d+1,h=kc(s,m,e.salt),g=p/a;if(t<h&&g<yc&&u>=gc){Ec(e,1.65-g*vc,pc+(h===2?f:0),l),l.y=n(l.x,l.z),l.yaw=c,l.scale=1,l.phase=`queue`,l.seed=Oc(s,m,t+1,e.salt);continue}let _=kc(s,d,e.salt);if(!(t>=_)){if(l.seed=Oc(s,d,t+1,e.salt),u>=gc&&u<o)Ec(e,u+.3,pc+(_===2?f:0),l),l.y=n(l.x,l.z),l.yaw=c,l.scale=1,l.phase=`ride`;else if(u>=o){let t=(u-o)/mc,r=Math.min(t/3,1),i=pc+7.9*r*r*(3-2*r),a=Math.max(t-2,0)*bc,s=o+1.5*Math.min(t,2)-a;if(s<xc)continue;Ec(e,s,i+(_===2?f*2:0),l),l.y=n(l.x,l.z),l.yaw=c+Math.PI*Math.min(Math.max((t-1)/2,0),1),l.scale=1,l.phase=`ski`}}}}return r}var jc={...Ar,low:{near:0,far:0,beams:!1}};function Mc(e){return{id:dc,quality:jc,createState:()=>({visible:!0,sM:0,lateralM:1/0,radiusM:0,bars:Array.from({length:14},()=>({x:0,y:0,z:0,yaw:0,scale:0})),riders:Array.from({length:28},()=>({x:0,y:0,z:0,yaw:0,scale:0,seed:0,phase:`ride`}))}),evaluate:(t,n,r)=>Ac(t,n.timeS,e,r)}}[...Wo];function Nc(e){let t=jr([Tr,...Zo({route:e.route,heightAt:e.heightAt}),Mc(e.heightAt),uc(e.heightAt),fs,Ws,ks(e.route,e.heightAt),ii(e.route,e.heightAt)],e.allowed),n=[...e.groomers??[],...Qo(e.route,e.crowd??{clusters:[],fires:[],walkers:[],stations:[]},e.wildlife??{birds:[],crows:[],foxes:[],herds:[]}),...Cc(e.setPieces??[],0,e.seed??0),...e.iceFishers??[],...e.dogPulkas??[],...e.treeSnow??[],...e.elks??[],...e.snowmobiles??[]];return new _r(e.route,t,n,e.quality)}var Pc=6,Fc=4;function Ic(e){return 22+3*e}function Lc(e){if(e.byteLength<16)throw Error(`Djurfilen har ${e.byteLength} byte, kortare än huvudet`);let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=String.fromCharCode(...e.subarray(0,4));if(n!==`SKDJ`||e[4]!==1)throw Error(`Okänd djurfil (${n}, version ${e[4]})`);let r=e[5],i=t.getUint16(6,!0),a=t.getUint32(8,!0),o=t.getUint32(12,!0),s=Pc+r,c=16+i*4,l=c+a*s;if(i===0||e.byteLength!==l+o*10)throw Error(`Djurfilen har ${e.byteLength} byte och ${i} grupper, väntade ${l+o*10} byte`);let u=Array.from({length:i},(e,n)=>t.getUint32(16+n*4,!0));if(u.reduce((e,t)=>e+t,0)!==o)throw Error(`Djurfilens grupper (${u.join(`, `)}) räknar inte upp till ${o} trianglar`);let d=Ic(r),f=new Uint8Array(o*d);for(let n=0;n<o;n++){let i=n*d,o=l+n*10;for(let l=0;l<3;l++){let u=t.getUint16(o+l*2,!0);if(u>=a)throw Error(`Djurfilens triangel ${n} pekar på hörn ${u} av ${a}`);let d=c+u*s;f.set(e.subarray(d,d+Pc),i+l*Pc),f.set(e.subarray(d+Pc,d+s),i+18+Fc+l*r)}f.set(e.subarray(o+6,o+10),i+18)}return{tris:f,cornerExtra:r,groups:u}}var Rc=[`djur-rav`,`djur-husky`,`djur-ren`],zc={"djur-rav":4,"djur-husky":4,"djur-ren":0};function Bc(e){if(e.length!==Rc.length)throw Error(`Väntade ${Rc.length} djurfiler, fick ${e.length}`);let[t,n,r]=Rc.map((t,n)=>{let r=Lc(e[n]);if(r.cornerExtra!==zc[t])throw Error(`${t}: ${r.cornerExtra} extra byte per hörn, väntade ${zc[t]}`);return r});return{fox:t,husky:n,reindeer:r}}function Vc(e,t){let n=new B(t),r=e.index?e.toNonIndexed():e;r!==e&&e.dispose();let i=r.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([n.r,n.g,n.b],e*3);return r.setAttribute(`color`,new K(a,3)),r.deleteAttribute(`uv`),r}function Hc(){let e=[Vc(new z(.075,.06,.42,10,1).translate(0,.21,0),`#8c949c`),Vc(new z(.022,.022,.85,6,1).translate(0,.84,0),`#a8aeb4`),Vc(new G(.42,.03,.03).translate(.05,1.2,0),`#a8aeb4`),Vc(new z(.03,.03,.14,6,1).translate(-.16,1.27,0),`#c8202a`),Vc(new z(.03,.03,.14,6,1).translate(.26,1.13,0),`#c8202a`)],t=Wt(e);return e.forEach(e=>e.dispose()),t}function Uc(){let e=[Vc(new At(.1,14).rotateX(-Math.PI/2).translate(0,.012,0),`#0e1a22`),Vc(new Ht(.1,.32,14,1).rotateX(-Math.PI/2).translate(0,.02,0),`#c9d3da`)],t=Wt(e);return e.forEach(e=>e.dispose()),t}function Wc(){let e=[Vc(new mt(.1,8,5).scale(.38,1,.22).translate(0,.1,0),`#7a8a3a`),Vc(new G(.004,.5,.004).translate(0,.45,0),`#d8dde0`)],t=Wt(e);return e.forEach(e=>e.dispose()),t}var Gc=`passMaterials`,Kc=0;function qc(){Kc++}var Jc=class{meshes=[];wasVisible=[];swapped=[];ownVisible=[];collectedVersion=-1;viewLayers=new It;syncLight=e=>{e.isLight===!0&&(e.layers.test(this.viewLayers)?e.layers.enable(6):e.layers.disable(6))};refresh(e){this.collectedVersion===Kc&&this.sinceCollect++<60||(this.collectedVersion=Kc,this.sinceCollect=0,this.collect(e))}sinceCollect=0;collect(e){this.meshes.length=0,e.traverse(e=>{let t=e;if(t.isMesh!==!0)return;let n=t.material;n&&!Array.isArray(n)&&n.userData.passMaterials!==void 0&&(t.layers.enable(6),this.meshes.push(t))})}get count(){return this.meshes.length}hide(){this.wasVisible.length=0;for(let e of this.meshes)this.wasVisible.push(e.visible),e.visible=!1}show(){for(let e=0;e<this.meshes.length;e++)this.meshes[e].visible=this.wasVisible[e]}render(e,t,n,r,i){if(this.meshes.length===0)return;this.swapped.length=0,this.ownVisible.length=0;for(let e of this.meshes){let t=e.material,n=t.userData[Gc][r];this.swapped.push(t),this.ownVisible.push(e.visible),n?e.material=n:e.visible=!1}let a=n.layers.mask,o=e.autoClear,s=t.overrideMaterial,c=t.background;this.viewLayers.mask=a,t.traverseVisible(this.syncLight),n.layers.set(6),t.overrideMaterial=null,t.background=null,e.autoClear=!1,e.setRenderTarget(i),e.render(t,n),e.autoClear=o,t.overrideMaterial=s,t.background=c,n.layers.mask=a;for(let e=0;e<this.meshes.length;e++)this.meshes[e].material=this.swapped[e],this.meshes[e].visible=this.ownVisible[e];this.swapped.length=0}};function Yc(e,t,n,r=t){let i=new jt,a=new Set;return r.traverse(e=>{let t=e;if(t.isMesh!==!0)return;let n=t.material;if(!n||Array.isArray(n))return;let r=n.userData[Gc];if(r)for(let e of[r.normal,r.depth])e&&!a.has(e)&&(a.add(e),i.add(new U(t.geometry,e)))}),i.children.length===0?Promise.resolve():$c(e,i,n,t)}var Xc=new Set;function Zc(e){return Xc.add(e),()=>Xc.delete(e)}function Qc(e,t,n,r){if(Xc.size===0)return Promise.resolve();let i=new jt,a=new Set;return r.traverse(e=>{let t=e;if(t.isMesh!==!0||t.isSkinnedMesh===!0||t.isBatchedMesh===!0)return;let n=t.material;if(!n||!(Array.isArray(n)?n:[n]).some(e=>e.allowOverride))return;let r=t instanceof R?t:null,o=Object.keys(t.geometry.morphAttributes).join(`,`),s=t.geometry.attributes.normal!==void 0,c=`${r!==null}|${r?.instanceColor!=null}|${r?.morphTexture!=null}|${o}|${s}`;if(!a.has(c)){a.add(c);for(let e of Xc)if(r){let n=new R(t.geometry,e,1);n.instanceColor=r.instanceColor,n.morphTexture=r.morphTexture,i.add(n)}else i.add(new U(t.geometry,e))}}),i.children.length===0?Promise.resolve():$c(e,i,n,t)}function $c(e,t,n,r){let i=new vt(1,1,{depthBuffer:!1}),a=e.getRenderTarget();e.setRenderTarget(i);let o=e.compileAsync(t,n,r);return e.setRenderTarget(a),i.dispose(),o}var el={count:1848,hips:[[.0544,.243,.1573],[-.0544,.243,.1573],[.0569,.2936,-.1013],[-.0569,.2936,-.1013]],neck:[-0,.3111,.1897],collar:{at:[-0,.3279,.248],axis:[0,.2774,.9608],radius:.0627},rest:{front:[-.1797,.4494],hind:[-.5906,1.0383]},kneeOffset:{front:[-.0579,-.0105],hind:[-.1574,-.1055]},clips:{walk:{cycleS:1.0417,coeffs:[-.65866,.74113,.13869,.2245,-.07226,-.01903,.00515,.01068,.00921,1.10573,-.42942,-.19187,-.28608,.05526,-.02524,-.02344,-.02614,-.00463,-.69568,-.62082,-.27535,.21567,.02118,-.00783,.00531,.01943,.02448,1.14763,.28629,.28748,-.24522,-.05669,.02076,.01475,-.03126,-.03352,-.43135,.38563,-.37967,-.03947,-.08429,.00654,.00447,-.00876,-.00599,1.04719,-.04665,.05122,.04337,.12151,.00963,.01775,.00323,-.00569,-.41827,-.38083,.40428,-.04349,-.07506,-.02168,-.01426,-.00495,-.0043,1.03944,.05547,-.06518,.04914,.11943,-91e-5,.00689,-.00109,-.00195],base:[-.6587,.2705,-.6957,.454,-.4314,.8374,-.4183,.8256]},gallop:{cycleS:.5417,coeffs:[-.63704,.89903,.07288,-.11598,-.24733,.21416,.24551,.14599,.01682,.88646,-.21895,-.47585,-.18143,.35212,-.12994,-.26834,-.25506,-.07567,-.61359,.3946,.90673,.13423,.16424,-.00647,-.14817,-.03497,-.11258,.85975,.24121,-.51027,.06456,-.42518,-.08357,.12346,.02145,.19237,-.41158,-.82171,.34776,-.20223,-.02846,-.02289,-.0263,.02807,-.0232,1.0733,.20951,.23335,-.00115,.19637,-.0309,.07517,-.00709,.05131,-.49096,-.8372,-.49799,.13604,-.17153,-.01354,.06493,-.07783,-.03801,.97703,-.02277,.33756,-.09344,-.12748,.03831,-.04022,.02628,.02147],base:[-.637,.0358,-.6136,.0537,-.4116,.8127,-.491,.6276]}}},tl={count:1920,hips:[[.0737,.3507,.2281],[-.0737,.3507,.2281],[.0927,.4181,-.1675],[-.0927,.4181,-.1675]],neck:[-0,.4797,.3089],collar:{at:[-0,.5501,.3592],axis:[0,.8138,.5811],radius:.0914},rest:{front:[-.2646,.5381],hind:[-.5105,1.0923]},kneeOffset:{front:[-.086,-.0233],hind:[-.2709,-.1517]},clips:{walk:{cycleS:1.0417,coeffs:[-.71161,.69922,.13265,.21531,-.08851,-.03283,.00396,.00322,.00679,1.15664,-.35493,-.18473,-.27271,.07176,-.01085,-.02168,-.01719,-5e-4,-.74396,-.58651,-.26538,.21669,.0033,-9e-5,.01697,.01773,.01906,1.19288,.22245,.27199,-.2429,-.03746,.01249,.00229,-.03001,-.026,-.31492,.39182,-.42325,-.02938,-.05384,.01112,.00823,-.00597,-.00756,1.02277,-.03629,.1437,.02193,.06734,.00893,.01649,-.00481,-.00333,-.30319,-.38411,.44607,-.03175,-.04365,-.02548,-.01051,-.00252,-.00458,1.01791,.04324,-.15503,.02587,.06294,-58e-5,-.0024,-.00971,-.00172],base:[-.7116,.4641,-.744,.6183,-.3149,.812,-.3032,.799]},gallop:{cycleS:.5417,coeffs:[-.93615,.58398,-.01406,-.19446,-.05662,.14024,.09857,.03286,.00126,1.24091,-.05995,-.22567,.00995,.10184,-.05568,-.11832,-.10619,-.01977,-.66203,.38095,.85389,.11688,.2119,.01307,-.18545,-.03564,-.14441,.91308,.29029,-.40584,.10239,-.49869,-.10705,.16362,.0177,.23219,-.23578,-.64644,.35174,-.0805,.03069,-.01722,.00429,.03392,.00263,.93735,.01263,.10047,-.10375,.10401,-.0307,.03523,-.00832,.03007,-.24952,-.75398,-.19469,-.04014,-.10416,.01364,-.01479,-.04295,.00666,.93021,-.01055,.2015,-.10376,-.10187,-.04402,-.0363,.00538,-.02521],base:[-.9361,.8943,-.662,.0597,-.2358,.6686,-.2495,.6578]}}};function nl(e,t){if(t.byteLength%34!=0)throw Error(`Djurets fil har ${t.byteLength} byte, inte hela trianglar om 34`);let n=t.byteLength/34,r=new DataView(t.buffer,t.byteOffset,t.byteLength),i=new Float32Array(n*9),a=new Float32Array(n*9),o=new Float32Array(n*3),s=new Float32Array(n*3),c=new Float32Array(n*3),l=new Float32Array(n*9),u=new Float32Array(n*9);for(let t=0;t<n;t++){let n=t*34;for(let e=0;e<9;e++)i[t*9+e]=r.getInt16(n+e*2,!0)/1e4;let[d,f,p,m,h,g,_,v,y]=Array.from(i.subarray(t*9,t*9+9)),b=m-d,x=h-f,S=g-p,C=_-d,w=v-f,T=y-p,E=x*T-S*w,D=S*C-b*T,O=b*w-x*C,k=Math.hypot(E,D,O)||1;E/=k,D/=k,O/=k;let A=r.getUint8(n+18)/100,j=r.getUint8(n+19)/100,M=r.getUint8(n+20)/100,N=r.getUint8(n+21);for(let i=0;i<3;i++){let d=t*3+i,f=n+22+i*4,p=r.getUint8(f),m=r.getUint8(f+1),h=r.getUint8(f+2),g=r.getUint8(f+3);a.set([E,D,O],d*3),o[d]=p,s[d]=N,u.set([A,j,M],d*3),p===1?(c[d]=h+17*g,l.set(e.hips[m],d*3)):p===5&&(c[d]=h,l.set(e.neck,d*3))}}let d=new V;return d.setAttribute(`position`,new L(i,3)),d.setAttribute(`normal`,new L(a,3)),d.setAttribute(`part`,new L(o,1)),d.setAttribute(`paint`,new L(s,1)),d.setAttribute(`opt`,new L(c,1)),d.setAttribute(`pivot`,new L(l,3)),d.setAttribute(`tint`,new L(u,3)),d.computeBoundingSphere(),d}function rl(){let e=new V;for(let[t,n]of[[`position`,3],[`normal`,3],[`part`,1],[`paint`,1],[`opt`,1],[`pivot`,3],[`tint`,3]])e.setAttribute(t,new L(new Float32Array,n));return e}var il={y:.737,z:.1626},al={y:.7769,z:-.3114},ol=[{part:0,pivot:[0,0,0]},{part:5,pivot:[0,.83,.332]},{part:1,pivot:[.0898,.737,.1626]},{part:14,pivot:[.0898,.2892,.1838]},{part:1,pivot:[-.0917,.737,.1625]},{part:14,pivot:[-.0917,.2892,.1838]},{part:1,pivot:[.1061,.7769,-.3114]},{part:14,pivot:[.1061,.4009,-.5575]},{part:1,pivot:[-.1075,.7769,-.3092]},{part:14,pivot:[-.1075,.4009,-.5553]}],sl=22;function cl({tris:e,groups:t}){if(t.length!==ol.length)throw Error(`Renens fil har ${t.length} delar, väntade ${ol.length}`);let n=t.reduce((e,t)=>e+t,0);if(e.byteLength!==n*sl)throw Error(`Renens fil har ${e.byteLength} byte, väntade ${n} trianglar`);let r=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new Float32Array(n*9),a=new Float32Array(n*9),o=new Float32Array(n*3),s=new Float32Array(n*3),c=new Float32Array(n*3),l=new Float32Array(n*9),u=new Float32Array(n*9),d=0;for(let[e,n]of ol.entries())for(let c=0;c<t[e];c++,d++){let e=d*sl;for(let t=0;t<9;t++)i[d*9+t]=r.getInt16(e+t*2,!0)/1e4;let[t,c,f,p,m,h,g,_,v]=Array.from(i.subarray(d*9,d*9+9)),y=p-t,b=m-c,x=h-f,S=g-t,C=_-c,w=v-f,T=b*w-x*C,E=x*S-y*w,D=y*C-b*S,O=Math.hypot(T,E,D)||1;T/=O,E/=O,D/=O;let k=r.getUint8(e+18)/100,A=r.getUint8(e+19)/100,j=r.getUint8(e+20)/100,M=r.getUint8(e+21);for(let e=0;e<3;e++){let t=d*3+e;a.set([T,E,D],t*3),o[t]=n.part,s[t]=M,l.set(n.pivot,t*3),u.set([k,A,j],t*3)}}let f=new V;return f.setAttribute(`position`,new L(i,3)),f.setAttribute(`normal`,new L(a,3)),f.setAttribute(`part`,new L(o,1)),f.setAttribute(`paint`,new L(s,1)),f.setAttribute(`opt`,new L(c,1)),f.setAttribute(`pivot`,new L(l,3)),f.setAttribute(`tint`,new L(u,3)),f.computeBoundingSphere(),f}var Y={body:0,legL:1,legR:2,armL:3,armR:4,head:5,bell:6,flag:7,stick:8,foreL:9,foreR:10,cup:11,seat:12,rod:13,shinL:14,shinR:15,poleL:16,poleR:17},X={tint:0,jacket:1,pants:2,hat:3,skin:4,hair:5,accent:6,mitten:7},ll={hat:1,scarf:2,pack:3,trim:4,long:5,bag:6,kid:7,phone:8,glasses:9,beard:10,hood:11},ul=(e,t,n=!1)=>e*8+t+(n?4:0),dl={scarf:.45,pack:.28,trim:.35,long:.38,bag:.16,kid:.07,phone:1,glasses:.2,beard:.12,hood:.25},fl={senior:.14,teen:.12},pl=.88,ml=1.4,hl=1.7,gl=.95,_l=.245,vl=[.7,.08,.06],yl=[.1,.1,.12],bl=[.12,.12,.14],xl=.46,Sl=1.44,Cl=.25,wl=.29,Tl=1.15,El=.82,Dl=1.5,Ol=1.66,kl=.135;function Z(e,t,n,r,i=[1,1,1],a=0){let o=e.index?e.toNonIndexed():e;o!==e&&e.dispose(),o.deleteAttribute(`uv`);let s=o.getAttribute(`position`).count,c=new Float32Array(s).fill(t),l=new Float32Array(s).fill(r),u=new Float32Array(s).fill(a),d=new Float32Array(s*3),f=new Float32Array(s*3);for(let e=0;e<s;e++)d.set(n,e*3),f.set(i,e*3);return o.setAttribute(`part`,new L(c,1)),o.setAttribute(`paint`,new L(l,1)),o.setAttribute(`opt`,new L(u,1)),o.setAttribute(`pivot`,new L(d,3)),o.setAttribute(`tint`,new L(f,3)),o}function Al(e){let t=Wt(e);if(e.forEach(e=>e.dispose()),!t)throw Error(`Kunde inte slå ihop figuren`);return t.computeBoundingSphere(),t}var jl=[.1,.1,.11],Ml=[.07,.07,.08],Nl=[.05,.04,.04],Pl=[1.08,.82,.76],Fl=[.75,.55,.22],Il=[.02,.17,.5],Ll=[1,.75,.02],Rl=[.45,.3,.17],zl=[.55,.16,.08],Bl=[.2,.36,.62],Vl=[.85,.85,.82],Hl=[.08,.08,.1],Ul=[.1,.1,.12],Wl=[.75,.15,.12],Gl=1.12;function Kl(){let e=[Cl,Tl,0],t=Cl,n=1.449,r=e=>[t,El-Math.sin(n)*e,.02+Math.cos(n)*e],i=2.35,a=e=>[t,El-Math.sin(i)*e,.02+Math.cos(i)*e],o=(t,n)=>Z(t,Y.flag,e,X.tint,n),s=(e,n,r,i,a,s)=>[1,-1].map(c=>o(new sn(e,n,4,1).rotateY(Math.PI/2*c).translate(t+c*a,El+r,.06+i),s));return[Z(new pt(.06,.11,6,1,!0).translate(t,.72,.02),Y.bell,e,X.tint,Fl),Z(new z(.012,.012,.06,4,1,!0).translate(t,.7899999999999999,.02),Y.bell,e,X.tint,Rl),o(new z(.011,.011,.85,4,1,!0).translate(t,1.18,.05),Rl),...s(.44,.28,.64,.22,.007,Il),...s(.44,.06,.64,.22,.009,Ll),...s(.06,.28,.64,.14,.009,Ll),Z(new z(.04,.034,.1,6).translate(t,.84,.08),Y.cup,e,X.tint,[.95,.95,.93]),Z(new At(.036,6).rotateX(-Math.PI/2).translate(t,.8919999999999999,.08),Y.cup,e,X.tint,[.22,.08,.3]),Z(new G(.015,.015,.8).rotateX(n).translate(...r(.4)),Y.stick,e,X.tint,Rl),Z(new z(.02,.02,.13,5).rotateX(n-Math.PI/2).translate(...r(.76)),Y.stick,e,X.tint,zl),Z(new G(.012,.012,.9).rotateX(i).translate(...a(.4)),Y.rod,e,X.tint,Hl),...[-1,1].map(e=>{let t=e<0?Y.poleL:Y.poleR,n=[e*Cl,El,.02],r=(e,r)=>Z(e,t,n,X.tint,r);return[r(new z(.019,.017,.12,5).translate(n[0],.84,.02),Wl),r(new z(.009,.007,Gl,4,1,!0).translate(n[0],.8999999999999999-Gl/2,.02),Ul),r(new pt(.05,.02,6,1,!0).translate(n[0],-.12000000000000019,.02),Ul)]}).flat(),Z(new z(.2,.18,.3,6).translate(0,.15,-.16),Y.seat,[0,0,0],X.tint,Bl),Z(new At(.2,6).rotateX(-Math.PI/2).translate(0,.304,-.16),Y.seat,[0,0,0],X.tint,Vl)]}function ql(){let e=.085,t=.022,n=new G(1.4,t,e).translate(-.05,.045-t/2,0),r=new G(.3,t,e*.9).translate(.15,-.022/2,0).rotateZ(.3);r.translate(.65,.045,0);let i=new G(.1,t,e*.9).translate(-.05,-.022/2,0).rotateZ(-.25);return i.translate(-.75,.045,0),Al([n,r,i])}var Jl={shoulder:[Cl,Sl,0],elbow:[Cl,Tl,0],handY:El,hipY:pl};function Yl(){let e=new Set([ul(ll.bag,1),ul(ll.phone,1)]),t=Zl([0,0,0]).filter(t=>{let n=e.has(t.getAttribute(`opt`).getX(0));return n||t.dispose(),n});return[...Kl(),...t]}var Xl=[[.26,.7],[.22,1],[.225,1.25],[.2,1.42],[.1,1.52]];function Zl(e){let t=[Cl,Tl,0],n=(e,n)=>Z(e,Y.foreR,t,X.accent,n,ul(ll.bag,1)),r=(t,n)=>Z(t,Y.body,e,n,[1,1,1],ul(ll.kid,1)),i=e=>new z(.03,.03,.2,3,1,!0).rotateZ(-e*.5).translate(e*.17,1.98,-.17),a=e=>new z(.045,.04,.3,3,1,!0).rotateX(.5).translate(e*.19,1.5,-.03);return[n(new G(.2,.22,.09).translate(.28,.6499999999999999,.03),[.9,.9,.9]),r(new G(.2,.28,.13).translate(0,1.76,-.17),X.accent),r(new mt(.095,4,3).translate(0,2,-.17),X.skin),r(new mt(.1,4,2,0,Math.PI*2,0,Math.PI/2).translate(0,2.025,-.17),X.hat),Z(new G(.075,.014,.15).translate(Cl,.75,.07),Y.foreR,t,X.tint,[.2,.22,.3],ul(ll.phone,1)),Z(new z(.14100000000000001,.14100000000000001,.042,6,1,!0,-1.05,2.1).translate(0,1.648,0),Y.head,[0,Dl,0],X.tint,[.07,.07,.09],ul(ll.glasses,1)),Z(new G(.15,.085,.05).translate(0,1.575,.11000000000000001),Y.head,[0,Dl,0],X.hair,[.9,.9,.9],ul(ll.beard,1)),Z(new G(.27,.13,.1).translate(0,1.5,-.14),Y.body,e,X.jacket,[.92,.92,.92],ul(ll.hood,1)),r(i(-1),X.accent),r(i(1),X.accent),r(a(-1),X.pants),r(a(1),X.pants)]}function Ql(){let e=[],t=[0,0,0];for(let t of[-1,1]){let n=t<0?Y.legL:Y.legR,r=[t*.1,pl,0],i=t<0?Y.shinL:Y.shinR,a=[t*.1,xl,0];e.push(Z(new z(.105,.092,.44,8,1,!0).translate(t*.1,.68,0),n,r,X.pants),Z(new mt(.096,5,2).translate(t*.1,xl,0),i,a,X.pants),Z(new z(.094,.082,.4,8,1,!0).translate(t*.1,.52/2,0),i,a,X.pants),Z(new z(.082,.088,.13,8).scale(1,1,1.75).translate(t*.1,.1,.065),i,a,X.tint,jl),Z(new z(.089,.092,.035,8).scale(1,1,1.85).translate(t*.1,.0175,.065),i,a,X.tint,Ml));let o=t<0?Y.armL:Y.armR,s=t<0?Y.foreL:Y.foreR,c=[t*Cl,Sl,0],l=[t*Cl,Tl,0],u=t*Cl;e.push(Z(new z(.076,.064,wl,8,1,!0).translate(u,Sl-wl/2,0),o,c,X.jacket),Z(new mt(.082,6,3,0,Math.PI*2,0,Math.PI/2).scale(1,.75,1).translate(u,Sl,0),o,c,X.jacket),Z(new mt(.066,5,2).translate(u,Tl,0),s,l,X.jacket),Z(new z(.063,.052,.285,8,1,!0).translate(u,1.0099999999999998,0),s,l,X.jacket),Z(new mt(.06,6,3).scale(.9,1.55,1.25).translate(u,.7999999999999999,.015),s,l,X.mitten),Z(new mt(.026,3,2).scale(.8,1.5,1).rotateX(-.5).translate(u-t*.052,.8099999999999999,.045),s,l,X.mitten))}let n=[0,Dl,0],r=e=>new mt(e,8,3,0,Math.PI*2,0,Math.PI/2).scale(1,.95,1.04);return e.push(Z(new Lt(Xl.map(([e,t])=>new gn(e,t)),10).scale(1,1,.72),Y.body,t,X.jacket),Z(new z(.1,.12,.07,8,1,!0).translate(0,1.52,0),Y.body,t,X.jacket),Z(new mt(kl,8,5).scale(1,1.08,1).translate(0,Ol,0),Y.head,n,X.skin),...[-1,1].map(e=>Z(new sn(.026,.036).translate(e*.05,1.645,.1275),Y.head,n,X.tint,Nl)),Z(new pt(.024,.045,4).rotateX(Math.PI/2).translate(0,1.6199999999999999,.139),Y.head,n,X.skin,Pl),Z(r(.148).translate(0,1.6849999999999998,-.004),Y.head,n,X.hat,[1,1,1],ul(ll.hat,2,!0)),Z(new z(.15,.149,.055,8,1,!0).translate(0,1.7,-.004),Y.head,n,X.hat,[.86,.86,.86]),Z(r(.142).translate(0,1.7049999999999998,-.012),Y.head,n,X.hair,[1,1,1],ul(ll.hat,2)),Z(new mt(.05,5,3).translate(0,1.8299999999999998,-.004),Y.head,n,X.accent,[1,1,1],ul(ll.hat,0)),...[-1,1].map(e=>Z(new G(.04,.11,.09).translate(e*.145,1.63,-.004),Y.head,n,X.hat,[.9,.9,.9],ul(ll.hat,3))),Z(new z(.112,.124,.08,8,1,!0).translate(0,1.53,0),Y.body,t,X.accent,[1,1,1],ul(ll.scarf,1)),Z(new G(.07,.3,.035).translate(.06,1.37,.17),Y.body,t,X.accent,[1,1,1],ul(ll.scarf,1)),Z(new G(.25,.32,.12).translate(0,1.2,-.18),Y.body,t,X.accent,[.9,.9,.9],ul(ll.pack,1)),Z(new G(.18,.12,.05).translate(0,1.03,-.255),Y.body,t,X.accent,[.75,.75,.75],ul(ll.pack,1)),Z(new z(.232,.228,.06,10,1,!0).scale(1,1,.72).translate(0,1.12,0),Y.body,t,X.accent,[1,1,1],ul(ll.trim,1)),Z(new z(.262,.28,.22,10,1,!0).scale(1,1,.72).translate(0,.6,0),Y.body,t,X.jacket,[1,1,1],ul(ll.long,1)),...Zl(t),...Kl()),Al(e)}function $l(){let e=[];for(let t of[-1,1]){let n=[t*.1,pl,0],r=t*Cl;e.push(Z(new G(.15,.88,.17).translate(t*.1,.44,0),t<0?Y.legL:Y.legR,n,X.pants),Z(new G(.11,.32999999999999996,.12).translate(r,1.315,0),t<0?Y.armL:Y.armR,[r,Sl,0],X.jacket),Z(new G(.1,.36,.11).translate(r,.9799999999999999,0),t<0?Y.foreL:Y.foreR,[r,Tl,0],X.jacket))}let t=[0,Dl,0],n=[Cl,Tl,0],r=[0,0,0];return e.push(Z(new G(.44,.7,.29).translate(0,1.15,0),Y.body,r,X.jacket),Z(new G(.21,.22,.21).translate(0,1.64,0),Y.head,t,X.skin),Z(new G(.23,.11,.23).translate(0,1.77,0),Y.head,t,X.hat),Z(new G(.27,.4,.15).translate(0,1.15,-.21),Y.body,r,X.accent,[.9,.9,.9],ul(ll.pack,1)),Z(new G(.46,.22,.3).translate(0,.6,0),Y.body,r,X.jacket,[1,1,1],ul(ll.long,1)),Z(new G(.2,.22,.09).translate(.28,.6499999999999999,.03),Y.foreR,n,X.accent,[.9,.9,.9],ul(ll.bag,1)),Z(new G(.2,.46,.13).translate(0,1.85,-.17),Y.body,r,X.accent,[1,1,1],ul(ll.kid,1)),Z(new G(.02,.85,.02).translate(Cl,1.18,.05),Y.flag,n,X.tint,Rl),Z(new G(.012,.28,.44).translate(Cl,1.46,.28),Y.flag,n,X.tint,Il)),Al(e)}function eu(e){let t=[0,0,0],{at:n,axis:r,radius:i}=tl.collar,a=[nl(tl,e),Z(new z(i,i,.05,10,1,!0).applyQuaternion(new Jt().setFromUnitVectors(new I(0,1,0),new I(...r).normalize())).translate(...n),Y.body,t,X.tint,vl),Z(new z(.238,.238,.055,10,1,!0).scale(1,1,.74).translate(0,gl,-1.4),Y.body,t,X.tint,yl)],o=[n[0],n[1]-.01,n[2]-i*.7],s=[_l,.9299999999999999,-1.38],c=[(o[0]+s[0])/2,(o[1]+s[1])/2-.1,(o[2]+s[2])/2];return a.push(Z(au(o,c,.008,.008,4),Y.body,t,X.tint,vl),Z(au(c,s,.008,.008,4),Y.body,t,X.tint,vl),Z(new G(.05,.06,.03).translate(s[0],s[1]-.01,s[2]),Y.body,t,X.tint,yl)),Al(a)}function tu(){let e=[.75,.06,.05],t=[0,gl,1.53];return Al([Z(new G(.46,.05,.85).translate(0,.04,0),Y.body,[0,0,0],X.tint,e),Z(new G(.05,.16,.85).translate(-.21,.11,0),Y.body,[0,0,0],X.tint,e),Z(new G(.05,.16,.85).translate(.21,.11,0),Y.body,[0,0,0],X.tint,e),Z(new G(.46,.2,.06).rotateX(.5).translate(0,.13,.43),Y.body,[0,0,0],X.tint,e),Z(new G(.46,.16,.05).translate(0,.11,-.41),Y.body,[0,0,0],X.tint,e),...[-1,1].map(e=>Z(au([e*.21,.15,.43],t,.009,.009,4),Y.body,[0,0,0],X.tint,bl))])}function nu(){let e=new V;return e.setAttribute(`position`,new L([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5],3)),e.setIndex([0,2,1,0,3,2]),e}function ru(e,t,n=0,r=[8,6]){let i=new mt(1,r[0],r[1]).scale(e[0],e[1],e[2]);return n&&i.rotateX(n),i.translate(t[0],t[1],t[2])}function iu(e,t=8){let n=new I(0,1,0),r=[],i=[],a=new I,o=new I,s=new I;e.forEach((i,c)=>{let l=e[Math.max(c-1,0)],u=e[Math.min(c+1,e.length-1)];a.set(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize(),o.crossVectors(a,n),o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize(),s.crossVectors(o,a).normalize(),s.y<0&&s.negate();for(let e=0;e<t;e++){let n=2*Math.PI*e/t,a=Math.cos(n)*i[3],c=Math.sin(n)*i[4];r.push(i[0]+o.x*a+s.x*c,i[1]+o.y*a+s.y*c,i[2]+o.z*a+s.z*c)}});for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let r=n*t+e,a=n*t+(e+1)%t;i.push(r,r+t,a,a,r+t,a+t)}let c=(e,t)=>{let n=new I(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),i=Math.min(e[3],e[4])*.6;return r.push(e[0]+n.x*i,e[1]+n.y*i,e[2]+n.z*i),r.length/3-1},l=c(e[0],e[1]),u=c(e[e.length-1],e[e.length-2]),d=(e.length-1)*t;for(let e=0;e<t;e++){let n=(e+1)%t;i.push(n,e,l),i.push(d+e,d+n,u)}let f=new V;return f.setAttribute(`position`,new L(r,3)),f.setIndex(i),f.computeVertexNormals(),f}function au(e,t,n,r,i=4){let a=new I(...e),o=new I(...t).sub(a),s=o.length(),c=new z(r,n,s,i,1,!0).translate(0,s/2,0);return c.applyQuaternion(new Jt().setFromUnitVectors(new I(0,1,0),o.normalize())),c.translate(e[0],e[1],e[2])}function ou(e){return nl(el,e)}function su(){let e=[.82,.82,.84],t=[.08,.08,.08],n=[0,.2,.1],r=(t,n=e)=>Z(t,Y.body,[0,0,0],n===e?X.jacket:X.tint,n),i=(t,r=e)=>Z(t,Y.head,n,r===e?X.jacket:X.tint,r),a=[r(iu([[0,.15,-.2,.03,.035],[0,.145,-.13,.075,.075],[0,.135,-.03,.1,.1],[0,.14,.06,.098,.105],[0,.165,.12,.07,.09],[0,.2,.14,.045,.06]],9)),r(ru([.06,.016,.1],[0,.17,-.2],-.3,[6,4]),t),i(ru([.055,.055,.06],[0,.245,.135],0,[7,5])),i(new pt(.018,.045,5).rotateX(Math.PI/2).translate(0,.235,.205),t)];for(let n of[-1,1])a.push(i(ru([.016,.009,.024],[n*.032,.275,.16],0,[5,3]),[.78,.08,.06]),i(ru([.01,.01,.01],[n*.04,.255,.16],0,[4,3]),t),r(ru([.03,.03,.045],[n*.035,.03,.03],0,[5,4])),Z(iu([[n*.05,.17,0,.07,.05],[n*.13,.19,-.01,.108,.045],[n*.22,.185,-.03,.11,.034]],7),n<0?Y.armL:Y.armR,[n*.06,.16,0],X.jacket,e),Z(iu([[n*.21,.185,-.03,.105,.032],[n*.3,.16,-.05,.075,.022],[n*.38,.13,-.07,.03,.012]],7),n<0?Y.armL:Y.armR,[n*.06,.16,0],X.tint,[.46,.46,.48]));return Al(a)}function cu(){let e=[.36,.37,.4],t=[.05,.05,.06],n=[.06,.06,.07],r=[0,.27,.14],i=(t,n=e)=>n===e?Z(t,Y.body,[0,0,0],X.jacket,[1,1,1]):Z(t,Y.body,[0,0,0],X.tint,n),a=(e,n=t)=>Z(e,Y.head,r,X.tint,n),o=[i(iu([[0,.18,-.16,.03,.035],[0,.185,-.1,.07,.065],[0,.19,0,.09,.09],[0,.2,.08,.085,.09],[0,.22,.14,.06,.07],[0,.255,.17,.04,.05]],9)),i(ru([.082,.062,.14],[0,.155,-.01],0,[8,5]),[.16,.16,.18]),i(ru([.075,.075,.08],[0,.22,.14],0,[7,5]),t),i(ru([.055,.014,.14],[0,.185,-.3],-.12,[6,4]),t),a(ru([.052,.05,.06],[0,.285,.165],0,[7,5])),a(new pt(.024,.075,5).rotateX(Math.PI/2).translate(0,.272,.235))];for(let e of[-1,1])o.push(i(au([e*.03,.14,.01],[e*.032,0,.015],.011,.008,4),t),i(ru([.02,.008,.035],[e*.032,.006,.03],0,[5,3]),t),Z(iu([[e*.06,.25,0,.085,.04],[e*.16,.265,-.01,.1,.035],[e*.28,.26,-.03,.1,.028],[e*.4,.24,-.06,.08,.02],[e*.52,.215,-.1,.04,.012]],7),e<0?Y.armL:Y.armR,[e*.07,.25,0],X.tint,n));return Al(o)}function lu(){let e=[.95,.95,.96],t=[.45,.32,.2],n=[Z(new G(.75,.05,1.8).translate(0,.76,0),Y.body,[0,0,0],X.tint,e),Z(new G(.76,.2,1.81).translate(0,.66,0),Y.body,[0,0,0],X.tint,[.86,.12,.12]),Z(new z(.2,.18,.32,10).translate(.12,.95,-.45),Y.body,[0,0,0],X.tint,[.08,.08,.09]),Z(new z(.185,.185,.01,10).translate(.12,1.1,-.45),Y.body,[0,0,0],X.tint,[.22,.06,.3]),Z(new G(.02,.4,.02).rotateZ(.3).translate(.2,1.18,-.45),Y.body,[0,0,0],X.tint,t),Z(new G(.22,.3,.22).translate(.15,.94,.55),Y.body,[0,0,0],X.tint,[.25,.45,.75])];for(let e=0;e<10;e++){let t=-.22+e%2*.12,r=-.2+Math.floor(e/2)*.12;n.push(Z(new z(.035,.03,.09,6).translate(t,.83,r),Y.body,[0,0,0],X.tint,[.96,.96,.94]))}for(let e of[-.32,.32])for(let r of[-.82,.82])n.push(Z(new G(.04,.74,.04).translate(e,.37,r),Y.body,[0,0,0],X.tint,t));return Al(n)}var uu=.4,du=.3,fu=[0,105,109],pu=[{id:`askadare-a`,opt:ll.pack*8+0,child:!1},{id:`askadare-b`,opt:ll.pack*8+1,child:!1},{id:`askadare-c`,opt:96,child:!0}],mu=new H,hu=new Set([0,3,4,9,10]);function gu(e){let t=null;if(e.traverse(e=>{!t&&e.isMesh&&(t=e)}),!t)throw Error(`pipelinens figur saknar nät`);return t}function _u(e,t){let n=new Float32Array(e.count*t);for(let r=0;r<e.count;r++)for(let i=0;i<t;i++)n[r*t+i]=e.getComponent(r,i);return n}function vu(e,t){let n=gu(e);e.updateMatrixWorld(!0);let r=n.matrixWorld??mu,i=n.geometry,a=_u(i.getAttribute(`position`),3),o=_u(i.getAttribute(`normal`),3),s=new I,c=new H().copy(r).invert().transpose();for(let e=0;e<a.length;e+=3)s.set(a[e],a[e+1],a[e+2]).applyMatrix4(r),a[e]=s.x,a[e+1]=s.y,a[e+2]=s.z,s.set(o[e],o[e+1],o[e+2]).transformDirection(c),o[e]=s.x,o[e+1]=s.y,o[e+2]=s.z;let l=a.length/3,u=_u(i.getAttribute(`_paint`),1),d=i.getAttribute(`color`),f=i.getAttribute(`_ao`),p=i.getAttribute(`_part`),m=new Float32Array(l*3);for(let e=0;e<l;e++){let t=hu.has(Math.round(p.getX(e))),n=f?t?.5+.5*f.getX(e):f.getX(e):1;for(let t=0;t<3;t++){let r=u[e]===0&&d?d.getComponent(e,t):1;m[e*3+t]=r*n}}let h=new V;h.setAttribute(`position`,new L(a,3)),h.setAttribute(`normal`,new L(o,3)),h.setAttribute(`uv`,new L(_u(i.getAttribute(`uv`),2),2)),h.setAttribute(`part`,new L(_u(i.getAttribute(`_part`),1),1)),h.setAttribute(`pivot`,new L(_u(i.getAttribute(`_pivot`),3),3)),h.setAttribute(`paint`,new L(u,1)),h.setAttribute(`tint`,new L(m,3));let g=i.getAttribute(`_look`),_=new Float32Array(l).fill(t);if(g)for(let e=0;e<l;e++)_[e]=t+256*fu[Math.round(g.getX(e))];h.setAttribute(`opt`,new L(_,1));let{pivot2:v,soft:y}=Su(h);return h.setAttribute(`pivot2`,new L(v,4)),h.setAttribute(`soft`,new L(y,1)),i.index&&h.setIndex(Array.from(i.index.array)),h}var yu={9:3,10:4,14:1,15:2,3:9,4:10,1:14,2:15},bu=.07,xu=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Su(e){let t=e.getAttribute(`part`),n=e.getAttribute(`pivot`),r=e.getAttribute(`position`),i=new Map;for(let e=0;e<t.count;e++){let r=Math.round(t.getX(e));i.has(r)||i.set(r,[n.getX(e),n.getY(e),n.getZ(e)])}let a=[i.get(1),i.get(2)].filter(e=>e!==void 0),o=a.length?a.reduce((e,t)=>e+t[1],0)/a.length:.88,s=new Float32Array(t.count*4),c=new Float32Array(t.count);for(let e=0;e<t.count;e++){let a=Math.round(t.getX(e)),l=yu[a]===void 0?void 0:i.get(yu[a]),u=[n.getX(e),n.getY(e),n.getZ(e)],d=l??u;if(s.set([d[0],d[1],d[2],o],e*4),!l)continue;let f=a>=9,[p,m]=f?[l,u]:[u,l],h=m[0]-p[0],g=m[1]-p[1],_=m[2]-p[2],v=Math.hypot(h,g,_)||1,y=((r.getX(e)-m[0])*h+(r.getY(e)-m[1])*g+(r.getZ(e)-m[2])*_)/v;c[e]=f?.5+.5*xu(0,bu,y):.5*xu(-.07,0,y)}return{pivot2:s,soft:c}}var Cu=1.46;function wu(e,t,n=!1){let r=e.getAttribute(`part`),i=e.getAttribute(`pivot`),a=e.getAttribute(`position`),o=e.getAttribute(`paint`),s=e.getAttribute(`uv`),c=e.getAttribute(`pivot2`).getW(0),l=new Map,u=new Map,d=[.5,.5];for(let e=0;e<r.count;e++){let t=Math.round(r.getX(e));l.has(t)||l.set(t,[i.getX(e),i.getY(e),i.getZ(e)]),u.set(t,Math.min(u.get(t)??1/0,a.getY(e))),Math.round(o.getX(e))===X.skin&&(d=[s.getX(e),s.getY(e)])}let f=e=>{let t=e<0&&l.has(Y.foreL),n=e<0&&!t?-1:1,r=e=>[e[0]*n,e[1],e[2]],i=r(l.get(t?Y.foreL:Y.foreR)),a=r(l.get(t?Y.armL:Y.armR)),o=u.get(t?Y.foreL:Y.foreR)+.05;return{elbow:i,shoulder:a,hand:[i[0],o,i[2]]}},p=n?1/Cu:1,m=Yl().map(e=>{let n=Math.round(e.getAttribute(`part`).getX(0)),r=e.getAttribute(`position`).count,i=e.getAttribute(`position`),a=e.getAttribute(`pivot`),o=new Float32Array(r*4),s=new Float32Array(r),l=new Float32Array(r*3);if(n===Y.seat){let t=c/Jl.hipY;for(let e=0;e<r;e++)i.setY(e,i.getY(e)*t),o.set([0,0,0,c],e*4);e.computeVertexNormals()}else{let t=n===Y.poleL?-1:1,{elbow:u,shoulder:d,hand:m}=f(t),h=[t*Jl.shoulder[0],Jl.handY,0],g=n===Y.poleL||n===Y.poleR,_=n===Y.flag?-1:1;for(let e=0;e<r;e++){for(let t=0;t<3;t++){let n=i.getComponent(e,t);i.setComponent(e,t,m[t]+(n-h[t])*p*(t===1?_:1))}let t=g?[0,1,2].map(t=>m[t]+(a.getComponent(e,t)-h[t])*p):u;l.set(t,e*3),o.set([...d,c],e*4),s[e]=1}if(e.setAttribute(`pivot`,new L(l,3)),_<0){let t=i.array,n=e.getAttribute(`normal`).array;for(let e=0;e<r;e+=3)for(let r of[t,n])for(let t=0;t<3;t++)[r[(e+1)*3+t],r[(e+2)*3+t]]=[r[(e+2)*3+t],r[(e+1)*3+t]];for(let e=0;e<r;e++)n[e*3+1]=-n[e*3+1]}}let u=e.getAttribute(`opt`).getX(0);return e.setAttribute(`opt`,new L(new Float32Array(r).fill(t+256*u),1)),e.setAttribute(`uv`,new L(new Float32Array(r*2).map((e,t)=>d[t%2]),2)),e.setAttribute(`pivot2`,new L(o,4)),e.setAttribute(`soft`,new L(s,1)),e}),h=Eu(m);return m.forEach(e=>e.dispose()),h}function Tu(e,t){let n=vu(e,t.opt),r=wu(n,t.opt,t.child),i=Eu([n,r]);return n.dispose(),r.dispose(),i}function Eu(e){let t=[`position`,`normal`,`uv`,`part`,`pivot`,`paint`,`tint`,`opt`,`pivot2`,`soft`],n=new V,r=0,i=[];for(let t of e){let e=t.index?Array.from(t.index.array):[...Array(t.getAttribute(`position`).count).keys()];for(let t of e)i.push(t+r);r+=t.getAttribute(`position`).count}for(let i of t){let t=e[0].getAttribute(i).itemSize,a=new Float32Array(r*t),o=0;for(let t of e){let e=t.getAttribute(i).array;a.set(e,o),o+=e.length}n.setAttribute(i,new L(a,t))}return n.setIndex(i),n.computeBoundingSphere(),n}var Du={rest:el.rest,kneeOffset:el.kneeOffset,walk:el.clips.walk},Ou={rest:tl.rest,kneeOffset:tl.kneeOffset,walk:tl.clips.walk},ku={amplitude:.9,hz:2/el.clips.walk.cycleS},Au={amplitude:.8,hz:1/el.clips.walk.cycleS},ju={amplitude:.7,hz:1.25/tl.clips.walk.cycleS},Mu=e=>e.toFixed(5);function Nu(){let e=[Du,Ou];return`
// Rävens och hundens gång (petGait.ts): Fourierserier (medel, cos1, sin1 … cos4, sin4) per ben och led ur klippet Walk, två arter.
const float PET_C[144] = float[144](${e.flatMap(e=>[...e.walk.coeffs]).map(Mu).join(`, `)});
// Per art och ben: medelhöften och minsta knävinkeln i klippet (svängen läggs kring viloläget).
const float PET_B[16] = float[16](${e.flatMap(e=>[...e.walk.base]).map(Mu).join(`, `)});
// Per art: viloläge (höft fram, knä fram, höft bak, knä bak) i rad, och höft → knä (y, z) fram och bak.
const vec4 PET_REST[2] = vec4[2](${e.map(e=>`vec4(${[...e.rest.front,...e.rest.hind].map(Mu).join(`, `)})`).join(`, `)});
const vec4 PET_KNEE[2] = vec4[2](${e.map(e=>`vec4(${[...e.kneeOffset.front,...e.kneeOffset.hind].map(Mu).join(`, `)})`).join(`, `)});
float petSeries(int sp, int idx, float ph) {
  float x = 6.2831853 * ph;
  int o = sp * 72 + idx * 9;
  float s = PET_C[o];
  for (int k = 1; k <= 4; k++) s += PET_C[o + 2 * k - 1] * cos(float(k) * x) + PET_C[o + 2 * k] * sin(float(k) * x);
  return s;
}
// Benets (höft, knä) i rad: viloläget + steglängdsfaktorn × avvikelsen från klippets medelhållning. leg: 0 vf, 1 hf, 2 vb, 3 hb.
vec2 petLegAngles(int sp, int leg, float ph, float amp) {
  vec2 rest = leg < 2 ? PET_REST[sp].xy : PET_REST[sp].zw;
  vec2 base = vec2(PET_B[sp * 8 + leg * 2], PET_B[sp * 8 + leg * 2 + 1]);
  return rest + amp * (vec2(petSeries(sp, leg * 2, ph), petSeries(sp, leg * 2 + 1, ph)) - base);
}
// Takt (varv/s) och steglängdsfaktor per rörelse (36 räv springer, 37 räv går, 38 räv står, 39 hund går).
vec2 petMotion(int action) {
  if (action == 36) return vec2(${ku.hz.toFixed(5)}, ${ku.amplitude.toFixed(3)});
  if (action == 37) return vec2(${Au.hz.toFixed(5)}, ${Au.amplitude.toFixed(3)});
  if (action == 39) return vec2(${ju.hz.toFixed(5)}, ${ju.amplitude.toFixed(3)});
  return vec2(1.0, 0.0);
}
`}var Pu={vf:{hip:.0474,knee:-.0627,upper:.985,lower:1.035},hf:{hip:.0474,knee:-.0627,upper:.985,lower:1.035},vb:{hip:-.5796,knee:.7992,upper:1.468,lower:1.342},hb:{hip:-.5796,knee:.7992,upper:1.468,lower:1.342}},Fu={vfHip:[.3635,-.22076,.35277,-.07939,.06249,.03037,-.01132,.03853,.01274],vfKnee:[-.64561,-.16318,-.4925,.09408,-.19347,-.0757,-.01562,-.05454,-.0531],hfHip:[.39901,.28651,-.1923,-.14127,-.02507,.01218,.0033,-.01199,.0303],hfKnee:[-.69749,.08458,.3675,.26484,-.05451,-.03102,.04054,.05739,-.04406],vbHip:[-.52345,.08276,.41616,-.07972,.11946,.00594,.03134,-.00904,.01052],vbKnee:[.92446,.06069,.00469,.10437,-.09794,.02096,-.00302,.00605,-.00771],hbHip:[-.5423,.00736,-.4291,-.12069,.08818,.02448,-.02365,-.02156,-.00314],hbKnee:[.92747,-.0684,.00574,.11767,-.06128,-.02358,-.00729,.00623,.0045]},Iu=[Fu.vfHip,Fu.vfKnee,Fu.hfHip,Fu.hfKnee,Fu.vbHip,Fu.vbKnee,Fu.hbHip,Fu.hbKnee],Lu=il.y,Ru=al.y,zu=il.z,Bu=al.z,Vu=1.55,Hu={amplitude:.4,hz:.45},Uu={amplitude:1,hz:2},Wu=.75,Gu=1.9,Ku=.17;function qu(e){let t=e?Pu.vf:Pu.vb,n=e?Lu:Ru,r=e?zu:Bu,i=t.hip+t.knee,a=e?Vu:t.upper,o=e?1:t.lower,s=n/(a*Math.cos(t.hip)+o*Math.cos(i)),c=a*s,l=o*s,u=n-c*Math.cos(t.hip),d=r+c*Math.sin(t.hip);return{hip:[n,r],knee:[u,d],hoof:[u-l*Math.cos(i),d+l*Math.sin(i)],upper:c,lower:l,restHip:t.hip,restKnee:t.knee}}var Ju=e=>e.toFixed(5);function Yu(){let e=qu(!0),t=qu(!1);return`
// Renens gång (reindeerGait.ts): Fourierserier (medel, cos1, sin1 … cos4, sin4) per ben och led.
const float DEER_C[72] = float[72](${Iu.flatMap(e=>[...e]).map(Ju).join(`, `)});
// Viloläge: (höft fram, knä fram, höft bak, knä bak) i rad. Avstånd höft → knä (y, z) fram och bak.
const vec4 DEER_REST = vec4(${Ju(e.restHip)}, ${Ju(e.restKnee)}, ${Ju(t.restHip)}, ${Ju(t.restKnee)});
const vec4 DEER_HIP_TO_KNEE = vec4(${Ju(e.hip[0]-e.knee[0])}, ${Ju(e.hip[1]-e.knee[1])}, ${Ju(t.hip[0]-t.knee[0])}, ${Ju(t.hip[1]-t.knee[1])});
float deerSeries(int idx, float ph) {
  float x = 6.2831853 * ph;
  int o = idx * 9;
  float s = DEER_C[o];
  for (int k = 1; k <= 4; k++) s += DEER_C[o + 2 * k - 1] * cos(float(k) * x) + DEER_C[o + 2 * k] * sin(float(k) * x);
  return s;
}
// Benets (höft, knä) i rad: viloläget + steglängdsfaktorn × avvikelsen i Stags gång. leg: 0 vf, 1 hf, 2 vb, 3 hb.
vec2 deerLegAngles(int leg, float ph, float amp) {
  vec2 rest = leg < 2 ? DEER_REST.xy : DEER_REST.zw;
  vec2 d = amp * (vec2(deerSeries(leg * 2, ph), deerSeries(leg * 2 + 1, ph)) - rest);
  // Bakbenets höftsväng är dämpad och hasböjningen förstärkt (DEER_HIND_SWING och DEER_HIND_LIFT i reindeerGait.ts).
  if (leg >= 2) d *= vec2(${Wu}, ${Gu});
  return rest + d;
}
`}var Xu=e=>Number.isInteger(e)?e.toFixed(1):String(e),Zu={clear:0,frost:0,"fell-wind":.1,"light-snow":.5,snow:.85,"heavy-snow":1};function Qu(e){let t=new B(e);return`vec3(${t.r.toFixed(4)}, ${t.g.toFixed(4)}, ${t.b.toFixed(4)})`}var $u=`
attribute float part;
attribute float paint;
attribute float opt;
attribute vec3 pivot;
attribute vec3 tint;
#ifdef CROWD_PIPELINE
// Pipelinens figurer har egna proportioner: föräldraleden (axeln för underarmen, höften för underbenet) i xyz och
// höftens höjd (överkroppens lutning) i w, i stället för den gamla figurens fasta lägen.
attribute vec4 pivot2;
// Hur stor del av armbågens eller knäts böj hörnet följer (mjuk böjning, pipelineFigures.ts).
attribute float soft;
#endif
attribute vec4 aPose;
attribute vec4 aStyle;
attribute vec3 aJacket;
attribute vec3 aPants;
attribute vec3 aHat;
attribute vec3 aSkin;
uniform float uTime;
uniform vec3 uRider;
uniform float uFill;
uniform float uSnow;
uniform float uExcite;
uniform float uCheer;
uniform float uTurn;
varying vec3 vPaint;

const vec3 CROWD_ACCENT[8] = vec3[8](${[`#f1ede4`,`#c7322b`,`#e8b730`,`#24477f`,`#2f7a4a`,`#ff7a1a`,`#7a4a2a`,`#2a8a8c`].map(Qu).join(`, `)});
const vec3 CROWD_PANTS[3] = vec3[3](${[`#56688a`,`#8a7a5a`,`#8a8d94`].map(Qu).join(`, `)});
const vec3 CROWD_HAIR[6] = vec3[6](${[`#2a1d14`,`#5a3b22`,`#c9a35b`,`#17171a`,`#8d8d8d`,`#8f4a24`].map(Qu).join(`, `)});

mat3 crowdRotX(float a) { float c = cos(a); float s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 crowdRotY(float a) { float c = cos(a); float s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 crowdRotZ(float a) { float c = cos(a); float s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }

// Slump per figur ur fasen (heltalshash, samma på alla grafikkort).
uint crowdHash(uint x) {
  x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; x ^= x >> 16u;
  return x;
}
float crowdRand(uint seed, uint k) {
  return float(crowdHash(seed + k * 0x9e3779b9u) >> 8u) * (1.0 / 16777216.0);
}

// Klädvarianterna (VARIANT i personGeometry.ts): gruppens val ur figurens slump.
bool crowdVisible(int code, uint seed, bool sporty) {
  if (code == 0) return true;
  int g = code / 8;
  int o = code - g * 8;
  bool inverted = o >= 4;
  if (inverted) o -= 4;
  float r = crowdRand(seed, uint(g));
  int choice = 0;
  if (g == 1) choice = int(r * 4.0);
  else if (g == 2) choice = r < ${dl.scarf} ? 1 : 0;
#ifdef CROWD_PIPELINE
  // Pipelinens kraftiga figur (askadare-b) i ryggsäcksgruppen: fler kraftiga (koordinatorn 2026-11-28).
  else if (g == 3) choice = r < ${uu} ? 1 : 0;
  // Pipelinens glasögon (och ögonen under dem): bara en del av folket bär dem (gaplistan T2b).
  else if (g == 13) choice = r < ${du} ? 1 : 0;
#else
  else if (g == 3) choice = r < ${dl.pack} ? 1 : 0;
#endif
  else if (g == 4) choice = r < ${dl.trim} ? 1 : 0;
  else if (g == 5) choice = (r < ${dl.long} && !sporty) ? 1 : 0;
  else if (g == 6) choice = r < ${dl.bag} ? 1 : 0;
  else if (g == 7) choice = r < ${dl.kid} ? 1 : 0;
  else if (g == 8) choice = 1;
  else if (g == 9) choice = r < ${dl.glasses} ? 1 : 0;
  else if (g == 10) choice = r < ${dl.beard} ? 1 : 0;
  else choice = r < ${dl.hood} ? 1 : 0;
  return inverted ? choice != o : choice == o;
}

// Posen: armarnas vinklar i axeln (lyft framåt V, utåt V, lyft framåt H, utåt H), armbågarnas böj
// (V, H) och underarmarnas vridning inåt (V, H), benens lyft framåt (V, H) och knäböj (V, H), kroppens
// höjdförskjutning, överkroppens lutning framåt, sidolutning och vridning (kring höften) och huvudets
// nedåtlutning, sidvridning och sidolutning. Dessutom skidstavarnas lutning framåt i världen (V, H;
// negativt = spetsen bakåt) och kroppens förskjutning framåt (z), som håller fötterna under origo när
// höften sänks och låren pekar framåt.
struct CrowdPose {
  vec4 arms;
  vec2 bend;
  vec2 inward;
  vec2 legs;
  vec2 knee;
  float lift;
  float lean;
  float sway;
  float twist;
  float headPitch;
  float headYaw;
  float headRoll;
  vec2 pole;
  float back;
};

CrowdPose crowdMix(CrowdPose a, CrowdPose b, float w) {
  CrowdPose o;
  o.arms = mix(a.arms, b.arms, w);
  o.bend = mix(a.bend, b.bend, w);
  o.inward = mix(a.inward, b.inward, w);
  o.legs = mix(a.legs, b.legs, w);
  o.knee = mix(a.knee, b.knee, w);
  o.lift = mix(a.lift, b.lift, w);
  o.lean = mix(a.lean, b.lean, w);
  o.sway = mix(a.sway, b.sway, w);
  o.twist = mix(a.twist, b.twist, w);
  o.headPitch = mix(a.headPitch, b.headPitch, w);
  o.headYaw = mix(a.headYaw, b.headYaw, w);
  o.headRoll = mix(a.headRoll, b.headRoll, w);
  o.pole = mix(a.pole, b.pole, w);
  o.back = mix(a.back, b.back, w);
  return o;
}

// Pimplarens poser (den som står vid vaken): veva borren, pimpla med spöet, dra upp fisken.
CrowdPose poseIceDrill(CrowdPose idle, float t) {
  const float TAU = 6.2831853;
  CrowdPose p = idle;
  // Båda händerna på borren: höger hand i en cirkel (ett varv i sekunden).
  float crank = t * TAU;
  p.lean = 0.42;
  p.legs = vec2(0.14);
  p.knee = vec2(0.3);
  p.lift = -0.05;
  p.back = -0.08;
  p.arms = vec4(0.95, 0.12, 0.75 + 0.28 * sin(crank), 0.12);
  p.bend = vec2(0.45, 0.75 + 0.3 * cos(crank));
  p.inward = vec2(0.25);
  p.headPitch = 0.35;
  p.headYaw = 0.0;
  p.twist = 0.1 * sin(crank);
  p.sway = 0.0;
  return p;
}

CrowdPose poseIceJig(CrowdPose idle, float w, float shift) {
  CrowdPose p = idle;
  // Framåtlutad med spöet i höger hand som jiggar över vaken, vänster arm vid sidan.
  float jig = sin(w * 1.3) * 0.5 + sin(w * 3.1 + 1.0) * 0.5;
  p.lean = 0.3;
  p.legs = vec2(0.08);
  p.knee = vec2(0.18);
  p.lift = -0.02;
  p.back = -0.04;
  p.arms = vec4(0.25, 0.14, 0.55 + 0.05 * jig, 0.1);
  p.bend = vec2(0.9, 1.1 + 0.1 * jig);
  p.inward = vec2(0.2, 0.0);
  p.headPitch = 0.35;
  p.headYaw = 0.1 * sin(w * 0.05);
  p.sway = 0.02 * shift;
  // Då och då: sträcker på ryggen och ser sig omkring, eller blåser i vänstra handen (kallt). Olika ofta och
  // olika länge för varje pimplare (fasen ur w).
  float up = smoothstep(0.82, 0.97, sin(w * 0.045 + 2.0));
  float warm = smoothstep(0.8, 0.95, sin(w * 0.03 + 5.0)) * (1.0 - up);
  p.lean = mix(p.lean, 0.06, up);
  p.headPitch = mix(p.headPitch, -0.12, up);
  p.headYaw = mix(p.headYaw, 0.5 * sin(w * 0.09), up);
  p.arms.xy = mix(p.arms.xy, vec2(1.05, 0.1), warm);
  p.bend.x = mix(p.bend.x, 2.05, warm);
  p.inward.x = mix(p.inward.x, 0.4, warm);
  p.headPitch = mix(p.headPitch, 0.05, warm);
  return p;
}

CrowdPose poseIceCatch(CrowdPose idle, float w) {
  CrowdPose p = idle;
  // Fisken lyfts med höger arm högt, överkroppen och huvudet bakåt, med små ryck.
  float tug = 0.5 + 0.5 * sin(w * 4.0);
  p.lean = -0.12;
  p.legs = vec2(0.1);
  p.knee = vec2(0.15);
  p.back = -0.04;
  p.arms = vec4(0.25, 0.14, 1.9 + 0.06 * tug, 0.2);
  p.bend = vec2(0.9, 0.4);
  p.inward = vec2(0.2, 0.0);
  p.headPitch = -0.2;
  p.headYaw = 0.0;
  p.sway = -0.05;
  return p;
}

${Yu()}
${Nu()}
// Posen för en sysselsättning. Alla svängningar har en egen, fast frekvens per figur (fr): upphetsningen
// (act) ändrar bara hur stora rörelserna är, så att takten inte hoppar när åkaren närmar sig.
CrowdPose crowdPose(int action, float t, float act, float cheer, float fr, float v, float ph) {
  const float TAU = 6.2831853;
  // Eget tempo som sakta glider (andning, skiftande puls), så att ingen i gruppen går i takt med någon annan.
  float w = t * TAU * fr + 0.9 * sin(t * 0.9 + v * TAU);
  CrowdPose idle;
  // Tyngden skiftar långsamt mellan benen, bröstet andas och blicken glider omkring.
  float shift = sin(w * 0.07 + 2.0);
  idle.arms = vec4(0.1 + 0.04 * sin(w * 0.14), 0.1, 0.1 + 0.04 * sin(w * 0.14 + 1.3), 0.1);
  idle.bend = vec2(0.35);
  idle.inward = vec2(0.15);
  idle.legs = vec2(0.04 * shift, -0.04 * shift);
  idle.knee = vec2(0.03 + 0.05 * max(shift, 0.0), 0.03 + 0.05 * max(-shift, 0.0));
  idle.lift = 0.005 * sin(w * 0.28);
  idle.lean = 0.01;
  idle.sway = 0.03 * shift;
  idle.twist = 0.0;
  idle.headPitch = 0.0;
  idle.headYaw = 0.3 * sin(w * 0.06) * (0.6 + 0.4 * sin(w * 0.023));
  idle.headRoll = 0.0;
  idle.pole = vec2(0.0);
  idle.back = 0.0;
  // Utan åkare i närheten gör de flesta något då och då (skurar), med åkaren nära alla.
  // Skurarna är på drygt halva tiden (gaplistan T1c: i en stillbild ska minst en tredjedel synas göra något).
  float burst = smoothstep(-0.55, 0.05, sin(t * (0.34 + 0.24 * v) + 1.7 + v * 5.0));
  // Hur mycket de hejar: upphetsningen eller skuren.
  float cheerUp = max(act, burst);
  CrowdPose p = idle;
  float hop = max(0.0, sin(w * 2.0));
  if (action == 0) {
    // Klappar: mellan skurarna med vantarna ihop framför bröstet; i skuren hejar drygt hälften med armarna i ett V
    // som svänger i takt, de andra klappar framför bröstet. Figurernas armar når inte över det stora huvudet, och vid
    // staketet syns bröstet inte: bara det som är bredvid huvudet syns (gaplistan T1c).
    float osc = 0.5 + 0.5 * sin(w * 2.2);
    CrowdPose clap = idle;
    float high = step(0.4, v);
    float spread = mix(-0.08, 2.0 + 0.35 * osc, high);
    clap.arms = vec4(mix(0.45, 0.5, high), spread, mix(0.45, 0.5, high), spread);
    clap.bend = vec2(mix(1.35, 0.45, high));
    clap.inward = vec2(mix(0.42 + 0.36 * osc * (0.4 + 0.6 * cheerUp), 0.0, high));
    clap.lift = 0.02 * act * abs(sin(w * 1.1));
    clap.lean = 0.05 * act;
    clap.headPitch = -0.05 * act;
    clap.headRoll = 0.05 * sin(w * 0.37);
    CrowdPose ready = clap;
    ready.arms = vec4(0.45, -0.08, 0.45, -0.08);
    ready.bend = vec2(1.35);
    ready.inward = vec2(0.42);
    p = crowdMix(crowdMix(idle, ready, 0.6), clap, cheerUp);
  } else if (action == 1) {
    // Vinkar med höger arm uppsträckt och underarmen som svänger.
    CrowdPose wave = idle;
    wave.arms.zw = vec2(0.45, 2.25 + 0.2 * sin(w * 1.6));
    wave.bend.y = 0.35 + 0.35 * sin(w * 1.6 + 0.8);
    wave.inward.y = 0.0;
    wave.sway = -0.06 + 0.02 * sin(w * 1.6);
    wave.headRoll = -0.1;
    wave.headPitch = -0.08 * act;
    p = crowdMix(idle, wave, cheerUp);
  } else if (action == 2) {
    // Koskällan skakas från armbågen.
    CrowdPose bell = idle;
    bell.arms.zw = vec2(mix(0.55, 0.9, cheerUp), mix(0.2, 1.4, cheerUp));
    bell.bend.y = 1.0 + 0.45 * sin(w * 3.8);
    bell.inward.y = 0.0;
    bell.lift = 0.014 * act * abs(sin(w * 1.9));
    bell.sway = 0.04 * sin(w * 1.9);
    bell.headRoll = 0.07 * sin(w * 1.9);
    p = crowdMix(idle, bell, cheerUp);
  } else if (action == 3) {
    CrowdPose low = idle;
    low.arms.zw = vec2(0.6, 0.12);
    low.bend.y = 0.9;
    low.inward.y = 0.0;
    CrowdPose flag = low;
    float swing = sin(w * 1.1);
    flag.arms.zw = vec2(2.5, 0.18 + 0.28 * swing * (0.4 + 0.6 * act));
    flag.bend.y = 0.2;
    flag.sway = -0.07 * swing * (0.5 + 0.5 * act);
    flag.lean = -0.04;
    flag.lift = 0.012 * act * hop;
    p = crowdMix(low, flag, max(act, 0.55 + 0.45 * burst));
  } else if (action == 4) {
    // Står: sju sätt att stå (efter slumpen), med eget tempo.
    if (v < 0.25) {
      // Pratar: höger hand gestikulerar, huvudet nickar och vänds mot den man pratar med.
      float gest = smoothstep(-0.3, 0.6, sin(w * 0.23 + 1.0));
      p.arms.zw = vec2(0.5 + 0.18 * sin(w * 0.9) * gest, 0.18);
      p.bend.y = 1.0 + 0.5 * sin(w * 0.9 + 0.6) * gest;
      p.inward.y = 0.1;
      p.headPitch = 0.07 * sin(w * 0.8) * gest;
      p.headYaw = 0.35 * sin(w * 0.05 + 3.0);
      p.lean = 0.03 * gest;
    } else if (v < 0.4) {
      // Händerna i fickorna: armarna lätt bakåt, huvudet vänds omkring.
      p.arms = vec4(-0.1, 0.28, -0.1, 0.28);
      p.bend = vec2(0.75);
      p.inward = vec2(0.45);
    } else if (v < 0.55) {
      // Håller en kopp (hel höger arm böjd): då och då en klunk med huvudet lutat bakåt.
      float sip = smoothstep(0.6, 0.95, sin(w * 0.14 + 2.0));
      p.arms.zw = vec2(mix(0.75, 1.0, sip), 0.12);
      p.bend.y = mix(1.35, 2.0, sip);
      p.inward.y = 0.35;
      p.headPitch = -0.2 * sip;
    } else if (v < 0.67) {
      // Filmar med telefonen: höger hand lyft framför ansiktet, den andra hjälper till, armarna sakta
      // svajande; huvudet nedåt och rakt fram (vänder sig mot åkaren när den är nära).
      float sway2 = sin(w * 0.3 + v * 20.0);
      p.arms = vec4(0.55 + 0.03 * sway2, 0.14, 0.75 + 0.03 * sway2, 0.1);
      p.bend = vec2(1.45, 1.6);
      p.inward = vec2(0.4, 0.3);
      p.lean = -0.015;
      p.headPitch = 0.04;
      p.headYaw = 0.12 * sin(w * 0.04 + v * 9.0);
    } else if (v < 0.77) {
      // Pekar då och då (ut mot spåret eller upp mot något) med rak arm och följer det med blicken.
      float on = smoothstep(0.1, 0.5, sin(w * 0.07 + v * 31.0));
      CrowdPose pt = idle;
      pt.arms.zw = vec2(1.38 + 0.04 * sin(w * 0.5), 0.22);
      pt.bend.y = 0.12;
      pt.inward.y = 0.0;
      pt.lean = 0.04;
      pt.headYaw = 0.25 * sin(w * 0.04 + v * 7.0);
      pt.headPitch = -0.05;
      p = crowdMix(idle, pt, on);
    }
  } else if (action == 5) {
    // Grillar: pinnen fram mot elden, huvudet nedåt.
    p.arms = vec4(0.3, 0.1, 0.5 + 0.04 * sin(w * 0.1), 0.05);
    p.bend = vec2(0.9, 0.6);
    p.inward = vec2(0.3, 0.0);
    p.headPitch = 0.35;
    p.lean = 0.07;
    p.headYaw = 0.0;
    // Vänder på korven med handleden och lyfter den då och då till munnen för en tugga (olika ofta och olika långt).
    p.arms.w = 0.05 + 0.05 * sin(w * 0.9);
    float bite = smoothstep(0.55, 0.85, sin(w * (0.035 + 0.03 * v) + v * 9.0));
    p.arms.z = mix(p.arms.z, 1.15, bite);
    p.bend.y = mix(p.bend.y, 1.8, bite);
    p.inward.y = mix(p.inward.y, 0.3, bite);
    p.headPitch = mix(p.headPitch, -0.05, bite);
    p.lean = mix(p.lean, 0.0, bite);
    p.headYaw = 0.25 * sin(w * 0.04 + v * 5.0) * (1.0 - bite);
  } else if (action == 6) {
    // Går: steg med knäböj, armarna i motfas, överkroppen vrids lite åt andra hållet.
    float swing = sin(w * 0.95);
    float swingD = cos(w * 0.95);
    p.legs = vec2(0.4, -0.4) * swing;
    p.knee = vec2(0.7 * max(swingD, 0.0), 0.7 * max(-swingD, 0.0));
    p.arms = vec4(0.12 - 0.34 * swing, 0.1, 0.12 + 0.34 * swing, 0.1);
    p.bend = vec2(0.5 + 0.2 * max(swing, 0.0), 0.5 + 0.2 * max(-swing, 0.0));
    p.lift = 0.02 * abs(swingD) - 0.01;
    p.twist = 0.09 * swing;
    p.lean = 0.04;
    p.sway = 0.02 * swing;
    p.headYaw = 0.08 * sin(w * 0.2);
  } else if (action == 7) {
    // Sitter: låren framåt, skenbenen ned, händerna på knäna.
    p.legs = vec2(1.45);
    p.knee = vec2(1.4);
    p.arms = vec4(0.35, 0.12, 0.35, 0.12);
    p.bend = vec2(1.0);
    p.inward = vec2(0.1);
    p.lift = -0.44;
    p.sway = 0.02 * shift;
    p.headYaw = 0.35 * sin(w * 0.05 + v * 6.0);
    if (v < 0.4) {
      // Håller en mugg och tar en klunk då och då.
      float sip = smoothstep(0.6, 0.95, sin(w * 0.12 + v * 12.0));
      p.arms.zw = vec2(mix(0.75, 1.0, sip), 0.12);
      p.bend.y = mix(1.35, 2.0, sip);
      p.inward.y = 0.35;
      p.headPitch = -0.2 * sip;
    } else if (v < 0.7) {
      // Värmer händerna mot elden: armarna framåt, händerna gnids mot varandra.
      float rub = sin(w * 2.4);
      p.arms = vec4(0.8, 0.0, 0.8, 0.0);
      p.bend = vec2(1.0 + 0.1 * rub);
      p.inward = vec2(0.5 + 0.1 * rub);
      p.lean = 0.12;
      p.headPitch = 0.2;
    } else {
      // Sitter och pratar: lutar sig fram och tillbaka, händerna på knäna.
      p.lean = 0.03 + 0.07 * max(0.0, sin(w * 0.11 + v * 9.0));
      p.headPitch = 0.07 * sin(w * 0.4);
    }
    // De små sitter och dinglar med benen.
    p.knee += aStyle.z < 0.8 ? vec2(0.25 * sin(w * 0.8), 0.25 * sin(w * 0.8 + 2.4)) : vec2(0.0);
  } else if (action == 8) {
    // Funktionären räcker fram en mugg mot spåret, längre ut när åkaren är nära.
    p.arms = vec4(0.25, 0.1, mix(0.75, 1.15, act), 0.12);
    p.bend = vec2(0.9, mix(0.75, 0.3, act));
    p.inward = vec2(0.25, 0.1);
    p.lean = 0.05 + 0.08 * act;
    p.headYaw = 0.0;
    // Den fria armen hejar när åkaren närmar sig (viftar uppåt) eller pekar ut vägen.
    float heja = smoothstep(0.3, 0.9, act);
    if (v < 0.5) {
      p.arms.xy = vec2(mix(0.1, 2.4 + 0.2 * sin(w * 1.7), heja), mix(0.1, 0.3, heja));
      p.bend.x = mix(0.35, 0.3, heja);
      p.sway = -0.04 * heja * sin(w * 1.7);
    } else {
      p.arms.xy = vec2(mix(0.1, 1.2, heja), 0.12);
      p.bend.x = mix(0.35, 0.2, heja);
    }
  } else if (action == 20 || action == 21) {
    float swing = sin(t * TAU * (action == 20 ? 2.1 : 1.0));
    p.legs = vec2(0.55, -0.55) * swing * (action == 20 ? 1.0 : 0.6);
    p.knee = vec2(0.0);
    p.lift = 0.015 * abs(swing);
  } else if (action >= 33 && action <= 35) {
    // Renen: benen drivs per ben i crowdTransform (egen fas); här kroppens lyft och huvudet. Stagen sänker huvudet lite
    // vid gång och betar med ett långsamt tuggande, med höjt huvud och blick åt sidan mellan betena.
    float amp = action == 33 ? ${Xu(Hu.amplitude)} : action == 34 ? ${Xu(Uu.amplitude)} : 0.0;
    float hz = action == 33 ? ${Xu(Hu.hz)} : ${Xu(Uu.hz)};
    float cyc = t * hz;
    p.lift = amp * (-0.02 + 0.008 * cos(cyc * TAU * 2.0));
    p.headPitch = action == 35 ? 0.0 : mix(0.12, 0.06, amp) + 0.03 * amp * sin(cyc * TAU * 2.0);
    if (action == 35) {
      float g = fract(t / 14.0);
      float down = smoothstep(0.0, 0.07, g) * (1.0 - smoothstep(0.72, 0.86, g));
      p.headPitch = down * (1.4 + 0.05 * sin(t * TAU / 1.9)) - (1.0 - down) * 0.05;
      p.headYaw = (1.0 - down) * 0.35 * sin(t * 0.5 + v * TAU);
    }
  } else if (action >= 36 && action <= 39) {
    // Räven och hunden: benen drivs per ben i crowdTransform (klippets vinklar); här bara kroppens lyft och huvudets nick.
    vec2 pm = petMotion(action);
    float cyc = t * pm.x;
    p.lift = pm.y * (action == 36 ? 0.012 : 0.004) * (0.5 + 0.5 * cos(cyc * TAU * 2.0));
    p.headPitch = pm.y * (action == 36 ? 0.08 : 0.03) * sin(cyc * TAU * 2.0);
  } else if (action == 22) {
    // Vingarna fällda.
    p.arms = vec4(0.0, -1.35, 0.0, -1.35);
  } else if (action == 23) {
    float flap = 0.75 * sin(t * TAU * 7.0);
    p.arms = vec4(0.0, flap, 0.0, flap);
  } else if (action == 24) {
    // Kråka som sitter: vingarna bakåt längs ryggen, spetsarna något nedåt.
    p.arms = vec4(0.0, -0.18, 0.0, -0.18);
    p.inward = vec2(1.4);
  } else if (action == 25) {
    // Kråka som flyger: kraftiga, långsamma vingslag, lätt svepta; nedslaget är det kraftigaste.
    float flap = 0.3 + 0.75 * sin(t * TAU * 3.3);
    p.arms = vec4(0.0, flap, 0.0, flap);
    p.inward = vec2(0.2 - 0.12 * flap);
  } else if (action == 27) {
    // Står i liftkön med skidorna på: stöder sig på stavarna, ser sig omkring och justerar vanten då och då.
    float adj = smoothstep(0.0, 0.08, fract(t * 0.05 * fr + v) - 0.9) *
      (1.0 - smoothstep(0.95, 0.99, fract(t * 0.05 * fr + v)));
    p.lift = 0.045 + 0.004 * sin(w * 0.3);
    p.arms = vec4(0.32, 0.12, 0.32, 0.12);
    p.bend = vec2(1.0 + 0.04 * sin(w * 0.2));
    p.inward = vec2(0.1);
    p.pole = vec2(0.06, 0.06);
    p.lean = 0.04 + 0.03 * sin(w * 0.1);
    p.headYaw = 0.5 * sin(w * 0.09) * (0.5 + 0.5 * sin(w * 0.031));
    if (v < 0.5) {
      // Händerna på stavarnas grepp, huvudet lite framåt.
      p.headPitch = 0.1;
    } else {
      // Höger hand lyfts mot ansiktet (rättar mössan) en kort stund.
      p.arms.z = mix(0.32, 1.0, adj);
      p.bend.y = mix(1.0, 2.0, adj);
      p.pole.y = mix(0.06, 0.9, adj);
      p.headRoll = 0.08 * adj;
    }
  } else if (action == 28) {
    // Bygeln drar upp åkaren: stjärten mot tvärslån, lätt bakåtlutad, stavarna släpar bakom; blicken glider
    // över backen och kroppen skakar svagt av snön under skidorna.
    p.lean = -0.1;
    p.legs = vec2(0.1);
    p.knee = vec2(0.14);
    float rattle = sin(w * 7.0) * 0.5 + sin(w * 11.0 + 1.0) * 0.5;
    float th = 0.1;
    float k = 0.14;
    p.lift = 0.46 * cos(th - k) + 0.42 * cos(th) - 0.88 + 0.045 + 0.004 * rattle;
    p.back = -(0.46 * sin(th - k) + 0.42 * sin(th)) - 0.03;
    p.sway = 0.012 * rattle;
    p.headYaw = 0.55 * sin(w * 0.12) * (0.5 + 0.5 * sin(w * 0.043));
    if (v < 0.5) {
      // Båda stavarna i händerna framför sig.
      p.arms = vec4(0.5, 0.1, 0.5, 0.1);
      p.bend = vec2(0.9);
      p.inward = vec2(0.2);
      p.pole = vec2(-1.1, -1.1);
    } else {
      // Armarna hänger längs sidorna med stavarna släpande, överkroppen lugn.
      p.arms = vec4(0.1, 0.12, 0.1, 0.12);
      p.bend = vec2(0.3);
      p.pole = vec2(-0.7, -0.7);
      p.headPitch = -0.08;
    }
  } else if (action == 29) {
    // Åker ned i en lätt tuck: höften bakom fötterna, överkroppen framåtlutad, stavarna bakåt längs sidorna.
    float bob = sin(w * 1.1);
    float th = 0.62 + 0.08 * bob;
    float k = 0.5 + 0.1 * bob;
    p.legs = vec2(th);
    p.knee = vec2(k);
    float hipY = 0.46 * cos(th - k) + 0.42 * cos(th);
    p.lift = hipY - 0.88 + 0.045;
    p.back = -(0.46 * sin(th - k) + 0.42 * sin(th));
    p.lean = 0.55 + 0.05 * bob;
    p.arms = vec4(0.5, 0.18, 0.5, 0.18);
    p.bend = vec2(1.0);
    p.inward = vec2(0.2);
    p.pole = vec2(-1.15, -1.15);
    p.sway = 0.1 * sin(w * 0.45);
    p.headPitch = -0.45;
    p.headYaw = 0.0;
  } else if (action >= 30 && action <= 32) {
    // Pimplaren: fasen i handlingen (aStyle.w, 0-1) blandar posen från den förra handlingen (borra, pimpla,
    // lyfta) så att övergångarna inte hoppar.
    CrowdPose d = poseIceDrill(idle, t);
    CrowdPose j = poseIceJig(idle, w, shift);
    CrowdPose c = poseIceCatch(idle, w);
    if (action == 30) p = crowdMix(j, d, smoothstep(0.0, 0.06, ph));
    else if (action == 31) p = crowdMix(d, j, smoothstep(0.0, 0.03, ph));
    else p = crowdMix(j, crowdMix(c, j, smoothstep(0.93, 1.0, ph)), smoothstep(0.0, 0.15, ph));
  } else if (action == 26) {
    // Pimplar: sitter på hinken, lutad över hålet; handen jiggar spöet och med jämna mellanrum lyfts det
    // med en fisk (huvudet följer med).
    float jig = sin(w * 1.3) * 0.5 + sin(w * 3.1 + 1.0) * 0.5;
    float pull = smoothstep(0.0, 0.2, fract(t * 0.045 * fr + v) * 10.0) *
      (1.0 - smoothstep(0.55, 0.8, fract(t * 0.045 * fr + v) * 10.0 - 0.2));
    p.legs = vec2(1.45);
    p.knee = vec2(1.4);
    p.lift = -0.46;
    p.lean = 0.3 - 0.12 * pull;
    p.arms = vec4(0.35, 0.12, 0.75 + 0.07 * jig + 0.55 * pull, 0.1);
    p.bend = vec2(1.0, 0.9 + 0.12 * jig - 0.3 * pull);
    p.inward = vec2(0.1, 0.0);
    p.headPitch = 0.4 - 0.25 * pull;
    p.headYaw = 0.12 * sin(w * 0.05);
    p.sway = 0.02 * shift;
  }
  // Jubel (inte för de som sitter, grillar eller går). Fyra sätt, valda per figur (ur v): armarna i luften,
  // händerna som tratt kring munnen (ropar), knytnävarna som pumpar växelvis, och V med armarna och stora hopp.
  if (cheer > 0.0 && (action <= 4 || action == 8)) {
    float cv = fract(v * 17.17 + 0.31);
    float osc = 0.5 + 0.5 * sin(w * 1.9);
    float pump = sin(w * 3.1);
    CrowdPose up = p;
    float hopAmp = 0.1;
    if (cv < 0.4) {
      up.arms = vec4(2.65 + 0.15 * osc, 0.32 + 0.15 * osc, 2.65 + 0.15 * osc, 0.32 + 0.15 * osc);
      up.bend = vec2(0.25 + 0.2 * osc);
      up.inward = vec2(0.0);
      up.lean = -0.1;
      up.headPitch = -0.2;
    } else if (cv < 0.6) {
      // Tratt: underarmarna upp mot munnen, huvudet bakåt, överkroppen lutar bakåt för varje rop.
      float shout = max(0.0, sin(w * 1.5));
      up.arms = vec4(1.15, 0.3, 1.15, 0.3);
      up.bend = vec2(2.1 - 0.15 * shout);
      up.inward = vec2(0.55);
      up.lean = -0.06 - 0.1 * shout;
      up.headPitch = -0.12 - 0.22 * shout;
      hopAmp = 0.04;
    } else if (cv < 0.8) {
      // Knytnävarna pumpar växelvis över huvudet.
      up.arms = vec4(2.25 + 0.4 * pump, 0.28, 2.25 - 0.4 * pump, 0.28);
      up.bend = vec2(0.95 - 0.55 * pump, 0.95 + 0.55 * pump);
      up.inward = vec2(0.0);
      up.lean = -0.05;
      up.twist = 0.08 * pump;
      up.headPitch = -0.15;
      hopAmp = 0.06;
    } else {
      // V med raka armar och stora hopp.
      up.arms = vec4(2.35 + 0.1 * osc, 0.95 + 0.12 * osc, 2.35 + 0.1 * osc, 0.95 + 0.12 * osc);
      up.bend = vec2(0.12);
      up.inward = vec2(0.0);
      up.lean = -0.14;
      up.headPitch = -0.28;
      hopAmp = 0.16;
    }
    up.headYaw = 0.0;
    p = crowdMix(p, up, cheer);
    p.lift += cheer * hopAmp * max(0.0, sin(w * 1.9));
    p.knee += cheer * 0.35 * (1.0 - max(0.0, sin(w * 1.9)));
  }
  return p;
}

void crowdTransform(inout vec3 p, inout vec3 n) {
  int action = int(aStyle.x + 0.5);
  bool person = !(action >= 20 && action <= 25 || action >= 33);
  uint seed = crowdHash(floatBitsToUint(aStyle.y) + 0x2545f491u);
  float fr = 0.85 + 0.3 * crowdRand(seed, 10u);
  float v = crowdRand(seed, 11u);
  // Ålder (bara vuxna som står, går eller jublar): äldre rör sig långsammare och går lite framåtlutade,
  // tonåringar är kortare och smalare.
  float age = crowdRand(seed, 40u);
  bool grown = aStyle.z > 0.85 && action < 20;
  float senior = grown && age < ${fl.senior} ? 1.0 : 0.0;
  float teen = grown && age > ${1-fl.teen} ? 1.0 : 0.0;
  fr *= 1.0 - 0.2 * senior;
  float t = uTime + aStyle.y * 9.0;
  float temper = aStyle.w;
  float act = smoothstep(temper - 0.12, temper + 0.12, uExcite);
  float cheer = clamp(uCheer * 1.6 - temper * 0.6, 0.0, 1.0);
  CrowdPose pose = crowdPose(action, t, act, cheer, fr, v, temper);
  pose.lean += 0.1 * senior;
  pose.headPitch += 0.12 * senior;
  if (action >= 27 && action <= 29) {
    // Liftåkaren: temper = 2 * förra fasen (0 kö, 1 bygel, 2 nedfart) + hur långt övergången kommit (0-1).
    float prev = floor(temper * 0.5);
    float bl = temper - 2.0 * prev;
    if (bl < 1.0) {
      CrowdPose before = crowdPose(27 + int(prev + 0.5), t, act, cheer, fr, v, 0.0);
      pose = crowdMix(before, pose, smoothstep(0.0, 1.0, bl));
    }
  }

  // Vänd sig mot åkaren när den är nära (kroppen lite, huvudet mer).
  vec2 toRider = uRider.xz - aPose.xz;
  float dist = length(toRider);
  float turnW = uTurn * (1.0 - smoothstep(20.0, 45.0, dist)) * (action <= 4 || action == 8 ? 1.0 : 0.0);
  float delta = atan(toRider.x, toRider.y) - aPose.w;
  delta = mod(delta + 3.14159265, 6.2831853) - 3.14159265;
  delta = clamp(delta, -1.3, 1.3) * turnW;
  float bodyYaw = aPose.w + 0.55 * delta;

  int pt = int(part + 0.5);
  // Underarmar och rekvisita: först armbågen (böj, sedan vridning inåt), sedan axeln.
  bool fore = (pt >= 6 && pt <= 11) || pt == 13 || pt >= 16;
  bool right = pt == 4 || pt == 6 || pt == 7 || pt == 8 || pt == 10 || pt == 11 || pt == 13 || pt == 17;
  bool leg = pt == 1 || pt == 2 || pt == 14 || pt == 15;
  bool deer = action >= 33 && action <= 35;
  bool pet = action >= 36 && action <= 39;
  float side = right ? 1.0 : -1.0;
  // Flaggduken vågar: utslaget växer med avståndet från stången.
#ifdef CROWD_PIPELINE
  // Pipelinens flagga hänger nedåt ur handen i viloposen (pipelineProps): duken är det som ligger framför stången.
  if (pt == 7 && p.z > pivot.z + 0.1) {
    float k = clamp((p.z - pivot.z - 0.06) / 0.44, 0.0, 1.0);
#else
  if (pt == 7 && p.y > 1.27 && p.z > 0.1) {
    float k = clamp((p.z - 0.06) / 0.44, 0.0, 1.0);
#endif
    p.x += sin(p.z * 15.0 - t * 9.0 * fr) * 0.04 * k * (0.4 + 0.6 * act);
  }
  if (pt >= 16) {
    // Skidstaven hänger fritt kring greppet: ställ in lutningen (i världen) mot kroppens och armens vridning.
    float bendP = right ? pose.bend.y : pose.bend.x;
    float armX = right ? pose.arms.z : pose.arms.x;
    float want = right ? pose.pole.y : pose.pole.x;
#ifdef CROWD_PIPELINE
    // Pipelinens stavar har greppet i figurens hand som egen led (pipelineProps).
    vec3 grip = pivot;
#else
    vec3 grip = vec3(side * 0.25, 0.82, 0.02);
#endif
    mat3 g = crowdRotX(-(want + pose.lean - bendP - armX));
    p = grip + g * (p - grip);
    n = g * n;
  }
  if (fore) {
    float bend = right ? pose.bend.y : pose.bend.x;
    float inward = right ? pose.inward.y : pose.inward.x;
#ifdef CROWD_PIPELINE
    bend *= soft;
    inward *= soft;
#endif
    mat3 e = crowdRotY(-side * inward) * crowdRotX(-bend);
    p = pivot + e * (p - pivot);
    n = e * n;
  }
#ifdef CROWD_PIPELINE
  // Mjuk böjning: överarmen närmast armbågen och låret närmast knät följer en del av böjen (kring pivot2).
  if (pt == 3 || pt == 4) {
    float bendU = (right ? pose.bend.y : pose.bend.x) * soft;
    float inwardU = (right ? pose.inward.y : pose.inward.x) * soft;
    mat3 eu = crowdRotY(-side * inwardU) * crowdRotX(-bendU);
    p = pivot2.xyz + eu * (p - pivot2.xyz);
    n = eu * n;
  } else if (pt == 1 || pt == 2) {
    mat3 ku = crowdRotX((pt == 1 ? pose.knee.x : pose.knee.y) * soft);
    p = pivot2.xyz + ku * (p - pivot2.xyz);
    n = ku * n;
  }
#endif
  // Bete: huvudet och halsen sänks dessutom 0,24 m (en stel nacke når inte marken kring en pivot på mankhöjd; riktiga renar böjer också frambenen),
  // så att mulen når snön. Samma slinga som huvudets sänkning (crowdPose, handling 35).
  if (deer && pt == 5 && action == 35) {
    float gg = fract(t / 14.0);
    float dd = smoothstep(0.0, 0.07, gg) * (1.0 - smoothstep(0.72, 0.86, gg));
    p.y -= 0.24 * dd;
    p.z += 0.08 * dd;
  }
  // Renens horn varierar per individ (grind 5, klonkontrollen): storlek ±14 % kring roten och spegling åt andra hållet för varannan.
  if (deer && pt == 5 && p.y > pivot.y + 0.28) {
    float hs = 0.86 + 0.28 * crowdRand(seed, 48u);
    float mirror = crowdRand(seed, 49u) < 0.5 ? -1.0 : 1.0;
    vec3 root = vec3(0.0, pivot.y + 0.28, pivot.z + 0.3);
    p = root + (p - root) * hs;
    p.x *= mirror;
    n.x *= mirror;
  }
  // Barnets proportioner: större huvud (kring nacken) än den nerskalade vuxna, så att barnen läses som barn.
#ifndef CROWD_PIPELINE
  if (pt == 5 && person && aStyle.z < 0.85) p = pivot + (p - pivot) * 1.22;
#endif
  mat3 r = mat3(1.0);
  vec3 c = pivot;
  if (pet && pt == 1) {
    // Räven och hunden: skinnade ben med två mjuka vikter per hörn (opt = höft + 17 × knä, sextondelar). Kroppsdelen mellan höft och knä följer
    // höften, foten både knät och höften: p' = höft(mix(p, knä(p), kv), hv). Benets ände (pivot = höften) avgör fram/bak och sida.
    bool frontLeg = pivot.z > 0.0;
    bool rightLeg = pivot.x < 0.0;
    int li = (frontLeg ? 0 : 2) + (rightLeg ? 1 : 0);
    int sp = action == 39 ? 1 : 0;
    vec2 pm = petMotion(action);
    vec2 rest = frontLeg ? PET_REST[sp].xy : PET_REST[sp].zw;
    vec2 d = petLegAngles(sp, li, t * pm.x, pm.y) - rest;
    vec2 off = frontLeg ? PET_KNEE[sp].xy : PET_KNEE[sp].zw;
    float wq = floor(opt + 0.5);
    float kv = floor(wq / 17.0) / 16.0;
    float hv = (wq - 17.0 * floor(wq / 17.0)) / 16.0;
    vec3 knee = pivot + vec3(0.0, off.x, off.y);
    mat3 kn = crowdRotX(-d.y);
    p = mix(p, knee + kn * (p - knee), kv);
    n = mix(n, kn * n, kv);
    mat3 hp = crowdRotX(-d.x);
    p = mix(p, pivot + hp * (p - pivot), hv);
    n = normalize(mix(n, hp * n, hv));
    c = pivot;
  } else if (deer && leg) {
    // Renens ben: fyra egna faser. Gång: höger sida en halv cykel efter vänster, bakbenet en kvart före frambenet (de uppmätta
    // kurvorna har redan den ordningen). Trav: bakbenen skjuts en kvart så att diagonalparen går ihop. Överbenet vrids i höften,
    // underbenet först i knät (pivoten) och sedan i höften (som ligger DEER_HIP_TO_KNEE över knät).
    bool frontLeg = pivot.z > 0.0;
    bool rightLeg = pivot.x < 0.0;
    int li = (frontLeg ? 0 : 2) + (rightLeg ? 1 : 0);
    float amp = action == 33 ? ${Xu(Hu.amplitude)} : action == 34 ? ${Xu(Uu.amplitude)} : 0.0;
    float hz = action == 33 ? ${Xu(Hu.hz)} : ${Xu(Uu.hz)};
    float ph = t * hz + (action == 34 && !frontLeg ? ${Xu(Ku)} : 0.0);
    vec2 ang = deerLegAngles(li, ph, amp);
    vec2 rest = frontLeg ? DEER_REST.xy : DEER_REST.zw;
    vec2 d = ang - rest;
    c = pivot;
    if (pt >= 14) {
      mat3 kn = crowdRotX(-d.y);
      p = pivot + kn * (p - pivot);
      n = kn * n;
      vec2 off = frontLeg ? DEER_HIP_TO_KNEE.xy : DEER_HIP_TO_KNEE.zw;
      c = pivot + vec3(0.0, off.x, off.y);
    }
    r = crowdRotX(-d.x);
  } else if (pt == 14 || pt == 15) {
    // Skenbenet böjs bakåt i knät, sedan hela benet i höften.
#ifdef CROWD_PIPELINE
    mat3 kn = crowdRotX((pt == 14 ? pose.knee.x : pose.knee.y) * soft);
#else
    mat3 kn = crowdRotX(pt == 14 ? pose.knee.x : pose.knee.y);
#endif
    p = pivot + kn * (p - pivot);
    n = kn * n;
#ifdef CROWD_PIPELINE
    c = pivot2.xyz;
#else
    c = vec3(pivot.x, 0.88, 0.0);
#endif
    r = crowdRotX(-(pt == 14 ? pose.legs.x : pose.legs.y));
  } else if (pt == 1) r = crowdRotX(-pose.legs.x);
  else if (pt == 2) r = crowdRotX(-pose.legs.y);
  else if (pt == 3 || pt == 4 || fore) {
    vec2 a = right ? pose.arms.zw : pose.arms.xy;
    r = crowdRotX(-a.x) * crowdRotZ(side * a.y);
    // Kråkans vingar vrids dessutom bakåt kring axeln (inward är då svepet).
    if (!fore && (action == 24 || action == 25)) r = crowdRotY(side * (right ? pose.inward.y : pose.inward.x)) * r;
    // Underarmarna roteras kring axeln (deras egen led är armbågen); överarmar och vingar kring sin led.
#ifdef CROWD_PIPELINE
    if (fore) c = pivot2.xyz;
#else
    if (fore) c = vec3(side * 0.25, 1.44, 0.0);
#endif
  } else if (pt == 5) {
    // Räven och hunden: halsens hörn följer huvudet med en vikt (opt, sextondelar), så att nacken inte spricker.
    float hk = pet ? opt / 16.0 : 1.0;
    r = crowdRotZ(pose.headRoll * hk) * crowdRotY((0.45 * delta + pose.headYaw) * hk) * crowdRotX(pose.headPitch * hk);
  }
  p = c + r * (p - c);
  n = r * n;
  // Överkroppen (allt utom benen och hinken) lutar, lutar åt sidan och vrids kring höften.
  if (person && !leg && pt != 12) {
#ifdef CROWD_PIPELINE
    vec3 hip = vec3(0.0, pivot2.w, 0.0);
#else
    vec3 hip = vec3(0.0, 0.88, 0.0);
#endif
    mat3 u = crowdRotY(pose.twist) * crowdRotZ(pose.sway) * crowdRotX(pose.lean);
    p = hip + u * (p - hip);
    n = u * n;
  }
  // Rekvisitan syns bara för den som använder den (annars hopfälld i armbågen), och klädvarianterna
  // bara för de figurer som valt dem.
  bool cup = action == 8 || (action == 4 && v >= 0.4 && v < 0.55) || (action == 7 && v < 0.4);
  // Kassen bärs av den som går eller står med armen ned; barnet på axlarna bara av vuxna som står, går eller jublar.
  int code = int(opt + 0.5);
#ifdef CROWD_PIPELINE
  // Pipelinens rekvisita: opt = figurens kod + 256 × rekvisitans variant (kassen, telefonen); kroppen har
  // bara figurens kod. Variantgruppen og gäller rekvisitan, fg figuren.
  int figCode = code - (code / 256) * 256;
  int fg = figCode / 8;
  code = code / 256;
#endif
  int og = code / 8;
  bool carry = person && ((og == 6 && !(action == 6 || (action == 4 && v >= 0.77))) ||
    (og == 8 && !(action == 4 && v >= 0.55 && v < 0.67)) || (og == 10 && aStyle.z < 0.85) ||
    (og == 7 && (aStyle.z < 0.85 || teen > 0.5 || action == 5 || action == 7 || action == 8 || action >= 20)));
  bool hidden = (pt == 6 && action != 2) || (pt == 7 && action != 3) || (pt == 8 && action != 5) ||
    (pt == 11 && !cup) || (pt == 12 && action != 26) || (pt == 13 && action != 26 && action != 31 && action != 32) ||
    (pt >= 16 && (action < 27 || action > 29)) || carry || (person && !crowdVisible(code, seed, action >= 27 && action <= 29));
#ifdef CROWD_PIPELINE
  // Barnen (skalade figurer) har overallen (variantgrupp 12), de vuxna standardfiguren eller den kraftiga; rekvisitan
  // följer sin figur.
  if (person) hidden = hidden || (fg == 12 ? aStyle.z >= 0.85 : (aStyle.z < 0.85 || !crowdVisible(figCode, seed, false)));
#endif
  if (hidden) p = c;
  p.y += pose.lift * (pt == 12 ? 0.0 : 1.0);
  p.z += pose.back * (pt == 12 ? 0.0 : 1.0);
  // Kroppsbyggnaden varierar i bredd och djup, oberoende av längden.
  if (person) p.xz *= (0.88 + 0.3 * crowdRand(seed, 20u)) * (1.0 - 0.08 * teen);
  if (person) p.z *= 0.92 + 0.2 * crowdRand(seed, 21u);
  p *= aStyle.z * (1.0 - 0.1 * teen);
#ifdef CROWD_PIPELINE
  // Overallen är modellerad i barnets längd (1,15 m), de vuxna i 1,68 m: barnen blir lika långa som förut.
  if (person && fg == 12) p *= ${Cu.toFixed(2)};
#endif
  mat3 yaw = crowdRotY(bodyYaw);
  p = yaw * p + aPose.xyz;
  n = yaw * n;

  int pa = int(paint + 0.5);
  vec3 col = tint;
  if (pa == 1) {
    vec3 j = aJacket * (0.9 + 0.2 * crowdRand(seed, 30u));
#ifndef CROWD_PIPELINE
    // En del bär dämpade, jordnära jackor (mot grått, lite mörkare) i stället för klara färger.
    float mute = crowdRand(seed, 41u) < 0.45 ? 0.35 + 0.5 * crowdRand(seed, 42u) : 0.0;
    j = mix(j, vec3(dot(j, vec3(0.3, 0.59, 0.11))), mute) * (1.0 - 0.2 * mute);
    // Och en del har ärmar i en annan färg (mörka eller kontrast).
    float two = crowdRand(seed, 43u);
    if ((pt == 3 || pt == 4 || pt == 9 || pt == 10) && two < 0.3)
      j = two < 0.15 ? aPants * 1.6 : CROWD_ACCENT[int(crowdRand(seed, 33u) * 7.99)] * 0.85;
#endif
    // Pipelinens åskådare (CROWD_PIPELINE): varje jacka är en mättad färg (målkortet), inga dämpade jackor eller
    // ärmar i annan färg.
    col *= j;
  } else if (pa == 2) col *= crowdRand(seed, 44u) < 0.2 ? CROWD_PANTS[int(crowdRand(seed, 45u) * 2.99)] : aPants;
  else if (pa == 3) col *= aHat;
  else if (pa == 4) col *= aSkin * (0.96 + 0.08 * crowdRand(seed, 31u));
  else if (pa == 5) col *= CROWD_HAIR[senior > 0.5 ? 4 : int(crowdRand(seed, 32u) * 5.99)];
  else if (pa == 6) col *= CROWD_ACCENT[int(crowdRand(seed, 33u) * 7.99)];
  else if (pa == 7) {
    float m = crowdRand(seed, 34u);
    col *= m < 0.5 ? vec3(0.12, 0.12, 0.13) : m < 0.75 ? aHat : CROWD_ACCENT[int(crowdRand(seed, 33u) * 7.99)];
  }
  // Snöfall: en vit hinna på det som vetter uppåt (mössor, axlar, djurryggar). Olika mycket per figur (en del
  // borstar av sig), jämnt över ytan i övrigt.
  float snow = uSnow * smoothstep(0.5, 0.9, n.y) * (0.6 + 0.4 * crowdRand(seed, 47u));
  vPaint = mix(col, vec3(0.9, 0.93, 0.98), snow);
}
`;function ed(e,t,n,r){Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n?`#define CROWD_PIPELINE
`:``}${$u}`),e.vertexShader=r?e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = vec3(normal);
vec3 crowdP = vec3(position);
crowdTransform(crowdP, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = crowdP;`):e.vertexShader.replace(`#include <begin_vertex>`,`vec3 crowdN = vec3(normal);
vec3 transformed = vec3(position);
crowdTransform(transformed, crowdN);`)}function td(e,t,n=!1){ed(e,t,n,!0),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPaint;
uniform float uFill;`).replace(`#include <color_fragment>`,`diffuseColor.rgb *= vPaint;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += (diffuseColor.rgb * 0.85 + vec3(0.14, 0.14, 0.17)) * uFill;`)}function nd(e,t){let n=new on;n.blending=0,n.onBeforeCompile=n=>ed(n,e,t,!0),n.customProgramCacheKey=()=>t?`crowd-pass-normal-atlas`:`crowd-pass-normal`;let r=new Zt({colorWrite:!1});return r.onBeforeCompile=n=>ed(n,e,t,!1),r.customProgramCacheKey=()=>t?`crowd-pass-depth-atlas`:`crowd-pass-depth`,{normal:n,depth:r}}function rd(){return{uTime:{value:0},uRider:{value:new I(1e6,0,1e6)},uFill:{value:0},uSnow:{value:0}}}function id(e,t=1,n){let r={...e,uExcite:{value:0},uCheer:{value:0},uTurn:{value:t}},i=new W({roughness:.85});n&&(i.map=n.map,i.normalMap=n.normalMap),i.onBeforeCompile=e=>td(e,r,n!==void 0),i.customProgramCacheKey=()=>n?`crowd-person-atlas`:`crowd-person`;let a=nd(r,n!==void 0);return i.userData[Gc]=a,i.addEventListener(`dispose`,()=>{a.normal?.dispose(),a.depth?.dispose()}),{material:i,uniforms:r}}function ad(){let e=new Zt({color:new B(`#3a4a66`),transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return e.userData[Gc]={normal:null,depth:null},e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aPose;
attribute vec4 aStyle;
varying vec2 vBlob;
varying float vBlobK;`).replace(`#include <begin_vertex>`,`vBlob = position.xz * 2.0;
// Renen (rörelse 33–35: ≈ 0,7 × 1,7 m) och räven och hunden (36–39: ≈ 0,4 × 1 m): en avlång fläck längs djuret, vriden med riktningen; övriga figurer en rund fläck.
vBlobK = aStyle.x > 35.5 ? 1.5 : aStyle.x > 32.5 ? 1.7 : 1.0;
vec2 blobSize = aStyle.x > 35.5 ? vec2(0.5, 1.2) : aStyle.x > 32.5 ? vec2(0.8, 2.0) : vec2(0.85);
vec2 blobXz = position.xz * blobSize * aStyle.z;
if (aStyle.x > 32.5) { float c = cos(aPose.w); float sn = sin(aPose.w); blobXz = vec2(blobXz.x * c + blobXz.y * sn, -blobXz.x * sn + blobXz.y * c); }
vec3 transformed = vec3(blobXz.x, 0.03, blobXz.y) + aPose.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vBlob;
varying float vBlobK;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.a *= vBlobK * (1.0 - smoothstep(0.25, 1.0, length(vBlob)));`)},e.customProgramCacheKey=()=>`crowd-blob`,e}var od=.12,sd=170,cd=ml,ld=hl,ud=bi.indexOf(`idle`),dd={queue:27,ride:28,ski:29},fd=[`#c8202a`,`#1d4fa0`,`#e8c020`,`#202326`,`#e8e8e8`],pd={drill:30,jig:31,catch:32},md={queue:0,ride:1,ski:2},hd=.5,gd=[-.11,.11],_d=wi.length;function vd(e){return e===`fish`?26:e===`liftqueue`?27:e===`liftride`?28:e===`liftski`?29:bi.indexOf(e)}function yd(e){let t=Math.max(e,1),n=e=>new Mt(new Float32Array(t*e),e);return{aPose:n(4),aStyle:n(4),aJacket:n(3),aPants:n(3),aHat:n(3),aSkin:n(3)}}var bd=new Map;function xd(e){let t=bd.get(e);return t||(t=new B(e),bd.set(e,t)),t}function Sd(e,t,n,r=n.x,i=n.y,a=n.z,o=n.yaw,s=vd(n.action),c=ji(n),l=Ti[n.pants],u=Ei[n.hat],d=Di[n.skin]){e.aPose.setXYZW(t,r,i,a,o),e.aStyle.setXYZW(t,s,n.phase,n.heightScale,n.temper);let f=xd(c),p=xd(l),m=xd(u),h=xd(d);e.aJacket.setXYZ(t,f.r,f.g,f.b),e.aPants.setXYZ(t,p.r,p.g,p.b),e.aHat.setXYZ(t,m.r,m.g,m.b),e.aSkin.setXYZ(t,h.r,h.g,h.b)}function Cd(e,t,n,r){let i=new Ft;for(let[t,n]of Object.entries(e.attributes))i.setAttribute(t,n);e.index&&i.setIndex(e.index);for(let[e,n]of Object.entries(t))i.setAttribute(e,n);return i.instanceCount=n,r&&(i.boundingSphere=r.clone()),i}function wd(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}var Td=(e,t,n)=>e[Math.min(Math.floor(wd(t,n)*e.length),e.length-1)],Ed=[`#6a5f53`,`#75695c`,`#7d7164`,`#867a6c`,`#8d8072`,`#6f6458`],Dd=[`#f7f2e8`,`#f2ead9`,`#e6dcc8`,`#faf5ec`,`#d9cdb7`],Od=[`#ffffff`,`#f1ebdf`,`#e0d6c4`,`#fbf7ef`],kd=[`#595959`,`#4d4946`,`#3c3835`,`#b9aea0`,`#6b6258`],Ad=[`#979aa0`,`#a1a3a8`,`#aaacb0`,`#b4b5b9`,`#8a8c92`],jd=[`#ffffff`,`#f3f3f5`,`#e6e7eb`,`#fbf9f4`],Md={morning:.05,midday:0,afternoon:.02,evening:.16,night:.26};function Nd(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}var Pd=class e{group=new dt;sound={presence:0,excitement:0,cowbells:0};plan;route;heightAt;settings;shared=rd();bases={person:null,personLod:null,dog:null,pulka:tu(),blob:nu(),table:lu(),bird:su(),crow:cu(),fox:null,reindeer:null};blobMaterial=ad();animalMaterial=id(this.shared,0).material;figures;clusters;walkers;fires;props;wildlife;animalProbe=[];ownedElsewhere;hidden={x:0,y:0,z:0,yaw:0,scale:0,motion:`graze`};engine;lift;fishers;families;matrix=new H;quaternion=new Jt;skiPos=new I;skiScale=new I(1,1,1);up=new I(0,1,0);animal={x:0,y:0,z:0,yaw:0,action:`idle`,phase:0,heightScale:1,jacket:0,pants:0,hat:0,skin:0,temper:1};sample=m();at={x:0,y:0,z:0,yaw:0};walkerPositions;constructor(e,t,n,r,i,a,o,s,c){this.figures=s??null,this.ownedElsewhere=c??new Set,this.bases.person=s?.person??Ql(),this.bases.personLod=s?.personLod??$l();try{this.bases.dog=o?eu(o.husky.tris):rl(),this.bases.fox=o?ou(o.fox.tris):rl(),this.bases.reindeer=o?cl(o.reindeer):rl()}catch(e){for(let[e,t]of Object.entries(this.bases))t&&(!s||e!==`person`&&e!==`personLod`)&&t.dispose();throw this.blobMaterial.dispose(),this.animalMaterial.dispose(),e}this.engine=a,this.plan=e,this.wildlife=i,this.route=t,this.heightAt=n,this.settings=Si(r),this.group.name=`crowd`,this.clusters=e.clusters.map(e=>this.createCluster(e)),this.walkers=this.createWalkers(),this.fires=this.createFires(),this.props=this.createProps(),this.walkerPositions=e.walkers.map(()=>[0,0,0]),this.lift=this.createLift(),this.fishers=this.createFishers(),this.families=this.createFamilies(),this.group.addEventListener(`added`,qc),this.group.addEventListener(`removed`,qc)}createFamilies(){let e=this.engine.poolSize(ts);if(!e)return null;let t={people:yd(e*2),dogs:yd(e),pulkas:yd(e)},{material:n}=this.crowdMaterial(0),r={people:Cd(this.bases.person,t.people,0,null),dogs:Cd(this.bases.dog,t.dogs,0,null),pulkas:Cd(this.bases.pulka,t.pulkas,0,null),dogBlobs:Cd(this.bases.blob,t.dogs,0,null)};for(let[e,t]of Object.entries(r)){let r=e===`dogBlobs`,i=new U(t,r?this.blobMaterial:e===`people`?n:this.animalMaterial);i.name=`crowd-dog-pulka`,i.frustumCulled=!1,r&&(i.renderOrder=1),this.group.add(i)}return{attrs:t,geometries:r,material:n}}updateFamilies(){let e=this.families;if(!e)return;let t=this.engine.active.get(`dogpulka`)??[],n=this.at,r=0,i=0;for(let a of t){let t=a.placement.walker,{sM:o,direction:s}=a.state;this.place(o,t.lateralM,s),Sd(e.attrs.people,r++,t.person,n.x,n.y,n.z,n.yaw),this.place(o+s*cd,t.lateralM,s),Sd(e.attrs.dogs,i,t.person,n.x,n.y,n.z,n.yaw,39,Oi[t.dogColor]),e.attrs.dogs.aStyle.setZ(i,1),this.place(o-s*ld,t.lateralM,s),Sd(e.attrs.pulkas,i,t.person,n.x,n.y,n.z,n.yaw,ud),e.attrs.pulkas.aStyle.setZ(i,1),t.child&&Sd(e.attrs.people,r++,t.child,n.x,n.y+.04,n.z,n.yaw),i++}e.geometries.people.instanceCount=r,e.geometries.dogs.instanceCount=i,e.geometries.dogBlobs.instanceCount=i,e.geometries.pulkas.instanceCount=i;for(let t of Object.values(e.attrs))for(let e of Object.values(t))e.needsUpdate=!0}createFishers(){let e=this.engine.poolSize(Gs);if(!e)return null;let t=yd(e),{material:n,uniforms:r}=this.crowdMaterial(0);r.uExcite.value=1;let i=Cd(this.bases.person,t,0,null),a=new U(i,n);a.name=`crowd-icefishers`,a.frustumCulled=!1;let o=new W({vertexColors:!0,roughness:.6}),s=[Hc(),Uc(),Wc()],[c,l,u]=s.map((t,n)=>{let r=new R(t,o,e);return r.name=[`crowd-icefisher-augers`,`crowd-icefisher-holes`,`crowd-icefisher-fish`][n],r.frustumCulled=!1,r.count=0,r});return this.group.add(a,c,l,u),{attrs:t,geometry:i,material:n,people:Array.from({length:e},(e,t)=>({x:0,y:0,z:0,yaw:0,action:`grill`,phase:t*.37%1,heightScale:.97+.04*t,jacket:(3+t*5)%_d,pants:(1+t)%Ti.length,hat:(2+t*3)%Ei.length,skin:t%Di.length,temper:1})),augers:c,holes:l,fish:u,propGeometries:s,propMaterial:o}}updateFishers(){let e=this.fishers;if(!e)return;let t=this.engine.active.get(`icefisher`)??[],n=0,r=0;for(let i of t){let t=i.state,a=n++,o=e.people[i.slot];o.temper=t.actionPhase,Sd(e.attrs,a,o,t.x,t.y,t.z,t.yaw,pd[t.action]),this.quaternion.setFromAxisAngle(this.up,t.augerSpin),this.skiPos.set(t.augerX,t.augerY,t.augerZ),this.matrix.compose(this.skiPos,this.quaternion,this.skiScale),e.augers.setMatrixAt(a,this.matrix),this.quaternion.setFromAxisAngle(this.up,t.yaw),this.skiPos.set(t.holeX,t.holeY,t.holeZ),this.matrix.compose(this.skiPos,this.quaternion,this.skiScale),e.holes.setMatrixAt(a,this.matrix),t.fishY>=0&&(this.skiPos.set(t.fishX,t.fishY,t.fishZ),this.matrix.compose(this.skiPos,this.quaternion,this.skiScale),e.fish.setMatrixAt(r++,this.matrix))}e.geometry.instanceCount=n,e.augers.count=n,e.holes.count=n,e.fish.count=r,e.augers.instanceMatrix.needsUpdate=!0,e.holes.instanceMatrix.needsUpdate=!0,e.fish.instanceMatrix.needsUpdate=!0;for(let t of Object.values(e.attrs))t.needsUpdate=!0}createLift(){let e=this.engine.placement(`slapliften`);if(!e)return null;let t=yd(28),{material:n}=this.crowdMaterial(0),r=Cd(this.bases.person,t,0,null),i=new U(r,n);i.name=`crowd-lift-riders`,i.frustumCulled=!1;let a=ql(),o=new W({roughness:.55}),s=new R(a,o,56);s.name=`crowd-lift-skis`,s.frustumCulled=!1,s.count=0,this.group.add(i,s);let c=Array.from({length:28},()=>({x:0,y:0,z:0,yaw:0,action:`idle`,phase:0,heightScale:1,jacket:0,pants:0,hat:0,skin:0,temper:1}));return{id:e.id,attrs:t,geometry:r,material:n,skis:s,skiGeometry:a,skiMaterial:o,people:c,phase:new Int8Array(28).fill(-1),prevPhase:new Int8Array(28).fill(-1),changedS:new Float64Array(28)}}updateLift(e){let t=this.lift;if(!t)return;let n=this.engine.stateOf(t.id),r=0,i=0;if(n)for(let a=0;a<n.riders.length;a++){let o=n.riders[a];if(o.scale<=0){t.phase[a]=-1;continue}let s=t.people[r],c=o.seed;s.jacket=Math.floor(c*9973)%_d,s.pants=Math.floor(c*7919)%Ti.length,s.hat=Math.floor(c*6007)%Ei.length,s.skin=Math.floor(c*4001)%Di.length,s.heightScale=.93+.12*(c*131%1),s.phase=c*17%1;let l=md[o.phase];t.phase[a]!==l&&(t.prevPhase[a]=t.phase[a],t.phase[a]=l,t.changedS[a]=e);let u=t.prevPhase[a],d=Math.min(Math.max((e-t.changedS[a])/hd,0),1);s.temper=u<0?l*2+1:u*2+d,Sd(t.attrs,r++,s,o.x,o.y,o.z,o.yaw,dd[o.phase]);let f=Math.sin(o.yaw),p=Math.cos(o.yaw);this.quaternion.setFromAxisAngle(this.up,o.yaw-Math.PI/2);for(let e of gd)this.skiPos.set(o.x+p*e,o.y,o.z-f*e),this.matrix.compose(this.skiPos,this.quaternion,this.skiScale),t.skis.setMatrixAt(i,this.matrix),t.skis.setColorAt(i,xd(fd[Math.floor(c*37)%fd.length])),i++}t.geometry.instanceCount=r,t.skis.count=i,t.skis.instanceMatrix.needsUpdate=!0,t.skis.instanceColor&&(t.skis.instanceColor.needsUpdate=!0);for(let e of Object.values(t.attrs))e.needsUpdate=!0}createCluster(e){let t=e.spectators.length,n=yd(t);e.spectators.forEach((e,t)=>Sd(n,t,e));let r=new ht(new I(e.x,e.y+1,e.z),e.radiusM+1.5),{material:i,uniforms:a}=this.crowdMaterial(),o=[Cd(this.bases.person,n,t,r),Cd(this.bases.personLod,n,t,r),Cd(this.bases.blob,n,t,r)],s=new U(o[0],i),c=new U(o[1],i),l=new U(o[2],this.blobMaterial);for(let t of[s,c,l])t.name=`crowd-${e.id}`,e.kind===`stadium`&&(t.userData.aoFar=!0),t.visible=!1,this.group.add(t);return l.renderOrder=1,{cluster:e,near:s,far:c,blob:l,uniforms:a,material:i,geometries:o,cowbells:e.spectators.filter(e=>e.action===`cowbell`).length/Math.max(t,1),excite:0,cheer:0,visible:!1,lod:1}}createWalkers(){let e=this.plan.walkers.length,t={people:yd(e*2),dogs:yd(e),pulkas:yd(e)},{material:n}=this.crowdMaterial(0),r={people:Cd(this.bases.person,t.people,0,null),dogs:Cd(this.bases.dog,t.dogs,0,null),pulkas:Cd(this.bases.pulka,t.pulkas,0,null),dogBlobs:Cd(this.bases.blob,t.dogs,0,null)};for(let[e,t]of Object.entries(r)){let r=e===`dogBlobs`,i=new U(t,r?this.blobMaterial:e===`people`?n:this.animalMaterial);i.name=`crowd-walkers`,i.frustumCulled=!1,r&&(i.renderOrder=1),this.group.add(i)}return{attrs:t,material:n,geometries:r}}createFires(){let e=new pt(.11,.5,6,1,!0).translate(0,.25,0),t=new Zt({color:`#ff7a22`,transparent:!0,opacity:.82,depthWrite:!1}),n=new Zt({color:`#ffd76e`,transparent:!0,opacity:.92,depthWrite:!1});return{meshes:this.plan.fires.flatMap(r=>[0,1,2,3].map(i=>{let a=new U(e,i===3?n:t),o=i*Math.PI*2/3,s=i===3?0:.1;return a.position.set(r.x+Math.cos(o)*s,r.y+.06,r.z+Math.sin(o)*s),a.renderOrder=i===3?3:2,a.name=`crowd-fire`,this.group.add(a),a})),disposables:[e,t,n]}}createProps(){let e=this.plan.stations.flatMap(e=>e.tables),t=yd(e.length);e.forEach((e,n)=>{Sd(t,n,this.animal,e.x,e.y,e.z,e.yaw,ud,`#ffffff`)});let n=this.wildlife,r={birds:yd(n.birds.reduce((e,t)=>e+t.birds.length,0)),crows:yd(n.crows.reduce((e,t)=>e+t.crows.length,0)),foxes:yd(n.foxes.length),reindeer:yd(n.herds.reduce((e,t)=>e+t.animals.length,0))},i=this.animalMaterial,a=[Cd(this.bases.table,t,e.length,null),Cd(this.bases.bird,r.birds,0,null),Cd(this.bases.fox,r.foxes,0,null),Cd(this.bases.reindeer,r.reindeer,0,null),Cd(this.bases.crow,r.crows,0,null),Cd(this.bases.blob,r.reindeer,0,null),Cd(this.bases.blob,r.foxes,0,null)];for(let[e,t]of a.entries()){let n=e>=5,r=new U(t,n?this.blobMaterial:i);r.name=`crowd-props`,r.frustumCulled=!1,n&&(r.renderOrder=1),this.group.add(r)}for(let e of n.birds)for(let t=0;t<e.birds.length;t++)this.animalProbe.push({kind:`ripa`,position:[0,0,0],visible:!1,motion:``});for(let e=0;e<n.foxes.length;e++)this.animalProbe.push({kind:`räv`,position:[0,0,0],visible:!1,motion:``});for(let e of n.herds)for(let t=0;t<e.animals.length;t++)this.animalProbe.push({kind:`ren`,position:[0,0,0],visible:!1,motion:``});for(let e of n.crows)for(let t=0;t<e.crows.length;t++)this.animalProbe.push({kind:`kråka`,position:[0,0,0],visible:!1,motion:``});return{material:i,geometries:a,attrs:r}}static MOTION_ACTION={perch:22,fly:23,roost:24,flap:25,trot:20,amble:21,graze:bi.indexOf(`idle`)};static DEER_ACTION={...e.MOTION_ACTION,trot:34,amble:33,graze:35};static FOX_ACTION={...e.MOTION_ACTION,trot:36,amble:37,graze:38};updateWildlife(){let t=this.wildlife,{attrs:n,geometries:r}=this.props,i=this.animal,a=0,o=(t,n,r,o,s,c,l,u,d,f=e.MOTION_ACTION)=>{let p=this.animalProbe[a++];p&&(p.position[0]=t.x,p.position[1]=t.y,p.position[2]=t.z,p.visible=t.scale>0,p.motion=t.motion),i.phase=c,Sd(n,r,i,t.x,t.y,t.z,t.yaw,f[t.motion],o,l,u,d),n.aStyle.setZ(r,t.scale*s)},s=e=>this.engine.stateOf(e)?.poses,c=0;for(let e of t.birds){let t=s(e.id);for(let r=0;r<e.birds.length;r++){let i=e.birds[r].phase;o(t?.[r]??this.hidden,n.birds,c++,Td(jd,i,1),1.35*(.91+.18*wd(i,2)),i)}}r[1].instanceCount=c,t.foxes.forEach((t,r)=>{o(s(t.id)?.[0]??this.hidden,n.foxes,r,`#b6693f`,1,.3,void 0,void 0,void 0,e.FOX_ACTION)}),r[2].instanceCount=t.foxes.length,r[6].instanceCount=t.foxes.length,c=0;for(let r of t.herds){let t=s(r.id);for(let i=0;i<r.animals.length;i++){let a=r.animals[i].phase,s=wd(a,3)<.17;o(t?.[i]??this.hidden,n.reindeer,c++,Td(Ed,a,4),s?.84:.93+.14*wd(a,5),a,Td(Dd,a,6),Td(Od,a,7),Td(kd,a,8),e.DEER_ACTION)}}r[3].instanceCount=c,r[5].instanceCount=c,c=0;for(let e of t.crows){let t=s(e.id);for(let r=0;r<e.crows.length;r++){let i=e.crows[r].phase;o(t?.[r]??this.hidden,n.crows,c++,Td(Ad,i,9),.9+.2*wd(i,10),i)}}r[4].instanceCount=c;for(let e of Object.values(n))for(let t of Object.values(e))t.needsUpdate=!0}setTimeOfDay(e){this.shared.uFill.value=Md[e]}setWeather(e){this.shared.uSnow.value=Zu[e]}update(e,t){let n=t.position;this.shared.uTime.value=e,this.shared.uRider.value.set(n.x,n.y,n.z);let r=t.status!==`idle`&&t.status!==`finished`&&t.elapsedMs<9e3,i=t.celebrating,a=this.settings,o=0,s=0,c=0;for(let e of this.clusters){let l=e.cluster,u=Math.max(Math.hypot(l.x-n.x,l.y-n.y,l.z-n.z)-l.radiusM*.5,0);e.visible=this.engine.stateOf(l.id)!==null&&u-l.radiusM<a.maxDistanceM,e.lod=u-l.radiusM<a.lod0M?0:1;let d=e.visible&&!this.ownedElsewhere.has(l.id);e.near.visible=d&&e.lod===0,e.far.visible=d&&e.lod===1,e.blob.visible=d&&u<a.lod0M*1.5;let f=od+.88*(1-Nd(12,90,u)),p=0;l.kind===`stadium`&&r&&(f=1),i&&u<200&&(f=1,p=t.personalBest?1:.7),l.kind===`shelter`&&(f=Math.min(f,.3)),(l.kind===`market`||l.kind===`town`)&&(f=Math.min(f,.45)),e.excite=f,e.cheer=p,e.uniforms.uExcite.value=f,e.uniforms.uCheer.value=p;let m=1-Nd(0,sd,Math.max(u-l.radiusM,0));o+=Math.min(l.spectators.length/40,1)*m,s=Math.max(s,Math.max(f,p)*m),c=Math.max(c,e.cowbells*m)}this.sound.presence=Math.min(o,1),this.sound.excitement=s,this.sound.cowbells=c,this.updateWalkers(),this.updateWildlife(),this.updateLift(e),this.updateFishers(),this.updateFamilies(),this.updateFires(e)}updateWalkers(){let e=this.plan.walkers;if(!e.length)return;let{attrs:t,geometries:n}=this.walkers,r=this.at,i=0;for(let n=0;n<e.length;n++){let a=e[n],o=this.engine.stateOf(a.id);if(!o){t.dogs.aStyle.setZ(n,0),t.pulkas.aStyle.setZ(n,0);continue}let{sM:s,direction:c}=o;this.place(s,a.lateralM,c);let l=r.yaw,u=this.walkerPositions[n];u[0]=r.x,u[1]=r.y,u[2]=r.z,Sd(t.people,i++,a.person,r.x,r.y,r.z,l),a.kind===`dog`?(this.place(s+c*cd,a.lateralM,c),Sd(t.dogs,n,a.person,r.x,r.y,r.z,l,39,Oi[a.dogColor]),t.dogs.aStyle.setZ(n,1),t.pulkas.aStyle.setZ(n,0)):(this.place(s-c*ld,a.lateralM,c),Sd(t.pulkas,n,a.person,r.x,r.y,r.z,l,ud),t.pulkas.aStyle.setZ(n,1),t.dogs.aStyle.setZ(n,0),a.child&&Sd(t.people,i++,a.child,r.x,r.y+.04,r.z,l))}n.people.instanceCount=i,n.dogs.instanceCount=e.length,n.dogBlobs.instanceCount=e.length,n.pulkas.instanceCount=e.length;for(let e of Object.values(t))for(let t of Object.values(e))t.needsUpdate=!0}place(e,t,n){let r=this.sample,i=this.at;this.route.sampleAt(this.route.wrap(e),r),i.x=r.position.x+r.right.x*t,i.z=r.position.z+r.right.z*t,i.y=this.heightAt(i.x,i.z),i.yaw=Math.atan2(r.tangent.x*n,r.tangent.z*n)}updateFires(e){this.fires.meshes.forEach((t,n)=>{let r=e*(1+n%4*.17)+n*1.7,i=(n%4==3?.75:1)*(1+.28*Math.sin(r*7.1)+.16*Math.sin(r*13.7+1.3));t.scale.set(1+.1*Math.sin(r*9.3),i,1+.1*Math.cos(r*8.1)),t.rotation.set(.12*Math.sin(r*5.3),0,.12*Math.cos(r*4.7))})}describe(e){let t=new I,n=new I;e&&e.getWorldPosition(n);let r=n=>n.cluster.spectators.filter(n=>(t.set(n.x,n.y+1.5*n.heightScale,n.z).project(e),t.z>-1&&t.z<1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1)),i=(e,t)=>{let r=t.x-n.x,i=t.y+1.5*t.heightScale-n.y,a=t.z-n.z,o=r*r+a*a;return e.cluster.spectators.some(e=>{if(e===t||o===0)return!1;let s=((e.x-n.x)*r+(e.z-n.z)*a)/o;if(s<=0||s>=.97)return!1;let c=.28*Math.max(e.heightScale,.7);if(Math.hypot(n.x+r*s-e.x,n.z+a*s-e.z)>c)return!1;let l=n.y+i*s;return l>e.y+.2&&l<e.y+1.65*e.heightScale})};return{clusters:this.clusters.map(t=>({id:t.cluster.id,kind:t.cluster.kind,count:t.cluster.spectators.length,visible:t.visible,lod:t.lod,excite:t.excite,cheer:t.cheer,center:[t.cluster.x,t.cluster.y,t.cluster.z],...e?(()=>{let e=r(t);return{inView:e.length,seen:e.filter(e=>!i(t,e)).length}})():{}})),walkers:this.plan.walkers.map((e,t)=>({id:e.id,kind:e.kind,position:[...this.walkerPositions[t]]})),fires:this.plan.fires.length,stations:this.plan.stations.map(e=>({name:e.name,sM:e.sM})),wildlife:{birds:this.wildlife.birds.map(e=>({id:e.id,sM:e.sM})),crows:this.wildlife.crows.map(e=>({id:e.id,sM:e.sM,crows:e.crows.length})),foxes:this.wildlife.foxes.map(e=>({id:e.id,sM:e.sM})),herds:this.wildlife.herds.map(e=>({id:e.id,animals:e.animals.length})),animals:this.animalProbe.map(e=>({...e,position:[...e.position]}))},sound:{...this.sound}}}crowdMaterial(e){return id(this.shared,e,this.figures?.maps)}dispose(){this.group.removeEventListener(`added`,qc),this.group.removeEventListener(`removed`,qc),qc();for(let e of this.clusters)e.material.dispose(),e.geometries.forEach(e=>e.dispose());this.walkers.material.dispose(),Object.values(this.walkers.geometries).forEach(e=>e.dispose()),this.fires.disposables.forEach(e=>e.dispose()),this.props.geometries.forEach(e=>e.dispose()),this.lift&&(this.lift.material.dispose(),this.lift.geometry.dispose(),this.lift.skiGeometry.dispose(),this.lift.skiMaterial.dispose(),this.lift.skis.dispose()),this.families&&(this.families.material.dispose(),Object.values(this.families.geometries).forEach(e=>e.dispose())),this.fishers&&(this.fishers.material.dispose(),this.fishers.geometry.dispose(),this.fishers.propMaterial.dispose(),this.fishers.propGeometries.forEach(e=>e.dispose()),[this.fishers.augers,this.fishers.holes,this.fishers.fish].forEach(e=>e.dispose())),Object.values(this.bases).forEach(e=>e.dispose()),this.blobMaterial.dispose(),this.animalMaterial.dispose()}};function Fd(e){return(0,J.jsx)(Vd,{...e})}var Id=pu.flatMap(e=>[yr(e.id),yr(`${e.id}-lod1`)]),Ld=Rc.map(yr),Rd=class extends Et{constructor(){super(),this.setResponseType(`arraybuffer`)}load(e,t,n){super.load(e,t,n,n=>{console.warn(`Publiken: djurens fil kunde inte hämtas, djuren ritas inte:`,e,String(n)),t?.(null)})}};function zd(){gr.preload(Rd,Ld)}function Bd(){let e=gr(Rd,Ld),t=(0,q.useMemo)(()=>{if(e.some(e=>e===null))return null;try{return Bc(e.map(e=>new Uint8Array(e)))}catch(e){return console.error(`Publiken: djurens filer kunde inte läsas, djuren ritas inte`,e),null}},[e]);return(0,q.useEffect)(()=>{if(t===null)return()=>gr.clear(Rd,Ld)},[t]),t}function Vd(e){zd();let{scenes:t,sheets:n}=Cr(Id),r=Bd(),i=(0,q.useMemo)(()=>{let e=n.get(`folk`);if(!e)throw Error(`atlasen folk saknas för pipelinens figurer`);let r=pu.map((e,n)=>Tu(t[n*2],e)),i=pu.map((e,n)=>Tu(t[n*2+1],e)),a=Eu(r),o=Eu(i);return[...r,...i].forEach(e=>e.dispose()),{person:a,personLod:o,maps:{map:e.color,normalMap:e.normal}}},[t,n]);return(0,q.useEffect)(()=>()=>{i.person.dispose(),i.personLod.dispose()},[i]),(0,J.jsx)(Hd,{...e,figures:i,animals:r})}function Hd({route:e,landmarks:t,setPieces:n,heightAt:r,seed:i,quality:a,timeOfDay:o,weather:s=`clear`,getTimeS:c,getRide:l,soundRef:u,probeRef:d,stands:f,excluded:p,trails:m,plan:h,wildlife:g,engine:_,getEventRider:v,figures:y,animals:b,ownedElsewhere:x}){let S=(0,q.useMemo)(()=>h??Ga({route:e,landmarks:t,setPieces:n,heightAt:r,seed:i,quality:a,timeOfDay:o,...f?{stands:f}:{},...p?{excluded:p}:{},...m?{trails:m}:{}}),[h,e,t,n,r,i,a,o,f,p,m]),C=(0,q.useMemo)(()=>g??Fo({route:e,setPieces:n,heightAt:r,seed:i,quality:a}),[g,e,n,r,i,a]),w=(0,q.useMemo)(()=>_??Nc({route:e,heightAt:r,quality:a,allowed:Wo,crowd:S,wildlife:C}),[_,e,r,a,S,C]),T=(0,q.useMemo)(()=>new Pd(S,e,r,a,C,w,b,y,x),[S,e,r,a,C,w,b,y,x]);(0,q.useEffect)(()=>()=>T.dispose(),[T]);let E=pr(e=>e.camera);(0,q.useEffect)(()=>T.setTimeOfDay(o),[T,o]),(0,q.useEffect)(()=>T.setWeather(s),[T,s]),(0,q.useEffect)(()=>{if(u&&(u.current=T.sound),d)return d.current=()=>T.describe(E),()=>{d.current=null}},[T,u,d,E]);let D=(0,q.useRef)({sM:0,distanceM:0,timeS:0,x:0,z:0});return hr(()=>{let t=c(),n=l();w.update(v?v():Ud(e,n,t,D.current)),T.update(t,n)}),(0,J.jsx)(`primitive`,{object:T.group})}function Ud(e,t,n,r){return r.sM=e.wrap(t.distanceM),r.distanceM=t.distanceM,r.timeS=n,r.x=t.position.x,r.z=t.position.z,r}var Wd=[yr(`snowmobile-d`),yr(`snowmobile-d-lod1`)],Gd=[yr(`elk-a`),yr(`elk-a-lod1`)],Kd=`shadowVariantOwned`,qd=`shadowVariantPass`,Jd=`shadowVariantShared`,Yd={0:1,1:0,2:2};function Xd(e){let t=e.isInstancedMesh===!0,n=e.geometry;return[t?`i`:`-`,t&&e.instanceColor!==null?`c`:`-`,e.isSkinnedMesh===!0?`s`:`-`,n.morphAttributes.position?.length??0,n.attributes.normal?`n`:`-`].join(``)}function Zd(e){return e.shadowSide??Yd[e.side]}function Qd(e){let t=e,n=new Vt;return n.side=Zd(e),n.map=t.map??null,n.alphaMap=t.alphaMap??null,n.alphaTest=e.alphaToCoverage?.5:e.alphaTest,n.displacementMap=t.displacementMap??null,n.displacementScale=t.displacementScale??1,n.clippingPlanes=e.clippingPlanes,n.clipShadows=e.clipShadows,{key:[n.side,t.map?t.map.channel:`-`,t.alphaMap?t.alphaMap.channel:`-`,n.alphaTest>0?`a`:`-`,t.displacementMap?t.displacementMap.channel:`-`,e.clippingPlanes?.length??0].join(`:`),depth:n}}function $d(e,t,n){let r;if(e.isInstancedMesh){let n=new R(e.geometry,t,1);e.instanceColor!==null&&(n.instanceColor=new Mt(new Float32Array(3),3)),r=n}else r=e.isSkinnedMesh?new dn(e.geometry,t):new U(e.geometry,t);return r.frustumCulled=!1,r.userData[Kd]=n,r}function ef(e){let t=new G,n=new Ct,r=(t,n)=>{e.has(t)?n.material.dispose():(n.frustumCulled=!1,n.userData[Kd]=!0,e.set(t,n))};for(let e of[!1,!0])for(let i of[0,1,2])for(let a of[!1,!0])for(let o of[0,.5]){let{key:s,depth:c}=Qd(new Zt({side:i,alphaTest:o,map:a?n:null}));r(`${e?`i`:`-`}--0n:${s}`,e?new R(t,c,1):new U(t,c))}for(let e of[!1,!0])r(`--s0n:${e?`hash`:`plain`}`,new dn(t,new Vt({alphaHash:e,side:1})));return[t,n]}function tf(e,{common:t=!1}={}){let n=new Map,r=t?ef(n):[];if(e.traverse(e=>{let t=e;if(!t.isMesh)return;let r=t.customDepthMaterial;if(!t.castShadow&&!r)return;let i=Xd(t);if(r){let e=`${i}:custom:${r.uuid}`;n.has(e)||n.set(e,$d(t,r,!1));return}let a=`${i}:pass`;if(!n.has(a)){let e=$d(t,new Zt({colorWrite:!1}),!0);e.userData[qd]=!0,n.set(a,e)}for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!e||!e.visible)continue;let{key:r,depth:a}=Qd(e),o=`${i}:${r}`;n.has(o)?a.dispose():n.set(o,$d(t,a,!0))}}),n.size===0)return null;let i=new jt;i.userData[Jd]=r;let a=new dt,o=new dt;for(let e of n.values())(e.userData[qd]?o:a).add(e);return i.add(a,o),i}function nf(e){e?.traverse(e=>{let t=e;t.isMesh&&(t.userData[Kd]===!0&&t.material.dispose(),t.isInstancedMesh&&t.dispose())});for(let t of e?.userData[Jd]??[])t.dispose();e?.clear()}function rf(e,t,n,r){let[i,a]=t.children,o=r.fog;r.fog=null;let s;try{s=$c(e,i,n,r)}finally{r.fog=o}return Promise.all([s,$c(e,a,n,r)])}var af=new WeakSet;function of(e){return e.info.programs??[]}function sf(e){return new Set(of(e).filter(e=>e.isReady()))}function cf(e,t,n){let r=0,i=0;for(let a of of(e))af.has(a)||(i>=t||!a.isReady()?n?.has(a)||r++:(ff(e,a),i++));return r}function lf(e,t){let n=0;for(let r of of(e))af.has(r)||t?.has(r)||r.isReady()||n++;return n}function uf(e,t,n=600){let r=null,i=0;return{promise:new Promise(a=>{let o=()=>{r=null,lf(e,t)===0||++i>=n?a():r=setTimeout(o,16)};o()}),cancel:()=>{r!==null&&clearTimeout(r),r=null}}}function df(e,t){for(let n of t){let t=e.properties.get(n);for(let n of t.programs?.values()??[t.currentProgram])n&&!af.has(n)&&n.isReady()&&ff(e,n)}}function ff(e,t){let n=e.debug.checkShaderErrors;e.debug.checkShaderErrors=!1;try{t.getUniforms()}finally{e.debug.checkShaderErrors=n}af.add(t);let r=e.getContext();n&&t.program&&!r.getProgramParameter(t.program,r.LINK_STATUS)&&pf(e,r,t)}function pf(e,t,n){let r=n.program,{vertexShader:i,fragmentShader:a}=n,o=e.debug.onShaderError;if(typeof o==`function`){o(t,r,i,a);return}let s=e=>t.getShaderInfoLog(e)?.trim()||`(tom)`;console.error(`Programmet ${n.name||`(utan namn)`} kunde inte länkas\n\nProgrammets logg: ${t.getProgramInfoLog(r)?.trim()||`(tom)`}\nVertexshaderns logg: ${s(i)}\nFragmentshaderns logg: ${s(a)}`)}function mf(e,t=2,n=3e3){let r=0,i=null,a=()=>{i=null,cf(e,t)>0&&++r<n&&(i=setTimeout(a,16))};return i=setTimeout(a,16),()=>{i!==null&&clearTimeout(i)}}var hf=1<<20,gf=hf,_f=class{bytesPerFrame;used=0;constructor(e){this.bytesPerFrame=e}begin(){this.used=0}take(e){let t=Math.max(e,0);return this.used>0&&t>0&&this.used+t>this.bytesPerFrame?!1:(this.used+=t,!0)}get usedBytes(){return this.used}};function vf(e,t=hf){let n=e.mipmaps??[];return!e.isCompressedTexture||Array.isArray(e.image)||n.length===0||n.some(e=>!e.data)||xf(e)<=t?null:yf(n.map((e,t)=>t),e=>n[e].data.byteLength,t)}function yf(e,t,n=hf){let r=[],i=[],a=0;for(let o of e){let e=Math.max(t(o),0);i.length>0&&e>0&&a+e>n&&(r.push(i),i=[],a=0),i.push(o),a+=e}return i.length>0&&r.push(i),r}function bf(e){if(!e||typeof e!=`object`)return[0,0];let t=e;return[t.width??0,t.height??0]}function xf(e){let t=e.mipmaps??[];if(e.isCompressedTexture){let e=0;for(let n of t)e+=n.data?.byteLength??0;return e}if(t.length>0){let e=0;for(let n of t)if(n.data)e+=n.data.byteLength;else{let[t,r]=bf(n);e+=t*r*4}return e}let n=Array.isArray(e.image)?e.image:[e.image],r=0;for(let e of n){let t=e?.data;if(t&&typeof t==`object`&&`byteLength`in t)r+=t.byteLength;else{let[t,n]=bf(e);r+=t*n*4}}return e.generateMipmaps?Math.ceil(r*4/3):r}function Sf(e){return`array`in e?e.array:e.data.array}function Cf(e,t){let n=[],r=e.geometry;r?.index&&n.push(r.index.array);for(let e of Object.values(r?.attributes??{}))n.push(Sf(e));e.instanceMatrix&&n.push(e.instanceMatrix.array),e.instanceColor&&n.push(e.instanceColor.array);let i=0;for(let e of n){if(t){if(t.has(e))continue;t.add(e)}i+=e.byteLength}return i}function wf(e){return 2**Math.ceil(Math.log2(Math.max(e,1)))}function Tf(e){return Math.min(e,256)}function Ef(e,t,n){return t<=e||e>=n?e:Math.min(n,Math.max(256,wf(t)))}function Df(e,t){let n=0;for(let r of e.kinds)n+=t[r]??0;return n}var Of=class{workListener=null;now;immediate;entries=[];nextOrder=0;band;yielded=!1;constructor(e){this.now=e.now,this.immediate=e.immediate??!1,this.band=e.uploadBandBytes?new _f(e.uploadBandBytes):null}get uploadBandBytes(){return this.immediate?null:this.band?.bytesPerFrame??null}takeUpload(e){return this.immediate||!this.band||this.band.take(e)?!0:(this.yielded=!0,!1)}add(e){let t={task:e,order:this.nextOrder++,done:!1,cancelled:!1,priority:0};if(this.immediate){for(;!e.step(););t.done=!0}else{let e=this.entries.length===0;this.entries.push(t),e&&this.workListener?.()}return{cancel:()=>{t.done||t.cancelled||(t.cancelled=!0,this.entries=this.entries.filter(e=>e!==t))},get done(){return t.done},get active(){return!t.done&&!t.cancelled}}}onWork(e){return this.workListener=e,()=>{this.workListener===e&&(this.workListener=null)}}get pending(){return this.entries.length}run(e){if(this.entries.length===0)return!0;let t=this.now()+e;for(let e of this.entries){let t=e.task.priority;e.priority=typeof t==`function`?t():t}this.entries.sort((e,t)=>e.priority-t.priority||e.order-t.order),this.band?.begin();let n=0,r=!0;for(;n<this.entries.length&&(r||this.now()<t);){r=!1;let e=this.entries[n],t,i=!1;this.yielded=!1;try{t=e.task.step()}catch(e){console.error(`Arbetskön: en uppgift kastade ett fel och togs bort`,e),i=!0,t=!0}if(t){i?e.cancelled=!0:e.done=!0;let t=this.entries[n]===e?n:this.entries.indexOf(e);t>=0&&this.entries.splice(t,1)}else this.yielded&&n++}return this.yielded=!1,this.entries.length===0}drain(){for(;!this.run(1/0););}clear(){for(let e of this.entries)e.cancelled=!0;this.entries=[]}},kf=(0,q.createContext)(new Of({now:()=>0,immediate:!0}));function Af(){return(0,q.useContext)(kf)}var jf=(0,q.createContext)(null);function Mf(e){let t=(0,q.useContext)(jf);return t&&t.worldId===e.id?t:null}function Nf(e){let t=e instanceof Error?e.message:String(e);return/^Could not load |Failed to fetch|NetworkError|Load failed|ERR_INTERNET_DISCONNECTED/.test(t)}var Pf=new WeakSet,Ff=!1;function If(e){typeof e==`object`&&e&&(Pf.add(e),Ff||typeof window>`u`||(Ff=!0,window.addEventListener(`error`,e=>{let t=e.error;typeof t==`object`&&t&&Pf.has(t)&&e.preventDefault()})))}var Lf=new Set;function Rf(e,t){let n=t instanceof Error?t.message:String(t),r=`${e}\n${n}`;return!Lf.has(r)&&(Lf.add(r),console.warn(`${e}: en tillgång kunde inte laddas och hoppas över:`,n),!0)}var zf=class extends q.Component{state={error:null};static getDerivedStateFromError(e){return Nf(e)&&If(e),{error:e??Error(`Okänt fel`)}}componentDidCatch(e){Nf(e)&&Rf(this.props.label,e)}render(){let{error:e}=this.state;if(e===null)return this.props.children;if(!Nf(e))throw e;return null}},Bf=(0,q.createContext)(!1);function Vf({label:e,children:t}){return(0,q.useContext)(Bf)?t:(0,J.jsx)(zf,{label:e,children:t})}var Hf=new Set(Fe.map(e=>e.assetId)),Uf=[1,4.5],Wf=[3,6.5],Gf=4,Kf=.6,qf=3,Jf=8,Yf=31,Xf=32;function Zf(e){let t={mushrooms:[],runes:[],lanternPools:[]},r=ne(),i=e.atmosphereZones.filter(e=>e.accents);if(i.length===0)return t;let a=m(),s=P(),c=Pe(),l=n(e),u=rp(l);for(let e of l){if(!Hf.has(e.assetId))continue;let n=0;for(let t of i)n=Math.max(n,ue(t,e.x,e.z,t.lightBlendM??t.blendM));n<.05||t.lanternPools.push({x:e.x,z:e.z,radiusM:Dp,strength:Op*n})}for(let[n,l]of e.trails.entries())for(let d of i){let i=[[d.accents.mushroomsEveryM,Uf,t.mushrooms,1],[d.accents.runesEveryM,Wf,t.runes,2]];for(let[f,p,m,h]of i){if(!f)continue;let i=Math.floor(l.lengthM/f);for(let g=0;g<i;g++){let i=t=>Ae(e.seed^h*1013904242,n*4099+g,t),_=(g+.2+.6*i(0))*f,v=(_%50+50)%50;if(v<Gf||v>50-Gf||l.definition.bridges.some(e=>_>e.fromM-6&&_<e.toM+6))continue;let y=l.sampleAt(_,a),x=i(1)<.5,S=l.widthM/2+p[0]+(p[1]-p[0])*i(2);x&&Math.abs(S-(l.widthM/2+2.7))<.8&&(S+=1.2);let w=x?1:-1,T=y.position.x+y.right.x*S*w,E=y.position.z+y.right.z*S*w;if(ue(d,T,E)<Kf||ce(e.atmosphereZones,d,T,E)||b(e,T,E)||e.sampleRegions(T,E,c).iceEdgeM<qf||ap(e,T,E)||C(e.trails,l,T,E,s))continue;let D=h===2?.85+.35*i(4):1.1+.8*i(4);if(u.blocked(T,E,(h===2?$f:Qf)*D)||ip(t,T,E,1.5))continue;let O=h===2;o(e.seed,T,E,r,O?Xf:Yf);let k=(O?$f:Qf)*D;m.push({x:T,y:e.heightAt(T,E)-.05-ie(k,r.amount),z:E,rotationY:O?Math.atan2(y.position.x-T,y.position.z-E)+nt(e.seed,T,E,12,Xf):i(3)*Math.PI*2,scale:D,tiltX:r.x,tiltZ:r.z})}}}return t}var Qf=.4,$f=.55,ep=.6,tp=.4,np=8;function rp(e){let t=new Map,n=(e,t)=>`${e},${t}`;for(let r of e){let e=n(Math.floor(r.x/np),Math.floor(r.z/np)),i=t.get(e);i||t.set(e,i=[]),i.push(r)}return{blocked(e,r,i){let a=Math.floor(e/np),o=Math.floor(r/np);for(let s=a-2;s<=a+2;s++)for(let a=o-2;a<=o+2;a++)for(let o of t.get(n(s,a))??[]){let t=Math.max(o.radiusM*o.scale,tp)+i+ep;if(Math.hypot(o.x-e,o.z-r)<t)return!0}return!1}}}function ip(e,t,n,r){for(let i of[...e.mushrooms,...e.runes])if(Math.hypot(i.x-t,i.z-n)<r)return!0;return!1}function ap(e,t,n){for(let r of e.waterways?.bridges??[])if(Math.hypot(r.x-t,r.z-n)<Jf)return!0;return!1}function op(e){let t=new Float32Array(e.length*16),n=new H,r=new Jt,i=new wt(0,0,0,`XZY`),a=new I,o=new I;for(let[s,c]of e.entries())r.setFromEuler(i.set(c.tiltX??0,c.rotationY,c.tiltZ??0)),n.compose(a.set(c.x,c.y,c.z),r,o.setScalar(c.scale)),n.toArray(t,s*16);return t}var sp=class{positions=[];colors=[];glow=[];tri(e,t,n,r,i){for(let a of[e,t,n])this.positions.push(a.x,a.y,a.z),this.colors.push(r.r,r.g,r.b),this.glow.push(i)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}lathe(e,t,n,r,i=0){let a=(n,a)=>{let o=i+a/r*Math.PI*2;return new I(e+Math.cos(o)*n.r,n.y,t+Math.sin(o)*n.r)};for(let e=0;e+1<n.length;e++){let t=n[e],i=n[e+1];for(let e=0;e<r;e++){let n=a(t,e),r=a(t,e+1),o=a(i,e+1),s=a(i,e);i.r===0?this.tri(n,s,r,t.color,t.glow):t.r===0?this.tri(n,s,o,t.color,t.glow):this.quad(n,s,o,r,t.color,t.glow)}}}stroke(e,t,n,r,i,a,o){let s=n-e,c=r-t,l=Math.hypot(s,c)||1,u=-c/l*(a/2),d=s/l*(a/2),f=.012,p=(e,t,n)=>new I(e,t,n),m=[p(e+u,t+d,i+f),p(e-u,t-d,i+f),p(n-u,r-d,i+f),p(n+u,r+d,i+f)],h=[p(e+u,t+d,i-f),p(e-u,t-d,i-f),p(n-u,r-d,i-f),p(n+u,r+d,i-f)];this.quad(m[0],m[1],m[2],m[3],o,1);for(let e=0;e<4;e++){let t=(e+1)%4;this.quad(h[e],h[t],m[t],m[e],o,1)}}build(){let e=new V;return e.setAttribute(`position`,new L(this.positions,3)),e.setAttribute(`color`,new L(this.colors,3)),e.setAttribute(`_glow`,new L(this.glow,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},cp=e=>new B(e),lp=cp(`#ff7a24`),up=cp(`#ffa238`),dp=cp(`#ffc868`),fp=cp(`#d8cfb8`),pp=cp(`#9a927f`),mp=cp(`#eef3fb`);function hp(){let e=new sp;e.lathe(.02,0,[{r:.42,y:-.04,color:mp,glow:0},{r:.3,y:.05,color:mp,glow:0},{r:.14,y:.08,color:mp,glow:0},{r:0,y:.075,color:mp,glow:0}],9);for(let[t,n]of[{x:0,z:0,h:.42,r:.15},{x:.17,z:.08,h:.27,r:.1},{x:-.12,z:.13,h:.2,r:.08},{x:.05,z:-.16,h:.15,r:.065}].entries()){let r=n.r*.28;e.lathe(n.x,n.z,[{r:r*1.25,y:-.02,color:pp,glow:.1},{r,y:n.h*.45,color:fp,glow:.2},{r:r*.85,y:n.h*.82,color:fp,glow:.2}],6,t);let i=n.h*.78;e.lathe(n.x,n.z,[{r:0,y:i+n.r*.05,color:dp,glow:.55},{r:n.r*.98,y:i,color:up,glow:.5},{r:n.r,y:i+n.r*.18,color:lp,glow:.4},{r:n.r*.8,y:i+n.r*.52,color:lp,glow:.35},{r:n.r*.55,y:i+n.r*.68,color:lp,glow:.3},{r:n.r*.32,y:i+n.r*.8,color:mp,glow:0},{r:0,y:i+n.r*.84,color:mp,glow:0}],7,t*.7)}return e.build()}var gp=cp(`#8f8984`),_p=cp(`#5c5753`),vp=cp(`#a39d97`),yp=cp(`#8a9182`),bp=cp(`#ffc266`),xp=[[-.2,.17],[.2,.17],[.31,.12],[.37,.01],[.33,-.1],[.2,-.17],[-.04,-.19],[-.24,-.15],[-.36,-.04],[-.32,.11]],Sp=[{y:-.08,s:1.1},{y:.22,s:1.05},{y:.55,s:1},{y:.9,s:.9},{y:1.15,s:.78},{y:1.35,s:.6}];function Cp(e){for(let t=0;t+1<Sp.length;t++){let n=Sp[t],r=Sp[t+1];if(e<=r.y)return n.s+(r.s-n.s)*Math.max(e-n.y,0)/(r.y-n.y)}return Sp[Sp.length-1].s}function wp(){let e=new sp,t=(e,t,n)=>new I(e,t,n),n=xp.length,r=Sp.map((e,n)=>xp.map(([r,i],a)=>{let o=a<2?0:(Ae(5395790,n,a)-.5)*.06,s=Math.hypot(r,i)||1;return t((r+r/s*o)*e.s,e.y,(i+i/s*o)*e.s)})),i=(e,t)=>{if(e===0)return _p;let n=Ae(4674126,e,t);return e>=3&&t>=3&&n<.22?yp:n<.3?vp:n>.8?_p:gp};for(let t=0;t+1<Sp.length;t++)for(let a=0;a<n;a++){let o=(a+1)%n,s=r[t][a],c=r[t][o],l=r[t+1][o],u=r[t+1][a],d=a===0;e.tri(s,c,l,d?gp:i(t,a),0),e.tri(s,l,u,d?gp:i(t,a+7),0)}let a=r[Sp.length-1],o=Sp[Sp.length-1].y,s=t(0,o+.14,0),c=(e,r,i)=>{let s=a[e%n];return t(s.x*r,o+i,s.z*r)};for(let t=0;t<n;t++)e.quad(c(t,1.08,-.05),c(t+1,1.08,-.05),c(t+1,1,.06),c(t,1,.06),mp,0),e.quad(c(t,1,.06),c(t+1,1,.06),c(t+1,.6,.12),c(t,.6,.12),mp,0),e.tri(c(t,.6,.12),c(t+1,.6,.12),s,mp,0);let l=r[1],u=(e,r,i)=>{let a=l[e%n],o=Math.hypot(a.x,a.z)||1;return t(a.x+a.x/o*r,i,a.z+a.z/o*r)};for(let t=0;t<n;t++)e.quad(u(t,.42,-.06),u(t+1,.42,-.06),u(t+1,.14,.1),u(t,.14,.1),mp,0),e.quad(u(t,.14,.1),u(t+1,.14,.1),u(t+1,-.01,.16),u(t,-.01,.16),mp,0);let d=[[[0,0,0,1],[0,.75,.32,1],[0,.45,.32,.72]],[[0,0,0,1],[0,1,.3,.7],[.3,.7,.3,0]],[[0,0,0,1],[0,.68,.26,.5],[.26,.5,0,.32]],[[.16,0,.16,1],[.16,1,-.06,.72],[.16,1,.38,.72]]],f=.16,p=[.9,.7,.5,.3];for(let[t,n]of d.entries()){let r=p[t],i=.17*Cp(r+f/2)+.004,a=-.05;for(let[t,o,s,c]of n)e.stroke(a+t*f,r+o*f,a+s*f,r+c*f,i,.026,bp)}return e.build()}function Tp(e){return e.some(e=>e.accents)}var Ep=1.8,Dp=3.4,Op=.75,kp=.6,Ap=9,jp=.1;function Mp(e){return e.map(e=>({x:e.x,z:e.z,radiusM:Ep*e.scale,strength:kp}))}function Np(e,t){let n=Ap,r=new Float32Array(e.length*n*n*3),i=0;for(let a of e)for(let e=0;e<n;e++)for(let o=0;o<n;o++){let n=a.x+(o/8-.5)*2*a.radiusM,s=a.z+(e/8-.5)*2*a.radiusM;r[i*3]=n,r[i*3+1]=t(n,s)+jp,r[i*3+2]=s,i++}return r}function Pp(e,t){let n=Ap,r=new Float32Array(e.length*n*n*2),i=new Float32Array(e.length*n*n),a=[],o=0;for(let t of e){let e=o;for(let e=0;e<n;e++)for(let a=0;a<n;a++)r[o*2]=a/8,r[o*2+1]=e/8,i[o]=t.strength,o++;for(let t=0;t+1<n;t++)for(let r=0;r+1<n;r++){let i=e+t*n+r;a.push(i,i+n,i+1,i+1,i+n,i+n+1)}}let s=new V;return s.setAttribute(`position`,new L(t.slice(),3)),s.setAttribute(`uv`,new L(r,2)),s.setAttribute(`aStrength`,new L(i,1)),s.setIndex(a),s.computeBoundingSphere(),s}var Fp=new WeakMap;function Ip(e){if(Fp.has(e))return Fp.get(e);let t=null;if(Tp(e.atmosphereZones)){let n=Zf(e),r=[...Mp(n.mushrooms),...n.lanternPools];t={placed:n,pools:r,poolPositions:Np(r,(t,n)=>e.heightAt(t,n))}}return Fp.set(e,t),t}function Lp(e,t){Fp.has(e)||Fp.set(e,t)}var Rp=new WeakMap;function zp(e,t,n){let r=Rp.get(e);if(r||(r=new Map,Rp.set(e,r)),r.has(t))return r.get(t);let i=n();return r.set(t,i),i}function Bp(e,t,n,r){return zp(e,`crowd-bank`,()=>yi(gi(e,t,n),r))}function Vp({landmarks:e,trails:t,setPieces:n,heightAt:r,uniforms:i,snowColor:a}){let o=(0,q.useMemo)(()=>{let o=new dt;o.name=`crowd-banks`;let s=Bp(e,t,n,r);if(!s)return{group:o,dispose:()=>{}};let c=Ge(new W({color:a,roughness:.9,metalness:0}),i,{snowVariation:!0,nearGlitter:!0}),l=new U(s,c);return l.name=`crowd-bank`,l.receiveShadow=!0,l.matrixAutoUpdate=!1,o.add(l),{group:o,dispose:()=>{s.dispose(),c.dispose()}}},[e,t,n,r,i,a]);return Mr(o,Hp),(0,J.jsx)(`primitive`,{object:o.group})}function Hp(e){e.dispose()}var Up=class{positions=[];normals=[];colors=[];uvs=[];indices=[];ox=0;oy=0;oz=0;cos=1;sin=0;frame(e){this.ox=e.x,this.oy=e.y,this.oz=e.z,this.cos=Math.cos(e.yaw),this.sin=Math.sin(e.yaw)}pushWorld(e,t,n,r){r.push(this.ox+e*this.cos+n*this.sin,this.oy+t,this.oz-e*this.sin+n*this.cos)}vertex(e,t,n,r,i,a){let o=this.cos,s=this.sin;this.positions.push(this.ox+e*o+n*s,this.oy+t,this.oz-e*s+n*o),this.normals.push(r*o+a*s,i,-r*s+a*o)}quad(e,t,n,r,i,a,o=[0,0]){let s=t[0]-e[0],c=t[1]-e[1],l=t[2]-e[2],u=n[0]-e[0],d=n[1]-e[1],f=n[2]-e[2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=this.positions.length/3;(r?[e,t,n,r]:[e,t,n]).forEach((e,t)=>{this.vertex(e[0],e[1],e[2],p,m,h);let n=a?.[t]??o;this.uvs.push(n[0],n[1]),a?this.colors.push(1,1,1):this.colors.push(i.r,i.g,i.b)}),this.indices.push(_,_+1,_+2),r&&this.indices.push(_,_+2,_+3)}box(e,t,n,r,i,a,o,s,c=[0,0]){let l=e-r/2,u=e+r/2,d=t-i/2,f=t+i/2,p=n-a/2,m=n+a/2,h=s?[[s[0],s[1]],[s[2],s[1]],[s[2],s[3]],[s[0],s[3]]]:void 0;this.quad([l,d,m],[u,d,m],[u,f,m],[l,f,m],o,h,c),this.quad([u,d,p],[l,d,p],[l,f,p],[u,f,p],o,void 0,c),this.quad([u,d,m],[u,d,p],[u,f,p],[u,f,m],o,void 0,c),this.quad([l,d,p],[l,d,m],[l,f,m],[l,f,p],o,void 0,c),this.quad([l,f,m],[u,f,m],[u,f,p],[l,f,p],o,void 0,c),this.quad([l,d,p],[u,d,p],[u,d,m],[l,d,m],o,void 0,c)}build(e){let t=new V;return t.setAttribute(`position`,new L(this.positions,3)),t.setAttribute(`normal`,new L(this.normals,3)),t.setAttribute(`color`,new L(this.colors,3)),e&&t.setAttribute(`uv`,new L(this.uvs,2)),t.setIndex(this.indices),t.computeBoundingSphere(),t}},Wp=`bjorndalen-grindportal`,Gp={widthM:2.68,heightM:.48,cx:0,cy:3.5,cz:.03+a/2},Kp=60,qp=1500;function Jp(){return[{assetId:Wp,radiusM:0,heightM:4.7,maxDistanceM:qp,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:{assetId:`${Wp}-lod1`,fromM:Kp}}]}function Yp(e){let t=[];for(let n of e)n.kind===`gate-portal`&&t.push({assetId:Wp,x:n.x,y:n.y,z:n.z,rotationY:n.yaw+n.turnRad,scale:1,radiusM:0});return t}var Xp=`stadion-tidtagartavla`,Zp={widthM:4.86,heightM:1.91,cx:0,cy:3.475,cz:.05+a/2},Qp=70,$p=1500;function em(){return[{assetId:Xp,radiusM:0,heightM:5.9,maxDistanceM:$p,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:{assetId:`${Xp}-lod1`,fromM:Qp}}]}function tm(e){let t=[];for(let n of e)n.kind===`scoreboard`&&t.push({assetId:Xp,x:n.x,y:n.y,z:n.z,rotationY:n.yaw+n.turnRad,scale:1,radiusM:0});return t}var nm={ny:0,mellan:1,gra:2},rm={widthM:2.6,heightM:.48,cy:1.96,cz:1.16+a/2},im={cy:3.95,heightM:1.5},am={cy:3.4,heightM:.8},om=.9;function sm(e){if(e===`START`)return`MÅL`;if(!e.startsWith(`START · `))return e;let t=e.slice(8);return t.startsWith(`MÅL`)?t:`MÅL · ${t}`}var cm={cy:5.05,heightM:1.55},lm={heightM:6.9,sizeM:.85},um={"start-arch":im.cy-im.heightM/2,"finish-portal":cm.cy-cm.heightM/2,"section-gate":am.cy-am.heightM/2},dm={wood:`#6b4a2f`,woodDark:`#4f3521`,metal:`#9aa1a8`,snow:`#f3f7fc`,banner:`#173f73`,distance:`#d9661a`,trail:`#5b3a22`,warning:`#8a9096`,faluRed:`#8b2a1f`,portalRed:`#a52a1f`,portalGreen:`#1f5a3a`,trim:`#ece7dc`,eave:`#3b2a20`,glass:`#2a3642`,door:`#4a3020`,stone:`#6a6d72`,greyWood:`#8a857c`,fencePost:`#3a3f46`,flagBlue:`#1d4f9a`,flagYellow:`#f2c230`,flagWhite:`#f1f3f5`,sprint:`#1f7a46`,climb:`#b3261e`,descent:`#1d5f9a`,elevation:`#1f4f7a`,barrier:`#a7aeb5`,scoreboard:`#15191e`,gate:`#3b2a20`,waxTable:`#7a5638`,skiRed:`#c3182c`,plat:`#2c2f35`},fm=[{cloth:`flagBlue`,stripe:`flagYellow`},{cloth:`flagYellow`,stripe:`flagBlue`},{cloth:`flagWhite`,stripe:`flagBlue`}],pm=[{style:`banner-sprint`,edge:`sprint`},{style:`banner-climb`,edge:`climb`},{style:`banner-descent`,edge:`descent`},{style:`banner-interval`,edge:`climb`},{style:`banner-rest`,edge:`banner`}],mm=2048,hm=8,gm=16,_m=340;function vm(e){let t={x:0,y:0,w:gm,h:gm},n=[],r=new Map,i=24,a=0,o=gm;for(let t of e){let e=`${t.style}|${t.lines.join(`|`)}|${t.accent}|${t.widthM}|${t.heightM}|${t.wear??``}|${t.coming?1:``}|${t.pointers?JSON.stringify(t.pointers):``}`,s=r.get(e);if(s){t.face=s;continue}let c=Math.min(_m,2032/t.widthM),l=Math.round(t.widthM*c),u=Math.round(t.heightM*c);i+l>mm&&(i=0,a+=o+hm,o=0);let d={style:t.style,lines:t.lines,accent:t.accent,...t.wear===void 0?{}:{wear:t.wear},...t.coming?{coming:!0}:{},...t.pointers?{pointers:t.pointers}:{},x:i,y:a,w:l,h:u};t.face=d,r.set(e,d),n.push(d),i+=l+hm,o=Math.max(o,u)}let s=64;for(;s<a+o;)s*=2;return{width:mm,height:s,blank:t,faces:n}}var ym=new B(`#3d4a26`),bm=new B(`#b59a73`),xm=new B(`#8a8377`),Sm=new B(`#8a6338`);function Cm(e,t,n,r,i,a,o,s,c){c&&n<0&&(e.pushWorld(t,0,r,c),c.push(i));let l=(e,n)=>Array.from({length:6},(i,a)=>{let o=a*Math.PI/3+Math.PI/6;return[t+Math.cos(o)*e,n,r+Math.sin(o)*e]}),u=l(i,n),d=l(i,n+a),f=l(i,n+Math.min(.4,a*.2)),p=o.clone().multiplyScalar(.55).lerp(ym,.3),m=o.clone().lerp(bm,.45);for(let t=0;t<6;t++){let n=(t+1)%6;e.quad(u[n],u[t],f[t],f[n],p),e.quad(f[n],f[t],d[t],d[n],o)}if(e.quad(d[0],d[1],d[2],d[3],m),e.quad(d[0],d[3],d[4],d[5],m),!s)return;let h=n+a,g=l(i*1.25,h),_=l(i*1.25,h-.03),v=[t,h+i*.7,r];for(let t=0;t<6;t++){let n=(t+1)%6;e.quad(_[n],_[t],g[t],g[n],s),e.quad(g[t],g[n],v,null,s)}}function wm(e,t,n,r,i,a,o){let s=i/2+.02,c=a/2+.025,l=Math.max(.01,i/2-.025),u=Math.max(.01,a/2-.005),d=n-.02,f=n+.045,p=[[t-s,d,r+c],[t+s,d,r+c],[t+s,d,r-c],[t-s,d,r-c]],m=p.map(e=>[e[0],n,e[2]]),h=[[t-l,f,r+u],[t+l,f,r+u],[t+l,f,r-u],[t-l,f,r-u]];for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(p[t],p[n],m[n],m[t],o),e.quad(m[t],m[n],h[n],h[t],o)}e.quad(h[0],h[1],h[2],h[3],o)}function Tm(e,t,n,r,i,o){let c=tt(e.x,e.z),l=n.wood.clone().lerp(c<.3?Sm:xm,c<.3?.55-c:(c-.3)*.8),d={...n,wood:l,woodDark:n.woodDark.clone().lerp(l,.25)},f={x:e.x,y:e.y,z:e.z,yaw:e.yaw};t.frame(f);let p=(e,n,r,a,o,s,c,l,u,p=f,m=null,h=!0,g=!0)=>{let _=i.minor&&g&&e!==`fence`&&e!==`fence-alt`,v=_?Math.min(.05,.018+.012*Math.min(r,a)):0;if(_){let e=u.r+u.g+u.b<.06?d.metal:u.clone().multiplyScalar(.62),n=l+.03;t.box(o-r/2-v/2,s,c,v,a+2*v,n,e),t.box(o+r/2+v/2,s,c,v,a+2*v,n,e),t.box(o,s+a/2+v/2,c,r,v,n,e),t.box(o,s-a/2-v/2,c,r,v,n,e)}return h&&wm(t,o,s+a/2+v,c,r+2*v,l+(_?.03:0),d.snow),{style:e,lines:n,accent:m?Ie[m]:null,widthM:r,heightM:a,cx:o,cy:s,cz:c,depthM:l,edge:u,frame:p}},m=(n,r)=>{let i=it(n),s=nm[re(e.x,e.z)];for(let e of i.posts)t.pushWorld(e.x,0,0,o),o.push(e.radiusM);return r.map((e,t)=>{let n=i.texts[t];return{style:e.style,lines:e.lines,accent:e.accent?Ie[e.accent]:null,wear:s,widthM:n.widthM,heightM:n.heightM,cx:n.cx,cy:n.cy,cz:n.cz,depthM:a,edge:d.trail,frame:f}})};switch(e.kind){case`start-arch`:{{let n=e.spanM-om,r=im.cy+im.heightM/2;for(let e=0;e<6;e++){let i=((e+.5)/6-.5)*(n-.4);t.box(i,r-.1,.215,.07,.34,.03,d.metal),t.box(i,r-.22,.235,.04,.04,.012,d.fencePost)}for(let e of[-1,1])for(let r of[-1,1])t.box(e*(n/2-.05),im.cy+r*(im.heightM-.1)/2,.22,.05,.05,.025,d.fencePost)}let n=N(f,0,0,0,Math.PI),r=[e.lines[0]??``,sm(e.lines[1]??``)];return[p(`banner`,e.lines,e.spanM-om,im.heightM,0,im.cy,.15,.1,d.woodDark,f,null,!1),p(`banner`,r,e.spanM-om,im.heightM,0,im.cy,-.085,.02,d.woodDark,n,null,!1,!1)]}case`finish-portal`:{let n=e.spanM/2,{heightM:r,sizeM:i}=lm;for(let e of[-n,n])t.box(e,r/2-.3,0,i,r+.6,i,d.portalRed),t.box(e,.18,0,i+.14,.36,i+.14,d.trim),t.box(e,r-.55,0,i+.1,.12,i+.1,d.trim),t.box(e,r+.06,0,i+.22,.12,i+.22,d.trim),t.box(e,r+.2,0,i+.24,.16,i+.24,d.snow),t.box(e,.05,0,i+.6,.2,i+.6,d.snow);t.box(0,r-.25,0,e.spanM+i,.42,i*.7,d.portalRed),t.box(0,r+0,0,e.spanM+i+.1,.08,i*.75,d.snow);let a=e.spanM-i-.1;return[p(`banner-mora`,e.lines,a,cm.heightM,0,cm.cy,.06,.08,d.portalGreen),p(`banner-mora`,e.lines,a,cm.heightM,0,cm.cy,.06,.08,d.portalGreen,{...f,yaw:f.yaw+Math.PI})]}case`section-gate`:{let n=e.spanM/2,r=pm[e.variant]??pm[0];for(let e of[-n,n])Cm(t,e,-.3,0,.09,4.3,d.metal,d.snow,o);return t.box(0,3.92,0,e.spanM+.3,.1,.14,d.metal),wm(t,0,3.97,0,e.spanM+.3,.14,d.snow),[p(r.style,e.lines,e.spanM-.14,am.heightM,0,am.cy,0,.08,d[r.edge])]}case`distance-marker`:return m(e.kind,[{style:`distance`,lines:e.lines,accent:e.marking}]);case`elevation-marker`:return m(e.kind,[{style:`elevation`,lines:e.lines}]);case`signpost`:{t.pushWorld(0,0,0,o),o.push(.1);let n=s(e.arrows,e.secondary.length),r={up:`trail-arrow`,left:`trail-arrow-left`,right:`trail-arrow-right`},i=(e,t,n,r,i=null)=>({style:e,lines:t,accent:i??(r?Ie[r]:null),widthM:n.widthM,heightM:n.heightM,cx:n.cx,cy:n.cy,cz:n.cz,depthM:a,edge:d.trail,frame:f});return[i(`trail`,e.lines,n.name,null),...n.arms.map((t,n)=>({...i(r[e.arrows[n]??`up`],[e.secondary[n]??``],t.text,e.markings[n]??null,e.armAccents?.[n]??null),...e.coming?.[n]?{coming:!0}:{}}))]}case`hairpin-sign`:return m(e.kind,[{style:`trail`,lines:e.lines}]);case`vista`:return[];case`grade-warning`:return m(e.kind,[{style:e.variant===1?`grade-up`:`grade-down`,lines:[e.lines[0]??``]},{style:`plate`,lines:[e.lines[1]??``]}]);case`scoreboard`:{let t=N(f,0,0,0,e.turnRad);return[p(`scoreboard`,e.lines,Zp.widthM,Zp.heightM,Zp.cx,Zp.cy,Zp.cz,a,d.scoreboard,t)]}case`gate-portal`:{let t=N(f,0,0,0,e.turnRad),n=N(t,0,0,0,Math.PI),r=[{frame:t,lines:[e.lines[0]??``,e.lines[1]??``]}];return e.lines[2]&&r.push({frame:n,lines:[e.lines[2],e.lines[3]??``]}),r.map(({frame:e,lines:t})=>p(`gate`,t,Gp.widthM,Gp.heightM,Gp.cx,Gp.cy,Gp.cz,a,d.gate,e,null,!1,!1))}case`feather-flag`:{if(!i.minor)return[];let n=N(f,0,0,0,e.turnRad);t.frame(n);let r=fm[e.variant%fm.length];t.box(0,1.8,0,.045,3.6,.045,d.metal);let a=2.55,o=e=>.66*Math.sqrt(Math.max(0,1-e**5)),s=d[r.cloth],c=d[r.stripe];for(let e=0;e<8;e++){let n=e/8,r=(e+1)/8,i=1+n*a,l=1+r*a,u=o(n),d=o(r),f=.03,p=Math.min(.1,u),m=Math.min(.1,d);for(let e of[.008,-.008]){let n=e>0,r=(e,r,i,a,o)=>n?t.quad(e,r,i,a,o):t.quad(r,e,a,i,o);r([f,i,e],[f+p,i,e],[f+m,l,e],[f,l,e],c),r([f+p,i,e],[f+u,i,e],[f+d,l,e],[f+m,l,e],s)}}return[]}case`warning-downhill`:return m(e.kind,[{style:`warning`,lines:[]},{style:`plate`,lines:e.lines}]);case`fence`:{if(e.variant===2)return[];let t=N(f,0,0,0,e.turnRad);return[{style:e.variant===1?`fence-alt`:`fence`,lines:e.lines,accent:null,widthM:ve.widthM,heightM:ve.heightM,cx:ve.cx,cy:ve.cy,cz:ve.cz,depthM:a,edge:e.variant===1?d.flagYellow:d.banner,frame:t}]}case`flags`:{let n=N(f,0,0,0,e.turnRad);return t.frame(n),[d.flagBlue,d.flagYellow,d.flagBlue,d.flagWhite].forEach((e,n)=>{let r=(n-1.5)*1.7;t.box(r,3.2,0,.08,7.2,.08,d.metal),t.box(r,6.85,0,.11,.1,.11,d.snow),t.box(r+.58,5.45,0,1,2.6,.03,e),t.box(r+.58,6.78,0,1.06,.05,.05,d.metal)}),[]}case`shelter`:return Dm(e,f,t,d,r,p);case`trail-barrier`:{let n=e.spanM/2;for(let e of[-n,n])Cm(t,e,-.3,0,.09,1.5,d.greyWood,d.snow,o);for(let n of[.6,1.08])t.box(0,n,0,e.spanM,.16,.09,d.greyWood);return wm(t,0,1.16,0,e.spanM,.09,d.snow),[p(`coming`,e.lines,2,.5,0,.84,.07,.04,d.greyWood,f,null,!1)]}case`trail-map`:{let n=N(f,0,0,0,e.turnRad),i={...n,y:r(n.x,n.z)};t.frame(i);for(let e of[-.95,.95])Cm(t,e,-.3,-.05,.07,2.65,d.wood,null,o);return t.box(0,2.42,.08,2.3,.06,.55,d.woodDark),wm(t,0,2.45,.08,2.3,.55,d.snow),t.box(0,1.5,-.04,1.86,1.5,.05,d.wood),[p(`trail-map`,[...e.lines,...e.secondary],1.74,1.38,0,1.5,0,.004,d.trail,i,null,!1,!1)]}case`hub-board`:{let n=N(f,0,0,0,e.turnRad),i={...n,y:r(n.x,n.z)};t.frame(i);let a=e.secondary.length,s=.34,c=2.3+a*s;for(let e of[-1.25,1.25])Cm(t,e,-.3,-.06,.08,c+.55,d.wood,d.snow,o);let l=[p(`trail`,e.lines,2.7,.5,0,c+.12,.02,.06,d.trail,i)],u={up:`trail-arrow`,left:`trail-arrow-left`,right:`trail-arrow-right`};for(let n=0;n<a;n++){let r=c-.3-n*s,a=e.coming?.[n]??!1;t.box(0,r,-.01,2.62,.28,.05,a?d.greyWood:d.wood),l.push({...p(u[e.arrows[n]??`up`],[e.secondary[n]??``],2.5,.24000000000000002,0,r,.02,.004,a?d.greyWood:d.trail,i,e.markings[n]??null,n===0,!1),...a?{coming:!0}:{}})}return l}case`world-gate`:return Om(e,f,d,p);case`led-marker`:{let t=N(f,0,0,0,e.turnRad+Math.PI),[n,r,i]=Ee.center,a=.04;return[p(`station`,e.lines,Ee.size[0]-.12,Ee.size[1]-.12,n,r,i+a/2+.01,a,d.plat,t)]}case`viewpoint`:{let n=N(f,0,0,0,e.turnRad),i={...n,y:r(n.x,n.z)};t.frame(i);for(let e of[-.85,.85])Cm(t,e,-.2,0,.065,1.9,d.wood,d.snow,o);t.box(0,.44,-1.6,1.7,.08,.42,d.wood),t.box(0,.495,-1.6,1.66,.03,.4,d.snow),t.box(0,.78,-1.39,1.7,.32,.06,d.wood);for(let e of[-.7,.7])t.box(e,.2,-1.6,.08,.4,.36,d.woodDark);return[p(`lodge`,e.lines,1.9,.62,0,1.3,.07,.05,d.trail,i)]}case`pekskiva`:{let n=N(f,0,0,0,e.turnRad),i={...n,y:r(n.x,n.z)};t.frame(i);for(let e of[-1.02,1.02])Cm(t,e,-.25,-.1,.15,1.95,d.stone,d.snow,o);t.box(0,.05,.75,2.5,.2,.7,d.stone),t.box(0,.17,.75,2.46,.04,.66,d.snow);let a=p(`pekskiva`,e.lines,2.2,1.1,0,1.15,0,.08,d.woodDark,i);return a.pointers=e.pointers??[],[a]}case`arena-tower`:case`arena-tent-serving`:case`arena-tent-wax`:return[];case`arena-wax-stand`:{let t=N(f,0,0,0,e.turnRad),n={...t,y:S(t,w,r).y};return[p(`lodge`,e.lines,rm.widthM,rm.heightM,0,rm.cy,rm.cz,a,d.trail,n)]}case`cabin`:case`wax-hut`:case`lodge`:{let n=e.kind===`lodge`?u:e.kind===`wax-hut`?_:T,a=N(f,0,0,0,e.turnRad),s=S(a,n,r);if(e.lines.length===0)return[];let c={...a,y:s.y};if(e.kind===`lodge`)return[p(`lodge`,e.lines,(n.risalitWidthM??7.6)-.4,.62,s.x,n.wallM-.92,n.depthM/2+(n.risalitM??0)+.06,.06,d.trail,c)];t.frame(c);let l=n.depthM/2+1.7;if(e.kind===`wax-hut`&&i.minor){let e=s.x-1.6;for(let n of[-.75,.75])for(let r of[-.22,.22])t.box(e+n,.42,l+r,.05,.84,.05,d.waxTable);t.box(e,.87,l,1.7,.05,.56,d.waxTable),t.box(e,.91,l,1.75,.03,.6,d.snow);for(let n of[-.06,.06])t.box(e,.94,l+n,1.95,.025,.045,d.skiRed)}return Cm(t,s.x+1.1,-.45,l,.055,1.9,d.wood,d.snow,o),[p(`lodge`,e.lines,1.5,.36,s.x+1.1,1.35,l+.06,.04,d.trail,c)]}}}var Em={widthM:4.4,depthM:2.6,floorM:.3,roofBackM:1.5,roofFrontM:2.45};function Dm(e,t,n,r,i,a){let{widthM:o,depthM:s,floorM:c,roofBackM:l,roofFrontM:u}=Em,d=N(t,0,0,0,e.turnRad),f=[[-o/2,-s/2],[o/2,-s/2],[o/2,s/2],[-o/2,s/2]],p=f.map(([e,t])=>{let n=N(d,e,0,t);return i(n.x,n.z)}),m=Math.max(...p),h={...d,y:m};n.frame(h),f.forEach(([e,t],i)=>{let a=m-p[i]+c;n.box(e*.94,c-a/2,t*.9,.18,a,.18,r.woodDark)}),n.box(0,c-.08,0,o,.16,s,r.wood);let g=o/2,_=-s/2,v=e=>l+(u-l)*(e-(_-.15))/(s+.3);n.box(0,(c+v(_))/2,_+.06,o,v(_)-c,.12,r.wood);let y=s/2-.8;for(let e of[-g,g]){let t=[e,c,_],i=[e,c,y],a=[e,v(y)-.05,y],o=[e,v(_)-.05,_];n.quad(t,i,a,o,r.wood),n.quad(o,a,i,t,r.wood)}let b=s/2;for(let e of[-g+.1,g-.1]){let t=v(b)-c;n.box(e,c+t/2,b,.16,t,.16,r.wood)}n.box(0,v(b)-.08,b,o+.2,.16,.18,r.woodDark);let x=g+.3,S=_-.15,C=b+.15,w=.12;n.quad([-x,v(C)+w,C],[x,v(C)+w,C],[x,v(S)+w,S],[-x,v(S)+w,S],r.snow),n.quad([-x,v(S),S],[x,v(S),S],[x,v(C),C],[-x,v(C),C],r.eave),n.quad([-x,v(C),C],[x,v(C),C],[x,v(C)+w,C],[-x,v(C)+w,C],r.eave),n.quad([x,v(S),S],[-x,v(S),S],[-x,v(S)+w,S],[x,v(S)+w,S],r.eave),n.box(0,c+.42,_+.45,o-.5,.08,.45,r.woodDark);let T=b+1.9,E=N(h,0,0,T);n.frame({...E,y:i(E.x,E.z)});for(let e=0;e<8;e++){let t=e/8*Math.PI*2;n.box(Math.cos(t)*.55,.09,Math.sin(t)*.55,.26,.18,.22,r.stone)}n.box(0,.08,0,.8,.1,.12,r.woodDark),n.frame({...E,y:i(E.x,E.z),yaw:E.yaw+1.1}),n.box(0,.16,0,.8,.1,.12,r.woodDark),n.frame({...E,y:i(E.x,E.z)});for(let e of[-1.5,1.5])n.box(e,.2,0,.36,.34,1.7,r.wood),n.box(e,.385,0,.3,.03,1.6,r.snow);return n.frame(h),[a(`lodge`,e.lines,2.6,.34,0,v(b)-.36,b+.12,.04,r.trail,h)]}function Om(e,t,n,r){let i=N(t,0,0,0,e.turnRad),a=N(t,0,0,0,e.turnRad+Math.PI),o=ke[e.variant];if(!o)return[];let s=.06;return Oe[o].map(t=>{let[o,c,l]=t.center;return t.id===`roof-back`?r(`station`,[e.secondary[1]??e.lines[0]??``],t.size[0],t.size[1],o,c,l+s/2+.01,s,n.plat,a):r(`station`,t.id===`roof`?e.lines:[e.secondary[0]??``],t.size[0],t.size[1],-o,c,-l+s/2+.01,s,n.plat,i)})}function km(e,t=()=>-1/0,n={minor:!0}){let r=Object.fromEntries(Object.entries(dm).map(([e,t])=>[e,new B(t)])),i=new Up,a=[],o=[];for(let s of e){let e=(e,n)=>{let r=t(e,n);return Number.isFinite(r)?r:s.y},c=o.length;a.push(...Tm(s,i,r,e,n,o));for(let t=c;t<o.length;t+=4)o[t+1]=e(o[t],o[t+2])}let s=vm(a),c=new Up,l=[s.blank.w/2/s.width,1-s.blank.h/2/s.height];for(let e of a){let t=e.face;c.frame(e.frame),c.box(e.cx,e.cy,e.cz,e.widthM,e.heightM,e.depthM,e.edge,[t.x/s.width,1-(t.y+t.h)/s.height,(t.x+t.w)/s.width,1-t.y/s.height],l)}return{painted:i.build(!1),boards:c.build(!0),atlas:s,feet:new Float32Array(o)}}var Am=[[-.08,.9],[0,1],[0,.06],[.08,0]],jm=e=>[[[e-.06,1.24],[e-.02,1.3]],[[e+.16,1.24],[e+.2,1.3]]],Mm=[[[.04,.84],[.2,1],[.38,.9],[.38,.06],[.46,0]],[[.38,.56],[.1,.46],[.03,.16],[.14,0],[.38,.12]]],Nm=[[[.05,.84],[.21,1],[.4,.88],[.4,.12],[.24,0],[.05,.12],[.05,.84]]],Pm={I:{strokes:[[[-.06,1.22],[.14,1.42],[.14,.14],[0,0],[-.12,.08]]],advance:.32},i:{strokes:[Am,[[-.02,1.24],[.03,1.3]]],advance:.14},r:{strokes:[Am,[[0,.84],[.18,1],[.3,.94]]],advance:.32},m:{strokes:[Am,[[0,.84],[.18,1],[.3,.92],[.3,0]],[[.3,.84],[.48,1],[.6,.92],[.6,.06],[.68,0]]],advance:.7},a:{strokes:Mm,advance:.48},ä:{strokes:[...Mm,...jm(.12)],advance:.48},å:{strokes:[...Mm,[[.14,1.26],[.2,1.38],[.28,1.28],[.2,1.18],[.14,1.26]]],advance:.48},o:{strokes:Nm,advance:.46},ö:{strokes:[...Nm,...jm(.13)],advance:.46},e:{strokes:[[[.38,.86],[.2,1],[.05,.86],[.05,.12],[.2,0],[.4,.12]],[[.05,.52],[.38,.68],[.38,.86]]],advance:.44},d:{strokes:[[[.24,1.44],[.4,1.3],[.4,.06],[.48,0]],[[.4,.9],[.2,1],[.05,.86],[.05,.12],[.2,0],[.4,.1]]],advance:.5},s:{strokes:[[[.36,.9],[.2,1],[.05,.88],[.08,.62],[.33,.4],[.36,.12],[.2,0],[.02,.1]]],advance:.4},p:{strokes:[[[-.08,.9],[0,1],[0,-.45]],[[0,.84],[.2,1],[.4,.88],[.4,.12],[.2,0],[0,.1]],[[-.1,-.45],[.1,-.45]]],advance:.46},t:{strokes:[[[0,1.24],[0,.06],[.1,0],[.24,.08]],[[-.12,.94],[.24,.94]]],advance:.3},g:{strokes:[[[.38,.86],[.2,1],[.05,.86],[.05,.3],[.2,.18],[.38,.3]],[[.38,1],[.38,-.25],[.2,-.45],[.02,-.34]]],advance:.46},f:{strokes:[[[0,0],[0,1.24],[.12,1.44],[.34,1.38]],[[-.12,.94],[.24,.94]]],advance:.3},"–":{strokes:[[[.02,.5],[.42,.5]]],advance:.44}},Fm=.42,Im=.13,Lm=.19,Rm=38;function zm(e){let t=0;for(let n of e){let e=Pm[n];t+=e?e.advance+Im:Fm}return Math.max(t-Im,0)}function Bm(e,t,n,r,i,a){let o=zm(t),s=Math.min(i,a/Math.max(o,.001)),c=Rm*Math.PI/180,l=Math.cos(c)*Lm*s/2,u=-Math.sin(c)*Lm*s/2,d=n-o*s/2;for(let n of t){let t=Pm[n];if(!t)d+=Fm*s;else{for(let n of t.strokes)for(let t=0;t+1<n.length;t++){let[i,a]=n[t],[o,c]=n[t+1],f=d+i*s,p=r-a*s,m=d+o*s,h=r-c*s;e.beginPath(),e.moveTo(f-l,p-u),e.lineTo(f+l,p+u),e.lineTo(m+l,h+u),e.lineTo(m-l,h-u),e.closePath(),e.fill()}d+=(t.advance+Im)*s}}}var Vm=`system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif`;function Q(e,t,n,r,i,a,o=700){let s=i;e.font=`${o} ${s}px ${Vm}`;let c=e.measureText(t).width;c>a&&(s=Math.floor(s*a/c),e.font=`${o} ${s}px ${Vm}`),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r)}function Hm(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}var Um=`#6f6a62`;function Wm(e,t,n){e.fillStyle=n,e.fillRect(t.x,t.y,t.w,t.h);let r=t.x*73856093^t.y*19349663^1540483477;for(let n=0;n<26;n++){r=Math.imul(r^r>>>13,1540483477)+1799596469>>>0;let n=t.y+r%1e3/1e3*t.h;e.strokeStyle=`rgba(30, 16, 6, ${.05+(r>>>10)%8/100})`,e.lineWidth=1+(r>>>16)%3,e.beginPath(),e.moveTo(t.x,n);let i=(r>>>20)%9-4;e.bezierCurveTo(t.x+t.w*.3,n+i,t.x+t.w*.7,n-i,t.x+t.w,n+i*.5),e.stroke()}}function Gm(e,t,n,r){e.save(),e.strokeStyle=`#d9a521`,e.lineWidth=r*.07;for(let i=-4;i<=4;i++)e.beginPath(),e.moveTo(t+i*r*.03,n+r*.55),e.lineTo(t+i*r*.05,n+r*.05),e.lineTo(t+i*r*.11,n-r*.5),e.stroke();e.fillStyle=`#b8861a`,e.fillRect(t-r*.22,n-r*.02,r*.44,r*.13);for(let i=0;i<26;i++){let a=i<13?-1:1,o=i%13/12,s=Math.PI/2+a*(.35+o*2.4),c=t+Math.cos(s)*r,l=n+Math.sin(s)*r;e.fillStyle=i%2==0?`#1f5a3a`:`#2f7a4c`,e.beginPath(),e.ellipse(c,l,r*.2,r*.09,s+a*.9,0,Math.PI*2),e.fill()}e.fillStyle=`#a52a1f`,e.beginPath(),e.ellipse(t-r*.14,n+r*.98,r*.14,r*.08,.4,0,Math.PI*2),e.ellipse(t+r*.14,n+r*.98,r*.14,r*.08,-.4,0,Math.PI*2),e.fill(),e.restore()}function Km(e){let t=Number.parseInt(e.slice(1),16);return .299*(t>>16&255)+.587*(t>>8&255)+.114*(t&255)>160?`#15181c`:`#ffffff`}function qm(e,t){let{x:n,y:r,w:i,h:a}=t;e.fillStyle=`#eee9dc`,e.fillRect(n,r,i,a);let o=Math.min(i,a*1.12)*.9,s=o*.87,c=n+i/2,l=r+(a-s)/2;e.lineJoin=`round`,e.fillStyle=`#c8102e`,e.beginPath(),e.moveTo(c,l),e.lineTo(c+o/2,l+s),e.lineTo(c-o/2,l+s),e.closePath(),e.fill();let u=o*.13;return e.fillStyle=`#f6c400`,e.beginPath(),e.moveTo(c,l+u*1.35),e.lineTo(c+o/2-u*1.15,l+s-u*.6),e.lineTo(c-o/2+u*1.15,l+s-u*.6),e.closePath(),e.fill(),{tx:c,ty:l,tw:o,th:s}}function Jm(e,t){let{x:n,y:r,w:i,h:a}=t,o=n+i/2;switch(e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip(),t.style){case`banner`:e.fillStyle=`#0e244d`,e.fillRect(n,r,i,a),e.strokeStyle=`#e3b52e`,e.lineWidth=a*.05,e.strokeRect(n+a*.065,r+a*.065,i-a*.13,a-a*.13),e.fillStyle=`#f2ecd8`,Q(e,t.lines[0]??``,o,r+a*.4,a*.52,i*.9,800),e.fillStyle=`#e3b52e`,Q(e,t.lines[1]??``,o,r+a*.77,a*.25,i*.8,700);break;case`banner-mora`:{e.fillStyle=`#f6f3ea`,e.fillRect(n,r,i,a);let s=a*.09;e.fillStyle=`#1f5a3a`,e.fillRect(n,r,i,s),e.fillRect(n,r+a-s,i,s),e.fillRect(n,r,s,a),e.fillRect(n+i-s,r,s,a),e.strokeStyle=`#a52a1f`,e.lineWidth=a*.018,e.strokeRect(n+s*1.6,r+s*1.6,i-s*3.2,a-s*3.2);let c=a*.3;for(let t of[n+s*2+c*1.15,n+i-s*2-c*1.15])Gm(e,t,r+a/2,c);e.fillStyle=`#1b1b1d`;let l=i-(s*4+c*2.3)*2;Bm(e,t.lines[0]??``,o,r+a*.63,a*.3,l);break}case`banner-sprint`:case`banner-climb`:case`banner-descent`:{let s=t.style===`banner-climb`;if(e.fillStyle={"banner-sprint":`#1f7a46`,"banner-climb":`#f6f3ee`,"banner-descent":`#1d5f9a`}[t.style],e.fillRect(n,r,i,a),s){e.fillStyle=`#d42a20`;let t=a*.075;for(let o=n+t*2;o<n+i;o+=t*5)for(let n=r+t*2;n<r+a;n+=t*5)e.beginPath(),e.arc(o+(n-r)/(t*5)%2*t*2.5,n,t,0,Math.PI*2),e.fill();e.fillStyle=`rgb(246 243 238 / 0.85)`,e.fillRect(n+i*.04,r+a*.12,i*.92,a*.76)}e.fillStyle=s?`#b3261e`:`#ffffff`,Q(e,t.lines[0]??``,o,r+a*.43,a*.4,i*.88,800),e.fillStyle=s?`#3a2a22`:`rgb(255 255 255 / 0.85)`,Q(e,t.lines[1]??``,o,r+a*.76,a*.22,i*.8,700);break}case`banner-interval`:case`banner-rest`:{let s=t.style===`banner-interval`;e.fillStyle=s?`#b3261e`:`#173f73`,e.fillRect(n,r,i,a);let c=a*.06;e.fillStyle=s?`#ffffff`:`#f4c542`,e.fillRect(n,r+c*.7,i,c),e.fillRect(n,r+a-c*1.7,i,c),e.fillStyle=s?`#ffffff`:`#f4c542`,Q(e,t.lines.filter(Boolean).join(` · `),o,r+a*.52,a*.62,i*.94,800);break}case`distance`:case`elevation`:{let o=t.style===`elevation`?`#1f4f7a`:t.accent??`#d9661a`,s=Km(o);e.fillStyle=o,e.fillRect(n,r,i,a),e.strokeStyle=s,e.lineWidth=a*.05,Hm(e,n+a*.08,r+a*.08,i-a*.16,a-a*.16,a*.08),e.stroke(),e.fillStyle=s,t.style===`elevation`?(Q(e,t.lines[0]??``,n+i*.5,r+a*.42,a*.56,i*.74,800),Q(e,t.lines[1]??``,n+i*.5,r+a*.74,a*.22,i*.5,700)):(Q(e,t.lines[0]??``,n+i*.38,r+a*.53,a*.72,i*.44,800),Q(e,t.lines[1]??``,n+i*.77,r+a*.62,a*.3,i*.26,700));break}case`trail`:case`trail-arrow`:case`trail-arrow-left`:case`trail-arrow-right`:{let s=t.style!==`trail`&&t.coming?Ze:``;Wm(e,t,s?Um:`#5b3a22`);let c=`#f1e4c4`,l=t.lines;if(t.style===`trail`)e.fillStyle=`rgba(20, 10, 4, 0.55)`,Q(e,l[0]??``,o+2,r+a*.38+2,a*.42,i*.88,800),e.fillStyle=c,Q(e,l[0]??``,o,r+a*.38,a*.42,i*.88,800),Q(e,l[1]??``,o,r+a*.77,a*.22,i*.8,600);else{let o=n+a*.55,u=r+a/2,d=a*.34,f=t.style===`trail-arrow-left`?-Math.PI/2:t.style===`trail-arrow-right`?Math.PI/2:0;e.fillStyle=c,e.save(),e.translate(o,u),e.rotate(f),e.beginPath(),e.moveTo(0,-d),e.lineTo(d*.8,-d*.1),e.lineTo(d*.3,-d*.1),e.lineTo(d*.3,d),e.lineTo(-d*.3,d),e.lineTo(-d*.3,-d*.1),e.lineTo(-d*.8,-d*.1),e.closePath(),e.fill(),e.restore();let p=s?i*.34:t.accent?a*.62:0;if(s){let t=a*.14;e.fillStyle=`#eee9dc`,e.fillRect(n+i-p,r+t,p-t,a-t*2),e.fillStyle=`#2b2925`,Q(e,s,n+i-p/2-t/2,u,a*.36,p-t*2.5,800)}else if(t.accent){let o=a*.19;e.fillStyle=c,e.fillRect(n+i-p-o*.25,r+o-o*.25,p-o*.5,a-o*1.5),e.fillStyle=t.accent,e.fillRect(n+i-p,r+o,p-o,a-o*2)}e.fillStyle=c,Q(e,l[0]??``,n+a*.55+(i-a*.55-p)/2,u,a*.5,i-a*1.4-p,700)}break}case`warning`:{let{tx:n,ty:r,tw:i,th:a}=qm(e,t);e.fillStyle=`#111418`,e.beginPath(),e.moveTo(n-i*.24,r+a*.52),e.lineTo(n+i*.26,r+a*.8),e.lineTo(n-i*.24,r+a*.8),e.closePath(),e.fill();break}case`grade-down`:case`grade-up`:{let{tx:n,ty:r,tw:i,th:a}=qm(e,t),o=t.style===`grade-up`,s=r+a*.47,c=r+a*.82,l=n-i*.27,u=n+i*.27;e.fillStyle=`#111418`,e.beginPath(),o?(e.moveTo(u,s),e.lineTo(u,c),e.lineTo(l,c)):(e.moveTo(l,s),e.lineTo(u,c),e.lineTo(l,c)),e.closePath(),e.fill(),e.fillStyle=`#111418`,Q(e,t.lines[0]??``,o?n-i*.14:n+i*.14,r+a*.5,a*.17,i*.24,800);break}case`scoreboard`:{e.fillStyle=`#101317`,e.fillRect(n,r,i,a),e.fillStyle=`#173f73`,e.fillRect(n,r,i,a*.2),e.fillStyle=`#ffffff`,Q(e,t.lines[0]??``,o,r+a*.105,a*.13,i*.9,800),e.fillStyle=`#ffb21a`,e.shadowColor=`rgba(255, 170, 30, 0.7)`,e.shadowBlur=a*.03,Q(e,t.lines[1]??``,o,r+a*.46,a*.34,i*.8,800),e.shadowBlur=0,e.fillStyle=`rgba(255, 255, 255, 0.75)`,Q(e,t.lines[2]??``,o,r+a*.7,a*.075,i*.8,700);let s=r+a*.84;e.fillStyle=`#ffb21a`,Q(e,`1`,n+i*.1,s,a*.11,i*.1,800),e.fillStyle=`rgba(255, 178, 26, 0.35)`;for(let t=0;t<12;t++)e.fillRect(n+i*(.18+t*.035),s-a*.04,i*.026,a*.08);e.fillStyle=`#ffb21a`,Q(e,t.lines[1]??``,n+i*.8,s,a*.11,i*.28,800);break}case`fence`:case`fence-alt`:{let s=t.style===`fence-alt`;e.fillStyle=s?`#f2c230`:`#173f73`,e.fillRect(n,r,i,a),e.fillStyle=s?`#173f73`:`#f2c230`,e.fillRect(n,r+a*.86,i,a*.14),e.fillStyle=s?`#173f73`:`#ffffff`,Q(e,t.lines[0]??``,o,r+a*.45,a*.5,i*.86,800);break}case`lodge`:Wm(e,t,`#4f3220`),e.strokeStyle=`rgba(241, 228, 196, 0.85)`,e.lineWidth=a*.05,e.strokeRect(n+a*.08,r+a*.08,i-a*.16,a-a*.16),e.fillStyle=`rgba(20, 10, 4, 0.55)`,Q(e,t.lines[0]??``,o+2,r+a*.53+2,a*.52,i*.86,800),e.fillStyle=`#f1e4c4`,Q(e,t.lines[0]??``,o,r+a*.53,a*.52,i*.86,800);break;case`coming`:Wm(e,t,Um),e.fillStyle=`rgba(20, 10, 4, 0.5)`,Q(e,t.lines[0]??``,o+2,r+a*.3+2,a*.34,i*.9,800),e.fillStyle=`#f1e4c4`,Q(e,t.lines[0]??``,o,r+a*.3,a*.34,i*.9,800),e.fillStyle=`#eee9dc`,e.fillRect(n+i*.18,r+a*.55,i*.64,a*.36),e.fillStyle=`#2b2925`,Q(e,t.lines[1]??``,o,r+a*.74,a*.26,i*.58,800);break;case`trail-map`:{e.fillStyle=`#eee9dc`,e.fillRect(n,r,i,a),e.strokeStyle=`#5b3a22`,e.lineWidth=a*.012,e.strokeRect(n+a*.02,r+a*.02,i-a*.04,a-a*.04),e.fillStyle=`#2b2925`,Q(e,t.lines[0]??``,o,r+a*.075,a*.07,i*.8,800);let s=a*.08,c=r+a*.14,l=Math.min(i-2*s,r+a-s-c),u=o-l/2,d=e=>{let[t,n]=e.split(`,`).map(Number);return[u+(t??0)*l,c+(n??0)*l]},f=t.lines.slice(1).map(e=>e.split(`|`));for(let[t,n,r,i]of f){if(t!==`trail`||!i)continue;let o=n===`coming`;e.strokeStyle=o?`#8a857c`:r?Ie[r]??`#5b3a22`:`#5b3a22`,e.lineWidth=a*(o?.008:.014),e.setLineDash(o?[a*.02,a*.015]:[]),e.beginPath(),i.split(` `).forEach((t,n)=>{let[r,i]=d(t);n===0?e.moveTo(r,i):e.lineTo(r,i)}),e.stroke()}e.setLineDash([]),e.fillStyle=`#2b2925`;for(let[t,n,r]of f){if(t!==`place`||!n)continue;let[o,s]=d(n);e.beginPath(),e.arc(o,s,a*.008,0,Math.PI*2),e.fill(),Q(e,r??``,o,s-a*.028,a*.032,i*.3,700)}for(let[t,n]of f){if(t!==`here`||!n)continue;let[r,o]=d(n);e.fillStyle=`#c42a20`,e.beginPath(),e.arc(r,o,a*.016,0,Math.PI*2),e.fill(),Q(e,`DU ÄR HÄR`,r,o+a*.045,a*.034,i*.3,800)}break}case`pekskiva`:Ym(e,t);break;case`station`:e.fillStyle=`#2c2f35`,e.fillRect(n,r,i,a),e.strokeStyle=`#e9e2d2`,e.lineWidth=a*.05,e.strokeRect(n+a*.08,r+a*.08,i-a*.16,a-a*.16),e.fillStyle=`#e9e2d2`,Q(e,t.lines[0]??``,o,r+a*.53,a*.5,i*.84,800);break;case`gate`:Wm(e,t,`#3b2a20`),e.fillStyle=`rgba(12, 6, 2, 0.6)`,Q(e,t.lines[0]??``,o+2,r+a*.37+2,a*.5,i*.9,800),e.fillStyle=`#e9e2d2`,Q(e,t.lines[0]??``,o,r+a*.37,a*.5,i*.9,800),e.fillStyle=`rgba(12, 6, 2, 0.6)`,Q(e,t.lines[1]??``,o+1.5,r+a*.76+1.5,a*.27,i*.8,700),e.fillStyle=`#e9e2d2`,Q(e,t.lines[1]??``,o,r+a*.76,a*.27,i*.8,700);break;case`plate`:e.fillStyle=`#eee9dc`,e.fillRect(n,r,i,a),e.strokeStyle=`#111418`,e.lineWidth=a*.06,e.strokeRect(n+a*.08,r+a*.08,i-a*.16,a-a*.16),e.fillStyle=`#111418`,Q(e,t.lines[0]??``,o,r+a*.53,a*.5,i*.82,700)}t.wear!==void 0&&Xm.has(t.style)&&Qm(e,t),e.restore()}function Ym(e,t){let{x:n,y:r,w:i,h:a}=t,o=e.createLinearGradient(n,r,n,r+a);o.addColorStop(0,`#4a3f30`),o.addColorStop(1,`#2c251c`),e.fillStyle=o,e.fillRect(n,r,i,a),e.strokeStyle=`#b8955a`,e.lineWidth=a*.035,e.strokeRect(n+a*.04,r+a*.04,i-a*.08,a-a*.08),e.fillStyle=`#e9dcc0`,Q(e,t.lines[0]??``,n+i*.24,r+a*.17,a*.13,i*.36,800),e.fillStyle=`#c9b48a`,Q(e,t.lines[1]??``,n+i*.76,r+a*.17,a*.1,i*.34,700);let s=r+a*.56,c=i*.42,l=n+i/2;e.strokeStyle=`#b8955a`,e.lineWidth=a*.012,e.beginPath(),e.moveTo(l-c,s),e.lineTo(l+c,s);for(let t=-90;t<=90;t+=15){let n=l+t/90*c,r=t%45==0?a*.05:a*.025;e.moveTo(n,s),e.lineTo(n,s+r)}e.stroke();for(let r of t.pointers??[]){let t=r.bearingRad*180/Math.PI,o=Math.abs(t)>90,u=l+Math.max(-90,Math.min(90,t))/90*c,d=a*.3;if(e.fillStyle=r.color,e.strokeStyle=`#e9dcc0`,e.lineWidth=a*.008,e.beginPath(),r.world===`stockholm`){e.rect(u-d*.55,s-d*.28,d*1.1,d*.28),e.rect(u-d*.12,s-d*.86,d*.24,d*.6),e.moveTo(u-d*.14,s-d*.86),e.lineTo(u,s-d*1.02),e.lineTo(u+d*.14,s-d*.86);for(let[t,n]of[[-.42,.7],[.42,.62]])e.moveTo(u+d*(t-.05),s-d*.28),e.lineTo(u+d*t,s-d*n),e.lineTo(u+d*(t+.05),s-d*.28)}else e.moveTo(u-d*.8,s),e.quadraticCurveTo(u-d*.2,s-d*.62,u+d*.8,s),e.rect(u-d*.06,s-d*.92,d*.12,d*.62),e.moveTo(u+d*.06,s-d*.88),e.lineTo(u+d*.5,s-d*.32),e.lineTo(u+d*.42,s-d*.3),e.lineTo(u,s-d*.8);e.fill(),e.stroke();let f=s+a*.04;e.fillStyle=`#e9dcc0`,e.beginPath(),o?(e.moveTo(u-a*.035,f),e.lineTo(u+a*.035,f),e.lineTo(u,f+a*.05)):(e.moveTo(u-a*.035,f+a*.05),e.lineTo(u+a*.035,f+a*.05),e.lineTo(u,f)),e.fill();let p=Math.min(i*.36,a*.9),m=Math.max(n+a*.08+p/2,Math.min(n+i-a*.08-p/2,u)),h=s+a*.11;e.fillStyle=r.color,e.fillRect(m-p/2,h,p,a*.12),e.fillStyle=r.accent,e.textAlign=`center`,Q(e,r.name,m,h+a*.063,a*.09,p*.9,800),e.fillStyle=`#e9dcc0`,Q(e,r.distance,m,h+a*.19,a*.075,p*.9,700)}e.textAlign=`center`}var Xm=new Set([`distance`,`elevation`,`warning`,`grade-down`,`grade-up`,`plate`]);function Zm(e,t){let n=Math.imul(e+374761393,668265263)^Math.imul(t+1274126177,2246822519);return n=Math.imul(n^n>>>13,3266489917),((n^n>>>16)>>>0)/4294967296}function Qm(e,t){let{x:n,y:r,w:i,h:a}=t,o=t.wear??0,s=Math.max(1,a*.012);e.fillStyle=`rgba(0, 0, 0, 0.13)`;for(let t of[1/3,2/3])e.fillRect(n,r+a*t-s/2,i,s);e.fillStyle=`rgba(255, 255, 255, 0.07)`;for(let t of[1/3,2/3])e.fillRect(n,r+a*t+s/2,i,Math.max(1,s*.6));let c=Math.round(i/6);for(let t=0;t<c;t++){let o=Zm(t,Math.round(i)),s=Zm(t+977,Math.round(a)),c=Zm(t+31,5),l=r+o*a,u=i*(.15+.45*s),d=n+c*(i-u);e.fillStyle=o>.5?`rgba(255, 255, 255, 0.06)`:`rgba(0, 0, 0, 0.07)`,e.fillRect(d,l,u,Math.max(1,a*.006))}if(o!==0&&(e.fillStyle=`rgba(236, 228, 210, ${o===1?.07:.16})`,e.fillRect(n,r,i,a),o===2)){let t=e.createLinearGradient(0,r+a*.7,0,r+a);t.addColorStop(0,`rgba(60, 48, 36, 0)`),t.addColorStop(1,`rgba(60, 48, 36, 0.28)`),e.fillStyle=t,e.fillRect(n,r+a*.7,i,a*.3);let o=a*.1;e.fillStyle=`rgba(122, 90, 58, 0.75)`;for(let[t,s,c,l]of[[n,r,1,1],[n+i,r,-1,1],[n,r+a,1,-1],[n+i,r+a,-1,-1]])e.beginPath(),e.moveTo(t,s),e.lineTo(t+c*o*(.6+Zm(t|0,s|0)*.8),s),e.lineTo(t,s+l*o*(.6+Zm(s|0,t|0)*.8)),e.closePath(),e.fill()}}function $m(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);if(!n)throw Error(`2D-kontext saknas`);n.fillStyle=`#ffffff`,n.fillRect(0,0,e.width,e.height);for(let t of e.faces)Jm(n,t);let r=new fn(t);return r.colorSpace=pn,r.minFilter=lt,r.anisotropy=8,r}var eh={scoreboard:1,banner:.22,"banner-mora":.22,"banner-sprint":.22,"banner-climb":.22,"banner-descent":.22,"banner-interval":.22,"banner-rest":.22,lodge:.25,station:.3,gate:.3};function th(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);if(!n)throw Error(`2D-kontext saknas`);n.fillStyle=`#000000`,n.fillRect(0,0,e.width,e.height);for(let t of e.faces){let e=eh[t.style]??0;if(e<=0)continue;let r=Math.round(e*255);n.fillStyle=`rgb(${r}, ${r}, ${r})`,n.fillRect(t.x,t.y,t.w,t.h)}let r=new fn(t);return r.colorSpace=``,r.minFilter=lt,r}var nh=e=>e(),rh={minor:!0};function ih(e,t,n,r,i){return zp(e,`${+!!n.minor}:${+!!r}:${+!!i}`,()=>{let a=km(e,t,n),o=a.feet,s=r?o.length/4:0,c=null;if(s>0){c=new Float32Array(s*16);let e=new H;for(let t=0;t<s;t++){let n=t*4,r=o[n],a=o[n+2];(i?M(i,r,a,o[n+3],e):x(r,o[n+1],a,o[n+3],e)).toArray(c,t*16)}}return{geometry:a,texture:$m(a.atlas),glowMask:th(a.atlas),drifts:c}})}function ah({landmarks:e,heightAt:t,uniforms:n,detail:r=rh,driftSnowColor:i,snowSurfaceAt:a}){let{group:o,dispose:s}=(0,q.useMemo)(()=>{let o=new dt;if(o.name=`landmarks`,e.length===0)return{group:o,dispose:()=>{}};let{geometry:s,texture:c,glowMask:u,drifts:d}=ih(e,t,r,i!==void 0,a),f=Ge(new W({vertexColors:!0,roughness:.85,metalness:0}),n),p=Ce(Ge(new W({vertexColors:!0,map:c,roughness:.7,metalness:0}),n),u);for(let[e,t]of[[s.painted,f],[s.boards,p]]){let n=new U(e,t);n.castShadow=!0,n.receiveShadow=!0,n.matrixAutoUpdate=!1,o.add(n)}let m=d?d.length/16:0,h=m>0?l():null,g=i&&m>0?Ge(new W({color:i,vertexColors:!0,roughness:.9,metalness:0}),n,{snowVariation:!0,nearGlitter:!0}):null;if(h&&g){let e=new R(h,g,m);e.name=`snow-drift-object`,e.instanceMatrix.array.set(d),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.receiveShadow=!0,e.matrixAutoUpdate=!1,o.add(e)}return{group:o,dispose:()=>{h?.dispose(),g?.dispose(),s.painted.dispose(),s.boards.dispose(),f.dispose(),p.dispose(),c.dispose(),u.dispose()}}},[e,t,n,r,i,a]);return Mr(s,nh),(0,J.jsx)(`primitive`,{object:o})}var oh=e=>e();function sh(e){return zp(e,`long-bridges`,()=>{let t=(t,n)=>e.heightAt(t,n);return e.trails.map(e=>pe(e,t)).filter(e=>e!==null)})}function ch({terrain:e,uniforms:t}){let{group:n,dispose:r}=(0,q.useMemo)(()=>{let n=new dt;n.name=`long-bridges`;let r=sh(e);if(r.length===0)return{group:n,dispose:()=>{}};let i=Ge(new W({vertexColors:!0,roughness:.85,metalness:0}),t);for(let e of r){let t=new U(e,i);t.castShadow=!0,t.receiveShadow=!0,t.matrixAutoUpdate=!1,n.add(t)}return{group:n,dispose:()=>{for(let e of r)e.dispose();i.dispose()}}},[e,t]);return Mr(r,oh),(0,J.jsx)(`primitive`,{object:n})}var lh=[.2,.4,.6,.75,.88,1,1.35],uh=16;function dh(e){return e<=1?(1-e*e)**1.5:-.6*Math.min((e-1)/(lh[lh.length-1]-1),1)**2}function fh(){let e=[0,1,0];for(let t of lh){let n=dh(t);for(let r=0;r<uh;r++){let i=r/uh*Math.PI*2,a=1+.07*Math.sin(3*i+.6)+.04*Math.sin(5*i+2.1);e.push(Math.cos(i)*t*a,n,Math.sin(i)*t*a)}}let t=[];for(let e=0;e<uh;e++)t.push(0,1+(e+1)%uh,1+e);for(let e=0;e<lh.length-1;e++){let n=1+e*uh,r=n+uh;for(let e=0;e<uh;e++){let i=(e+1)%uh;t.push(n+e,n+i,r+e,n+i,r+i,r+e)}}let n=new V;return n.setAttribute(`position`,new K(new Float32Array(e),3)),n.setIndex(t),n.computeVertexNormals(),n.computeBoundingSphere(),n}var ph=new I,mh=new I,hh=new wt(0,0,0,`XZY`),gh=new Jt,_h=new Jt,vh=new Jt,yh=new I(0,1,0);function bh(e,t){return ph.set(e.x,e.y,e.z),mh.set(e.radiusXM,e.topM,e.radiusZM),hh.set(-Math.atan(e.gz),0,Math.atan(e.gx)),gh.setFromEuler(hh),_h.setFromAxisAngle(yh,e.yaw),vh.multiplyQuaternions(gh,_h),t.compose(ph,vh,mh)}var xh={"stump-a":1.5,"log-a":1.3,"sten-mossa-a":1.3,"buske-troll-b":1.25,"snoros-a":1.25,"buskage-lagt-a":1.2,"bush-a":1.3,"juniper-a":1.3,"rock-a":1.4,"rock-b":1.3,"rock-c":1.4,"rock-d":1.4,"flyttblock-a":1.2},Sh=.45,Ch=.05,wh=64;function Th(e,t,n){let r=xh[e];return r===void 0?0:t*r*n}function Eh(e){if(e>=1)return 0;let t=Math.min(Math.max((e-.2)/.8,0),1);return 1-t*t*(3-2*t)}function Dh(){let e=new Uint8Array(16384);for(let t=0;t<wh;t++)for(let n=0;n<wh;n++){let r=(n+.5)/wh*2-1,i=(t+.5)/wh*2-1,a=(t*wh+n)*4;e[a]=e[a+1]=e[a+2]=255,e[a+3]=Math.round(255*Eh(Math.hypot(r,i)))}let t=new en(e,wh,wh,zt,xt);return t.magFilter=Dt,t.minFilter=Dt,t.generateMipmaps=!1,t.needsUpdate=!0,t}function Oh(){return new sn(2,2).rotateX(-Math.PI/2)}function kh(e){return new Zt({color:`#0a1124`,map:e,opacity:Sh,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function Ah(e,t,n,r,i){return i.makeScale(r,1,r).setPosition(e,t+Ch,n)}var jh=6;function Mh(e,t,n,r,i,a){let o=[],s=[],c=[],l=(e,t,n,r,i,a,l)=>{o.push(e,t,n),s.push(r,i,a),c.push(l.r,l.g,l.b)};for(let e=0;e<jh;e++){let r=e/jh*Math.PI*2,i=(e+1)/jh*Math.PI*2,o=(r+i)/2,[s,c,u,d]=[Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i)].map(e=>e*n),f=Math.cos(o),p=Math.sin(o);l(s,0,c,f,0,p,a),l(u,t,d,f,0,p,a),l(u,0,d,f,0,p,a),l(s,0,c,f,0,p,a),l(s,t,c,f,0,p,a),l(u,t,d,f,0,p,a)}let u=r.clone().lerp(i,.3);for(let t of e){let e=t.y1-t.y0,n=t.radius/e,i=n/Math.hypot(1,n),a=1/Math.hypot(1,n);for(let n=0;n<jh;n++){let o=n/jh*Math.PI*2+t.y0*3,s=o+Math.PI*2/jh,c=(o+s)/2;l(Math.cos(o)*t.radius,t.y0,Math.sin(o)*t.radius,Math.cos(o)*a,i,Math.sin(o)*a,r),l(0,t.y1,0,Math.cos(c)*a,i,Math.sin(c)*a,u),l(Math.cos(s)*t.radius,t.y0,Math.sin(s)*t.radius,Math.cos(s)*a,i,Math.sin(s)*a,r),l(Math.cos(o)*t.radius,t.y0,Math.sin(o)*t.radius,0,-1,0,r),l(Math.cos(s)*t.radius,t.y0,Math.sin(s)*t.radius,0,-1,0,r),l(0,t.y0+e*.15,0,0,-1,0,r)}}let d=new V;return d.setAttribute(`position`,new L(o,3)),d.setAttribute(`normal`,new L(s,3)),d.setAttribute(`color`,new L(c,3)),d.computeBoundingSphere(),d}function Nh(){return Mh([{y0:.6,y1:.86,radius:.17},{y0:.76,y1:1,radius:.12}],.75,.018,new B(`#28402a`),new B(`#c9d6df`),new B(`#7a4a2e`))}function Ph(){return Mh([{y0:.3,y1:.78,radius:.2},{y0:.55,y1:1,radius:.15}],.5,.014,new B(`#544649`),new B(`#8d8288`),new B(`#d9d5cd`))}var Fh=.075,Ih=6,Lh=.6,Rh=10,zh=[.35,.6,.8,.93,1,1.6],Bh=1.3,Vh=.08;function Hh(e){if(e<=1){let t=Math.cos(Math.PI/2*e**+Ih);return Fh*t*t}let t=Math.min((e-1)/Lh,1);return-.3*t*t}var Uh=.02;function Wh(e,t,n,r,i,a,o=t,s=0){let c=1-Gh(0,.35,r),l=Gh(.5,.9,r),u=Bh*e*t*(1+.5*c),d=Math.min(Math.max(.85+1.1*(n-f),.8),1.1);if(i.radiusM=u,i.topM=(.185+.032*u)*d*(1+.28*c)*(1-.25*l),a){let e=a.atM*t,n=Hh(e/u)/Fh,r=a.heightM*o+e*Math.sin(Math.abs(s));n>.1&&(i.topM=Math.max(i.topM,(r+Uh)/n))}return i}function Gh(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}function Kh(){let e=[0,Fh,0];for(let t of zh){let n=Hh(t);for(let r=0;r<Rh;r++){let i=r/Rh*Math.PI*2;e.push(Math.cos(i)*t,n,Math.sin(i)*t)}}let t=[];for(let e=0;e<Rh;e++)t.push(0,1+(e+1)%Rh,1+e);for(let e=0;e<zh.length-1;e++){let n=1+e*Rh,r=n+Rh;for(let e=0;e<Rh;e++){let i=(e+1)%Rh;t.push(n+e,n+i,r+e,n+i,r+i,r+e)}}let n=new V;return n.setAttribute(`position`,new K(new Float32Array(e),3)),n.setIndex(t),n.computeVertexNormals(),n.computeBoundingSphere(),n}var qh=40,Jh=1.5,Yh=20,Xh=.4,Zh=76.5,Qh=Math.cos(2*Math.PI/180),$h=1.12,eg=2.2,tg=class{kinds;lowGroup;settings;data=new Float32Array;variants=new Float32Array;grounds=new Float32Array;kindOf=new Uint8Array;count=0;kindTotals;cellStart=new Int32Array;cellBox=new Float32Array;cellRadius=new Float32Array;cellCount=0;cellsSkipped=0;cellBounds=new Rt;dirty=!0;lastPosition=new I(NaN,0,0);lastDirection=new I;lastFov=NaN;lastAspect=NaN;cullCamera=new Kt;frustum=new hn;projScreen=new H;sphere=new ht;matrix=new H;position=new I;scale=new I;quaternion=new Jt;euler=new wt(0,0,0,`XZY`);groundEuler=new wt(0,0,0,`XZY`);direction=new I;mound={radiusM:0,topM:0};nearRangeM=0;bornAt=new WeakMap;born=new Float32Array;growing=!1;nowS=0;youngCells=!1;constructor(e,t,n){this.kinds=e,this.lowGroup=t,this.settings=n,this.kindTotals=new Int32Array(e.length)}setSettings(e){this.settings=e,this.dirty=!0}setNearRange(e){this.nearRangeM=e,this.dirty=!0}setGrowing(e){this.growing=e}setTime(e){this.nowS=e,this.youngCells&&(this.dirty=!0)}setCells(e){let t=[...e],n=0;for(let e of t)n+=e.count;this.data.length<n*7&&(this.data=new Float32Array(Math.ceil(n*1.25)*7),this.variants=new Float32Array(Math.ceil(n*1.25)*3),this.grounds=new Float32Array(Math.ceil(n*1.25)*4),this.kindOf=new Uint8Array(Math.ceil(n*1.25)),this.born=new Float32Array(Math.ceil(n*1.25))),this.cellStart.length<t.length+1&&(this.cellStart=new Int32Array(t.length+1),this.cellBox=new Float32Array(t.length*6),this.cellRadius=new Float32Array(t.length)),this.cellCount=t.length;let r=0;for(let[e,n]of t.entries()){this.cellStart[e]=r;let t=this.bornAt.get(n);t===void 0&&(t=this.growing?this.nowS:-1/0,this.bornAt.set(n,t),this.growing&&(this.youngCells=!0)),this.born.fill(t,r,r+n.count),this.data.set(n.instances.subarray(0,n.count*7),r*7),this.variants.set(n.variants.subarray(0,n.count*3),r*3),this.grounds.set(n.grounds.subarray(0,n.count*4),r*4),this.kindOf.set(n.kinds.subarray(0,n.count),r);let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,u=0;for(let e=0;e<n.count;e++){let t=(r+e)*7,n=this.data[t],d=this.data[t+1],f=this.data[t+2],p=this.kinds[this.kindOf[r+e]],m=p.heightM*this.variants[(r+e)*3],h=Math.max(m*.6,p.radiusM*this.data[t+4]);n<i&&(i=n),n>s&&(s=n),f<o&&(o=f),f>l&&(l=f),d+m*.5<a&&(a=d+m*.5),d+m*.5>c&&(c=d+m*.5),h>u&&(u=h)}this.cellBox.set([i,a,o,s,c,l],e*6),this.cellRadius[e]=u+.001,r+=n.count}this.cellStart[t.length]=r,this.kindTotals.fill(0);for(let e=0;e<r;e++){let t=this.kindOf[e];this.kindTotals[t]=this.kindTotals[t]+1}this.count=n,this.dirty=!0}get instanceCount(){return this.count}update(e,t,n,r,i=!1){e.getWorldDirection(this.direction);let a=e instanceof Kt,o=!(e.position.distanceTo(this.lastPosition)<Jh)||this.direction.dot(this.lastDirection)<Qh||a&&(e.fov!==this.lastFov||e.aspect!==this.lastAspect);if(!i&&!this.dirty&&!o)return!1;this.dirty=!1,this.lastPosition.copy(e.position),this.lastDirection.copy(this.direction),a&&(this.lastFov=e.fov,this.lastAspect=e.aspect);let s=this.cullCamera;a&&(s.fov=Math.min(Math.max(e.fov*$h,e.fov+2*eg),170),s.aspect=e.aspect*1.05,s.near=e.near,s.far=Math.max(this.settings.maxTreeDistanceM*1.1,10)),s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.updateMatrixWorld(!0),s.updateProjectionMatrix(),this.projScreen.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreen);let c=0;for(let e of r.lod)for(let t of e)t.count=0;for(let e of r.low)e.count=0;for(let e of r.shadow)e.count=0;let l=r.mound;l&&(l.count=0);let u=r.objectDrift;u&&(u.count=0);let{lod1DistanceM:d,lod2DistanceM:f,maxTreeDistanceM:p,maxRockDistanceM:m,shadowRadiusM:h,detailDensity:g,treeDensity:_,structureDistanceScale:v}=this.settings,y=p*.85,b=e.position.x,S=e.position.y,C=e.position.z,w=h*h,T=this.data,E=this.variants,D=!1,O=this.cellBounds;this.cellsSkipped=0;for(let e=0;e<this.cellCount;e++){let i=e*6,a=this.cellBox[i],o=this.cellBox[i+1],s=this.cellBox[i+2],h=this.cellBox[i+3],k=this.cellBox[i+4],A=this.cellBox[i+5],j=Math.max(a-t,0,t-h),M=Math.max(s-n,0,n-A);if(j*j+M*M>=w){let t=this.cellRadius[e];if(O.min.set(a-t,o-t,s-t),O.max.set(h+t,k+t,A+t),!this.frustum.intersectsBox(O)){this.cellsSkipped++;continue}}let N=this.cellStart[e+1];for(let i=this.cellStart[e];i<N;i++){let e=i*7,a=T[e],o=T[e+1],s=T[e+2],h=T[e+4],O=i*3,k=E[O],A=this.kindOf[i],j=this.kinds[A],M=j.type===`tree`,N=a-b,ee=s-C,te=Math.sqrt(N*N+ee*ee+(o-S)*(o-S)*.25),ne=j.maxDistanceM===void 0?M?p:m:j.maxDistanceM*v;if(te>ne||j.detail&&g<1&&og(a,s)>=g)continue;let re=1;if(M&&_<1&&ag(a,s)>=_){if(te>80)continue;te>40&&(re=1-(te-40)/40)}let ie=this.nowS-this.born[i];if(ie<.4){if(D=!0,ie<=0)continue;let e=ie/Xh;re*=e*e*(3-2*e)}this.euler.set(T[e+5],T[e+3],T[e+6]),this.quaternion.setFromEuler(this.euler),this.position.set(a,o,s);let ae=r.shadow[A];if(ae&&ae.capacity>0){let e=a-t,r=s-n,i=M?w:Math.min(w,qh**2);if(e*e+r*r<i&&ae.count<ae.capacity){let t=Math.sqrt(i),n=Math.min(Yh,t*.25),a=Math.sqrt(e*e+r*r),o=a>t-n?Math.max((t-a)/n,0):1,s=re*o;this.scale.set(h*s,k*s,h*s),this.matrix.compose(this.position,this.quaternion,this.scale),this.matrix.toArray(ae.array,ae.count*16),ae.count++}}let oe=j.heightM*k;if(this.sphere.center.set(a,o+oe*.5,s),this.sphere.radius=Math.max(oe*.6,j.radiusM*h),!this.frustum.intersectsSphere(this.sphere))continue;let se=0,P;M?(P=ng(te,d,f,ig),P.lodB!==-1&&++c>48&&(P.lodA=P.ditherA>=.5?P.lodB:P.lodA,P.ditherA=0,P.lodB=-1,P.ditherB=0),se=P.lodA):j.lod1FromM!==void 0&&(P=rg(te,j.lod1FromM*v,ig),se=P.lodA);let ce=re;if(M)te>y&&(ce*=1-(te-y)/(ne-y));else{let e=ne*.85;te>e&&(ce*=1-(te-e)/(ne-e))}if(l&&j.variation===!0&&te<90&&l.count<l.capacity){let t=(te>Zh?1-(te-Zh)/(90-Zh):1)*re,n=Math.hypot(T[e+5],T[e+6]),r=Wh(j.radiusM,h,E[O+1],E[O+2],this.mound,j.skirt,k,n),a=i*4,s=this.grounds[a+3],c=s>0?4*Math.sqrt(Vh/s):1/0,u=Math.min(r.radiusM,c),d=(u<.6*j.radiusM*h?0:u)*t;this.scale.set(d,r.topM/Fh*t,d),this.groundEuler.set(-Math.atan(this.grounds[a+1]),0,Math.atan(this.grounds[a])),this.quaternion.setFromEuler(this.groundEuler),this.position.y=this.grounds[a+2],this.matrix.compose(this.position,this.quaternion,this.scale),this.position.y=o,this.matrix.toArray(l.array,l.count*16),l.count++,this.quaternion.setFromEuler(this.euler)}u&&re===1&&j.driftFootM!==void 0&&te<90&&u.count<u.capacity&&(x(a,o,s,j.driftFootM*h,this.matrix),this.matrix.toArray(u.array,u.count*16),u.count++);for(let e=0;e<2&&(e!==1||P&&P.lodB!==-1&&P.ditherB!==0);e++){let t=e===0?se:P.lodB,n=e===0?P?.ditherA??0:P.ditherB,i,a=ce;if(t===2){let e=this.lowGroup[A];i=e>=0?r.low[e]:void 0,a*=j.heightM}else i=r.lod[t][A];if(!i||i.count>=i.capacity)continue;this.scale.set(h*a,k*a,h*a),this.matrix.compose(this.position,this.quaternion,this.scale),this.matrix.toArray(i.array,i.count*16);let o=i.variant;if(o){let e=i.count*3;o[e]=E[O+1],o[e+1]=E[O+2],o[e+2]=t===2?k*a:oe*a}i.dither&&(i.dither[i.count]=n),i.count++}}}if(this.youngCells=D,this.nearRangeM>0){let e=r.lod[0];for(let t=0;t<e.length;t++){let n=this.kinds[t];this.partitionNear(e[t],n.radiusM*1.6+n.heightM*.5+Jh)}l&&this.partitionNear(l,8),u&&this.partitionNear(u,4)}return!0}partitionNear(e,t){let n=e.array,r=e.variant,i=e.dither,a=this.direction,o=this.lastPosition,s=this.nearRangeM+t,c=0,l=e.count-1,u=e=>(n[e*16+12]-o.x)*a.x+(n[e*16+13]-o.y)*a.y+(n[e*16+14]-o.z)*a.z<s;for(;c<=l;)if(u(c))c++;else{for(;l>c&&!u(l);)l--;if(l<=c)break;for(let e=0;e<16;e++){let t=n[c*16+e];n[c*16+e]=n[l*16+e],n[l*16+e]=t}if(r)for(let e=0;e<3;e++){let t=r[c*3+e];r[c*3+e]=r[l*3+e],r[l*3+e]=t}if(i){let e=i[c];i[c]=i[l],i[l]=e}c++,l--}e.near=c}};function ng(e,t,n,r){let i=Math.max(n-t,0),a=Math.min(5,i/4),o=Math.min(10,i/4);if(r.lodB=-1,r.ditherA=0,r.ditherB=0,e<t-a)r.lodA=0;else if(e<t+a){let n=(e-(t-a))/(2*a);r.lodA=0,r.ditherA=n,r.lodB=1,r.ditherB=-n}else if(e<n-o)r.lodA=1;else if(e<n+o){let t=(e-(n-o))/(2*o);r.lodA=1,r.ditherA=t,r.lodB=2,r.ditherB=-t}else r.lodA=2;return r}function rg(e,t,n){let r=Math.min(Math.max(t*.15,1.5),20);if(n.lodB=-1,n.ditherA=0,n.ditherB=0,e<t-r)n.lodA=0;else if(e<t+r){let i=(e-(t-r))/(2*r);n.lodA=0,n.ditherA=i,n.lodB=1,n.ditherB=-i}else n.lodA=1;return n}var ig={lodA:0,ditherA:0,lodB:-1,ditherB:0};function ag(e,t){let n=Math.sin(e*39.3468+t*11.135)*24634.6345;return n-Math.floor(n)}function og(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}var sg=new B(`#0a1a15`),cg=new B(`#f6f9ff`),lg=new B(`#c3d1ea`),ug=new B(`#10232a`);function dg(e,t,n,r,i,a){let o=[],s=[],c=[],l=[];for(let l=0;l<=t;l++){let u=l/t*Math.PI*2,d=Math.cos(n*u+r),f=Math.cos(u),p=Math.sin(u);for(let t of e){let e=t.r*(1+i*t.lobe*d),n=t.y-a*t.lobe*(1-d)*.5;o.push(f*e,n,p*e),s.push(t.color.r,t.color.g,t.color.b),c.push(t.shelf??0)}}let u=e.length;for(let e=0;e<t;e++)for(let t=0;t<u-1;t++){let n=e*u+t,r=(e+1)*u+t;l.push(n,n+1,r,r,n+1,r+1)}let d=new V;return d.setAttribute(`position`,new L(o,3)),d.setAttribute(`color`,new L(s,3)),e.some(e=>e.shelf!==void 0)&&d.setAttribute(`shelf`,new L(c,1)),d.setIndex(l),d.computeVertexNormals(),d}function fg(e,t,n=t){let r=e.getAttribute(`position`);e.computeBoundingBox();let i=e.boundingBox,a=Math.max(i.max.y-i.min.y,1e-6),o=new Float32Array(r.count*3),s=new B;for(let e=0;e<r.count;e++)s.copy(n).lerp(t,(r.getY(e)-i.min.y)/a),o.set([s.r,s.g,s.b],e*3);return e.setAttribute(`color`,new L(o,3)),e}function pg(e){let t=e.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`color`&&e!==`shelf`&&t.deleteAttribute(e);return t!==e&&e.dispose(),t}),n=Wt(t,!1);for(let e of t)e.dispose();if(!n)throw Error(`styleMeshes: delarna kunde inte slås ihop`);return n}function mg(){let e=[],t=.92/4.4;for(let n=0;n<4;n++){let r=n/3,i=.23*(.25+.75*(1-r)),a=.08+n*t,o=n===3?1:a+t*1.7,s=ug.clone().lerp(sg,.4*(1-r)),c=cg.clone().lerp(ug,.9+.06*(1-r));e.push(dg([{r:i,y:a,color:s,lobe:1,shelf:0},{r:0,y:o,color:c,lobe:0,shelf:1}],6,3,n*1.3,.1,.02))}return pg(e)}var hg=new B().setRGB(0,0,.45),gg=new B(`#8a5a36`),_g=new B(`#4d311f`),vg=new B(`#d9b07c`),yg=new B(`#e9e2d2`),bg=new B(`#6b2f22`),xg=new B(`#6f7178`),Sg={lengthM:6.4,widthM:5,wallM:2.5,pitchRad:.62,footprintM:4.6};function Cg(){let{lengthM:e,widthM:t,wallM:n,pitchRad:r}=Sg,i=[],a=.14,o=Math.round(n/(a*1.85)),s=n/o;for(let n=0;n<o;n++){let r=.12+n*s+a,c=gg.clone().lerp(_g,.55*(1-n/o)+n%2*.1),l=c.clone().lerp(_g,.45);for(let o of[-1,1]){let u=new z(a,a,e+.5,8,1,!0).rotateZ(Math.PI/2).translate(0,r+n%2*s*.5,t/2*o);i.push(fg(u,c,l));let d=new z(a,a,t+.5,8,1,!0).rotateX(Math.PI/2).translate(e/2*o,r+(n+1)%2*s*.5,0);i.push(fg(d,c,l))}}for(let n of[-1,1])for(let r of[-1,1])for(let c=0;c<o;c+=1){let o=.12+c*s+a+c%2*s*.5;i.push(fg(new At(a*.92,7).rotateY(n*Math.PI/2).translate(n*(e/2+.255),o,t/2*r),vg))}let c=n+.12+t/2*Math.tan(r);for(let r of[-1,1]){let a=new V,o=e/2*r,s=[o,n+.12,-t/2],l=[o,n+.12,t/2],u=[o,c,0];a.setAttribute(`position`,new L([...s,...l,...u,...l,...s,...u],3)),a.computeVertexNormals(),i.push(fg(a,_g,gg))}let l=[[-1.7,t/2,0],[1.7,t/2,0],[0,-t/2,Math.PI],[e/2,.9,Math.PI/2]];for(let[e,t,n]of l){let r=new Bt(1.05,1,.16,1,.04),o=new sn(.82,.78),s=new G(.05,.78,.02),c=new G(1.2,.08,.3),l=(r,i,o)=>r.translate(0,1.45+i,o).rotateY(n).translate(e+Math.sin(n)*a,0,t+Math.cos(n)*a);i.push(fg(l(r,0,.02),yg)),i.push(fg(l(o,0,.105),hg)),i.push(fg(l(s,0,.115),yg)),i.push(fg(l(c,-.56,.1),yg)),i.push(fg(l(new z(.07,.07,1.1,6).rotateZ(Math.PI/2),-.47,.12),cg,lg))}i.push(fg(new Bt(.95,1.95,.12,1,.04).translate(0,1.1,t/2+.12),bg)),i.push(fg(new G(1.15,.12,.16).translate(0,2.12,t/2+.12),yg)),i.push(fg(new Bt(1.4,.28,.7,1,.1).translate(0,.08,t/2+.55),xg)),i.push(fg(new G(e+.2,.3,t+.2).translate(0,.05,0),xg));let u=t/2/Math.cos(r)+.7,d=n+.12;for(let n of[-1,1]){let a=d+t/4*Math.tan(r)+.12,o=n*(t/4+.18),s=new G(e+1.1,.14,u).rotateX(n*r).translate(0,a-.12,o);i.push(fg(s,_g));let c=new Bt(e+1.3,.38,u+.18,3,.17).rotateX(n*r).translate(0,a+.12,o+n*.05);i.push(fg(c,cg,lg));let l=new z(.2,.2,e+1.2,10,1).rotateZ(Math.PI/2).scale(1,.85,1).translate(0,d-.12,n*(t/2+.72));i.push(fg(l,cg,lg))}i.push(fg(new z(.3,.3,e+1.25,10,1).rotateZ(Math.PI/2).scale(1,.7,1).translate(0,c+.3,0),cg)),i.push(fg(new Bt(.55,1.6,.55,1,.05).translate(1.6,c-.1,-.7),xg,xg.clone().multiplyScalar(.6))),i.push(fg(new mt(.42,10,5,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1).translate(1.6,c+.7,-.7),cg));for(let[n,r,a,o]of[[0,-t/2-.35,e*.55,.55],[-e/2-.35,0,.5,t*.5],[e/2+.35,-1.2,.5,t*.3]])i.push(fg(new mt(1,10,3,0,Math.PI*2,0,Math.PI/2).scale(a,.45,o).translate(n,0,r),cg,lg));return pg(i)}function wg(e,t={}){return Ge(new W({vertexColors:!0,roughness:.9,metalness:0}),e,t)}function Tg(e){let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${n()}|lowShelves`,e.onBeforeCompile=(e,n)=>{t(e,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float shelf;
varying float vShelf;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShelf = shelf;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShelf;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 needleCol = vec3(0.006, 0.018, 0.024);
        vec3 shadeCol = vec3(0.05, 0.085, 0.11);
        vec3 snowCol = vec3(0.80, 0.86, 0.97);
        float rim = smoothstep(0.26, 0.38, vShelf);
        float crown = smoothstep(0.50, 0.58, vShelf);
        vec3 shelfCol = mix(mix(needleCol, shadeCol, rim), snowCol, crown);
        diffuseColor.rgb = shelfCol;`)}}var Eg=new WeakSet;function Dg(e){if(Array.isArray(e)){for(let t of e)Dg(t);return}if(Eg.has(e))return;Eg.add(e);let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${n()}|lodDither`,e.onBeforeCompile=(e,n)=>{t(e,n),e.vertexShader.includes(`#include <begin_vertex>`)&&e.fragmentShader.includes(`#include <clipping_planes_fragment>`)&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        #ifdef USE_INSTANCING
        attribute float instanceDither;
        #endif
        varying float vLodDither;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vLodDither = instanceDither;
        #else
        vLodDither = 0.0;
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying float vLodDither;
        float lodBayer(vec2 p) {
          const float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
          ivec2 i = ivec2(mod(p, 4.0));
          return (m[i.x + i.y * 4] + 0.5) / 16.0;
        }`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        if (vLodDither != 0.0) {
          float lb = lodBayer(gl_FragCoord.xy);
          if (vLodDither > 0.0 ? lb < vLodDither : lb >= -vLodDither) discard;
        }`))}}function Og(e){return e.geometry.getAttribute(`instanceDither`)?.array}function kg(e,t,n,r){if(e.instanceMatrix=new Mt(new Float32Array(t*16),16),e.instanceMatrix.setUsage(St),n&&(e.instanceColor=new Mt(new Float32Array(t*3),3),e.instanceColor.setUsage(St)),r){let n=new Mt(new Float32Array(t),1);n.setUsage(St),e.geometry.setAttribute(`instanceDither`,n)}}function Ag(e){e.userData.capacityCap=e.instanceMatrix.count>=e.userData.instanceCap}function jg(e){return{array:e.instanceMatrix.array,capacity:e.instanceMatrix.count,count:0,variant:e.instanceColor?.array,dither:Og(e)}}function Mg(e,t){let{mesh:n,target:r}=e,i=r.dither!==void 0;if(i&&!e.ownsGeometry)throw Error(`Hinken ${n.name} har korstoning i en delad geometri`);n.dispose(),i&&n.geometry.dispose(),kg(n,t,n.instanceColor!==null,i),Ag(n);let a=jg(n);r.array=a.array,r.capacity=a.capacity,r.variant=a.variant,r.dither=a.dither,r.count=0,n.count=0}var Ng=class{group=new dt;instancer;buckets;meshes=[];lowMeshes=[];owned=[];growable=[];constructor(e,t,n,r,i=`#ffffff`){this.group.name=`vegetation`;let a=e.map(e=>e.type===`tree`?e.assetId.includes(`birch`)?2:+!!e.assetId.startsWith(`pine`):-1);this.instancer=new tg(e,a,n.lod),n.effects.nearAo&&this.instancer.setNearRange(n.effects.nearAoRangeM);let o=n.shadowMapSize>0,s=(e,t,n,r,i=!1,a=!1)=>{let s=new R(e,t,0);return kg(s,Tf(n),i,a),a&&Dg(t),s.count=0,s.userData.instanceCap=n,Ag(s),s.frustumCulled=!1,s.castShadow=r&&o,s.receiveShadow=o,this.group.add(s),s},c=[[],[]];for(let r=0;r<2;r++){let i=[];e.forEach((e,a)=>{let o=t[a],l=r===0?o.lod0:o.lod1,u=e.type===`tree`?r===0?n.capacity.lod0:n.capacity.lod1:e.type===`structure`?r===0||e.lod1FromM!==void 0?n.capacity.lod1:0:r===0||e.lod1FromM!==void 0?n.capacity.rock:0;if(!l||u===0){c[r].push({array:new Float32Array,capacity:0,count:0});return}let d=e.type===`tree`||e.lod1FromM!==void 0,f=d?l.geometry.clone():l.geometry;d&&this.owned.push(f);let p=s(f,l.material,u,!1,e.variation===!0,d);p.name=`${e.assetId}${r===1?`-lod1`:``}`,i.push(p);let m=jg(p);c[r].push(m),this.growable.push({mesh:p,target:m,kinds:[a],ownsGeometry:d})}),this.meshes.push(i)}let u=e.some(e=>e.variation===!0),d=[];for(let[e,t]of[mg(),Nh(),Ph()].entries()){let i=Ge(new W({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),r,{instanceVariation:!0});t.hasAttribute(`shelf`)&&Tg(i),this.owned.push(t,i);let o=s(t,i,n.capacity.low,!1,u,!0);o.receiveShadow=!1,o.name=`tree-low`,this.lowMeshes.push(o);let c=jg(o);d.push(c);let l=a.flatMap((t,n)=>t===e?[n]:[]);this.growable.push({mesh:o,target:c,kinds:l,ownsGeometry:!0})}let f=[],p=[];e.forEach((e,r)=>{let i=t[r],a=e.type===`tree`?i.lod1:i.lod0,c=e.type===`tree`||(e.castShadow??!0),l=o&&c&&a?n.capacity.shadow:0;if(!a||l===0){f.push({array:new Float32Array,capacity:0,count:0});return}let u=a.shadow??a,d=s(u.geometry,u.material,l,!0);d.receiveShadow=!1,d.layers.set(5),d.name=`${e.assetId}-shadow`,p.push(d);let m=jg(d);f.push(m),this.growable.push({mesh:d,target:m,kinds:[r],ownsGeometry:!1})});let m,h=[];if(u){let t=Kh(),a=Ge(new W({color:i,roughness:.9,metalness:0}),r,{snowVariation:!0,nearGlitter:!0});this.owned.push(t,a);let o=n.capacity.lod0,c=s(t,a,o,!1);c.name=`snow-mound`,h.push(c),m=jg(c);let l=e.flatMap((e,t)=>e.type===`tree`&&e.variation===!0?[t]:[]);this.growable.push({mesh:c,target:m,kinds:l,ownsGeometry:!0})}let g;if(e.some(e=>e.driftFootM!==void 0)){let t=l(),a=Ge(new W({color:i,vertexColors:!0,roughness:.9,metalness:0}),r,{snowVariation:!0,nearGlitter:!0});this.owned.push(t,a);let o=n.capacity.lod0,c=s(t,a,o,!1);c.name=`snow-drift-structure`,h.push(c),g=jg(c);let u=e.flatMap((e,t)=>e.driftFootM===void 0?[]:[t]);this.growable.push({mesh:c,target:g,kinds:u,ownsGeometry:!0})}this.buckets={lod:c,low:d,shadow:f,mound:m,objectDrift:g},this.allMeshes=[...this.meshes.flat(),...this.lowMeshes,...p,...h],this.allTargets=[...c[0],...c[1]].filter(e=>e.capacity>0).concat(d,f.filter(e=>e.capacity>0),m?[m]:[],g?[g]:[])}allMeshes;allTargets;setCells(e){this.instancer.setCells(e);let t=this.instancer.kindTotals;for(let e of this.growable){let n=e.mesh.userData.instanceCap,r=Ef(e.target.capacity,Df(e,t),n);r>e.target.capacity&&Mg(e,r)}}capacities(){let e={};for(let t of this.allMeshes)e[t.name]=(e[t.name]??0)+t.instanceMatrix.count;return e}setGrowing(e){this.instancer.setGrowing(e)}setTime(e){this.instancer.setTime(e)}get instanceCount(){return this.instancer.instanceCount}update(e,t,n){if(this.instancer.update(e,t,n,this.buckets))for(let e=0;e<this.allMeshes.length;e++){let t=this.allMeshes[e],n=this.allTargets[e];if(t.count=n.count,n.near!==void 0&&(t.userData.aoCount=n.near),n.count>0){t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,n.count*16),t.instanceMatrix.needsUpdate=!0;let e=t.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,n.count*3),e.needsUpdate=!0);let r=t.geometry.getAttribute(`instanceDither`);r&&n.dither&&(r.clearUpdateRanges(),r.addUpdateRange(0,n.count),r.needsUpdate=!0)}}}counts(){let e={};for(let t of this.allMeshes)e[t.name]=(e[t.name]??0)+t.count;return e}dispose(){for(let e of this.allMeshes)e.dispose();for(let e of this.owned)e.dispose();this.group.clear()}},Pg=.2,Fg=60,Ig=40,Lg=1.6;function Rg(e){return e!==void 0&&e<=Ig?Lg:1}var zg=.08,Bg=40,Vg=90,Hg=260,Ug=new H().makeScale(-1,1,1),Wg=class{group=new dt;kinds=[];owned=[];last=new I(1/0,0,0);shared=new Map;used=new Map;capacity=new Map;constructor(e,t,n,r,i,a=null){this.group.name=`set-pieces`;let o=new H,s=new I,c=new Jt,l=new I,u=new wt,d=new Map;for(let e of t){let t=d.get(e.assetId);t?t.push(e):d.set(e.assetId,[e])}this.capacity=Xg(e,d,n);for(let t of e){let e=n.get(t.assetId);if(!e)continue;let r=![e,t.lod&&n.get(t.lod.assetId),t.lod2&&n.get(t.lod2.assetId)].some(e=>e?.geometry.hasAttribute(`tangent`));for(let i of[!1,!0]){let a=(d.get(t.assetId)??[]).filter(e=>(e.mirror===!0&&r)===i);if(a.length===0)continue;let f=i?`-mirror`:``,p=this.instanced(e,a.length,`${t.assetId}${f}`,t.castShadow,i),m=new Float32Array(a.length*16),h=new Float32Array(a.length*3),g=t.lodByScale?new Float32Array(a.length):null;a.forEach((e,t)=>{s.set(e.x,e.y,e.z),c.setFromEuler(u.set(0,e.rotationY,e.pitch??0)),l.setScalar(e.scale),o.compose(s,c,l),i&&o.premultiply(Ug).multiply(Ug),o.toArray(m,t*16),h[t*3]=e.x,h[t*3+1]=e.y,h[t*3+2]=e.z,g&&(g[t]=e.scale*e.scale)});let _=t.lod?n.get(t.lod.assetId):void 0,v=t.lod&&_?this.instanced(_,a.length,`${t.lod.assetId}${f}`,t.castShadow&&!t.lodNoShadow,i):null,y=t.lod2?n.get(t.lod2.assetId):void 0,b=t.lod2&&y?this.instanced(y,a.length,`${t.lod2.assetId}${f}`,t.castShadow,i):null;this.kinds.push({mesh:p.mesh,lod:v?.mesh??null,lod2:b?.mesh??null,shadows:[p.shadow,v?.shadow??null,b?.shadow??null],lodFrom2:t.lod?(t.lod.fromM*Rg(t.lod.fromM))**2:1/0,lod2From2:t.lod2?(t.lod2.fromM*Rg(t.lod?.fromM))**2:1/0,maxDistance2:t.maxDistanceM**2,maxDistance:t.maxDistanceM,dither:[Jg(p.mesh),Jg(v?.mesh),Jg(b?.mesh)],matrices:m,positions:h,lodScale2:g})}}if(a&&a.items.length>0&&this.addNearSnow(a.items,a.color,r),this.addContactShadows(e,t),i){let e=Ge(new W({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:.75,metalness:0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r),t=new U(i,e);t.name=`snowmobile-tracks`,t.receiveShadow=!0,t.matrixAutoUpdate=!1,this.group.add(t),this.owned.push(i,e)}}addNearSnow(e,t,n){let r=fh(),i=Ge(new W({color:t,roughness:.9,metalness:0}),n,{snowVariation:!0,nearGlitter:!0});this.owned.push(r,i);let a=new H;for(let t of[!1,!0]){let n=e.filter(e=>e.bank===t);if(n.length===0)continue;let o=new R(r,i,n.length);o.name=t?`set-piece-near-snowbank`:`snow-drift-near`,o.instanceMatrix.setUsage(St),o.castShadow=!1,o.receiveShadow=!0,o.count=0,this.group.add(o),this.owned.push(o);let s=new Float32Array(n.length*16),c=new Float32Array(n.length*3);n.forEach((e,t)=>{bh(e,a).toArray(s,t*16),c[t*3]=e.x,c[t*3+1]=e.y,c[t*3+2]=e.z}),this.kinds.push({mesh:o,lod:null,lod2:null,shadows:[null,null,null],lodFrom2:1/0,lod2From2:1/0,maxDistance2:(t?Hg:Vg)**2,maxDistance:t?Hg:Vg,dither:[null,null,null],matrices:s,positions:c,lodScale2:null})}}addContactShadows(e,t){let n=new Map(e.map(e=>[e.assetId,e])),r=[],i=[];for(let e of t){let t=n.get(e.assetId);if(!t)continue;let a=Th(e.assetId,t.radiusM,e.scale);a<=0||(i.push(e),r.push(a))}if(i.length===0)return;let a=Oh(),o=Dh(),s=kh(o);this.owned.push(a,o,s);let c=new R(a,s,i.length);c.name=`contact-shadow`,c.userData.aoFar=!0,c.instanceMatrix.setUsage(St),c.castShadow=!1,c.receiveShadow=!1,c.renderOrder=1,c.count=0,this.group.add(c),this.owned.push(c);let l=new H,u=new Float32Array(i.length*16),d=new Float32Array(i.length*3);i.forEach((e,t)=>{Ah(e.x,e.y,e.z,r[t],l).toArray(u,t*16),d[t*3]=e.x,d[t*3+1]=e.y,d[t*3+2]=e.z}),this.kinds.push({mesh:c,lod:null,lod2:null,shadows:[null,null,null],lodFrom2:1/0,lod2From2:1/0,maxDistance2:2025,maxDistance:45,dither:[null,null,null],matrices:u,positions:d,lodScale2:null})}instanced(e,t,n,r,i=!1){let a=Yg(n,r),o=this.shared.get(a);if(o)return o;t=Math.max(t,this.capacity.get(a)??0);let s=e.geometry.clone(),c=new Mt(new Float32Array(t),1);c.setUsage(St),s.setAttribute(`instanceDither`,c),this.owned.push(s),Dg(e.material);let l=new R(s,e.material,t);if(l.name=`set-piece-${n}`,i&&Gg(l),l.instanceMatrix.setUsage(St),l.castShadow=r&&!e.shadow,l.receiveShadow=!0,l.count=0,this.group.add(l),this.owned.push(l),!r||!e.shadow){let e={mesh:l,shadow:null};return this.shared.set(a,e),e}let u=new R(e.shadow.geometry,e.shadow.material,t);u.name=`set-piece-${n}-shadow`,i&&Gg(u),u.instanceMatrix=l.instanceMatrix,u.castShadow=!0,u.receiveShadow=!1,u.layers.set(5),u.count=0,this.group.add(u),this.owned.push(u);let d={mesh:l,shadow:u};return this.shared.set(a,d),d}update(e){let t=e.position;if(t.distanceToSquared(this.last)<9)return;this.last.copy(t),this.used.clear();for(let e of this.kinds){let{mesh:n,lod:r,lod2:i,positions:a,matrices:o,lodScale2:s,dither:c}=e,l=[n.instanceMatrix.array,r?r.instanceMatrix.array:null,i?i.instanceMatrix.array:null],u=[this.used.get(n)??0,r?this.used.get(r)??0:0,i?this.used.get(i)??0:0],d=r?Math.sqrt(e.lodFrom2):1/0,f=i?Math.sqrt(e.lod2From2):1/0,p=Math.min(e.maxDistance*zg,Bg);for(let n=0;n<a.length/3;n++){let r=a[n*3]-t.x,i=a[n*3+1]-t.y,m=a[n*3+2]-t.z,h=r*r+m*m+i*i*.25;if(h>e.maxDistance2)continue;let g=Math.sqrt(h),_=qg(s?Math.sqrt(h/s[n]):g,d,f,Kg),v=g>e.maxDistance-p?(g-(e.maxDistance-p))/p:0;for(let e=0;e<2;e++){let t=e===0?_.lodA:_.lodB;if(t===-1)break;let r=e===0?_.ditherA:_.ditherB;if(v>0&&e===0&&_.lodB<0&&(r=v),e===1&&r===0)break;let i=l[t];if(!i){e===0&&(l[0].set(o.subarray(n*16,n*16+16),u[0]*16),u[0]++);continue}i.set(o.subarray(n*16,n*16+16),u[t]*16);let a=c[t];a&&(a[u[t]]=r),u[t]++}}this.used.set(n,u[0]),r&&this.used.set(r,u[1]),i&&this.used.set(i,u[2])}let n=new Set;for(let e of this.kinds){let t=[e.mesh,e.lod,e.lod2];for(let r=0;r<3;r++){let i=t[r];if(!i)continue;let a=this.used.get(i)??0;for(let t of[i,e.shadows[r]])if(t&&!n.has(t)&&(n.add(t),t.count=a,t.visible=a>0,a>0)){t.instanceMatrix.needsUpdate=!0;let e=t.geometry.getAttribute(`instanceDither`);e&&(e.needsUpdate=!0),t.computeBoundingSphere()}}}}counts(){let e={};for(let t of this.kinds)e[t.mesh.name]=t.mesh.count,t.lod&&(e[t.lod.name]=t.lod.count),t.lod2&&(e[t.lod2.name]=t.lod2.count);return e}dispose(){for(let e of this.owned)e.dispose();this.group.clear()}};function Gg(e){e.matrixAutoUpdate=!1,e.matrix.copy(Ug),e.matrixWorldNeedsUpdate=!0}var Kg={lodA:0,ditherA:0,lodB:-1,ditherB:0};function qg(e,t,n,r){let i=Number.isFinite(t),a=Number.isFinite(n);if(r.lodB=-1,r.ditherA=0,r.ditherB=0,r.lodA=0,!i&&!a)return r;let o=i?t:n,s=i?1:2,c=i&&a?Math.max(n-t,0):1/0,l=Math.min(o*Pg,Fg,c/4);if(e<o-l)return r;if(e<o+l){let t=(e-(o-l))/(2*l);return r.ditherA=t,r.lodB=s,r.ditherB=-t,r}if(!(i&&a))return r.lodA=s,r;let u=Math.min(n*Pg,Fg,c/4);if(e<n-u)return r.lodA=1,r;if(e<n+u){let t=(e-(n-u))/(2*u);return r.lodA=1,r.ditherA=t,r.lodB=2,r.ditherB=-t,r}return r.lodA=2,r}function Jg(e){return e?.geometry.getAttribute(`instanceDither`)?.array??null}function Yg(e,t){return`${e}|${+!!t}`}function Xg(e,t,n){let r=new Map,i=(e,t,n)=>{let i=Yg(e,t);r.set(i,(r.get(i)??0)+n)};for(let r of e){let e=n.get(r.assetId);if(!e)continue;let a=[e,r.lod&&n.get(r.lod.assetId),r.lod2&&n.get(r.lod2.assetId)],o=!a.some(e=>e?.geometry.hasAttribute(`tangent`));for(let e of[!1,!0]){let n=(t.get(r.assetId)??[]).filter(t=>(t.mirror===!0&&o)===e).length;if(n===0)continue;let s=e?`-mirror`:``;i(`${r.assetId}${s}`,r.castShadow,n),r.lod&&a[1]&&i(`${r.lod.assetId}${s}`,r.castShadow&&!r.lodNoShadow,n),r.lod2&&a[2]&&i(`${r.lod2.assetId}${s}`,r.castShadow,n)}}return r}var Zg={stolpe:`stadion-portal-stolpe`,sektion:`stadion-portal-sektion`,sektionB:`stadion-portal-sektion-b`,sektionC:`stadion-portal-sektion-c`,sektionV:`stadion-portal-sektion-v`,sektionH:`stadion-portal-sektion-h`},Qg=70,$g=1500;function e_(){return Object.values(Zg).map(e=>({assetId:e,radiusM:0,heightM:6.4,maxDistanceM:$g,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:{assetId:`${e}-lod1`,fromM:Qg}}))}function t_(e){let t=[];for(let n of e){if(n.kind!==`start-arch`)continue;let e=Math.cos(n.yaw),r=-Math.sin(n.yaw),i=n.spanM/2;for(let a of[-1,1])t.push({assetId:Zg.stolpe,x:n.x+e*i*a,y:n.y,z:n.z+r*i*a,rotationY:a<0?n.yaw:n.yaw+Math.PI,scale:1,radiusM:0});let a=Math.round(n.spanM/1)+1;for(let o=0;o<a;o++){let s=-i+o*1;t.push({assetId:o===0?Zg.sektionV:o===a-1?Zg.sektionH:o%3==1?Zg.sektionB:o%3==2?Zg.sektionC:Zg.sektion,x:n.x+e*s,y:n.y,z:n.z+r*s,rotationY:n.yaw,scale:1,radiusM:0})}}return t}var n_=2,r_=.1,i_=.25,a_=1.5,o_=[{t:-1,c:.85,a:0},{t:-.6,c:.82,a:.8},{t:-.45,c:.5,a:.9},{t:-.3,c:.8,a:.85},{t:0,c:.74,a:.85},{t:.3,c:.8,a:.85},{t:.45,c:.5,a:.9},{t:.6,c:.82,a:.8},{t:1,c:.85,a:0}],s_=[{t:-1,c:.9,a:0},{t:-.75,c:.97,a:.9,h:.05},{t:-.5,c:.42,a:.95},{t:-.3,c:.66,a:.9},{t:0,c:.6,a:.9},{t:.3,c:.66,a:.9},{t:.5,c:.42,a:.95},{t:.75,c:.97,a:.9,h:.05},{t:1,c:.9,a:0}],c_=[{t:-1,c:.9,a:0},{t:-.9,c:.9,a:1,h:.12},{t:-.8,c:.82,a:1,h:.2},{t:-.7,c:.6,a:1,h:.03},{t:-.62,c:.1,a:1},{t:0,c:.08,a:1},{t:.62,c:.1,a:1},{t:.7,c:.6,a:1,h:.03},{t:.8,c:.82,a:1,h:.2},{t:.9,c:.9,a:1,h:.12},{t:1,c:.9,a:0}];function l_(e,t){let n=e.map(e=>[e[0],e[1]]);for(let e=0;e<t;e++){let e=[n[0]];for(let t=0;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1];e.push([.75*r+.25*a,.75*i+.25*o]),e.push([.25*r+.75*a,.25*i+.75*o])}e.push(n[n.length-1]),n=e}return n}function u_(e){let t=l_(e,3),n=[t[0]],r=0;for(let e=0;e<t.length-1;e++){let[i,a]=t[e],[o,s]=t[e+1],c=Math.hypot(o-i,s-a),l=n_-r;for(;l<=c;){let e=l/c;n.push([i+(o-i)*e,a+(s-a)*e]),l+=n_}r=c-(l-n_)}let i=t[t.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>n_*.3&&n.push([i[0],i[1]]),n}function d_(e,t,n=!1){let r=e.map(e=>({pts:u_(e.points),half:e.widthM/2*(n&&e.style!==`skating`?a_:1),profile:e.style===`skating`?c_:n?s_:o_,lift:n&&e.style!==`skating`?i_:r_})),i=r.reduce((e,t)=>e+t.pts.length*t.profile.length,0);if(i===0)return null;let a=new Float32Array(i*3),o=new Float32Array(i*4),s=new Float32Array(i*3),c=[],l=0;for(let{pts:e,half:n,profile:i,lift:u}of r){let r=l;for(let r=0;r<e.length;r++){let[c,d]=e[r],[f,p]=e[Math.max(r-1,0)],[m,h]=e[Math.min(r+1,e.length-1)],g=Math.hypot(m-f,h-p)||1,_=-(h-p)/g,v=(m-f)/g;for(let e of i){let r=c+_*e.t*n,i=d+v*e.t*n;a[l*3]=r,a[l*3+1]=t(r,i)+u+(e.h??0),a[l*3+2]=i,s[l*3+1]=1,o[l*4]=e.c*.94,o[l*4+1]=e.c*.97,o[l*4+2]=e.c,o[l*4+3]=e.a,l++}}let d=i.length;for(let t=0;t<e.length-1;t++)for(let e=0;e<d-1;e++){let n=r+t*d+e,i=n+d;c.push(n,n+1,i,n+1,i+1,i)}}let u=new V;return u.setAttribute(`position`,new K(a,3)),u.setAttribute(`normal`,new K(s,3)),u.setAttribute(`color`,new K(o,4)),u.setIndex(c),u.computeBoundingSphere(),u}var f_=new Set(fr.filter(e=>e.aiDraft).map(e=>e.id));function p_(e){return f_.has(e)}function m_(e,t){if(!t||!e.lod||!p_(e.assetId))return{kind:e,model:e.assetId};let{lod:n,lod2:r,...i}=e;return{kind:r?{...i,lod:r}:i,model:n.assetId}}var h_=new WeakMap;function g_(e,t){let n=h_.get(e);if(!n){let t=new Set;n=t,h_.set(e,t);let r=e.onBeforeRender;e.onBeforeRender=function(e,n,i,a,o,s){r.call(this,e,n,i,a,o,s);for(let e of t)e(i)}}n.add(t);let r=n;return()=>{r.delete(t)}}var __=512;function v_(e){let t=(t,n,r,i)=>({...e(t),x:n,z:r,scale:i});return[[t(`spruce-snow-a`,0,0,1)],[t(`spruce-snow-d`,0,0,.85)],[t(`spruce-snow-a`,0,0,1),t(`spruce-snow-b`,-3.6,-1.5,1.1),t(`spruce-snow-c`,3.3,1.2,1.3)],[t(`pine-a`,-4.2,-2,1),t(`spruce-snow-d`,0,-.5,.8),t(`spruce-snow-a`,4.4,-1,.85),t(`spruce-snow-b`,-1.6,2.4,1),t(`spruce-snow-c`,2.4,2.8,1.2)]]}function y_(){let e=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      diffuseColor.rgb *= mix(1.0, 0.38, smoothstep(0.12, 0.6, dot(diffuseColor.rgb, vec3(0.333))));`)},t=new Zt({vertexColors:!0});t.onBeforeCompile=e;let n=new Map;return{base:t,materialFor(r){let i=Array.isArray(r.material)?r.material[0]:r.material;if(!i?.map)return t;let a=i.aoMap??i.map,o=n.get(a);return o||(o=new Zt({vertexColors:!0,map:i.map,aoMap:i.aoMap}),o.onBeforeCompile=e,n.set(a,o)),o},dispose(){t.dispose();for(let e of n.values())e.dispose();n.clear()}}}function b_(e,t){let n=new jt,r=y_(),i=new on,a=new Set([i]);for(let e of t)for(let t of e){let e=r.materialFor(t);a.add(e),n.add(new U(t.geometry,e),new U(t.geometry,i))}return{linked:$c(e,n,new Gt(-1,1,1,-1,.1,200),n),materials:[...a],dispose(){n.clear(),r.dispose(),i.dispose()}}}function x_(e,t){let n=__*2,r={generateMipmaps:!0,minFilter:lt,depthBuffer:!0,samples:4},i=new vt(n,n,r),a=new vt(n,n,r),o=new jt,s=y_(),c=new on,l=new Gt(-1,1,1,-1,.1,200);l.position.set(0,0,100),l.lookAt(0,0,0);let u=new Pt,d=new Pt,f=[],p=e.getRenderTarget(),m=e.getClearColor(new B),h=e.getClearAlpha(),g=e.autoClear,_=e.getScissorTest();e.autoClear=!1,t.forEach((t,n)=>{let r=1/0,p=-1/0,m=0;for(let e of t){e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;r=Math.min(r,e.x+t.min.x*e.scale,e.x+t.min.z*e.scale),p=Math.max(p,e.x+t.max.x*e.scale,e.x+t.max.z*e.scale),m=Math.max(m,t.max.y*e.scale)}let h=Math.max(p-r,m+.3)*1.04,g=.3,_=(r+p)/2;u.setComponent(n,h),d.setComponent(n,g/h),l.left=_-h/2,l.right=_+h/2,l.bottom=-.3,l.top=h-g,l.updateProjectionMatrix();for(let e of f)o.remove(e);f.length=0;for(let e of t){let t=new U(e.geometry,s.base);t.position.set(e.x,0,e.z),t.scale.setScalar(e.scale),o.add(t),f.push(t)}let v=n%2*__,y=Math.floor(n/2)*__;for(let[n,r,u]of[[i,!0,new B(.08,.12,.09)],[a,!1,new B(.5,.5,1)]])f.forEach((e,n)=>{e.material=r?s.materialFor(t[n]):c}),n.viewport.set(v,y,__,__),n.scissor.set(v,y,__,__),n.scissorTest=!0,e.setRenderTarget(n),e.setClearColor(u,0),e.clear(!0,!0,!1),e.render(o,l)});for(let e of[i,a])e.viewport.set(0,0,n,n),e.scissor.set(0,0,n,n),e.scissorTest=!1;return e.setRenderTarget(p),e.setClearColor(m,h),e.autoClear=g,e.setScissorTest(_),s.dispose(),c.dispose(),{albedo:i,normal:a,tileSize:u,tileBase:d,dispose(){i.dispose(),a.dispose()}}}function S_(e,t,n){let r=Ge(new W({map:e.albedo.texture,roughness:.95,metalness:0,alphaTest:.4,alphaToCoverage:!0}),t),i=r.onBeforeCompile,a={uImpNormal:{value:e.normal.texture},uImpTileSize:{value:e.tileSize},uImpTileBase:{value:e.tileBase},uImpFade:{value:[n.fadeNearM,n.fadeFarM]}};return r.customProgramCacheKey=()=>`world-impostor`,r.onBeforeCompile=(e,t)=>{i.call(r,e,t),Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 iData;
        attribute float iTile;
        attribute vec2 iVariant;
        varying vec2 vImpVariant;
        uniform vec4 uImpTileSize;
        uniform vec4 uImpTileBase;
        uniform vec2 uImpFade;
        varying vec2 vImpUv;
        varying vec3 vImpRight;
        varying vec3 vImpFwd;
        varying float vImpLocalY;
        varying float vImpTint;
        varying float vImpFlip;
        float impPick(vec4 v, float t) {
          return t < 0.5 ? v.x : t < 1.5 ? v.y : t < 2.5 ? v.z : v.w;
        }`).replace(`#include <beginnormal_vertex>`,`vec3 impCenter = (modelMatrix * vec4(iData.xyz, 1.0)).xyz;
        vec2 impToCam = cameraPosition.xz - impCenter.xz;
        float impDist = length(impToCam);
        vec2 impF = impToCam / max(impDist, 1e-3);
        vImpRight = vec3(impF.y, 0.0, -impF.x);
        vImpFwd = vec3(impF.x, 0.0, impF.y);
        vec3 objectNormal = vImpFwd;
        #ifdef USE_TANGENT
          vec3 objectTangent = vImpRight;
        #endif`).replace(`#include <begin_vertex>`,`vImpFlip = iData.w < 0.0 ? -1.0 : 1.0;
        float impSize = impPick(uImpTileSize, iTile) * abs(iData.w)
          * smoothstep(uImpFade.x, uImpFade.y, impDist);
        float impBase = impPick(uImpTileBase, iTile);
        // Spegling: hörnen byter sida men behåller sina texturkoordinater.
        vec3 transformed = iData.xyz + vImpRight * (position.x * vImpFlip * impSize)
          + vec3(0.0, (position.y - impBase) * impSize, 0.0);
        vImpLocalY = position.y;
        vImpVariant = iVariant;
        vImpTint = 0.86 + 0.22 * fract(sin(dot(iData.xz, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 impTile = vec2(mod(iTile, 2.0), floor(iTile / 2.0)) * 0.5;
        vImpUv = impTile + vec2(position.x + 0.5, position.y) * 0.5;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uImpNormal;
        varying vec2 vImpUv;
        varying vec3 vImpRight;
        varying vec3 vImpFwd;
        varying float vImpLocalY;
        varying float vImpTint;
        varying float vImpFlip;
        varying vec2 vImpVariant;
        ${k}`).replace(`#include <map_fragment>`,`vec4 impColor = texture2D(map, vImpUv);
        diffuseColor *= impColor;
        // Mörkare nedtill (skugga inne i och under kronorna) och olika ton per träd.
        diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 0.55, vImpLocalY)) * vImpTint;
        {
          // Variationen per träd, tolkad som i närskogen (\`TREE_VARIANT_CONSTANTS_GLSL\`): tonen tar bort snö på
          // kronans nedre halva (i genomsnitt halva \`TREE_TONE_SNOW_LOSS\`) och mörkar barren och snön. Snön 0,5 och
          // tonen 0 (standardstilen) lämnar skivan orörd.
          vec3 c = diffuseColor.rgb;
          float snowy = smoothstep(0.08, 0.3, min(c.r, min(c.g, c.b)));
          float tone = vImpVariant.y;
          float s = vImpVariant.x - 0.5 * TREE_TONE_SNOW_LOSS * tone;
          float sf = s < 0.5 ? mix(0.65, 1.0, s * 2.0) : mix(1.0, 1.4, s * 2.0 - 1.0);
          diffuseColor.rgb *= mix(1.0, sf, snowy);
          diffuseColor.rgb *= mix(vec3(1.0), mix(TREE_TONE_LEAF, vec3(TREE_TONE_SNOW), snowy), tone);
        }`).replace(`#include <normal_fragment_maps>`,`{
          vec3 nT = texture2D(uImpNormal, vImpUv).xyz * 2.0 - 1.0;
          nT.x *= vImpFlip;
          vec3 nW = normalize(vImpRight * nT.x + vec3(0.0, 1.0, 0.0) * nT.y + vImpFwd * nT.z);
          normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        }`)},r.needsUpdate=!0,r}function C_(e){let t=e.impostors.length/7;if(t===0)return null;let n=new Ft;n.setAttribute(`position`,new K(new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]),3)),n.setIndex([0,1,2,2,1,3]);let r=new gt(e.impostors,7,1);n.setAttribute(`iData`,new yt(r,4,0)),n.setAttribute(`iTile`,new yt(r,1,4)),n.setAttribute(`iVariant`,new yt(r,2,5)),n.instanceCount=t;let i=e.sizeM/2,a=(e.minY+e.maxY)/2+10,o=(e.maxY-e.minY)/2+30;return n.boundingSphere=new ht(new I(0,a,0),Math.hypot(i,i,o)),n}var w_=class{group=new dt;meshes=new Map;material=null;instances=0;constructor(){this.group.name=`forest-impostors`}setMaterial(e){if(this.material=e,!e)this.clear();else for(let t of this.meshes.values())t.material=e}get hasMaterial(){return this.material!==null}sync(e,t){let n=new Set(e);for(let[e,t]of this.meshes)n.has(e)||(this.group.remove(t),t.geometry.dispose(),this.meshes.delete(e),this.instances-=t.geometry.instanceCount);if(this.material)for(let n of e){if(this.meshes.has(n))continue;let e=t(n);if(!e)continue;let r=C_(e);if(!r)continue;let i=new U(r,this.material);i.name=`impostors:${n}`,i.position.set(e.centerX,0,e.centerZ),i.matrixAutoUpdate=!1,i.updateMatrix(),this.group.add(i),this.meshes.set(n,i),this.instances+=r.instanceCount}}get meshCount(){return this.meshes.size}get instanceCount(){return this.instances}clear(){for(let e of this.meshes.values())this.group.remove(e),e.geometry.dispose();this.meshes.clear(),this.instances=0}dispose(){this.clear(),this.group.clear()}},T_=class{group=new dt;material;impostors=new w_;meshes=new Map;staged=new Map;streamer=null;constructor(e,t){this.group.name=`terrain`,this.group.add(this.impostors.group),this.material=Ge(new W({color:e.atmosphere.snowColor,roughness:e.terrain.drifts?.9:.92,metalness:0}),t,{surfaceLayer:!0,snowVariation:!0,snowPillows:e.terrain.drifts!==void 0,nearGlitter:e.terrain.drifts!==void 0})}setImpostorMaterial(e){this.impostors.setMaterial(e);let t=this.streamer;t&&this.impostors.sync(t.display,e=>t.data(e))}sync(e,t=null,n=1/0){this.streamer=e,this.impostors.sync(e.display,t=>e.data(t));let r=new Set;for(let t of e.display)(this.meshes.has(t)||e.data(t))&&r.add(t);for(let[e,t]of this.staged)r.has(e)||(t.mesh.geometry.dispose(),this.staged.delete(e));let i=!0,a=0;for(let o of r){if(this.meshes.has(o))continue;let r=this.staged.get(o);if(!r){let n=e.data(o),i=new U(E_(n),this.material);i.name=`terrain:${o}`,i.position.set(n.centerX,0,n.centerZ),i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.updateMatrix(),r={mesh:i,uploaded:t===null},this.staged.set(o,r)}r.uploaded||(a<n?(t(r.mesh),r.uploaded=!0,a++):i=!1)}if(!i)return!1;for(let[e,t]of this.meshes)r.has(e)||(this.group.remove(t),t.geometry.dispose(),this.meshes.delete(e));for(let[e,t]of this.staged)this.group.add(t.mesh),this.meshes.set(e,t.mesh);return this.staged.clear(),!0}get meshCount(){return this.meshes.size}dispose(){for(let e of this.meshes.values())e.geometry.dispose();for(let{mesh:e}of this.staged.values())e.geometry.dispose();this.staged.clear(),this.meshes.clear(),this.impostors.dispose(),this.group.clear(),this.material.dispose()}};function E_(e){let t=new V;t.setAttribute(`position`,new K(e.positions,3)),t.setAttribute(`normal`,new K(e.normals,3));let n=new cn(e.surface,10);t.setAttribute(`surface`,new yt(n,4,0)),t.setAttribute(`surfaceB`,new yt(n,4,4)),t.setAttribute(`surfaceC`,new yt(n,1,8)),t.setAttribute(`surfaceD`,new yt(n,1,9)),t.setIndex(new K(e.indices,1));let r=e.sizeM/2,i=(e.minY+e.maxY)/2,a=(e.maxY-e.minY)/2;return t.boundingSphere=new ht(new I(0,i,0),Math.hypot(r,r,a)),t}function D_(e){let t=e;if(t.isMesh!==!0||t.isSkinnedMesh===!0||t.isBatchedMesh===!0)return!1;let n=t.geometry;return!n?.attributes.position||Object.keys(n.morphAttributes).length>0?!1:!t.isInstancedMesh||!t.morphTexture}function O_(e){let t=new jt,n=new Gt(-1,1,1,-1,0,1),r=new vt(1,1,{depthBuffer:!1}),i=new Zt;t.overrideMaterial=i;let a=new U(new V,i),o=new R(new V,i,0),s=new R(new V,i,0);s.instanceColor=new Mt(new Float32Array(3),3);let c={matrix:o.instanceMatrix,color:s.instanceColor};for(let e of[a,o,s])e.frustumCulled=!1;let l=i=>{t.add(i);let a=e.getRenderTarget();e.setRenderTarget(r),e.render(t,n),e.setRenderTarget(a),t.remove(i)};return{material:i,upload(e){let t=e.parent,n=e.frustumCulled;e.frustumCulled=!1,l(e),t&&t.add(e),e.frustumCulled=n},uploadShared(e){let t=e;if(t.isInstancedMesh){let e=t.instanceColor?s:o;e.geometry=t.geometry,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.count=0,l(e)}else a.geometry=e.geometry,l(a)},prepare(a=n){let o=new jt,s=new V;s.setAttribute(`position`,new K(new Float32Array(9),3));let c=new V;c.setAttribute(`position`,s.getAttribute(`position`)),c.setAttribute(`normal`,new K(new Float32Array(9),3));let l=[s,c].flatMap(e=>{let t=new R(e,i,1);return t.instanceColor=new Mt(new Float32Array(3),3),[new U(e,i),new R(e,i,1),t]});for(let e of l)e.frustumCulled=!1,o.add(e);let u=e.getRenderTarget();e.setRenderTarget(r);let d=e.compileAsync(o,a,t);return e.setRenderTarget(u),d.finally(()=>{s.dispose(),c.dispose()})},dispose(){o.instanceMatrix=c.matrix,o.instanceColor=null,s.instanceMatrix=c.matrix,s.instanceColor=c.color,o.dispose(),s.dispose(),r.dispose(),i.dispose()}}}function k_(e,t){return e.properties.has(t)?e.properties.get(t):null}function A_(e,t){let n=k_(e,t);return n?.__webglTexture!==void 0&&n.__version===t.version}function j_(e,t){let n=e;return n.isCompressedArrayTexture||n.isCompressedCubeTexture||n.isCubeTexture||e.format===1023?null:vf(e,t)}function M_(e,t){let n=t.source,r=n.dataReady;n.dataReady=!1;try{e.initTexture(t)}finally{n.dataReady=r}return A_(e,t)}function N_(e,t){return(e.mipmaps?.[t])?.data?.byteLength??0}var P_=new WeakMap;function F_(e,t,n){let r=k_(e,t)?.__webglTexture;if(!r)return;let i=e.getContext(),a=P_.get(e);a||(a=new nn(i,e.extensions),P_.set(e,a));let o=a.convert(t.format,t.colorSpace);if(o!==null){e.state.bindTexture(i.TEXTURE_2D,r,i.TEXTURE0);for(let r of n){let n=t.mipmaps?.[r];n&&e.state.compressedTexSubImage2D(i.TEXTURE_2D,r,0,0,n.width,n.height,o,n.data)}e.state.unbindTexture()}}function I_(e,t,n){if(n===null)return{units:yf(t,xf).map(t=>({bytes:t.reduce((e,t)=>e+xf(t),0),run:()=>{for(let n of t)e.initTexture(n)}})),abandon:()=>{}};let r=[],i=new Set;for(let a of t){if(A_(e,a))continue;let t=j_(a,n);if(!t){r.push({bytes:xf(a),run:()=>e.initTexture(a)});continue}let o=!1;r.push({bytes:0,run:()=>{o=!A_(e,a)&&M_(e,a),o&&i.add(a)}}),t.forEach((n,s)=>r.push({bytes:n.reduce((e,t)=>e+N_(a,t),0),run:()=>{o&&(F_(e,a,n),s===t.length-1&&i.delete(a))}}))}return{units:r,abandon:()=>{for(let e of i)e.needsUpdate=!0;i.clear()}}}var L_=50,R_=2,z_=2;function B_({id:e,pool:t,isolated:n=!0,children:r}){let[i,a]=(0,q.useState)(null),[o]=(0,q.useState)(()=>new Q_),s=(0,q.useCallback)(e=>{let t=$n.getState().ready;e&&t&&(e.visible=!1),t?(0,q.startTransition)(()=>a(e)):a(e)},[]),c=t===void 0?r:(0,J.jsx)(jf.Provider,{value:t,children:r}),l=(0,J.jsx)(Sr.Provider,{value:e,children:(0,J.jsx)($_.Provider,{value:o,children:(0,J.jsxs)(q.Suspense,{fallback:null,children:[c,i&&(0,J.jsx)(av,{id:e,root:i,holds:o})]})})});return(0,J.jsx)(`group`,{ref:s,name:`region:${e}`,children:n?(0,J.jsx)(Z_,{id:e,children:(0,J.jsx)(Bf.Provider,{value:!0,children:l})}):l})}var V_=3e4,H_=3e5;function U_(e){return Math.min(V_*2**Math.max(e-1,0),H_)}var W_=new Map,G_=new Set,K_=!1;function q_(e){if(typeof navigator<`u`&&navigator.onLine===!1){G_.add(e);return}let t=W_.get(e);t!==void 0&&clearTimeout(t),W_.delete(e),G_.delete(e),xr(e),tr(e)}function J_(){for(let e of new Set([...W_.keys(),...G_]))q_(e)}function Y_(e){let t=W_.get(e);t!==void 0&&clearTimeout(t),W_.set(e,setTimeout(()=>q_(e),U_(er(e)))),!K_&&typeof window<`u`&&(K_=!0,window.addEventListener(`online`,J_))}function X_(){for(let e of W_.values())clearTimeout(e);W_.clear(),G_.clear(),K_&&typeof window<`u`&&window.removeEventListener(`online`,J_),K_=!1}var Z_=class extends q.Component{state={failed:!1};static getDerivedStateFromError(e){return Nf(e)&&If(e),{failed:!0}}unsubscribe=null;componentDidMount(){this.unsubscribe=Rn.subscribe(e=>{this.state.failed&&!e.failed[this.props.id]&&this.setState({failed:!1})})}componentWillUnmount(){this.unsubscribe?.()}componentDidCatch(e){_n(this.props.id),Nf(e)?(console.warn(`Världskartan: en region kunde inte laddas och hoppas över:`,String(e)),Y_(this.props.id)):console.error(`Världskartan: regionen ${this.props.id} kraschade`,e)}render(){return this.state.failed?null:this.props.children}},Q_=class{count=0;started=!1;get prewarmStarted(){return this.started}markPrewarm(e){this.started=e}listeners=new Set;hold(){this.count++;let e=!0;return()=>{e&&(e=!1,this.count--,this.count===0&&queueMicrotask(()=>{if(this.count===0)for(let e of this.listeners)e()}))}}get held(){return this.count>0}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}},$_=(0,q.createContext)(null);function ev(){let e=(0,q.useContext)($_);return(0,q.useLayoutEffect)(()=>e?.hold(),[e]),null}function tv(){return(0,q.useContext)($_)}var nv=2;function rv({step:e,children:t}){let n=pr(e=>e.frameloop===`never`),[r,i]=(0,q.useState)(()=>n||!$n.getState().ready),a=(0,q.useRef)(0);return hr(()=>{r||(a.current++,a.current>=e*nv&&i(!0))}),r?(0,J.jsx)(Vf,{label:`Världen`,children:t}):(0,J.jsx)(ev,{})}function iv({step:e,children:t}){return tv()===null?(0,J.jsx)(Vf,{label:`Världen`,children:t}):(0,J.jsx)(rv,{step:e,children:(0,J.jsx)(q.Suspense,{fallback:(0,J.jsx)(ev,{}),children:t})})}function av({id:e,root:t,holds:n}){let r=pr(e=>e.gl),i=pr(e=>e.scene),a=pr(e=>e.camera),o=Af();return(0,q.useLayoutEffect)(()=>{let s=null,c=()=>{if(s||n.held)return;if(n.markPrewarm(!0),!$n.getState().ready){yv(t),wn(e,!0),s=()=>{};return}let c=hv(),l=dv(r,i,a,t,o,()=>{c(),_v.set(e,t),wn(e,!0)});s=()=>{l(),c()}};n.markPrewarm(!1);let l=n.subscribe(c);return c(),()=>{l(),s?.(),_v.delete(e),wn(e,!1)}},[e,t,n,r,i,a,o]),null}function ov(e){let t=e;return!(t.isMesh||t.isPoints||t.isLine||t.isSprite)||!t.material?[]:Array.isArray(t.material)?t.material:[t.material]}function sv(e,t){let n=new Set;return t.traverse(t=>{for(let r of ov(t))e.properties.get(r).currentProgram||n.add(r)}),n}var cv=32;function lv(e,t,n=z_){let r=[],i=[],a=[],o=(e,t)=>{let i=null,a=1/0;for(let e of r){let r=0;for(let n of t)e.materials.has(n)||r++;if(e.materials.size+r<=n&&r<a&&(i=e,a=r,r===0))break}i||(i={objects:[],materials:new Set},r.push(i)),i.objects.push(e);for(let e of t)i.materials.add(e)},s=t=>{let r=sv(e,t);if(r.size===0)a.push(t),a.length>=cv&&(i.push(a),a=[]);else if(r.size>n&&ov(t).length===0&&t.children.length>0)for(let e of t.children)s(e);else o(t,r)};for(let e of t)s(e);return a.length>0&&i.push(a),[...r.map(e=>e.objects),...i]}function uv(e){if(e.length===1)return e[0];let t=new tn;return t.children=e,t}function dv(e,t,n,r,i,a,{hide:o=!0,upload:s=!0}={}){o&&(r.visible=!1);let c=!0,l=sf(e),u=s?i.uploadBandBytes:null,d=s?I_(e,xv(r),u):{units:[],abandon:()=>{}},f=d.units,p=new Set,m=s?bv(r):[],h=(u===null?yf(m,e=>Cf(e,p)):m.map(e=>[e])).map(e=>({bytes:u===null?0:Cf(e[0],p),run:()=>{for(let t of e)t.parent&&_?.uploadShared(t)}})),g=(e,t)=>{let n=t;do{if(!i.takeUpload(e[n].bytes))break;e[n++].run()}while(u!==null&&n<e.length);return n},_=h.length>0?O_(e):null,v=!1,y=!1,b=()=>{_?.dispose(),_=null};_&&_.prepare().then(()=>v=!0,()=>v=!0);let x=lv(e,r.children),S=tf(r),C=[],w=0,T=0,E=0,D=!1,O=null,k=null,A=i.add({priority:L_,step:()=>{if(!c)return!0;if(_&&v&&!y)return y=!0,df(e,[_.material]),!1;if(w<f.length)return w=g(f,w),!1;let o=E>=x.length&&D;if(T<h.length&&_&&(v||o))return T=g(h,T),T===h.length&&b(),!1;if(E<x.length)return C.push(e.compileAsync(uv(x[E++]),n,t)),!1;if(!D)return D=!0,S&&C.push(rf(e,S,n,t)),C.push(Yc(e,t,n,r)),C.push(Qc(e,t,n,r)),!1;let s=()=>{if(!c)return;let t=uf(e,l);k=t.cancel,t.promise.then(()=>{c&&(O=i.add({priority:L_,step:()=>c?cf(e,R_,l)>lf(e,l)?!1:(a(),!0):!0}))})};return Promise.all(C).then(s,s),!0}});return()=>{c&&(c=!1,A.cancel(),d.abandon(),k?.(),O?.cancel(),b(),nf(S))}}function fv(e,t,n,r,i,a){if(!$n.getState().ready||a&&!a.prewarmStarted)return()=>{};let o=a?.hold()??(()=>{});r.visible=!1;let s=()=>{r.visible=!0,o()},c=null,l=gv(()=>{c=dv(e,t,n,r,i,s,{upload:!1})});return()=>{l(),c?.(),s()}}var pv=0,mv=new Set;function hv(){pv++;let e=!1;return()=>{if(e||(e=!0,--pv>0))return;let t=[...mv];mv.clear();for(let e of t)e()}}function gv(e){return pv===0?(e(),()=>{}):(mv.add(e),()=>mv.delete(e))}var _v=new Map;function vv(e){for(let t of e){let e=_v.get(t);e&&(yv(e),_v.delete(t))}}function yv(e){e.visible=!0}function bv(e){let t=[];for(let n of e.children)n.traverseVisible(e=>{D_(e)&&t.push(e)});return t}function xv(e){let t=new Set;return e.traverse(e=>{let n=e.material;if(n)for(let e of Array.isArray(n)?n:[n])for(let n of Object.values(e))n&&typeof n==`object`&&n.isTexture&&t.add(n)}),[...t]}var Sv=new Map(fr.filter(e=>e.world!==void 0).map(e=>[e.id,e.world]));function Cv(e){return zp(e,`snowmobile-tracks`,()=>e.regions?d_(e.regions.definition.snowmobileTracks,(t,n)=>e.heightAt(t,n),(e.profile.surface.iceSnow??0)>0):null)}var wv=[];function Tv({terrain:e,uniforms:t,gates:r=wv,water:i=null}){let a=pr(e=>e.get),o=Dr(),s=(0,q.useMemo)(()=>{let t=[...n(e),...nr(e),...D(e.landmarks),...t_(e.landmarks),...t_(r),...tm(e.landmarks),...Yp(e.landmarks),...te(e.landmarks),...at(e.landmarks)];return i?Hn(t,e.waterways):t},[e,r,i]),l=An(e=>e.ready),u=(0,q.useMemo)(()=>{let t=e.profile.vegetation.setPieces,n=cr().filter(e=>!t.some(t=>t.assetId===e.assetId)),r=[...c(),...e_(),...em(),...Jp(),...ye(),...$e()].filter(e=>!t.some(t=>t.assetId===e.assetId)),i=new Set(s.map(e=>e.assetId));return[...t,...n,...r].filter(e=>i.has(e.assetId)&&Un(l,Sv.get(e.assetId)))},[e,s,l]),d=we[Ke(e=>e.quality)].aiDraftFromLod1,f=(0,q.useMemo)(()=>u.map(e=>m_(e,d)),[u,d]),p=(0,q.useMemo)(()=>[...new Set(f.flatMap(({kind:e,model:t})=>[t,...e.lod?[e.lod.assetId]:[],...e.lod2?[e.lod2.assetId]:[]]))],[f]),{scenes:m,sheets:h}=Cr((0,q.useMemo)(()=>p.map(yr),[p])),g=Af(),_=Av.read(t,m,p,e=>{let n=p[e],r=u.find(e=>e.assetId===n||e.lod?.assetId===n||e.lod2?.assetId===n),i=r.translucent;return br(m[e],t,h,{windowGlow:r.windowGlow??!1,windowGlowAlways:r.windowGlowAlways??!1,buildingTint:r.windowGlow??!1,water:r.water??!1,plaster:r.plaster??!1,litLetters:r.litLetters??!1},i===void 0?void 0:e=>Xe(e,i))},e=>$n.getState().ready?g.add(e):Dv(e));Mr(_,Ev);let v=(0,q.useMemo)(()=>{let e=new Map(_.map);for(let{kind:t,model:n}of f){let r=_.map.get(n);n!==t.assetId&&r&&e.set(t.assetId,r)}return e},[_.map,f]),y=(0,q.useMemo)(()=>f.map(e=>e.kind),[f]),b=(0,q.useRef)(null),x=tv();return(0,q.useLayoutEffect)(()=>{let n=Cv(e),r=new Wg(y,s,v,t,n,{items:E(e).snow,color:e.profile.atmosphere.snowColor}),i=b.current;i?.add(r.group);let{gl:c,scene:l,camera:u}=a(),d=fv(c,l,u,r.group,g,x),f=g_(l,e=>r.update(o.local(e)));return()=>{d(),f(),i?.remove(r.group),r.dispose()}},[e,y,s,v,t,a,o,g,x]),(0,J.jsx)(`group`,{ref:b})}function Ev(e){Av.forget(e);for(let t of e.owned)t.dispose()}function Dv(e){for(;!e.step(););}var Ov=class{builds=new WeakMap;owners=new WeakMap;read(e,t,n,r,i){let a=this.builds.get(e);if(!a||!kv(a.scenes,t)||!kv(a.ids,n)){let o=()=>{},s=new Promise(e=>o=e),c={scenes:t,ids:n,result:{map:new Map,owned:[]},next:0,done:!1,ready:s};a=c,this.builds.set(e,c),this.owners.set(c.result,e),i({priority:jv,step:()=>{if(this.builds.get(e)!==c)return!0;if(c.next<n.length){let e=c.next++,t=r(e);if(c.result.owned.push(t),c.result.map.set(n[e],t.asset),c.next<n.length)return!1}return c.done=!0,o(),!0}})}if(!a.done)throw a.ready;return a.result}forget(e){let t=this.owners.get(e);t&&this.builds.get(t)?.result===e&&this.builds.delete(t)}};function kv(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}var Av=new Ov,jv=70;function Mv(e,t){let[n]=(0,q.useState)(()=>Ln().detailFor(e));return(0,q.useEffect)(()=>Ln().hold(e),[e]),(0,q.useMemo)(()=>Ln().settingsAt(t,n),[t,n])}var Nv=()=>()=>{};function Pv(e,t,n){let[r,i]=(0,q.useState)(t);return(0,q.useEffect)(()=>{if(!n)return;let r=()=>{let e=t();(0,q.startTransition)(()=>i(e))};return r(),e(r)},[n,e,t]),(0,q.useSyncExternalStore)(n?Nv:e,n?()=>r:t)}var Fv=class{seen=-1;reset(){this.seen=-1}get synced(){return this.seen!==-1}due(e){return e!==this.seen&&(this.seen=e,!0)}},Iv=class{frame;terrain;vegetation;sync;worker;ownPool;first;changed={terrain:!1,vegetation:!1};ownership;constructor(e,t,n,r=!1,i=null,a=null){this.first=!r,this.frame=Qe(e),this.ownership=Ve,this.terrain=new Nn(e,this.frame,t.terrain,this.ownership),this.vegetation=new Fn(this.frame,t.vegetationRadiusM,this.ownership);let o=e=>{e.kind===`terrain`?this.terrain.receive(e.key,e.data):this.vegetation.receive(e.key,e.data)};this.sync=new Yn(e,this.frame,a),this.sync.onResult=o;let s=i!==null&&i.worldId===e.id?i:null;this.ownPool=n===`worker`&&!s&&jn()?new qn(e,{size:1}):null;let c=s??this.ownPool;this.worker=n===`worker`&&c?new Gn(c,e,this.frame,a):null,this.worker&&(this.worker.onResult=o)}setOwnership(e){this.ownership=e,this.terrain.setOwnership(e),this.vegetation.setOwnership(e)}update(e,t){let n=this.first||!this.worker?this.sync:this.worker;return this.first=!1,this.changed.terrain=this.terrain.update(e,t,n),this.changed.vegetation=this.vegetation.update(e,t,n),this.changed}get settled(){return this.terrain.settled&&this.vegetation.settled}stats(){return{...this.terrain.stats(),...this.vegetation.stats()}}dispose(){this.worker?.dispose(),this.ownPool?.dispose(),this.sync.dispose(),this.terrain.dispose()}},Lv=20,Rv=45,zv=30,Bv=2;function Vv(e){let t=e.landmarks.filter(e=>e.kind===`fence`||e.kind===`scoreboard`).map(e=>({x:e.x,z:e.z,radiusM:e.kind===`fence`?1.8:4}));if(e.seams.length===0)return t;let n={x:0,z:0};for(let r of e.trails)if(!r.loop)for(let i of[0,r.lengthM])r.positionXZ(i,n),e.seams.some(e=>Math.abs(me(e.rect,n.x,n.z))<Bv)&&t.push({x:n.x,z:n.z,radiusM:0,fadeM:zv});return t}function Hv(e){let t=e.landmarks.filter(e=>e.footprintM>0);return(n,r)=>{let i=1;for(let e of t){let t=Math.hypot(n-e.x,r-e.z)-e.footprintM;t<Rv&&(i=Math.min(i,Re(Lv,Rv,t)))}return i>0?i*rt(e,n,r,e.heightAt(n,r)):0}}var Uv=[`#787478`,`#837d77`,`#6f717b`,`#8b837a`,`#69686d`],Wv={stone:`#8b8380`,snow:`#eaf2fa`,iron:`#30463f`,wood:`#754c27`,roof:`#3d444e`,amber:`#f5b04a`},Gv=6.75,Kv=20,qv=40,Jv=2.2,Yv=.2,Xv=1.65,Zv={slusstrappan:{blocks(e,t){for(let n=-12;n<=(t.masonry?-13:166);n+=3.8){let r=rr(n,1)+2.76;if(Se(t.minus.edgeQ,n)-r>7.3)continue;let i=rr(n,2),a=rr(n+3.8,1)+2.76,o=rr(n+3.8,2);e(`wood`,r,i+.48,n,.2,1.03,.2),e(`snow`,r,i+1.025,n,.28,.11,.28),e(`wood`,(r+a)/2,(i+o)/2+.77,n+1.9,.12,.13,Math.hypot(3.8,a-r)+.13,Math.atan2(a-r,3.8))}for(let t of[29,66,104,151]){let n=rr(t,1)-5.2,r=rr(t,2);e(`iron`,n,r+1.35,t,.13,2.7,.13),e(`amber`,n,r+2.78,t,.28,.4,.28),e(`roof`,n,r+3.04,t,.42,.14,.42)}},ledges:ir,ledgeGround:(e,t,n)=>t<0?rr(n,2):Ye(e,n)+2}};function Qv(e,t){let n={stone:[],snow:[],iron:[],wood:[],roof:[],amber:[]},r=(e,...t)=>n[e].push(t),i=t=>Se(e.minus.edgeQ,t),a=t=>Se(e.plus.edgeQ,t),o=e.chambers[0].fromM,s=e.chambers[e.chambers.length-1].toM,c=(e.masonry?.walls.length??0)>0;for(let t of c?[]:[`minus`,`plus`]){let n=t===`minus`?i:a,c=t===`minus`?1:-1;for(let i=o,a=0;i<s;i+=3,a++){let o=n(i),s=(n(i+1)-n(i-1))/2,l=Math.atan(s),u=3*Math.hypot(1,s),d=de(e,t,i)+Yv,f=Ye(e,i)-Xv;r(`stone`,o,(d+f)/2,i,.98,Math.max(.9,d-f),u+.09,l,Uv[4]);for(let e=0;e<Math.min(10,Math.ceil((d-f)/.61));e++){let t=d-.28-e*.58;if(t<f)break;r(`stone`,o+c*.17,t,i+(e%2?.12:-.12),.8,.53,u-.065,l,Uv[(a+2*e)%Uv.length])}r(`snow`,o,d+.07,i,1.16,.2,u+.1,l)}}for(let t of c&&!e.masonry?.leaf?A(e):[]){let n=t.sM,o=(i(n)+a(n))/2,s=t.lowerM-e.bedM,c=t.upperM+Jv,l=Gv/Math.cos(Kv*Math.PI/180),u=qv*Math.PI/180;for(let e of[-1,1]){let t=-e*Math.cos(u),i=Math.sin(u),a=Math.atan2(-i,t),d=Math.sin(a)*(Math.cos(a)>0?-1:1),f=-Math.abs(Math.cos(a)),p=o+e*Gv+t*l/2,m=n+i*l/2;r(`iron`,p,(s+c)/2,m,l,c-s,.7,a,`#405a4f`);for(let e of[s+2.4,(s+c)/2,c-1.6])r(`iron`,p+d*.4,e,m+f*.4,l,.35,.18,a,`#293732`);r(`wood`,p,c+.07,m,l,.14,1.1,a,`#845a32`),r(`snow`,p,c+.2,m,l-.1,.12,.8,a),r(`iron`,p+d*.5,c+.65,m+f*.5,l,.06,.06,a);for(let e of[-.45,0,.45])r(`iron`,p+d*.5+t*l*e,c+.6,m+f*.5+i*l*e,.06,1,.06,a)}}for(let[t,n]of c?[]:A(e).entries()){let e=n.sM,o=n.lowerM,s=n.upperM+2.05,c=i(e),l=a(e),u=(c+l)/2,d=(l-c)/2-.4,f=Math.max(3,Math.round(d/.59));for(let t of[-1,1]){let n=t*.16,i=u+t*(l-c)/4;for(let t=0;t<f;t++){let a=(t-(f-1)/2)*.59;r(`iron`,i+a*Math.cos(n),(o+s-.35)/2,e+.33-a*Math.sin(n),.56,s-o+.35,.59,n,t%3==0?`#334840`:`#405a4f`)}for(let[t,a]of[[s-.3,`#845a32`],[s-2.03,`#293732`],[o+.83,`#293732`]])r(`iron`,i,t,e-.07,d,.33,.37,n,a);r(`snow`,i,s+.12,e+.33,d+.1,.2,.76,n)}for(let n of[c,l]){let i=(s-o+1.25)/9;for(let a=0;a<9;a++)r(`stone`,n,o-.41+(a+.5)*i,e-.31,2.85-a*.07,i-.026,3.85-a*.055,0,Uv[(t+a)%Uv.length]);r(`snow`,n,s+.83,e-.31,2.36,.43,3.39)}}let l=Zv[e.id];l?.blocks(r,e);function u(e,n=!1){let r=new W({color:e,roughness:.86,...n?{emissive:e,emissiveIntensity:.65}:{}}),i=be(r,t);return r.dispose(),i}let d=new dt;d.name=`Kanal · ${e.name}`,d.position.set(e.x,e.baseY,e.z),d.rotation.y=e.yawDeg*Math.PI/180;let f=new G(1,1,1),p=new tn,m=new B,h=[()=>f.dispose()];for(let e of Object.keys(n)){let t=n[e];if(t.length===0)continue;let r=u(Wv[e],e===`amber`);r.color.set(`#ffffff`);let i=new R(f,r,t.length);i.name=`Kanal · ${e}`,t.forEach(([t,n,r,a,o,s,c,l],u)=>{p.position.set(t,n,r),p.scale.set(a,o,s),p.rotation.y=c??0,p.updateMatrix(),i.setMatrixAt(u,p.matrix),i.setColorAt(u,m.set(l??Wv[e]))}),i.computeBoundingSphere(),d.add(i),h.push(()=>{i.dispose(),r.dispose()})}if(l&&l.ledges.length>0){let t=new _t(1,1);h.push(()=>t.dispose());for(let n of[!1,!0]){let r=u(n?Wv.snow:Wv.stone),i=new R(t,r,l.ledges.length);i.name=n?`Kanal · snö på hällar`:`Kanal · strandgranit`,l.ledges.forEach(([t,r,a,o,s],c)=>{let u=l.ledgeGround(e,t,r);p.position.set(t,u+o*(n?.94:.26),r),p.scale.set(a*(n?.81:1),o*(n?.45:1),s*(n?.86:1)),p.rotation.set(0,c%5*.19,0),p.updateMatrix(),i.setMatrixAt(c,p.matrix)}),i.computeBoundingSphere(),d.add(i),h.push(()=>{i.dispose(),r.dispose()})}}return{root:d,dispose:()=>h.forEach(e=>e())}}function $v({terrain:e,uniforms:t}){let n=(0,q.useMemo)(()=>(e.canals?.canals??[]).map(e=>Qv(e,t)),[e,t]);return(0,q.useEffect)(()=>()=>n.forEach(e=>e.dispose()),[n]),(0,J.jsx)(J.Fragment,{children:n.map(e=>(0,J.jsx)(`primitive`,{object:e.root},e.root.uuid))})}function ey({terrain:e,uniforms:t}){let n=(0,q.useRef)(null),r=(0,q.useMemo)(()=>e.landmarks.filter(e=>e.kind===`cabin`).map(t=>{let n=t.yaw+t.turnRad,r=S({x:t.x,y:0,z:t.z,yaw:n},T,(t,n)=>e.heightAt(t,n));return{x:t.x,y:r.y-O.cabin.floorM,z:t.z,yaw:n}}),[e]);return(0,q.useLayoutEffect)(()=>{if(r.length===0)return;let e=Cg(),i=wg(t,{windowGlow:!0,windowGlowAlways:!0}),a=new R(e,i,r.length);a.name=`style-cottage`,a.castShadow=!0,a.receiveShadow=!0;let o=new H,s=new Jt,c=new I(0,1,0),l=new I(1,1,1),u=new I;r.forEach((e,t)=>{o.compose(u.set(e.x,e.y,e.z),s.setFromAxisAngle(c,e.yaw),l),a.setMatrixAt(t,o)}),a.computeBoundingSphere();let d=n.current;return d?.add(a),()=>{d?.remove(a),a.dispose(),e.dispose(),i.dispose()}},[r,t]),(0,J.jsx)(`group`,{ref:n})}var ty={puffs:10,lifeS:11,riseM:7,riseExp:1.6,driftM:4,sizeM:.6,growM:3.63,wobbleM:.25,edge:1,opacity:2.5,fadeExp:.6,fadeInLife:.05,selfLit:!0,duskLight:1,color:`#9a9086`,duskColor:`#958b80`,glowColor:`#e8b27a`,glowM:1,glowOpacity:1,glowGain:1.1,rangeM:600},ny={low:!1,medium:!0,high:!0,ultra:!0},ry=.3;function iy(e,t,n){return!t||!ny[n]?[]:oa(t,Ne(e)).map(({piece:t})=>{let n=aa(t);return{x:n.x,y:e.heightAt(n.x,n.z)+ry,z:n.z}})}var ay={...ty,puffs:14,lifeS:18,riseM:24,driftM:8,sizeM:1.2,growM:8,opacity:3,color:`#7f766e`,duskColor:`#6e655e`,glowM:0,glowOpacity:0,rangeM:1200};function oy(e,t){if(!ny[t])return[];let r=new Map(e.profile.vegetation.setPieces.map(e=>[e.assetId,e])),i=[];for(let t of n(e)){let e=r.get(t.assetId)?.chimneySmoke;if(!e)continue;let n=(t.mirror?-e[0]:e[0])*t.scale,a=e[2]*t.scale,o=Math.cos(t.rotationY),s=Math.sin(t.rotationY);i.push({x:t.x+n*o+a*s,y:t.y+e[1]*t.scale,z:t.z-n*s+a*o})}return i}function sy(){let e=new sn(1,1),t=new Float32Array(8),n=e.getAttribute(`uv`);for(let e=0;e<4;e++)t[e*2]=n.getX(e)-.5,t[e*2+1]=n.getY(e)-.5;return e.setAttribute(`aCorner`,new L(t,2)),e}var cy=2.5;function ly(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}function uy(e,t,n,r){return(r/e.lifeS+n/e.puffs+ly(t,1))%1}var dy=class{mesh;geometry;material;fade;glow;dayColor;duskColor;glowColor={value:new B};near;edges;tint=new B;m=new H;q=new Jt;p=new I;s=new I;cam=new I;sources;style;uniforms;constructor(e,t,n,r){this.sources=e,this.near=new Uint8Array(e.length),this.edges=e.map(e=>e.edgeColor?new B(e.edgeColor):null),this.style=t,this.uniforms=n,this.dayColor=new B(t.color),this.duskColor=new B(t.duskColor??t.color),t.glowColor&&this.glowColor.value.set(t.glowColor).multiplyScalar(t.glowGain??1);let i=sy(),a=Ge(new W({color:`#000000`,roughness:1,metalness:0,transparent:!0,depthWrite:!1}),n),o=a.onBeforeCompile,s=this.glowColor,c={value:t.edge??2};a.onBeforeCompile=(e,t)=>{o(e,t),e.uniforms.uSmokeGlow=s,e.uniforms.uPuffEdge=c,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aCorner;
attribute float aFade;
attribute float aGlow;
varying vec2 vCorner;
varying float vFade;
varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCorner = aCorner;
vFade = aFade;
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSmokeGlow;
uniform float uPuffEdge;
varying vec2 vCorner;
varying float vFade;
varying float vGlow;`).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
float puff = 1.0 - smoothstep(0.0, 0.5, length(vCorner));
diffuseColor.a = min(diffuseColor.a * vFade * pow(puff, uPuffEdge), 1.0);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
#ifdef USE_COLOR
totalEmissiveRadiance *= vColor.rgb;
#endif
totalEmissiveRadiance = mix(totalEmissiveRadiance, uSmokeGlow, vGlow);`)};let l=a.customProgramCacheKey;a.customProgramCacheKey=()=>`${l.call(a)}-smoke`;let u=e.length*t.puffs;this.fade=new Mt(new Float32Array(u),1),this.fade.setUsage(St),this.glow=new Mt(new Float32Array(u),1),this.glow.setUsage(St),i.setAttribute(`aFade`,this.fade),i.setAttribute(`aGlow`,this.glow);let d=new R(i,a,u);if(d.name=r,this.edges.some(e=>e!==null)){let e=new B(1,1,1);for(let t=0;t<u;t++)d.setColorAt(t,e);d.instanceColor.setUsage(St)}d.instanceMatrix.setUsage(St),d.frustumCulled=!1,d.renderOrder=2,d.onBeforeRender=(e,t,n,r,i)=>{d.count=i===a?u:0},this.mesh=d,this.geometry=i,this.material=a}update(e,t){let n=this.style;this.cam.copy(e.position);let r=!1;for(let e=0;e<this.sources.length;e++){let t=this.sources[e],i=Math.hypot(t.x-this.cam.x,t.y-this.cam.y,t.z-this.cam.z)<n.rangeM;this.near[e]=+!!i,r||=i}if(this.mesh.visible=r,!r)return;let i=t/1e3,a=this.uniforms.uWindowGlow.value,o=1-(1-(n.duskLight??.25))*a,s=n.selfLit?1:Math.min(Math.max(n.selfLight??0,0),1);this.material.color.lerpColors(this.dayColor,this.duskColor,a).multiplyScalar(1-s),this.material.emissive.lerpColors(this.dayColor,this.duskColor,a).multiplyScalar(s*o);let c=n.glowColor!==void 0,l=n.glowM??1,u=n.riseExp??1,d=n.fadeExp??1,f=n.fadeInLife??.2,p=n.glowOpacity??0;e.getWorldQuaternion(this.q);let m=this.fade.array,h=this.glow.array,g=0;for(let e=0;e<this.sources.length;e++){let t=this.sources[e],r=this.near[e]===1,s=t.riseScale??1,_=t.sizeScale??1,v=n.driftM*_,y=this.edges[e]??null;for(let b=0;b<n.puffs;b++,g++){let x=uy(n,e,b,i),S=Math.sin(i*.7+e+b)*n.wobbleM*_*x,C=n.riseM*s*x**u;this.p.set(t.x+(t.driftDir??n.driftDir??he)[0]*v*x*x+S,t.y+C,t.z+(t.driftDir??n.driftDir??he)[1]*v*x*x),this.s.setScalar((n.sizeM+n.growM*(C/(n.riseM*s)))*_),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(g,this.m),y&&(this.tint.setRGB(1,1,1).lerp(y,Re(.25,.85,x)),this.mesh.setColorAt(g,this.tint));let w=r?n.opacity*o*Math.min(x/f,1)*(1-x)**d:0;if(n.nearFadeM!==void 0&&w>0){let e=this.p.distanceTo(this.cam);w*=Math.min(Math.max((e-n.nearFadeM*.4)/(n.nearFadeM*.6),0),1)}if(!c){m[g]=w;continue}let T=r?a*Math.min(Math.max(1-C/l,0)*cy,1):0;h[g]=T,m[g]=Math.max(w,T*p*Math.min(x*20,1))}}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.fade.needsUpdate=!0,c&&(this.glow.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose(),this.mesh.dispose()}},fy=e=>e.dispose(),py=e=>e?.dispose();function my({terrain:e,route:t,uniforms:n,quality:r,getTimeMs:i}){let a=(0,q.useMemo)(()=>new dy(iy(e,t,r),ty,n,`shelter-smoke`),[e,t,n,r]),o=(0,q.useMemo)(()=>{let t=oy(e,r);return t.length>0?new dy(t,ay,n,`chimney-smoke`):null},[e,n,r]);Mr(a,fy),Mr(o,py);let s=Dr();return hr(({camera:e})=>{let t=s.local(e);a.update(t,i()),o?.update(t,i())},-.3),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`primitive`,{object:a.mesh}),o?(0,J.jsx)(`primitive`,{object:o.mesh}):null]})}var hy=.3,gy=.7,_y=.1,vy=.3,yy=.4,by=.5,xy=2.6,Sy=.4,Cy=.4,wy=.6,Ty=9.81,Ey=1,Dy=20,Oy=.35,ky=3,Ay=-1,jy=8;function My(e){return Math.min(Math.max(e*.35,.8),2)}function Ny(e){let t=e*Cy,n=wy*Math.sqrt(2*Ty*(e-t));return{exitM:t,speedMps:n,reachM:n*Math.sqrt(2*t/Ty)}}function Py(e,t){let n=e.edgesM;if(!n||n.length===0)return[-e.widthM/2,e.widthM/2];if(t<=n[0][0])return[n[0][1],n[0][2]];let r=n[n.length-1];if(t>=r[0])return[r[1],r[2]];let i=0,a=n.length-1;for(;a-i>1;){let e=i+a>>1;n[e][0]<=t?i=e:a=e}let o=n[i],s=n[a],c=(t-o[0])/Math.max(s[0]-o[0],1e-9);return[o[1]+(s[1]-o[1])*c,o[2]+(s[2]-o[2])*c]}function Fy(e,t){let n=e.chambers[0]?.flow??1;if(e.chambers.some(e=>e.flow!==n))throw Error(`${e.id}: kamrarna ska flöda åt samma håll`);let r=e.yawDeg*Math.PI/180,i=Math.sin(r),a=Math.cos(r),o=n===1?[...e.chambers]:[...e.chambers].reverse(),s=o.map(o=>{let s=o.toM-o.fromM,c=(o.fromM+o.toM)/2,l=[],u=Math.max(1,Math.ceil(s/Ey)),d=0;for(let e=0;e<=u;e++){let r=s*e/u,[i,a]=t(n===1?o.fromM+r:o.toM-r),c=n===1?[r,i,a]:[r,-a,-i];l.push(c),d=Math.max(d,c[2]-c[1])}return{x:e.x+i*c,z:e.z+a*c,yaw:n===1?r:r+Math.PI,lengthM:s,widthM:d,edgesM:l,levelM:e.baseY+o.levelM,...o.speedMps===void 0?{}:{speedMps:o.speedMps}}}),c=o.slice(0,-1).map(e=>e.gate?{...e.gate}:null);return{id:e.id,chambers:s,gates:c,...e.frozen?{frozen:!0}:{}}}var Iy=class{positions=[];flow=[];flowS=[];flowT=[];indices=[];rows=0;stripRows=0;beginStrip(){this.stripRows=0}row(e){for(let t=0;t<21;t++){let[n,r,i,a,o,s,c,l,u,d,f,p,m,h]=e(t);this.positions.push(n,r,i),this.flow.push(a,o,s,c),this.flowS.push(l,u,d,f),this.flowT.push(p,m,h)}if(this.stripRows>0){let e=(this.rows-1)*21;for(let t=0;t<20;t++){let n=e+t,r=n+21;this.indices.push(n,r,n+1,r,r+1,n+1)}}this.rows++,this.stripRows++}};function Ly(e,t,n,r){let i=[],a=r-.5;for(let o=0;o<e;o++){let e=o%2==0?-1:1,s=Math.floor(o/2),c=Math.max(r/2,n+.6)+s*.9;c<=a&&i.push(t+e*c)}return i}function Ry(e,t){let{w:n,feet:r,mist:i,every:a}=t,o=null;e.chambers.forEach((s,c)=>{let l=Math.sin(s.yaw),u=Math.cos(s.yaw),d=u,f=-l,p=s.x-l*s.lengthM/2,m=s.z-u*s.lengthM/2,h=s.speedMps??by,g=e.gates[c],_=e.chambers[c+1],v=g?.jets??0,y=!!g&&!!_&&(g.openM>0||v>0);n.beginStrip();let b=[];for(let e=0;e<s.lengthM;){b.push(e);let t=o!==null&&e-o>-1&&e-o<15||y&&s.lengthM-e<4;e+=t?hy:gy}b.push(s.lengthM);let x=h;for(let r=0;r<b.length;r++){let c=b[r],g=o===null?-1e3:c-o,_=h;y&&(_=Math.max(_,h+.8*Math.exp(-(s.lengthM-c)/3))),g>0&&(_=Math.max(_,h+1.8*Math.exp(-g/6))),r>0&&(t.tau+=(c-b[r-1])/((_+x)/2)),x=_;let v=g>-.3?Math.exp(-Math.max(0,g)/2)*.75+.35*Math.exp(-Math.max(0,g)/8):0,S=Math.min(1.2,v),C=p+l*c,w=m+u*c,[T,E]=Py(s,c),D=t.tau,O=t.sAcc+c,k=!!e.frozen&&!(g>-.3&&g<ky);if(n.row(e=>{let t=e===0?T-vy:e===20?E+vy:T+(E-T)*(e-1)/18,n=e===0||e===20;return[C+d*t,n?s.levelM-yy:s.levelM,w+f*t,D,t,_,S,O,k?Ay:Math.min(t-T,E-t),0,g,l,0,u]}),a>0&&!e.frozen&&O>=t.nextMistS&&c<s.lengthM-1){let e=(T+E)/2;t.mistIndex%a===0&&i.push({x:C+d*e,y:s.levelM+.15,z:w+f*e}),t.mistIndex++,t.nextMistS+=jy}}let S=t.tau,C=t.sAcc+s.lengthM;if(o=null,y){let e=Math.max(0,s.levelM-_.levelM),c=Math.sin(_.yaw),h=Math.cos(_.yaw),[y,b]=Py(s,s.lengthM),[x,w]=Py(_,0),T=(y+b)/2,E=Math.min(b-y,w-x)/2,D=Math.min(g.openM/2,E),O=p+l*s.lengthM+d*T,k=m+u*s.lengthM+f*T,A=h,j=-c,M=0;if(D>0){let o=My(e);n.beginStrip();let l=Math.max(2,Math.ceil(o/_y)),u=S;for(let t=0;t<=l;t++){let r=t/l,i=o*r,a=s.levelM-e*r*r,d=2*e*r/o,f=Math.hypot(1,d);t>0&&(u+=o/l/xy);let p=O+c*i,m=k+h*i,g=Jn(r),_=u;n.row(e=>{let t=-D+2*D*e/20;return[p+A*t,a,m+j*t,_,t,xy,g,C+i,D-Math.abs(t),Math.max(r,.001),i-o,c/f,-d/f,h/f]})}let d={x:O+c*(o+.3),y:_.levelM,z:k+h*(o+.3),tx:c,tz:h,halfWidthM:Math.max(.3,D-.2)};r.push(d),a>0&&i.push(...Bn(d)),t.firstLip===0&&t.firstDrop===0&&(t.firstDrop=e,t.firstLip=C,t.firstFootS=C+o),M=o}if(v>0&&e>.5){let{exitM:t,speedMps:i,reachM:a}=Ny(e),o=a/i,s=Math.max(4,Math.ceil(a/.15));for(let e of Ly(v,0,D,E)){n.beginStrip();let l=S;for(let r=0;r<=s;r++){let u=r/s,d=o*u,f=.05+i*d,p=_.levelM+t-.5*Ty*d*d,m=Ty*d/i,g=Math.hypot(1,m),v=Math.hypot(i,Ty*d);r>0&&(l+=a/s/i);let y=O+c*f+A*e,b=k+h*f+j*e,x=Math.min(1.2,Jn(u)+.25),S=l;n.row(t=>{let n=(-.5+t/20)*Sy;return[y+A*n,p,b+j*n,S,e+n,v,x,C+f,Sy/2-Math.abs(n),Math.max(u,.001),f-a,c/g,-m/g,h/g]})}r.push({x:O+c*(a+.05)+A*e,y:_.levelM,z:k+h*(a+.05)+j*e,tx:c,tz:h,halfWidthM:.3})}M=Math.max(M,a)}o=M}t.sAcc=C,t.tau=S})}function zy(e,t=1){let n={w:new Iy,feet:[],mist:[],sAcc:0,tau:0,firstDrop:0,firstLip:0,firstFootS:0,mistIndex:0,nextMistS:2,every:t>0?Math.max(1,Math.round(1/t)):0};e.forEach((e,t)=>{t>0&&(n.sAcc+=Dy,n.nextMistS=n.sAcc+2),Ry(e,n)});let{w:r}=n;return{rows:r.rows,positions:Float32Array.from(r.positions),flow:Float32Array.from(r.flow),flowS:Float32Array.from(r.flowS),flowT:Float32Array.from(r.flowT),indices:Uint32Array.from(r.indices),sStart:0,sEnd:n.sAcc,sLip:n.firstLip,sFoot:n.firstFootS,dropM:n.firstDrop,rocks:[],cheeks:[],mist:n.mist,plume:null,feet:n.feet,iceScale:Oy,endIce:!1}}function By(e){return{id:e.id,x:e.x,z:e.z,yawDeg:e.yawDeg,baseY:e.baseY,chambers:e.chambers.map(e=>({fromM:e.fromM,toM:e.toM,levelM:e.levelM,flow:e.flow,...e.gate?{gate:{openM:e.gate.openM,...e.gate.jets===void 0?{}:{jets:e.gate.jets}}}:{},...e.speedMps===void 0?{}:{speedMps:e.speedMps}})),...e.frozen?{frozen:!0}:{}}}function Vy(e){return Fy(By(e),t=>[Se(e.minus.edgeQ,t),Se(e.plus.edgeQ,t)])}function Hy(e){return e.map(Vy)}var Uy=70,Wy=`
float life = 0.55 + 0.5 * aSeed.y;
float ph = fract(uSplashTime / life + aSeed.z);
float tt = ph * life;
vec3 footT = vec3(aFootT.x, 0.0, aFootT.y);
vec3 footR = vec3(aFootT.y, 0.0, -aFootT.x);
vec3 base = aFootO.xyz + footR * ((aSeed.x * 2.0 - 1.0) * aFootO.w);
vec3 dir = normalize(footT * (0.4 + aSeed.z) + footR * (aSeed.w - 0.5) * 1.4);
vec3 c = base + dir * (0.5 + 1.2 * aSeed.y) * tt + vec3(0.0, (1.4 + 2.2 * aSeed.w) * tt - 4.9 * tt * tt, 0.0);
float size = (0.04 + 0.06 * aSeed.x) * (1.0 - 0.5 * ph);
vec4 mvPosition = modelViewMatrix * vec4(c, 1.0);
mvPosition.xy += position.xy * size;
gl_Position = projectionMatrix * mvPosition;
vSplashA = (1.0 - ph * ph) * step(aFootO.y - 0.05, c.y);
vSplashUv = position.xy;
`,Gy=6,Ky=12,qy=30,Jy=`
uniform float uWaterTime;
uniform float uWRelief;
uniform vec4 uWaterRocks[${Gy}];
float wHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float wNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x),
             mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float wPattern(vec2 p) {
  return wNoise(p) * 0.65 + wNoise(p * 2.13 + vec2(5.2, 1.3)) * 0.35;
}
// Vågor och virvlar (−0,5–0,5) i q = (restid τ, tvärs m): bruset följer strömmen (τ − t) och förvrids av ett långsammare
// brus (virvlarna), som utvecklas fortare där det går fort; i lugnt vatten nedströms rullar det sakta.
float wTurb(vec2 q, float speed) {
  float t = uWaterTime;
  float evolve = t * (0.2 + 0.45 * speed);
  vec2 p = vec2((q.x - t) * 0.5, q.y * 1.5);
  vec2 warp = vec2(wNoise(p * 0.7 + vec2(0.0, evolve * 0.5)), wNoise(p * 0.7 + vec2(5.2, 1.3 - evolve * 0.5)));
  p += (warp - 0.5) * 1.8;
  return wNoise(p + vec2(evolve * 0.35, 0.0)) * 0.6
    + wNoise(p * 2.3 + vec2(1.7, -evolve * 0.6)) * 0.3
    + wNoise(p * 4.9 + vec2(3.1, evolve)) * 0.1 - 0.5;
}
// Vågorna med skummets kokande vid foten: virvlarna utvecklas fortare där fallet slår ned.
float wTurbAt(vec4 flow) {
  return wTurb(flow.xy, flow.z + 1.5 * min(flow.w, 1.0));
}
// Fallets skiva fladdrar (omgång 3): hörnen rör sig längs normalen, mer mot foten och mot kanterna.
float wFlutter(vec2 q, float sheet, float shore) {
  if (sheet <= 0.0) return 0.0;
  float n = wNoise(vec2(q.y * 2.5, sheet * 3.0 - uWaterTime * 3.0)) - 0.5;
  return uWRelief * (0.03 + 0.06 * sheet + 0.05 * (1.0 - smoothstep(0.0, 0.8, shore))) * 2.0 * n;
}
// Svallvågorna nedanför foten (omgång 4): stående vågor tvärs strömmen, böjda som en plog, som står still i s och
// pulserar svagt; avklingande över cirka 7 m. Ger (sinus, hölje).
vec2 wSwellSE(float s, float down, float a) {
  float env = down < 0.0 ? 0.0 : smoothstep(0.0, 1.0, down) * exp(-down / 7.0);
  float phase = s * 2.2 + abs(a) * 0.9 + 0.6 * sin(uWaterTime * 1.3 + s);
  return vec2(sin(phase), env);
}
float wSwell(float s, float down, float a, float shore) {
  vec2 se = wSwellSE(s, down, a);
  return uWRelief * 0.12 * se.y * se.x * smoothstep(0.0, 0.6, shore);
}
// Volymen kring stenarna (omgång 4, produktägaren: "mer djup"): vattnet välver sig över stenen (en kudde strax uppströms
// och över den) och står i vågor efter den, som pulserar svagt. Höjd i meter.
float wRockH(float s, float a) {
  float h = 0.0;
  for (int i = 0; i < ${Gy}; i++) {
    vec4 r = uWaterRocks[i];
    if (r.z <= 0.0) continue;
    vec2 d = vec2(s - r.x, a - r.y);
    vec2 dp = vec2(d.x + r.z * 0.3, d.y);
    h += 0.11 * exp(-dot(dp, dp) / (r.z * r.z * 2.2));
    if (d.x > 0.0) {
      float wake = exp(-d.x / 1.6) * exp(-d.y * d.y / (r.z * r.z * (1.0 + d.x)));
      h += 0.06 * sin(d.x * 5.0 - 0.6 + 0.4 * sin(uWaterTime * 2.0 + float(i))) * wake;
    }
  }
  return uWRelief * h;
}
// Hur grunt det är kring stenarna (0–1): ljusare och turkosare över och runt dem.
float wRockShallow(float s, float a) {
  float m = 0.0;
  for (int i = 0; i < ${Gy}; i++) {
    vec4 r = uWaterRocks[i];
    if (r.z <= 0.0) continue;
    vec2 d = vec2(s - r.x, a - r.y);
    m = max(m, exp(-dot(d, d) / (r.z * r.z * 3.5)));
  }
  return m;
}
// Reliefens höjd (m): större där det strömmar och i plymen, noll mot stränderna (kjolen ligger still), lägre i skivan.
float wAmp(float speed, float foam, float shore, float sheet) {
  // Omgång 4: större höjdskillnader där det strömmar (upp till 0,2 m), så att strömmen läses som volym.
  float a = mix(0.04, 0.2, smoothstep(0.4, 1.8, speed)) + 0.1 * min(foam, 1.0);
  return uWRelief * a * smoothstep(0.0, 0.6, shore) * (1.0 - 0.6 * step(0.001, sheet));
}
`,Yy=`
uniform vec3 uWaterDeep;
uniform vec3 uWaterFast;
uniform vec3 uWaterCrest;
uniform vec3 uWaterFoam;
uniform vec3 uWaterIce;
uniform vec3 uWaterLip;
uniform vec3 uSkyZenith;
uniform vec2 uWaterReach;
uniform float uWBands;
uniform float uWFoamSoft;
uniform float uWRipple;
uniform float uWIceSoft;
uniform float uWSky;
uniform float uWGlint;
uniform float uWLines;
uniform float uWStreaks;
uniform float uWRough;
uniform float uWSparkle;
uniform float uWScatter;
uniform float uWIceScale;
varying vec4 vFlow;
varying vec4 vFlowS;
varying vec3 vFlowT;
varying vec3 vFlowB;
${Jy}
`,Xy=`
#include <begin_vertex>
vFlow = aFlow;
vFlowS = aFlowS;
vFlowT = normalize(normalMatrix * aFlowT);
vFlowB = normalize(normalMatrix * cross(normal, aFlowT));
transformed += objectNormal * (wAmp(aFlow.z, aFlow.w, aFlowS.y, aFlowS.z) * wTurbAt(aFlow)
  + (wFlutter(aFlow.xy, aFlowS.z, aFlowS.y) + wSwell(aFlowS.x, aFlowS.w, aFlow.y, aFlowS.y)
    + wRockH(aFlowS.x, aFlow.y) * smoothstep(0.0, 0.4, aFlowS.y)) * step(0.0, aFlowS.y));
`,Zy=`
  float wSpeed = vFlow.z;
  float wFastT = smoothstep(0.45, 1.6, wSpeed);
  float wNear = 1.0 - smoothstep(${Ky.toFixed(1)}, ${qy.toFixed(1)}, length(vViewPosition));
  // Mönstret i restiden: τ − t flyttar sig nedströms med vattnets fart och sträcks ut där det går fort.
  vec2 wP = vec2((vFlow.x - uWaterTime) * 0.35, vFlow.y * 2.0);
  float wH = wPattern(wP);
  // Detaljen tonas bort där mönstret blir finare än bildpunkterna (långt bort), så att det inte flimrar.
  float wDetail = 1.0 - smoothstep(0.2, 0.7, fwidth(wP.x) + fwidth(wP.y));
  // Reliefen (samma vågor som i hörnen): dal 0, kam 1.
  float wAmpF = wAmp(wSpeed, vFlow.w, vFlowS.y, vFlowS.z);
  float wT0 = wTurbAt(vFlow);
  float wDetailR = 1.0 - smoothstep(0.5, 1.4, fwidth(vFlow.x * 0.5) + fwidth(vFlow.y * 1.5));
  float wCrest = clamp(wT0 * 2.4 + 0.5, 0.0, 1.0);
  float wCrestB = uWBands > 0.5 ? floor(wCrest * uWBands * 0.999) / max(uWBands - 1.0, 1.0) : wCrest;

  // Isen längs stränderna: bredare i lugnt vatten, smalare där det strömmar; kanten bruten med brus (isen står still).
  // I fallets skiva: iskanter vid sidorna, bredast vid krönet.
  float wIceN = wNoise(vec2(vFlowS.x * 0.7, vFlow.y > 0.0 ? 5.0 : 0.0));
  float wIceW = mix(0.85, 0.2, smoothstep(0.5, 1.6, wSpeed)) * uWIceScale;
  wIceW = max(wIceW, step(0.001, vFlowS.z) * (0.75 - 0.4 * vFlowS.z));
  // Nedanför foten är ån fylligare: iskanterna smalare där (omgång 4).
  float wBelow = vFlowS.w;
  wIceW *= 1.0 - 0.5 * step(0.0, wBelow) * exp(-max(wBelow, 0.0) / 20.0);
  float wEdge = wIceW * (0.5 + 0.9 * wIceN);
  // I skivan fladdrar iskanten (vattnet slår mot den), så att konturen inte står still.
  wEdge += step(0.001, vFlowS.z) * 0.18 * (wNoise(vec2(vFlowS.x * 5.0 - uWaterTime * 3.0, vFlow.y > 0.0 ? 1.0 : 4.0)) - 0.5);
  // Tvärs över i ändarna, där vattnet går in under isen.
  float wEndD = min(vFlowS.x - uWaterReach.x, uWaterReach.y - vFlowS.x);
  float wEndEdge = 1.0 + 0.9 * wNoise(vec2(vFlow.y * 1.7, vFlowS.x < 0.5 * (uWaterReach.x + uWaterReach.y) ? 3.0 : 9.0));
  float wIceD = min(vFlowS.y - wEdge, wEndD - wEndEdge);
  float wIce = 1.0 - smoothstep(-uWIceSoft, uWIceSoft, wIceD);
  // Iskantens ljusa läpp på isens sida.
  float wLip = smoothstep(-0.18 - uWIceSoft, -0.12, wIceD) * wIce;

  // Skummet: fallet och plymen (ur geometrin), en linje mot isen där det strömmar, stenarna och vågkammarna i forsen.
  float wFoamF = vFlow.w;
  wFoamF += (1.0 - smoothstep(0.0, 0.35, wIceD)) * smoothstep(0.7, 1.5, wSpeed) * 0.9;
  wFoamF += uWRelief * smoothstep(0.75, 0.95, wCrest) * wFastT * 0.5;
  float wSwirl = 0.0;
  for (int i = 0; i < ${Gy}; i++) {
    vec4 r = uWaterRocks[i];
    if (r.z <= 0.0) continue;
    vec2 d = vec2(vFlowS.x - r.x, vFlow.y - r.y);
    // Virvlar strax bakom stenen (omgång 4): ljusa spirallinjer som snurrar.
#ifndef WATER_SIMPLE
    if (wNear > 0.0 && d.x > -r.z && d.x < 3.0 && abs(d.y) < 1.5) {
      vec2 c = vec2(d.x - r.z * 1.6, d.y);
      float rr = length(c);
      float spiral = sin(atan(c.y, c.x) * 2.0 + rr * 9.0 - uWaterTime * 5.0);
      wSwirl = max(wSwirl, smoothstep(0.82, 0.97, spiral) * (1.0 - smoothstep(0.25, 1.1, rr)) * wNear);
    }
#endif
    float down = max(d.x, 0.0);
    float tail = d.x > 0.0 ? d.x * 0.28 : d.x * 1.1;
    float dd = length(vec2(tail, d.y / (1.0 + down * 0.12))) - r.z;
    wFoamF = max(wFoamF, (1.0 - smoothstep(0.0, 0.45, dd)) * exp(-down * 0.25) * 1.1);
  }
  // Foten kokar: skummet ändras med tiden (inte bara med strömmen) och klingar av över ett par meter.
  float wDown = vFlowS.w;
  float wBoil = step(-0.3, wDown) * exp(-max(wDown, 0.0) / 2.5);
  float wBoilN = wNoise(vec2(vFlow.y * 2.5, vFlowS.x * 2.0) + vec2(uWaterTime * 1.7, -uWaterTime * 2.3));
  wFoamF = max(wFoamF, wBoil * (0.55 + (wBoilN - 0.5) * 1.4));
  // Skumflak som driver nedströms med strömmen (omgång 4), flest nära foten, och skum på svallvågornas kammar.
  float wFlake = wNoise(vec2((vFlow.x - uWaterTime) * 0.7, vFlow.y * 1.1) + 13.0) * 0.7
    + wNoise(vec2((vFlow.x - uWaterTime) * 1.6, vFlow.y * 2.6) + 5.0) * 0.3;
  float wFlakeAmt = uWRelief * (wBelow > 0.0 ? 0.3 + 0.8 * exp(-wBelow / 18.0) : 0.15);
  wFoamF = max(wFoamF, smoothstep(0.64, 0.7, wFlake) * wFlakeAmt);
  vec2 wSw = wSwellSE(vFlowS.x, vFlowS.w, vFlow.y);
  wFoamF += uWRelief * smoothstep(0.55, 0.95, wSw.x) * wSw.y * 0.9;
  // Utdraget längs strömmen (strimmor, inte prickar); i skivan går τ långsamt, så strimmorna står lodrätt.
  float wFn = wPattern(vec2((vFlow.x - uWaterTime) * 0.5, vFlow.y * 3.5) + 3.7);
  vec3 wFoamCol = uWaterFoam;
  float wFoam = smoothstep(0.5 - uWFoamSoft, 0.5 + uWFoamSoft, wFoamF + (wFn - 0.5) * 0.9) * (1.0 - wIce);

  // Vattnet: mörkt i lugnt vatten, ljusare där det strömmar och grunt mot isen; valörer (A) eller mjukt. Med relief:
  // turkosa vågkammar mot mörka dalar (färgspelet), i valörer.
  vec3 wCol = mix(uWaterDeep, uWaterFast, wFastT);
  float wShallow = 1.0 - smoothstep(0.0, 0.9, wIceD);
  wCol = mix(wCol, mix(uWaterFast * 1.25, uWaterCrest, min(uWRelief, 1.0)), wShallow * 0.45);
  wCol = mix(wCol, uWaterCrest, wCrestB * 0.7 * min(uWRelief, 1.0) * mix(0.6, 1.0, wFastT));
  float wTone = uWBands > 0.5 ? floor(wH * uWBands) / max(uWBands - 1.0, 1.0) : wH;
  wCol *= 0.8 + 0.4 * mix(0.5, wTone, wDetail);
  // Strömstrecken: ljusa, utdragna stråk som följer strömmen.
  float wSt = wNoise(vec2((vFlow.x - uWaterTime) * 0.22, vFlow.y * 3.2) + 11.0);
  float wStreak = smoothstep(0.7, 0.74 + uWFoamSoft * 0.5, wSt) * uWStreaks * wDetail;
  wCol = mix(wCol, uWaterFast * 2.0, wStreak * 0.6);
  wCol = mix(wCol, uWaterCrest * 1.6, wSwirl * 0.7 * min(uWRelief, 1.0));
  // Djupet (omgång 4): djupt mitt i ån och i bassängen under foten (mörkare och mättat), grunt mot stränderna och
  // över stenarna (ljusare och turkosare), med bottenstenar som skymtar i det grunda och gungar lite med vågorna.
  float wRel = min(uWRelief, 1.0);
  float wDeep = smoothstep(0.2, 1.5, vFlowS.y) * (1.0 - wRockShallow(vFlowS.x, vFlow.y));
  wDeep = clamp(wDeep + 0.35 * step(0.0, wBelow) * exp(-max(wBelow, 0.0) / 6.0), 0.0, 1.0);
  float wShal = 1.0 - wDeep;
  wCol = mix(wCol, uWaterCrest * 1.15, wShal * 0.5 * wRel);
  wCol = mix(wCol, uWaterDeep * vec3(0.7, 0.8, 0.95), wDeep * 0.35 * wRel);
#ifndef WATER_SIMPLE
  if (wNear > 0.0) {
    vec2 wBed = vWorldPos.xz * 1.8 + 0.12 * sin(uWaterTime * 1.7 + vWorldPos.zx * 2.3);
    float wPebble = smoothstep(0.6, 0.66, wNoise(wBed)) * 0.7 + smoothstep(0.68, 0.72, wNoise(wBed * 2.1 + 9.0)) * 0.3;
    wCol = mix(wCol, wCol * 0.5, wPebble * smoothstep(0.35, 0.9, wShal) * 0.7 * wRel * wDetail * wNear);
  }
#endif
  vec3 wIceCol = mix(uWaterIce * (0.92 + 0.1 * wNoise(vFlowS.xy * 1.7)), uWaterLip, wLip);
  // Fallets skiva (omgång 3): strimmor och ljusa band som faller och accelererar mot foten. Koordinaten är fallets
  // tid √u (u = 0 vid krönet, 1 vid foten): lika steg i tid blir allt längre steg nedåt. Glasig, mörk och tunn vid
  // krönet där vattnet välter över, vit och sönderslagen längre ned.
  if (vFlowS.z > 0.0) {
    float wTf = sqrt(vFlowS.z);
    float wFall = wTf * 3.0 - uWaterTime * 2.4;
    // Strimmorna står kvar (formas om långsamt); de ljusa banden bär rörelsen nedåt.
    float wStr = wNoise(vec2(vFlow.y * 4.0, wTf * 0.6 - uWaterTime * 0.25));
    float wBand = wNoise(vec2(vFlow.y * 1.3 + 2.0, wFall * 1.6));
    float wBroken = smoothstep(0.12, 0.85, vFlowS.z);
    float wSheetF = wBroken * 0.62 + (wStr - 0.5) * 1.0 + (wBand - 0.5) * 1.0 * wBroken;
    wFoam = smoothstep(0.5 - uWFoamSoft, 0.5 + uWFoamSoft, wSheetF) * (1.0 - wIce);
    float wGlassLine = smoothstep(0.6, 0.64, wStr) * (1.0 - wBroken);
    wCol = mix(uWaterDeep, uWaterCrest, 0.3 + 0.45 * wBand);
    wCol = mix(wCol, uWaterCrest * 1.7, wGlassLine);
    // Skummet i skivan är inte jämnvitt: ljusa band som faller, gråblått mellan dem.
    wFoamCol = uWaterFoam * (0.66 + 0.45 * smoothstep(0.35, 0.75, wBand));
  }
  diffuseColor.rgb = mix(mix(wCol, wFoamCol, wFoam), wIceCol, wIce);
  float wOpen = (1.0 - wFoam) * (1.0 - wIce);
`,Qy=`
  roughnessFactor = mix(0.9, uWRough, wOpen);
`,$y=`
  {
    float e = 0.04;
    float hx = wPattern(wP + vec2(e, 0.0));
    float hy = wPattern(wP + vec2(0.0, e));
    float amp = uWRipple * 0.05 * (0.6 + 0.4 * wFastT) * wDetail * (1.0 - wIce);
    float dHds = (hx - wH) / e * 0.35 / max(wSpeed, 0.3) * amp;
    float dHda = (hy - wH) / e * 2.0 * amp;
    float er = 0.05;
#ifndef WATER_SIMPLE
    // Reliefens och stenarnas lutning längs (s) och tvärs (a) ur skärmens derivator (beta-2, VA-04): ingen extra
    // brusberäkning. J är (s, a) per bildpunkt; lutningen g = J⁻¹ · (df/dx, df/dy). Begränsad, så att kanter och
    // strykande vinklar (J nästan singulär) inte ger spikar; tonas ut på avstånd som förut.
    {
      float rk0 = wRockH(vFlowS.x, vFlow.y);
      vec2 qx = dFdx(vec2(vFlowS.x, vFlow.y));
      vec2 qy = dFdy(vec2(vFlowS.x, vFlow.y));
      float det = qx.x * qy.y - qx.y * qy.x;
      float inv = abs(det) > 1e-9 ? 1.0 / det : 0.0;
      vec2 dT = vec2(dFdx(wT0), dFdy(wT0));
      vec2 dR = vec2(dFdx(rk0), dFdy(rk0));
      vec2 gT = clamp(vec2(dT.x * qy.y - dT.y * qx.y, dT.y * qx.x - dT.x * qy.x) * inv, -8.0, 8.0);
      vec2 gR = clamp(vec2(dR.x * qy.y - dR.y * qx.y, dR.y * qx.x - dR.x * qy.x) * inv, -3.0, 3.0);
      float relief = wAmpF * wDetailR * (1.0 - wIce) * wNear;
      float rkW = (1.0 - wIce) * wNear;
      dHds += gT.x * relief + gR.x * rkW;
      dHda += gT.y * relief + gR.y * rkW;
    }
#endif
    float sw0 = wSwell(vFlowS.x, vFlowS.w, vFlow.y, vFlowS.y);
    dHds += (wSwell(vFlowS.x + er, vFlowS.w + er, vFlow.y, vFlowS.y) - sw0) / er * (1.0 - wIce);
    dHda += (wSwell(vFlowS.x, vFlowS.w, vFlow.y + er, vFlowS.y) - sw0) / er * (1.0 - wIce);
    normal = normalize(normal - dHds * normalize(vFlowT) - dHda * normalize(vFlowB));
  }
`,eb=`
  totalEmissiveRadiance += uWaterCrest * (0.25 + 0.75 * wCrestB) * uWScatter * wOpen
    * (0.15 + dot(uFogColor, vec3(0.3, 0.59, 0.11)));
`,tb=`
  {
    vec3 wV = normalize(vViewPosition);
    vec3 wNw = inverseTransformDirection(normal, viewMatrix);
    vec3 wVw = inverseTransformDirection(wV, viewMatrix);
    vec3 wR = reflect(-wVw, wNw);
    float wNv = clamp(dot(normal, wV), 0.0, 1.0);
    float wFres = uWSky * (0.06 + 0.94 * pow(1.0 - wNv, 4.0));
    vec3 wSky = mix(uFogColor, uSkyZenith, smoothstep(0.05, 0.7, wR.y));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, wSky, wFres * wOpen);
    float wLineW = fwidth(wH) * 1.2 + 0.008;
    // Brutna i streck längs strömmen, så att de läses som rörelse och inte som sprickor i is.
    float wDash = smoothstep(0.42, 0.58, wNoise(vec2((vFlow.x - uWaterTime) * 0.6, vFlow.y * 0.9) + 7.0));
    float wLine = (1.0 - smoothstep(0.0, wLineW, abs(wH - 0.62))) * wDash * uWLines * wDetail * wOpen;
    gl_FragColor.rgb = mix(gl_FragColor.rgb, wSky * 1.25 + 0.04, wLine * 0.8);
    float wSunUp = smoothstep(-0.02, 0.08, uSunDir.y);
    float wMoonUp = smoothstep(-0.02, 0.08, uMoonDir.y) * (1.0 - 0.7 * wSunUp);
    float wLs = max(dot(wR, uSunDir), 0.0);
    float wLm = max(dot(wR, uMoonDir), 0.0);
    vec3 wMoonCol = vec3(0.82, 0.88, 1.0);
    float wGlint = smoothstep(0.975, 0.99, wLs) * wSunUp;
    float wGlintM = smoothstep(0.975, 0.99, wLm) * wMoonUp;
    gl_FragColor.rgb += (uFogSunColor * wGlint + wMoonCol * wGlintM) * uWGlint * wOpen;
#ifndef WATER_SIMPLE
    // Glittret: en rund prick på ett slumpat ställe i var femte cell, som tänds och släcks; cellerna följer strömmen
    // (utdragna där det går fort). Mot solen, månen och den ljusa horisonten (skymningen).
    vec2 wSq = vec2((vFlow.x - uWaterTime) * 4.0, vFlow.y * 7.0);
    vec2 wCell = floor(wSq);
    float wTw = wHash(wCell + floor(uWaterTime * 4.0 + wHash(wCell.yx) * 9.0));
    vec2 wDotAt = vec2(wHash(wCell + 3.1), wHash(wCell + 7.7)) * 0.6 + 0.2;
    float wDotR = length(fract(wSq) - wDotAt);
    float wSpark = step(0.8, wTw) * (1.0 - smoothstep(0.1, 0.1 + max(fwidth(wDotR), 0.04), wDotR));
    float wLobe = smoothstep(0.7, 0.95, wLs) * wSunUp;
    float wLobeM = smoothstep(0.7, 0.95, wLm) * wMoonUp;
    float wLobeH = (1.0 - smoothstep(0.0, 0.25, abs(wR.y))) * 0.6;
    gl_FragColor.rgb += (uFogSunColor * wLobe + wMoonCol * wLobeM + (uFogColor * 1.3 + 0.1) * wLobeH)
      * wSpark * uWSparkle * wOpen * wDetailR * wNear * 1.3;
#endif
  }
`;function nb(e){let t=new V;return t.setAttribute(`position`,new K(e.positions,3)),t.setAttribute(`aFlow`,new K(e.flow,4)),t.setAttribute(`aFlowS`,new K(e.flowS,4)),t.setAttribute(`aFlowT`,new K(e.flowT,3)),t.setIndex(new K(e.indices,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function rb(){let e=new _t(1,2),t=e.getAttribute(`position`),n=new Float32Array(t.count*3),r=new B(`#5b5f66`),i=new B(`#43474e`),a=new B(`#f2f6fb`),o=new I;for(let e=0;e<t.count;e++){o.fromBufferAttribute(t,e);let s=1+.16*Math.sin(o.x*5.1+o.z*3.7)*Math.cos(o.y*4.3-o.x*2.2);o.multiplyScalar(s),t.setXYZ(e,o.x,o.y,o.z);let c=o.y/o.length(),l=c>.5+.12*Math.sin(o.x*6.3+o.z*2.9)*Math.cos(o.z*5.1-o.x*1.7)?a:c>.05?r:i;n[3*e]=l.r,n[3*e+1]=l.g,n[3*e+2]=l.b}return e.setAttribute(`color`,new K(n,3)),e.computeVertexNormals(),e}var ib=class{group=new dt;geometries=[];materials=[];splash=[];splashDay=new B(`#f4f8fc`);splashDusk=new B(`#8f9cad`);uniforms;mist=[];time={value:0};motion;constructor(e,t,n,r,i=[]){this.group.name=`open-water`,this.uniforms=t;let a=Kn[n];this.motion=a.motion;let o=Xn[r],s=[];for(let t of e.waterways?.falls??[]){let n=Mn(e,t,a.mist);n&&s.push(n)}i.length>0&&s.push(zy(i,a.mist));for(let i of s){this.addWater(i,t,n,r,a.ripple,a.relief),this.addRocks(i,t);let s=o.relief>0?i.mist:i.mist.filter(e=>!e.driftDir);if(s.length>0){let e=new dy(s,Qn(o),t,`open-water-mist`);this.mist.push(e),this.group.add(e.mesh)}if(o.relief>0&&i.plume){let e=new dy(i.plume.sources,Pn(i.plume.heightM),t,`open-water-plume`);this.mist.push(e),this.group.add(e.mesh)}o.relief>0&&this.addSplash(i,Math.round(Uy*a.mist),e.seed)}}addSplash(e,t,n){let r=t*e.feet.length;if(r<=0)return;let i=new sn(1,1),a=new Float32Array(r*4),o=new Float32Array(r*4),s=new Float32Array(r*2),c=F(n,`open-water-splash`);for(let e=0;e<a.length;e++)a[e]=c.next();for(let n=0;n<r;n++){let r=e.feet[Math.floor(n/t)];o.set([r.x,r.y,r.z,r.halfWidthM],n*4),s.set([r.tx,r.tz],n*2)}i.setAttribute(`aSeed`,new Mt(a,4)),i.setAttribute(`aFootO`,new Mt(o,4)),i.setAttribute(`aFootT`,new Mt(s,2));let l=new Zt({color:this.splashDay,transparent:!0,depthWrite:!1}),u={uSplashTime:this.time};l.onBeforeCompile=e=>{Object.assign(e.uniforms,u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aSeed;
attribute vec4 aFootO;
attribute vec2 aFootT;
uniform float uSplashTime;
varying float vSplashA;
varying vec2 vSplashUv;`).replace(`#include <project_vertex>`,Wy),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSplashA;
varying vec2 vSplashUv;`).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
diffuseColor.a *= vSplashA * (1.0 - smoothstep(0.3, 0.5, length(vSplashUv)));`)},l.customProgramCacheKey=()=>`open-water-splash`;let d=new R(i,l,r);d.name=`open-water-splash`,d.frustumCulled=!1,d.renderOrder=2,d.onBeforeRender=(e,t,n,i,a)=>{d.count=a===l?r:0},this.geometries.push(i),this.materials.push(l),this.splash.push(l),this.group.add(d)}addWater(e,t,n,r,i,a){let o=Xn[r],s=nb(e),c=Ge(new W({color:`#ffffff`,roughness:o.roughness,metalness:0}),t),l=[];for(let t=0;t<Gy;t++){let n=e.rocks[t];l.push(n?new Pt(n.sM,n.acrossM,n.radiusM,0):new Pt(0,0,0,0))}let u={uWaterTime:this.time,uWaterDeep:{value:new B(o.deep)},uWaterFast:{value:new B(o.fast)},uWaterCrest:{value:new B(o.crest)},uWaterFoam:{value:new B(o.foam)},uWaterIce:{value:new B(o.ice)},uWaterLip:{value:new B(o.lip)},uSkyZenith:t.uSkyZenith,uWaterReach:{value:e.endIce?[e.sStart,e.sEnd]:[-1e5,1e5]},uWIceScale:{value:e.iceScale},uWaterRocks:{value:l},uWBands:{value:o.bands>0&&n===`low`?o.bands-1:o.bands},uWFoamSoft:{value:o.foamSoft},uWRipple:{value:o.ripple*i},uWIceSoft:{value:o.iceSoft},uWSky:{value:o.sky},uWGlint:{value:o.glint},uWLines:{value:o.lines},uWStreaks:{value:o.streaks},uWRough:{value:o.roughness},uWRelief:{value:o.relief*a},uWSparkle:{value:o.sparkle},uWScatter:{value:o.scatter}},d=c.onBeforeCompile;c.onBeforeCompile=(e,t)=>{d(e,t),Object.assign(e.uniforms,u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec4 aFlow;\nattribute vec4 aFlowS;\nattribute vec3 aFlowT;\nvarying vec4 vFlow;\nvarying vec4 vFlowS;\nvarying vec3 vFlowT;\nvarying vec3 vFlowB;\n${Jy}`).replace(`#include <begin_vertex>`,Xy),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Yy}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${Zy}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>\n${Qy}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${$y}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${eb}`).replace(`gl_FragColor.rgb = worldFog(`,`${tb}\n      gl_FragColor.rgb = worldFog(`)};let f=c.customProgramCacheKey,p=n===`low`||n===`medium`;p&&(c.defines={...c.defines,WATER_SIMPLE:``}),c.customProgramCacheKey=()=>`${f.call(c)}-open-water${p?`-simple`:``}`;let m=new U(s,c);m.name=`open-water-surface`,m.receiveShadow=!0,this.geometries.push(s),this.materials.push(c),this.group.add(m)}addRocks(e,t){let n=[...e.rocks,...e.cheeks];if(n.length===0)return;let r=rb(),i=Ge(new W({color:`#ffffff`,vertexColors:!0,roughness:.92}),t),a=new R(r,i,n.length);a.name=`open-water-rocks`,a.receiveShadow=!0;let o=new H,s=new Jt,c=new I,l=new I,u=new I(0,1,0),d=new B,f=n.some(e=>e.tint!==void 0);n.forEach((e,t)=>{s.setFromAxisAngle(u,e.yaw),c.set(e.x,e.y,e.z),e.size?l.set(e.size[0],e.size[1],e.size[2]):l.set(e.radiusM*1.15,e.radiusM*.75,e.radiusM),a.setMatrixAt(t,o.compose(c,s,l)),f&&a.setColorAt(t,d.setScalar(e.tint??1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.computeBoundingSphere(),this.geometries.push(r),this.materials.push(i),this.group.add(a)}update(e,t){this.time.value=t/1e3*this.motion;let n=this.uniforms.uWindowGlow.value;for(let e of this.splash)e.color.lerpColors(this.splashDay,this.splashDusk,n);for(let n of this.mist)n.update(e,t)}dispose(){for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();for(let e of this.mist)e.dispose();this.group.clear()}},ab=40,ob=0,sb=60,cb=12,lb=[10,5.4,1],ub=[{openM:8.4,jets:2},{openM:4.8,jets:2}],db=.8,fb=.6;function pb(e){let t=ob+sb*lb.length/2,n=1/0,r=-1/0;for(let i=t-sb*lb.length;i<=t;i+=5)for(let t=28;t<=52;t+=4){let a=e(t,i);n=Math.min(n,a),r=Math.max(r,a)}return{minM:n,maxM:r}}function mb(e){let t=ob+sb*lb.length/2,n=pb(e).maxM;return{id:`provtrappa`,chambers:lb.map((e,r)=>({x:ab,z:t-sb*(r+.5),yaw:Math.PI,lengthM:sb,widthM:cb,levelM:n+e,speedMps:.5})),gates:ub.map(e=>({...e}))}}function hb(e,t){let n=[];return e.chambers.forEach((r,i)=>{let a=r.widthM/2,o=t-1,s=r.levelM-.4,c=r.lengthM/2;n.push({x:r.x,y:(s+o)/2,z:r.z,hx:a+db,hy:(s-o)/2,hz:c,yaw:r.yaw});let l=r.levelM+fb;for(let e of[-1,1]){let t=e*(a+db/2);n.push({x:r.x+Math.cos(r.yaw)*t,y:(l+o)/2,z:r.z-Math.sin(r.yaw)*t,hx:db/2,hy:(l-o)/2,hz:c,yaw:r.yaw})}let u=e.gates[i],d=e.chambers[i+1];if(u&&d){let e=Math.min(u.openM,r.widthM,d.widthM),t=(r.widthM-e)/2,i=r.x+Math.sin(r.yaw)*c,o=r.z+Math.cos(r.yaw)*c;if(t>.05)for(let e of[-1,1]){let s=e*(a-t/2);n.push({x:i+Math.cos(r.yaw)*s,y:(l+d.levelM)/2,z:o-Math.sin(r.yaw)*s,hx:t/2,hy:(l-d.levelM)/2,hz:db/2,yaw:r.yaw})}}}),n}var gb=class{mesh;geometry=new G(2,2,2);material;constructor(e,t){this.material=Ge(new W({color:new B(`#8b8f94`),roughness:.9}),t),this.mesh=new R(this.geometry,this.material,e.length),this.mesh.name=`provtrappa`,this.mesh.receiveShadow=!0,this.mesh.castShadow=!0;let n=new H,r=new Jt,i=new I,a=new I,o=new I(0,1,0);e.forEach((e,t)=>{r.setFromAxisAngle(o,e.yaw),this.mesh.setMatrixAt(t,n.compose(i.set(e.x,e.y,e.z),r,a.set(e.hx,e.hy,e.hz)))}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.computeBoundingSphere()}dispose(){this.geometry.dispose(),this.material.dispose(),this.mesh.dispose()}},_b=e=>e?.dispose(),vb=e=>e?.dispose();function yb({styleId:e,terrain:t,uniforms:n,quality:r,getTimeMs:i}){let a=(0,q.useMemo)(()=>t.id===`testvarld`?[mb((e,n)=>t.heightAt(e,n))]:[],[t]),o=(0,q.useMemo)(()=>Hy(t.canals?.canals??[]),[t]),s=(0,q.useMemo)(()=>e&&(t.waterways?.falls.length||a.length||o.length)?new ib(t,n,r,e,[...a,...o]):o.length===0?null:new ib({waterways:null,heightAt:t.heightAt.bind(t),seed:t.seed},n,r,`d`,o),[t,n,r,e,a,o]),c=(0,q.useMemo)(()=>e&&a[0]?new gb(hb(a[0],pb((e,n)=>t.heightAt(e,n)).minM),n):null,[t,n,e,a]);Mr(c,vb),Mr(s,_b);let l=Dr();return hr(({camera:e})=>s?.update(l.local(e),i()),-.3),s?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`primitive`,{object:s.group}),c?(0,J.jsx)(`primitive`,{object:c.mesh}):null]}):null}var bb={low:{crowd:0,smoke:!1},medium:{crowd:.5,smoke:!0},high:{crowd:1,smoke:!0},ultra:{crowd:1,smoke:!0}},xb={puffs:12,lifeS:12,riseM:9,driftM:5,sizeM:.9,growM:4.2,wobbleM:.4,opacity:.5,color:`#a4a9b3`,rangeM:1100},Sb=[`#b8282d`,`#1f3d7a`,`#2f6b45`,`#e0a92a`,`#6b2f7a`,`#d8642a`,`#2a8a8c`,`#e6e2d8`,`#30343c`,`#8a1f3a`,`#4f86c6`,`#5b6a3a`,`#c84a7e`,`#7a4a2a`,`#d6d63a`,`#3a4f6e`].map(e=>new B(e)),Cb=[`#c7322b`,`#f1ede4`,`#1f3d7a`,`#e0a92a`,`#2f6b45`,`#30343c`,`#d8642a`,`#4f86c6`].map(e=>new B(e)),$={board:new B(`#f4f1e8`),green:new B(`#1f5a3a`),red:new B(`#b3261e`),post:new B(`#3a3f46`),snow:new B(`#f1f5fb`),pole:new B(`#e9e6de`),blue:new B(`#1d4f9a`),yellow:new B(`#f2c230`),white:new B(`#f1f3f5`),legs:new B(`#24262c`),skin:new B(`#e0b393`),jacket:new B(`#ffffff`)};function wb(e){if(e.fences.length===0&&e.flags.length===0)return null;let t=new v,n=m();for(let r of e.fences){let e=(e,t)=>{r.trail.sampleAt(e,n);let i=n.position;return[i.x+n.right.x*r.lateralM,i.y+t,i.z+n.right.z*r.lateralM]},i=Math.max(Math.round((r.toM-r.fromM)/2.4),1);for(let n=0;n<=i;n++){let a=r.fromM+(r.toM-r.fromM)*n/i;if(t.beam(e(a,-.3),e(a,1.12),.07,.07,$.post,$.snow),n===i)continue;let o=r.fromM+(r.toM-r.fromM)*(n+1)/i;t.beam(e(a,.6),e(o,.6),.04,.82,$.board),t.beam(e(a,1.03),e(o,1.03),.05,.08,$.green,$.snow),t.beam(e(a,.17),e(o,.17),.05,.06,$.red)}}if(e.finishLine){let{trail:r,sM:i}=e.finishLine,a=r.widthM/2+.3;for(let[e,o,s]of[[0,.32,$.red],[-.26,.1,$.white],[.26,.1,$.white]]){let c=(e,t)=>{r.sampleAt(e,n);let i=n.position;return[i.x+n.right.x*t,i.y+.035,i.z+n.right.z*t]},l=i+e-o/2,u=i+e+o/2;t.quad(c(l,-a),c(u,-a),c(u,a),c(l,a),s)}}for(let n of e.flags)Tb(t,n);return t.build()}function Tb(e,t){let n=t.y+6.2;e.beam([t.x,t.y-.2,t.z],[t.x,n,t.z],.09,.09,$.pole,$.snow),e.beam([t.x,n+.02,t.z],[t.x,n+.14,t.z],.16,.16,$.yellow);let r=Math.cos(t.yaw),i=-Math.sin(t.yaw),a=Math.sin(t.yaw),o=Math.cos(t.yaw),s=1.7,c=(e,n)=>t.design===0?e>=5&&e<7||n>=4&&n<6?$.yellow:$.blue:t.design===1?n<5?$.red:$.yellow:n%4<2?$.green:$.white,l=(e,c,l)=>{let u=e/16,d=Math.sin(u*5+t.yaw*3)*.12*u;return[t.x+r*(.05+u*s)+a*(d+l*.004),n-.08-c/10*1.06-u*u*.08,t.z+i*(.05+u*s)+o*(d+l*.004)]};for(let t=0;t<16;t++)for(let n=0;n<10;n++){let r=c(t,n);e.quad(l(t,n+1,1),l(t+1,n+1,1),l(t+1,n,1),l(t,n,1),r),e.quad(l(t+1,n+1,-1),l(t,n+1,-1),l(t,n,-1),l(t+1,n,-1),r)}}function Eb(e){let t=new v,n=(e,n,r,i,a,o,s)=>t.beam([e,n-a/2,r],[e,n+a/2,r],i,o,s);return e===`body`?(n(-.1,.42,0,.15,.84,.2,$.legs),n(.1,.42,0,.15,.84,.2,$.legs),n(0,1.14,0,.46,.66,.28,$.jacket),n(0,1.5,0,.16,.1,.16,$.jacket)):e===`head`?n(0,1.65,0,.21,.25,.23,$.skin):e===`hat`?(n(0,1.8,0,.23,.12,.25,$.jacket),n(0,1.9,0,.1,.08,.1,$.jacket)):(n(0,.3,0,.12,.6,.13,$.jacket),n(0,.65,0,.11,.12,.12,$.legs)),t.build()}var Db=class{group=new dt;owned=[];people;crowdMeshes=[];armL=null;armR=null;smoke=null;chimneys;center=new I;m=new H;q=new Jt;e=new wt;p=new I;s=new I;shoulder=new H;base=new H;constructor(e,t,n){this.group.name=`town-decor`;let r=bb[n],i=Ge(new W({vertexColors:!0,roughness:.85,metalness:0,side:2}),t);this.owned.push(i);let a=wb(e);if(a){let e=new U(a,i);e.name=`town-static`,e.castShadow=!0,e.receiveShadow=!0,e.matrixAutoUpdate=!1,this.group.add(e),this.owned.push(a)}this.people=e.crowd.filter(e=>e.rank<r.crowd),this.chimneys=r.smoke?e.chimneys:[];for(let e of[...this.people,...this.chimneys])this.center.add(this.p.set(e.x,e.y,e.z));let o=this.people.length+this.chimneys.length;if(o>0&&this.center.multiplyScalar(1/o),this.people.length>0){let e=Ge(new W({vertexColors:!0,roughness:.9,metalness:0}),t);this.owned.push(e);let n=(t,n)=>{let r=Eb(t),i=new R(r,e,this.people.length);return i.name=`town-crowd-${t}`,i.castShadow=t===`body`,i.receiveShadow=!0,this.people.forEach((e,t)=>i.setColorAt(t,n(t))),this.owned.push(r,i),this.group.add(i),i},r=e=>Sb[this.people[e].jacket%Sb.length],i=n(`body`,r),a=n(`head`,()=>$.white),o=n(`hat`,e=>Cb[this.people[e].hat%Cb.length]);this.armL=n(`arm`,r),this.armR=n(`arm`,r),this.armL.instanceMatrix.setUsage(St),this.armR.instanceMatrix.setUsage(St),this.people.forEach((e,t)=>{this.e.set(0,e.yaw,0),this.q.setFromEuler(this.e),this.m.compose(this.p.set(e.x,e.y,e.z),this.q,this.s.setScalar(e.scale));for(let e of[i,a,o])e.setMatrixAt(t,this.m)}),this.crowdMeshes.push(i,a,o,this.armL,this.armR)}this.chimneys.length>0&&(this.smoke=new dy(this.chimneys,xb,t,`town-smoke`),this.group.add(this.smoke.mesh),this.owned.push(this.smoke))}update(e,t){let n=e.position.distanceTo(this.center),r=t/1e3,i=n<650;for(let e of this.crowdMeshes)e.visible=i;if(i&&this.armL&&this.armR){for(let e=0;e<this.people.length;e++){let t=this.people[e];this.e.set(0,t.yaw,0),this.q.setFromEuler(this.e),this.base.compose(this.p.set(t.x,t.y,t.z),this.q,this.s.setScalar(t.scale));let n=.5+.5*Math.sin((r*(2.2+t.phase)+t.phase*6.28)*2.1),i=t.jacket%3==0;for(let[t,r]of[[this.armL,-1],[this.armR,1]])i?this.e.set(1.25,0,r*(.12+.2*n)):this.e.set(.15,0,-r*(.3+.45*n)),this.q.setFromEuler(this.e),this.shoulder.compose(this.p.set(r*.27,1.42,0),this.q,this.s.setScalar(1)),this.m.multiplyMatrices(this.base,this.shoulder),t.setMatrixAt(e,this.m)}this.armL.instanceMatrix.needsUpdate=!0,this.armR.instanceMatrix.needsUpdate=!0}this.smoke?.update(e,t)}dispose(){for(let e of this.owned)e.dispose();this.group.clear()}},Ob=e=>e.dispose();function kb({terrain:e,uniforms:t,quality:n,getTimeMs:r}){let i=(0,q.useMemo)(()=>new Db(Be(e).decor,t,n),[e,t,n]);Mr(i,Ob);let a=Dr();return hr(({camera:e})=>i.update(a.local(e),r()),-.3),(0,J.jsx)(`primitive`,{object:i.group})}var Ab=e=>e(),jb=0,Mb=10,Nb=`#f6f9fd`;function Pb(){let e=new fn(Ib());return e.wrapS=e.wrapT=mn,e.colorSpace=pn,e.minFilter=lt,e.anisotropy=8,e}var Fb=null;function Ib(){if(Fb)return Fb;let e=document.createElement(`canvas`);e.width=288,e.height=288;let t=e.getContext(`2d`);if(!t)throw Error(`2D-kontext saknas`);t.fillStyle=`#ffffff`,t.fillRect(0,0,288,288);for(let e=0;e<36;e++){let n=e/36*288,r=t.createLinearGradient(n,0,n+8,0);r.addColorStop(0,`rgba(150, 170, 200, 0.0)`),r.addColorStop(.55,`rgba(150, 170, 200, 0.16)`),r.addColorStop(1,`rgba(150, 170, 200, 0.0)`),t.fillStyle=r,t.fillRect(n,0,8,288)}let n=2654435769;for(let e=0;e<900;e++){n=Math.imul(n^n>>>15,739982445)+695872825>>>0;let e=n%288,r=(n>>>8)%288;t.fillStyle=`rgba(140, 160, 190, ${.04+(n>>>20)%6/100})`,t.fillRect(e,r,2,1)}return Fb=e,e}var Lb=`
uniform float uHalfWidth;
uniform float uNeedles;
uniform vec3 uPackedTint;
uniform float uSparseNeedles;
varying float vOverlap;
varying float vLitter;
varying vec2 vBand;

float bandHash(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

float bandNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(bandHash(i), bandHash(i + vec2(1.0, 0.0)), f.x),
    mix(bandHash(i + vec2(0.0, 1.0)), bandHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

/**
 * Ett lager barr i ett vridet rutnät: i andelen density av rutorna ligger ett kort barr på slumpad plats inom
 * rutan (rutnätet syns inte). Returnerar (träff, nyans).
 */
vec2 needleLayer(vec2 p, float angle, float density, float seed) {
  float c = cos(angle);
  float s = sin(angle);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) / vec2(0.036, 0.062);
  vec2 cell = floor(q);
  vec2 f = fract(q);
  float h = bandHash(cell + seed * 31.7);
  vec2 o = vec2(bandHash(cell + 7.1 + seed), bandHash(cell.yx + 3.3 + seed)) * vec2(0.72, 0.5);
  vec2 d = f - o;
  float inside = step(0.0, d.x) * step(d.x, 0.25) * step(0.0, d.y) * step(d.y, 0.48);
  return vec2(step(1.0 - density, h) * inside, bandHash(cell.yx + seed));
}
`;function Rb(e,t,n,i,a){let o=e.onBeforeCompile,s=e.customProgramCacheKey();e.customProgramCacheKey=()=>`${s}-band`,e.onBeforeCompile=(s,c)=>{o.call(e,s,c),s.uniforms.uHalfWidth={value:t},s.uniforms.uNeedles={value:n},s.uniforms.uPackedTint={value:i},s.uniforms.uSparseNeedles={value:+!!a},s.vertexShader=s.vertexShader.replace(`#include <common>`,`#include <common>
attribute float overlap;
attribute float litter;
varying float vOverlap;
varying float vLitter;
varying vec2 vBand;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOverlap = overlap;
vLitter = litter;
vBand = uv;`),s.fragmentShader=s.fragmentShader.replace(`#include <common>`,`#include <common>\n${Lb}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (abs(vOverlap) < 1.0) discard;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        // Räfflorna i normalen (med drivorna): höjden 1,5 mm med 36 per meter, så att de fångar lågt ljus; samma
        // maskning som färgen (\`corduroy\`: inte i spåren, bort när en räffla blir för liten för pixlarna).
        // Plogvallens obearbetade snö (med drivorna): knölar på 0,3–0,6 m och några cm i normalen, så att vallen har
        // egen ljus och skugga på 15 m (bump mapping i skärmrymden, som putsens relief i \`materials.ts\`).
        // Grenarna beror bara på uniformen: derivator (dFdx, dFdy) i en gren som beror på \`groomed\` eller \`corduroy\`
        // är odefinierade där grenen delar ett 2 × 2-block, och gav mörka prickar längs fräsens kant (D-56). Uttrycken är
        // redan viktade med (1 − groomed) och corduroy.
        if (uSparseNeedles > 0.5) {
          float lumpH = (0.1 * bandNoise(local * vec2(2.2, 1.6)) + 0.03 * bandNoise(local * 5.0 + 3.7)) * (1.0 - groomed)
            * lumpFade;
          vec3 lumpPos = -vViewPosition;
          vec3 sx = dFdx(lumpPos);
          vec3 sy = dFdy(lumpPos);
          vec3 r1 = cross(sy, normal);
          vec3 r2 = cross(normal, sx);
          float det = dot(sx, r1);
          vec3 grad = sign(det) * (dFdx(lumpH) * r1 + dFdy(lumpH) * r2);
          normal = normalize(abs(det) * normal - grad);
        }
        if (uSparseNeedles > 0.5) {
          float rp = vBand.x * 36.0 * 6.2832;
          // Lutningen dh/dx = 0,0015 · 36 · 2π · cos(rp) ≈ 0,34 · cos(rp), längs bandets laterala riktning i vyrymden.
          vec3 dpx = dFdx(-vViewPosition);
          vec3 dpy = dFdy(-vViewPosition);
          vec2 du = vec2(dFdx(vBand.x), dFdy(vBand.x));
          vec3 lateral = dpx * du.x + dpy * du.y;
          float lateralLength = length(lateral);
          if (lateralLength > 1e-8) {
            normal = normalize(normal - lateral / lateralLength * 0.34 * cos(rp) * corduroy);
          }
        }`).replace(`#include <map_fragment>`,`
        // Avstånd innanför bandets kant (m) och hur fint mönstren kan ritas.
        // Med drivorna slingrar fräsens kant över ≈ 0,2 m (fräsen och plogen följer inte en linjal); mjukt, utan
        // trappsteg (D-56, \`edgeMeanderM\` i trackBand.ts).
        float edgeIn = uHalfWidth - abs(vBand.x)
          + uSparseNeedles * ${ae(`vBand.y`,`vBand.x`)};
        float px = max(fwidth(vBand.x), fwidth(vBand.y));
        float fine = 1.0 - smoothstep(0.012, 0.035, px);
        float groomed = smoothstep(-0.14, -0.02, edgeIn);
        // Fräsens räfflor ligger mellan och utanför spåren, inte i dem (spårens kant är 4 cm från spårets mitt).
        float groove = abs(abs(abs(vBand.x) - ${ot[1].toFixed(2)}) - ${r.toFixed(3)});
        // Räfflorna (2,8 cm) tonas bort när en räffla blir mindre än ≈ 5–8 pixlar, annars bildar de moaré (romber).
        float stripes = 1.0 - smoothstep(0.0035, 0.006, fwidth(vBand.x));
        float corduroy = groomed * smoothstep(0.035, 0.055, groove) * stripes;
        // Den packade snön (något mörkare och blåare) bara på den preparerade ytan, mjukt över kantens 0,35 m;
        // plogvallen är obearbetad snö i lössnöns ton.
        diffuseColor.rgb *= mix(vec3(1.0), uPackedTint, smoothstep(-0.05, 0.3, edgeIn));
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D(map, vMapUv);
          diffuseColor *= mix(vec4(1.0), sampledDiffuseColor, corduroy);
        #endif
        // Mönstren räknas bara där de syns (nära kamerans pixelskala och i sin zon); derivatorna ovan.
        // Kantremsan: bågad innerkant (fräsens ändplåt), snedställda ränder och ett steg mot manchestern.
        if (fine > 0.0 && edgeIn < 0.2 && groomed > 0.0) {
          float scallop = 0.5 + 0.5 * cos(vBand.y * 6.2832 / 0.42);
          float stripW = 0.13 + 0.035 * scallop;
          float strip = (1.0 - smoothstep(stripW - 0.01, stripW, edgeIn)) * groomed;
          float ridge = 0.5 + 0.5 * sin((vBand.y + edgeIn * 1.6 * sign(vBand.x)) * 6.2832 / 0.07);
          diffuseColor.rgb *= mix(1.0, mix(0.975, 0.935 + 0.065 * ridge, fine), strip);
          float seam = 1.0 - smoothstep(0.0, 0.012, abs(edgeIn - stripW));
          diffuseColor.rgb *= 1.0 - 0.07 * seam * fine;
        } else if (edgeIn < 0.2 && groomed > 0.0) {
          diffuseColor.rgb *= 1.0 - 0.025 * groomed;
        }
        // Brus och hash i ett lokalt läge (s modulo 64 m): stora s ger annars för lite precision.
        vec2 local = vec2(vBand.x, mod(vBand.y, 64.0));
        // Vallens knölar (med drivorna) tonas ut mot vallens fot, där bandet går in under terrängen, så att skarven mot
        // marksnön inte blir en hård, pärlad linje, och när knölarna blir för små för pixlarna (kornigt och strimmigt på
        // avstånd; scen-serpentinerna P9).
        float lumpFade = (1.0 - smoothstep(0.9, 1.45, abs(vBand.x) - uHalfWidth)) * (1.0 - smoothstep(0.03, 0.09, px));
        // Plogvallen: obearbetad snö med knölar.
        if (groomed < 1.0) {
          float lumps = fine > 0.0
            ? bandNoise(local * vec2(5.0, 3.0)) * 0.6 + bandNoise(local * 13.0) * 0.4
            : 0.5;
          diffuseColor.rgb *= mix(1.0, mix(0.985, 0.955 + 0.06 * lumps, fine), 1.0 - groomed);
          // Med drivorna: grova knölar (samma som i normalen) som håligheter i tonen, synliga också på 15 m.
          float coarse = bandNoise(local * vec2(2.2, 1.6));
          // Hålrummen mellan knölarna mörkare (≈ −12 %), toppen något ljusare: syns också i diffust ljus.
          float cavity = smoothstep(0.6, 0.1, coarse);
          float grain = bandNoise(local * 4.0 + 7.3);
          diffuseColor.rgb *= mix(
            1.0,
            (0.93 + 0.12 * coarse + 0.04 * grain) * (1.0 - 0.15 * cavity),
            (1.0 - groomed) * uSparseNeedles * lumpFade
          );
        }
        // Barr: i fläckar (under träden), tätare mot kanterna, glesare i skidspåren.
        // Med drivorna (den grafiska stilen) bara under täta kronor, glesare och ljusare, så att snön i gläntan är ren.
        float litter = mix(vLitter, smoothstep(0.7, 0.95, vLitter) * 0.1, uSparseNeedles) * uNeedles;
        if (litter > 0.001) {
          float patches = smoothstep(0.42, 0.78, bandNoise(local * vec2(0.55, 0.22)));
          float density = litter * 0.12 * patches * mix(0.35, 1.5, smoothstep(0.4, uHalfWidth, abs(vBand.x)));
          if (density > 0.0005) {
            vec3 needle = vec3(0.21, 0.17, 0.1);
            vec3 blurred = mix(diffuseColor.rgb, needle, density * 0.2);
            if (fine > 0.0) {
              vec2 a = needleLayer(local, 0.55, density, 1.0);
              vec2 b = needleLayer(local, -1.25, density, 2.0);
              float hit = max(a.x, b.x);
              float tone = a.x > 0.0 ? a.y : b.y;
              needle = mix(vec3(0.24, 0.17, 0.1), vec3(0.15, 0.17, 0.1), step(0.55, tone)) * (0.8 + 0.4 * fract(tone * 7.0));
              needle = mix(needle, needle * 2.2 + vec3(0.12, 0.1, 0.05), uSparseNeedles);
              needle = mix(diffuseColor.rgb, needle, 0.85);
              diffuseColor.rgb = mix(blurred, mix(diffuseColor.rgb, needle, hit), fine);
            } else {
              diffuseColor.rgb = blurred;
            }
          }
        }
        `)}}var zb=new WeakMap,Bb=20;function Vb(e,t,n){let r=zb.get(e);r||(r={frame:0,x:t.x,y:t.y,z:t.z,rangeM:n},zb.set(e,r));let i=Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)>Bb,a=n!==r.rangeM;if(r.rangeM=n,r.frame++%10!=0&&!i&&!a)return;r.x=t.x,r.y=t.y,r.z=t.z;let o=null;for(let r of e.children){if(r.userData.farMembers){(o??=[]).push(r);continue}let e=r.geometry,i=e.boundingSphere?.radius??0,a=Math.hypot(r.position.x-t.x,r.position.y-t.y,r.position.z-t.z)-i;r.visible=n>0?a<(r.visible?n*1.1:n):!0;let s=r.userData.lodRanges;if(!s)continue;let c=a<se[0]?0:a<se[1]?1:2;r.userData.level=c;let[l,u]=s[c];e.setDrawRange(l,u)}if(o){let e=se.length;for(let t of o){let n=t.userData.farMembers,r=!0,i=!1;for(let t of n)t.userData.level!==e&&(r=!1),t.visible&&(i=!0);if(t.visible=r&&i,t.visible)for(let e of n)e.visible=!1}}}function Hb(e,t,n,r,i){let{above:a,...o}=i;return Promise.all(r.map(([r,i])=>e.request({kind:`band`,trail:n,s0:r,s1:i},jb).catch(In(()=>p(t,r,i,1,a,o)))))}function Ub(e,t,n){return e.memo(`bands`,()=>Promise.all(t.map((r,i)=>e.memo(`band:${i}`,()=>Hb(e,r,i,d(r),{...n,above:t.slice(0,i)})))))}function Wb({route:e,above:t,priority:n,uniforms:r,others:i,keepClear:a,litterAt:o,needles:s=1,rangeM:c=0,packedSnowColor:l=Nb,focus:u,pool:f=null,prebuilt:h=null}){let g=pr(e=>e.frameloop!==`never`),_=(0,q.useMemo)(()=>d(e),[e]),v=h??(f&&!g?(0,q.use)(f.memo(`band:${n}`,()=>Hb(f,e,n,_,{above:t,...i?{others:i}:{},...a?{keepClear:a}:{},...o?{litterAt:o}:{}}))):null),{group:y,dispose:b,buildNearest:x,nearestM:S,origin:C,requestAll:w}=(0,q.useMemo)(()=>{let c=Pb(),u=Ge(new W({color:Nb,roughness:l===Nb?.82:.9,metalness:0,vertexColors:!0,map:c,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4-2*n}),r,{snowLighting:!0,nearGlitter:l!==Nb}),d=new B(l),f=new B(Nb),h=new B(d.r/f.r,d.g/f.g,d.b/f.b);Rb(u,e.widthM/2,s,h,l!==Nb);let y=new dt;y.name=`track-band`;let b=[],x={...i?{others:i}:{},...a?{keepClear:a}:{},...o?{litterAt:o}:{}},S=[],C=[],w=e=>{let t=e*8,n=Math.min(t+8,_.length),r=[];for(let e=t;e<n;e++){let t=S[e];if(!t)return;r.push(t)}let i=le(r),a=new V;a.setAttribute(`position`,new K(i.positions,3)),a.setAttribute(`normal`,new K(i.normals,3)),a.setAttribute(`uv`,new K(i.uvs,2)),a.setAttribute(`color`,new K(i.colors,3)),a.setAttribute(`overlap`,new K(i.overlap,1)),a.setAttribute(`litter`,new K(i.litter,1)),a.setIndex(new K(i.indices,1)),a.boundingSphere=new ht(new I,i.radiusM),b.push(a);let o=new U(a,u);o.position.set(i.centerX,i.centerY,i.centerZ),o.receiveShadow=!0,o.visible=!1,o.userData.farMembers=C.slice(t,n),o.matrixAutoUpdate=!1,o.updateMatrix(),y.add(o);for(let e=t;e<n;e++)S[e]=void 0},T=(n,r)=>{let[i,a]=_[n],o=r??p(e,i,a,1,t,x),s=new V;s.setAttribute(`position`,new K(o.positions,3)),s.setAttribute(`normal`,new K(o.normals,3)),s.setAttribute(`uv`,new K(o.uvs,2)),s.setAttribute(`color`,new K(o.colors,3)),s.setAttribute(`overlap`,new K(o.overlap,1)),s.setAttribute(`litter`,new K(o.litter,1)),s.setIndex(new K(o.indices,1)),s.setDrawRange(o.lodRanges[0][0],o.lodRanges[0][1]),s.boundingSphere=new ht(new I,o.radiusM),b.push(s);let c=new U(s,u);c.position.set(o.centerX,o.centerY,o.centerZ),c.receiveShadow=!0,c.userData.lodRanges=o.lodRanges,c.matrixAutoUpdate=!1,c.updateMatrix(),y.add(c),C[n]=c,S[n]=o,w(Math.floor(n/8))},E=new Uint8Array(_.length),D=_.length;g||(_.forEach((e,t)=>T(t,v?.[t])),E.fill(1),D=0);let O=new Float64Array(_.length*2);if(D>0){let t=m();_.forEach(([n,r],i)=>{e.sampleAt((n+r)/2,t),O[i*2]=t.position.x,O[i*2+1]=t.position.z})}let k={value:1/0},A=(e,t)=>{let n=-1,r=1/0;for(let i=0;i<_.length;i++){if(E[i])continue;let a=O[i*2]-e,o=O[i*2+1]-t,s=a*a+o*o;s<r&&(r=s,n=i)}return k.value=r,n},j=(e,t)=>{let n=A(e,t);return n>=0&&(T(n),E[n]=1,D--),D<=0},M=(e,t)=>(A(e,t),Math.sqrt(k.value)),N={requested:null,listener:()=>{}},ee=[],te=()=>{let e=ee.shift();if(e&&!E[e[0]]){let[t,n]=e;T(t,n??void 0),E[t]=1,D--}return ee.length===0};return{group:y,buildNearest:j,nearestM:M,requestAll:(e,t,r)=>(N.requested||(N.requested=e,_.forEach(([r,i],a)=>{if(E[a])return;let o=Math.hypot(O[a*2]-t.x,O[a*2+1]-t.z);e.request({kind:`band`,trail:n,s0:r,s1:i},o,N).then(e=>{ee.push([a,e]),N.listener()},e=>{Vn(e)||(ee.push([a,null]),N.listener())})})),N.listener=r,{placeArrived:te,pending:()=>ee.length>0}),origin:{x:O[0]??0,z:O[1]??0},dispose:()=>{N.requested&&N.requested.cancel(N);for(let e of b)e.dispose();u.dispose(),c.dispose()}}},[e,t,n,r,i,a,o,s,g,l,_,v]),T=Af();(0,q.useEffect)(()=>{if(!g)return;let e=()=>u?.current??C;if(f){let t=null,n=w(f,e(),()=>{t?.active||(t=T.add({priority:Mb,step:n.placeArrived}))});return n.pending()&&(t=T.add({priority:Mb,step:n.placeArrived})),()=>{t?.cancel(),w(f,e(),()=>{})}}let t=T.add({priority:()=>{let t=e();return S(t.x,t.z)},step:()=>{let t=e();return x(t.x,t.z)}});return()=>t.cancel()},[x,S,C,w,g,T,u,f]);let E=pr(e=>e.camera),D=Dr();return hr(()=>Vb(y,D.local(E).position,c),.5),Mr(b,Ab),(0,J.jsx)(`primitive`,{object:y})}var Gb=1.25,Kb=.08,qb=.15;function Jb(e,t){return(e+4096)*8192+(t+4096)}function Yb(e){for(let t of ot)for(let n of[t-r,t+r])if(Math.abs(e-n)<Kb)return!0;return!1}function Xb(e,t,n,r,i){for(let a of e)if(a!==t&&a.mayBeWithin(n,r,a.widthM)&&(a.nearest(n,r,i,a.widthM),i.distanceM<a.widthM/2&&Yb(i.lateralM)))return!0;return!1}function Zb(e,t,n){let r=[],i=m(),a=P();for(let o of e){let s=F(t,`twigs:${o.id}`),c=o.widthM/2-qb;for(let t=0;t<o.lengthM;t+=Gb){let l=s.next(),u=s.range(-c,c),d=s.range(0,Gb),f=s.range(0,Math.PI*2),p=s.range(.7,1.35);o.sampleAt(Math.min(t+d,o.lengthM),i);let m=n(i.position.x,i.position.z);if(l>=.3*m*m||Yb(u))continue;let h=i.position.x+i.right.x*u,g=i.position.z+i.right.z*u;Xb(e,o,h,g,a)||r.push(h,i.position.y,g,f,p)}}let o=Float32Array.from(r),s=o.length/5,c=new Map;for(let e=0;e<s;e++){let t=Jb(Math.floor(o[e*5]/32),Math.floor(o[e*5+2]/32)),n=c.get(t);n||c.set(t,n=[]),n.push(e)}return{data:o,count:s,cells:c}}function Qb(e){let t=Math.ceil(e/32)+1,n=[];for(let e=-t;e<=t;e++)for(let r=-t;r<=t;r++)n.push([e,r,e*e+r*r]);return n.sort((e,t)=>e[2]-t[2]),Int16Array.from(n.flatMap(([e,t])=>[e,t]))}function $b(e,t,n,r,i,a,o){let s=Math.floor(n/32),c=Math.floor(r/32),l=i*i,u=i*.8,d=e.data,f=0;for(let p=0;p<t.length;p+=2){let m=e.cells.get(Jb(s+t[p],c+t[p+1]));if(m)for(let e=0;e<m.length;e++){let t=m[e]*5,s=d[t],c=d[t+2],p=(s-n)*(s-n)+(c-r)*(c-r);if(p>l)continue;let h=Math.sqrt(p),g=h>u?(i-h)/(i-u):1,_=Math.cos(d[t+3])*d[t+4]*g,v=Math.sin(d[t+3])*d[t+4]*g,y=f*16;if(o[y]=_,o[y+1]=0,o[y+2]=-v,o[y+3]=0,o[y+4]=0,o[y+5]=d[t+4]*g,o[y+6]=0,o[y+7]=0,o[y+8]=v,o[y+9]=0,o[y+10]=_,o[y+11]=0,o[y+12]=s,o[y+13]=d[t+1],o[y+14]=c,o[y+15]=1,++f>=a)return f}}return f}var ex=null,tx=50,nx=e=>e?.dispose(),rx=1.5;function ix(e){let t=new Up,n=new B(e?`#7a6652`:`#4a3424`),r=new B(e?`#5f6d4c`:`#2e3d22`),i=e?-.004:0,a=e?1.6:1,o={x:0,y:0,z:0,yaw:0};t.frame(o),t.box(0,.007+i,0,.012*a,.012*a,.4,n);for(let e of[{z:-.1,yaw:.75,len:.13},{z:-.02,yaw:-.8,len:.14},{z:.07,yaw:.7,len:.12},{z:.13,yaw:-.65,len:.1}])t.frame(N(o,0,0,e.z,e.yaw)),t.box(0,.006+i,e.len/2,.034,.01*a,e.len,r);return t.build(!1)}var ax=class{mesh;set;capacity;radiusM;offsets;lastX=1/0;lastZ=1/0;constructor(e,t,n,r,i){this.set=e,this.capacity=n,this.radiusM=r;let a=Ge(new W({vertexColors:!0,roughness:.9,metalness:0}),t,{instanceVariation:!0});this.mesh=new R(ix(i),a,n),this.mesh.name=`trail-litter`,this.mesh.instanceMatrix.setUsage(St),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,this.offsets=Qb(r)}update(e,t){Math.hypot(e-this.lastX,t-this.lastZ)<rx||(this.lastX=e,this.lastZ=t,this.mesh.count=$b(this.set,this.offsets,e,t,this.radiusM,this.capacity,this.mesh.instanceMatrix.array),this.mesh.instanceMatrix.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function ox({trails:e,seed:t,litterAt:n,settings:r,focus:i,uniforms:a,snowy:o=!1,pool:s=null}){let c=r.twigCapacity,l=r.twigRadiusM,u=pr(e=>e.frameloop!==`never`),d=c>0&&l>0,f=(0,q.useCallback)(e=>new ax(e,a,c,l,o),[a,c,l,o]),p=(0,q.useCallback)(()=>d?f(Zb(e,t,n)):null,[d,f,e,t,n]),m=s&&d&&!u?(0,q.use)(s.memo(`litter`,()=>s.request({kind:`litter`},tx).catch(()=>Zb(e,t,n)))):null,h=(0,q.useMemo)(()=>u?null:m?f(m):p(),[u,m,f,p]),[g,_]=(0,q.useState)(null),v=Af();(0,q.useEffect)(()=>{if(!u)return;if(s&&d){let e=!0,t=null,n=n=>{e&&(t=v.add({priority:tx,step:()=>(_({made:n(),for:p}),!0)}))};return s.request({kind:`litter`},tx).then(e=>n(()=>f(e)),e=>{Vn(e)||n(p)}),()=>{e=!1,t?.cancel()}}let e=v.add({priority:tx,step:()=>(_({made:p(),for:p}),!0)});return()=>e.cancel()},[u,p,f,v,s,d]);let y=u?g?.for===p?g.made:null:h;return Mr(y??ex,nx),hr(()=>{y&&y.update(i.current.x,i.current.z)},-.35),y?(0,J.jsx)(`primitive`,{object:y.mesh}):null}function sx(e){return new ft({uniforms:{uWindowGlow:e.uWindowGlow,uColor:{value:new B(`#ffb850`)}},vertexShader:`
      attribute float aStrength;
      varying vec2 vUv;
      varying float vStrength;
      void main() {
        vUv = uv;
        vStrength = aStrength;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uWindowGlow;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vStrength;
      void main() {
        float r = length(vUv - 0.5) * 2.0;
        float a = pow(max(1.0 - r, 0.0), 2.0) * vStrength * uWindowGlow;
        gl_FragColor = vec4(uColor * a, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function cx(e,t,n,r){let i=new R(t,n,Math.max(r.length,1));return i.name=e,i.instanceMatrix.setUsage($t),i.instanceMatrix.array.set(op(r)),i.count=r.length,i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i}function lx(e){if(e){for(let t of e.meshes)t.geometry.dispose(),t instanceof R&&t.dispose();for(let t of e.materials)t.dispose()}}function ux({world:e,uniforms:t}){let n=(0,q.useMemo)(()=>{let n=Ip(e);if(!n)return null;let{placed:r,pools:i}=n;if(r.mushrooms.length+r.runes.length+i.length===0)return null;let a=Ge(new W({vertexColors:!0,roughness:.85,metalness:0}),t,{selfGlow:!0}),o=sx(t),s=[cx(`zone-mushrooms`,hp(),a,r.mushrooms),cx(`zone-runestones`,wp(),a,r.runes)].filter(e=>e.count>0);if(i.length>0){let e=new U(Pp(i,n.poolPositions),o);e.name=`zone-glow-pools`,e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=5;let t=e.geometry;e.onBeforeRender=(e,n,r,i,a)=>{t.drawRange.count=a===o?1/0:0},s.push(e)}return{materials:[a,o],meshes:s}},[e,t]);return Mr(n,lx),n?(0,J.jsx)(J.Fragment,{children:n.meshes.map(e=>(0,J.jsx)(`primitive`,{object:e},e.name))}):null}var dx=.9,fx=[45,90],px=110,mx=20,hx=40,gx=960,_x=class{depthTarget;aoA=vx();aoB=vx();volA=vx();volB=vx();depthMaterial=new Zt({colorWrite:!1});ao;aoBlur;volume;volumeBlur;hidden=[];wasVisible=[];passMeshes=new Jc;unregisterOverride=null;far=[];farFrame=0;collectFar(e){this.farFrame++%60==0&&(this.far.length=0,e.traverse(e=>{(e.name===`forest-impostors`||e.name===`tree-low`)&&this.far.push(e)}))}sunDir=new I;projInv=new H;materials;constructor(){let e=new Qt(1,1,kt);e.format=ut,e.minFilter=Ut,e.magFilter=Ut,this.depthTarget=new vt(1,1,{depthBuffer:!0,stencilBuffer:!1,depthTexture:e});let t={tDepth:{value:e},uProjInv:{value:new H},uTexel:{value:new gn}};this.ao=new ft({uniforms:{...t,uProjYScale:{value:1},uAspect:{value:1}},vertexShader:yx,fragmentShader:xx,depthTest:!1,depthWrite:!1}),this.aoBlur=new ft({uniforms:{...t,tSource:{value:null},uStep:{value:new gn}},vertexShader:yx,fragmentShader:Sx,depthTest:!1,depthWrite:!1}),this.volume=new ft({uniforms:{...t,tShadow:{value:null},uShadowMatrix:{value:new H},uViewInv:{value:new H},uSunDir:{value:new I},uMist:{value:new Pt}},vertexShader:yx,fragmentShader:Cx,depthTest:!1,depthWrite:!1}),this.volumeBlur=new ft({uniforms:{...t,tSource:{value:null},uStep:{value:new gn}},vertexShader:yx,fragmentShader:Sx,depthTest:!1,depthWrite:!1}),this.materials=[this.ao,this.aoBlur,this.volume,this.volumeBlur]}get depthTexture(){return this.depthTarget.depthTexture}get depthProjectionInverse(){return this.projInv}get aoTexture(){return this.aoA.texture}get volumeTexture(){return this.volA.texture}render(e,t,n,r,i,a,o){let s=Math.max(2,r/gx),c=Math.max(Math.round(r/s),1),l=Math.max(Math.round(i/s),1);(this.depthTarget.width!==c||this.depthTarget.height!==l)&&(this.depthTarget.setSize(c,l),this.aoA.setSize(c,l),this.aoB.setSize(c,l),this.volA.setSize(c,l),this.volB.setSize(c,l)),this.hidden.length=0,this.wasVisible.length=0;for(let e of a.exclude)this.hidden.push(e),this.wasVisible.push(e.visible),e.visible=!1;this.collectFar(t);for(let e of this.far)this.hidden.push(e),this.wasVisible.push(e.visible),e.visible=!1;let u=e.shadowMap.autoUpdate,d=t.overrideMaterial;e.shadowMap.autoUpdate=!1,t.overrideMaterial=this.depthMaterial,this.unregisterOverride??=Zc(this.depthMaterial);let f=n instanceof Kt?n:null,p=f?.far??0;f&&(f.far=Math.min(p,250),f.updateProjectionMatrix()),e.setRenderTarget(this.depthTarget),e.clear(!0,!0,!1),this.passMeshes.refresh(t),this.passMeshes.hide(),e.render(t,n),this.passMeshes.show(),this.passMeshes.render(e,t,n,`depth`,this.depthTarget),this.projInv.copy(n.projectionMatrixInverse),f&&(f.far=p,f.updateProjectionMatrix()),t.overrideMaterial=d,e.shadowMap.autoUpdate=u;for(let e=0;e<this.hidden.length;e++)this.hidden[e].visible=this.wasVisible[e];for(let e of this.materials)e.uniforms.uProjInv.value.copy(this.projInv),e.uniforms.uTexel.value.set(1/c,1/l);if(a.ambientOcclusion){let e=n instanceof Kt?n.projectionMatrix.elements[5]:1;this.ao.uniforms.uProjYScale.value=e,this.ao.uniforms.uAspect.value=r/Math.max(i,1),o(this.ao,this.aoA),this.blur(this.aoBlur,this.aoA,this.aoB,1,0,o),this.blur(this.aoBlur,this.aoB,this.aoA,0,1,o)}let m=a.light?.shadow.map?.depthTexture??null;if(a.volume&&m&&a.light){let e=this.volume.uniforms;e.tShadow.value=m,e.uShadowMatrix.value.copy(a.light.shadow.matrix),e.uViewInv.value.copy(n.matrixWorld),e.uSunDir.value.copy(this.sunDir.copy(a.sunDir).normalize());let t=e.uMist.value;a.mist?t.copy(a.mist):t.set(0,0,.1,0),o(this.volume,this.volA),this.blur(this.volumeBlur,this.volA,this.volB,1,0,o),this.blur(this.volumeBlur,this.volB,this.volA,0,1,o)}}dispose(){this.unregisterOverride?.(),this.unregisterOverride=null,this.depthTarget.depthTexture?.dispose(),this.depthTarget.dispose(),this.aoA.dispose(),this.aoB.dispose(),this.volA.dispose(),this.volB.dispose(),this.depthMaterial.dispose(),this.ao.dispose(),this.aoBlur.dispose(),this.volume.dispose(),this.volumeBlur.dispose()}blur(e,t,n,r,i,a){e.uniforms.tSource.value=t.texture,e.uniforms.uStep.value.set(r/n.width,i/n.height),a(e,n)}};function vx(){return new vt(1,1,{type:Nt,depthBuffer:!1,stencilBuffer:!1,minFilter:Dt,magFilter:Dt})}var yx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,bx=`
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform vec2 uTexel;
float depthAt(vec2 uv) {
  return texture2D(tDepth, uv).r;
}
vec3 viewPos(vec2 uv, float depth) {
  vec4 p = uProjInv * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
// Brus från skärmläget: ett 4 × 4-mönster (Bayer), som suddningen över 5 × 5 pixlar jämnar ut helt.
// Stabilt för samma bild.
float screenNoise(vec2 frag) {
  vec2 c = mod(floor(frag), 4.0);
  vec2 h = mod(c, 2.0);
  float b2 = h.x * 2.0 + h.y * 3.0 - 4.0 * h.x * h.y;
  vec2 g = floor(c * 0.5);
  float b2g = g.x * 2.0 + g.y * 3.0 - 4.0 * g.x * g.y;
  return (b2 * 4.0 + b2g + 0.5) / 16.0;
}
`,xx=`
${bx}
uniform float uProjYScale;
uniform float uAspect;
varying vec2 vUv;
void main() {
  float d = depthAt(vUv);
  if (d >= 1.0) { gl_FragColor = vec4(1.0); return; }
  vec3 p = viewPos(vUv, d);
  float dist = -p.z;
  if (dist > ${fx[1].toFixed(1)}) { gl_FragColor = vec4(1.0); return; }
  // Normalen ur grannarna: på varje led den närmaste sidan (inga falska kanter mot bakgrunden).
  vec3 pr = viewPos(vUv + vec2(uTexel.x, 0.0), depthAt(vUv + vec2(uTexel.x, 0.0)));
  vec3 pl = viewPos(vUv - vec2(uTexel.x, 0.0), depthAt(vUv - vec2(uTexel.x, 0.0)));
  vec3 pu = viewPos(vUv + vec2(0.0, uTexel.y), depthAt(vUv + vec2(0.0, uTexel.y)));
  vec3 pd = viewPos(vUv - vec2(0.0, uTexel.y), depthAt(vUv - vec2(0.0, uTexel.y)));
  vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl;
  vec3 dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
  vec3 n = normalize(cross(dx, dy));
  // Radien i skärmen (andel av bildhöjden), högst en åttondel.
  float r = min(${dx.toFixed(2)} * uProjYScale * 0.5 / dist, 0.125);
  float noise = screenNoise(gl_FragCoord.xy) * 6.2831853;
  float occlusion = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float a = fi * 2.3999632 + noise;
    float rr = r * sqrt((fi + 0.5) / 12.0);
    vec2 suv = vUv + vec2(cos(a) / uAspect, sin(a)) * rr;
    vec3 s = viewPos(suv, depthAt(suv));
    vec3 v = s - p;
    float vv = dot(v, v);
    // Bara närliggande ytor (inom ~2 radier) skuggar.
    float range = 1.0 - smoothstep(${(dx*dx).toFixed(2)}, ${(4*dx*dx).toFixed(2)}, vv);
    occlusion += max(dot(v, n) - 0.02 * dist * 0.05, 0.0) / (vv + 0.05) * range;
  }
  // Återhållsamt (snön ska inte bli grå): högst 40 % mörkare.
  float ao = clamp(1.0 - occlusion * 0.09, 0.6, 1.0);
  ao = mix(ao, 1.0, smoothstep(${fx[0].toFixed(1)}, ${fx[1].toFixed(1)}, dist));
  gl_FragColor = vec4(vec3(ao), 1.0);
}
`,Sx=`
${bx}
uniform sampler2D tSource;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  // Fem lika tappar som respekterar djupkanter (täcker brusmönstrets fyra pixlar) (ingen mörk kant på himlen bakom en stam).
  float d0 = depthAt(vUv);
  float z0 = viewPos(vUv, d0).z;
  float sum = texture2D(tSource, vUv).r;
  float total = 1.0;
  for (int i = -2; i <= 2; i++) {
    if (i == 0) continue;
    vec2 uv = vUv + uStep * float(i);
    float z = viewPos(uv, depthAt(uv)).z;
    float w = exp(-abs(z - z0) / max(abs(z0) * 0.04, 0.05));
    sum += texture2D(tSource, uv).r * w;
    total += w;
  }
  gl_FragColor = vec4(vec3(sum / total), 1.0);
}
`,Cx=`
${bx}
uniform sampler2DShadow tShadow;
uniform mat4 uShadowMatrix;
uniform mat4 uViewInv;
uniform vec3 uSunDir;
uniform vec4 uMist;
varying vec2 vUv;
void main() {
  float d = depthAt(vUv);
  vec3 p = viewPos(vUv, min(d, 0.999999));
  vec3 dirView = normalize(p);
  float dist = d >= 1.0 ? ${px.toFixed(1)} : min(length(p), ${px.toFixed(1)});
  vec3 origin = (uViewInv * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 dir = normalize(mat3(uViewInv) * dirView);
  float jitter = screenNoise(gl_FragCoord.xy);
  float lit = 0.0;
  for (int i = 0; i < ${mx}; i++) {
    float t = (float(i) + jitter) / ${mx.toFixed(1)} * dist;
    vec4 sc = uShadowMatrix * vec4(origin + dir * t, 1.0);
    bool inside = all(greaterThan(sc.xyz, vec3(0.0))) && all(lessThan(sc.xyz, vec3(1.0)));
    // Tätare luft i dimbanken (täthet per meter, se materials.ts): strålarna syns i dalarnas dis.
    float y = origin.y + dir.y * t;
    float mist = uMist.x * exp(-uMist.z * max(y - uMist.y, 0.0));
    lit += (inside ? texture(tShadow, vec3(sc.xy, sc.z - 0.0005)) : 1.0) * (1.0 + ${hx.toFixed(1)} * mist);
  }
  // Andelen solbelyst luft (vägd med sträckan) och framåtspridning (Henyey–Greenstein, g = 0,6).
  float g = 0.6;
  float cosT = dot(dir, uSunDir);
  float phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * cosT, 1.5) * 0.065;
  float amount = lit / ${mx.toFixed(1)} * (dist / ${px.toFixed(1)});
  gl_FragColor = vec4(vec3(amount * phase), 1.0);
}
`,wx=436128;function Tx(e,t=64){let n=We(e),r=new Xt({random:()=>n.next()}),i=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let a=(e*t+n)*4;i[a]=(r.noise(e,n)*.5+.5)*255,i[a+1]=(r.noise(e+t,n)*.5+.5)*255,i[a+2]=(r.noise(e,n+t)*.5+.5)*255,i[a+3]=(r.noise(e+t,n+t)*.5+.5)*255}let a=new en(i,t,t,zt,xt);return a.wrapS=mn,a.wrapT=mn,a.needsUpdate=!0,a}var Ex=2,Dx=.5,Ox=class{camera=new Kt;pass=null;rangeM;width=0;height=0;passMeshes=new Jc;unregisterOverride=null;hidden=[];wasVisible=[];trees;constructor(e=250,t=!0){this.rangeM=e,this.trees=t}get texture(){return this.pass?.pdRenderTarget.texture??null}render(e,t,n,r,i,a){if(!(n instanceof Kt))return!1;let o=this.camera;o.copy(n,!1),o.far=Math.min(n.far,this.rangeM),o.updateProjectionMatrix(),o.updateMatrixWorld();let s=Math.max(Math.round(r*Dx),1),c=Math.max(Math.round(i*Dx),1);if(this.pass)(s!==this.width||c!==this.height)&&(this.pass.setSize(s,c),this.width=s,this.height=c);else{this.pass=new ln(t,o,s,c),this.pass.updateGtaoMaterial({radius:Ex,distanceExponent:1.5,thickness:.25,distanceFallOff:1,scale:1,samples:16}),this.pass.updatePdMaterial({lumaPhi:8,depthPhi:1.5,normalPhi:4,radius:8,rings:3,samples:16});let e=this.pass.pdMaterial,n=this.pass;n.pdNoiseTexture.dispose(),n.pdNoiseTexture=Tx(wx),e.uniforms.tNoise.value=n.pdNoiseTexture,this.pass.output=ln.OUTPUT.Off;let r=this.pass;this.unregisterOverride=Zc(r.normalMaterial);let i=r._renderOverride.bind(r);r._renderOverride=(e,t,n,a,o)=>{t===r.normalMaterial?(this.passMeshes.hide(),i(e,t,n,a,o),this.passMeshes.show(),this.passMeshes.render(e,r.scene,r.camera,`normal`,n)):i(e,t,n,a,o)},this.width=s,this.height=c}this.pass.scene=t,this.passMeshes.refresh(t),this.collectFar(t);for(let e of this.far)this.wasVisible.push(e.visible),this.hidden.push(e),e.visible=!1;this.hideSetPiecesOutOfRange();for(let e of a)this.wasVisible.push(e.visible),this.hidden.push(e),e.visible=!1;for(let e of this.limited)this.savedCounts.push(e.count),e.count=Math.min(e.count,e.userData.aoCount);let l=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,this.pass.render(e,null,null,0,!1),e.shadowMap.autoUpdate=l;for(let e=0;e<this.hidden.length;e++)this.hidden[e].visible=this.wasVisible[e];for(let e=0;e<this.savedCounts.length;e++)this.limited[e].count=this.savedCounts[e];return this.savedCounts.length=0,this.hidden.length=0,this.wasVisible.length=0,this.pass.pdRenderTarget.texture!==null}far=[];setPieces=[];instanceWorld=new I;eye=new I;limited=[];savedCounts=[];farFrame=0;collectFar(e){this.farFrame++%60==0&&(this.far.length=0,this.limited.length=0,this.setPieces.length=0,e.traverse(e=>{e instanceof R&&e.name.startsWith(`set-piece-`)&&this.setPieces.push(e),e instanceof R&&typeof e.userData.aoCount==`number`&&this.limited.push(e),(e.name===`forest-impostors`||e.name===`tree-low`||e.name.endsWith(`-lod1`)||e.userData.aoFar===!0||!this.trees&&/^(spruce|pine|birch|fieldbirch)-/.test(e.name))&&this.far.push(e)}))}hideSetPiecesOutOfRange(){let e=this.camera,t=this.eye.setFromMatrixPosition(e.matrixWorld),n=this.rangeM,r=this.instanceWorld;for(let i of this.setPieces){if(!i.visible||i.count===0||!i.layers.test(e.layers))continue;i.geometry.boundingSphere||i.geometry.computeBoundingSphere();let a=i.geometry.boundingSphere?.radius??0,o=i.instanceMatrix.array,s=!1;for(let e=0;e<i.count&&!s;e++){let c=e*16,l=Math.max(Math.hypot(o[c],o[c+1],o[c+2]),Math.hypot(o[c+4],o[c+5],o[c+6]),Math.hypot(o[c+8],o[c+9],o[c+10]));r.set(o[c+12],o[c+13],o[c+14]).applyMatrix4(i.matrixWorld),s=r.distanceTo(t)-a*l<n}s||(this.wasVisible.push(i.visible),this.hidden.push(i),i.visible=!1)}}dispose(){this.unregisterOverride?.(),this.unregisterOverride=null,this.pass?.dispose()}},kx=class{frame=null;target=new vt(1,1,{type:Nt,depthBuffer:!1,minFilter:Dt,magFilter:Dt});horizontal=new ft({fragmentShader:rn.fragmentShader,vertexShader:Ax,uniforms:{tDiffuse:{value:null},h:{value:1/512},r:{value:.45}},depthTest:!1,depthWrite:!1});vertical=new ft({fragmentShader:un.fragmentShader,vertexShader:Ax,uniforms:{tDiffuse:{value:null},v:{value:1/512},r:{value:.45}},depthTest:!1,depthWrite:!1});render(e,t,n,r){this.frame&&this.frame.image.width===t&&this.frame.image.height===n||(this.frame?.dispose(),this.frame=new Ot(t,n),this.frame.minFilter=Dt,this.frame.magFilter=Dt,this.target.setSize(t,n)),e.copyFramebufferToTexture(this.frame),this.horizontal.uniforms.tDiffuse.value=this.frame,this.horizontal.uniforms.h.value=10/t,r(this.horizontal,this.target),this.vertical.uniforms.tDiffuse.value=this.target.texture,this.vertical.uniforms.v.value=10/n,r(this.vertical,null)}dispose(){this.frame?.dispose(),this.target.dispose(),this.horizontal.dispose(),this.vertical.dispose()}},Ax=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,jx=.965,Mx=.85,Nx=16,Px=.85,Fx=class{scene=new jt;camera=new Gt(-1,1,1,-1,0,1);quad;size=new gn;frame=null;quarterA=Lx();quarterB=Lx();eighthA=Lx();eighthB=Lx();sixteenthA=Lx();sixteenthB=Lx();thirtySecondA=Lx();thirtySecondB=Lx();effects={ambientOcclusion:!1,volumetricLight:!1,bloomLevels:2};depth=null;volume=0;passTo=(e,t)=>this.pass(this.gl,e,t);lens=null;exclude=[];excludeFrom=null;gl=null;raysMask=Lx();raysA=Lx();raysB=Lx();raysSource;raysBlur;sunDir=null;mist=null;sunColor=new B(1,1,1);rays=0;glare=0;sunScreen=new I;bright;blur;grade;composite;settings={bloom:0,vignette:0,tint:`#ffffff`};tint=new B(1,1,1);styleGrade;gradeFrame=null;grading=null;bloomEnabled=!0;labAo=null;labAoRangeM=0;labAoTrees=!0;labTilt=null;labWarmBloom=!1;constructor(){let e=new V;e.setAttribute(`position`,new L([-1,3,0,-1,-1,0,3,-1,0],3)),e.setAttribute(`uv`,new L([0,2,0,0,2,0],2)),this.bright=new ft({uniforms:{tSource:{value:null},uTexel:{value:new gn},uWarm:{value:0}},vertexShader:Rx,fragmentShader:zx,depthTest:!1,depthWrite:!1}),this.blur=new ft({uniforms:{tSource:{value:null},uStep:{value:new gn}},vertexShader:Rx,fragmentShader:Bx,depthTest:!1,depthWrite:!1}),this.grade=new ft({uniforms:{uTint:{value:this.tint},uVignette:{value:0},uAspect:{value:1},tAo:{value:null},uAo:{value:0},tLabAo:{value:null},uLabAo:{value:0}},vertexShader:Rx,fragmentShader:Vx,depthTest:!1,depthWrite:!1,blending:5,blendSrc:200,blendDst:202}),this.raysSource=new ft({uniforms:{tSource:{value:null},uTexel:{value:new gn},uSun:{value:new gn},uAspect:{value:1}},vertexShader:Rx,fragmentShader:Ux,depthTest:!1,depthWrite:!1}),this.raysBlur=new ft({uniforms:{tSource:{value:null},uSun:{value:new gn},uStride:{value:0}},vertexShader:Rx,fragmentShader:Wx,depthTest:!1,depthWrite:!1}),this.composite=new ft({uniforms:{tNear:{value:this.quarterA.texture},tWide:{value:this.eighthA.texture},uStrength:{value:0},tRays:{value:this.raysB.texture},tMask:{value:this.raysMask.texture},uRays:{value:0},uGlare:{value:0},uSun:{value:new gn},uSunColor:{value:this.sunColor},uAspect:{value:1},tWider:{value:this.sixteenthA.texture},tWidest:{value:this.thirtySecondA.texture},uWide:{value:0},tVolume:{value:null},uVolume:{value:0}},vertexShader:Rx,fragmentShader:Gx,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:203}),this.styleGrade=new ft({uniforms:{tSource:{value:null},uContrast:{value:0},uSaturation:{value:1},uShadowTint:{value:new B(0,0,0)},uShadowLift:{value:0}},vertexShader:Rx,fragmentShader:Hx,depthTest:!1,depthWrite:!1}),this.quad=new U(e,this.bright),this.quad.frustumCulled=!1,this.scene.add(this.quad)}configureLab(e){e.ao&&this.labAoRangeM===e.aoRangeM&&this.labAoTrees===e.aoTrees||(this.labAo?.dispose(),this.labAo=null),e.ao&&!this.labAo&&(this.labAo=new Ox(e.aoRangeM,e.aoTrees),this.labAoRangeM=e.aoRangeM,this.labAoTrees=e.aoTrees),e.tilt||(this.labTilt?.dispose(),this.labTilt=null),e.tilt&&!this.labTilt&&(this.labTilt=new kx),this.labWarmBloom=e.warmBloom}setLabDusk(e){this.bright.uniforms.uWarm.value=this.labWarmBloom&&e?1:0}setBloomEnabled(e){this.bloomEnabled=e}configure(e){this.settings=e,this.tint.set(e.tint);let t=e.grade??null;if(this.grading=t,t){let e=this.styleGrade.uniforms;e.uContrast.value=t.contrast,e.uSaturation.value=t.saturation,e.uShadowTint.value.set(t.shadowTint),e.uShadowLift.value=t.shadowLift}}configureSun(e,t,n,r,i=0){this.sunDir=e,this.sunColor.set(t),this.rays=n,this.glare=r,this.volume=i}configureMist(e){this.mist=e}configureEffects(e){this.effects=e,(e.ambientOcclusion||e.volumetricLight)&&!this.depth&&(this.depth=new _x)}setLens(e){this.lens=e,this.excludeFrom=null,e&&!this.depth&&(this.depth=new _x)}render(e,t,n,r=null,i=[]){e.setRenderTarget(null),e.render(t,n),this.gl=e;let{bloom:a,vignette:o}=this.settings,s=this.bloomEnabled&&a>0,c=this.bloomEnabled&&this.effects.ambientOcclusion&&this.depth!==null&&this.labAo===null,l=s&&this.effects.volumetricLight&&this.depth!==null&&this.volume>0&&this.sunDir!==null&&r!==null&&r.castShadow,u=this.labAo!==null,d=c||u||o>0||this.tint.r<1||this.tint.g<1||this.tint.b<1,f=this.lens,p=f!==null&&f.needsDepth&&this.depth!==null,m=this.grading!==null,h=this.labTilt!==null;if(!s&&!d&&!f&&!m&&!h)return;e.getDrawingBufferSize(this.size);let g=this.size.x,_=this.size.y,v=e.autoClear,y=s?this.sunOnScreen(n,g/Math.max(_,1)):0;if(s&&(this.ensureSize(g,_),e.copyFramebufferToTexture(this.frame),e.autoClear=!0,this.bright.uniforms.tSource.value=this.frame,this.bright.uniforms.uTexel.value.set(1/g,1/_),this.pass(e,this.bright,this.quarterA),this.blurPass(e,this.quarterA,this.quarterB,1,0),this.blurPass(e,this.quarterB,this.quarterA,0,1),this.blurPass(e,this.quarterA,this.eighthB,1,0),this.blurPass(e,this.eighthB,this.eighthA,0,1),this.effects.bloomLevels===4&&(this.blurPass(e,this.eighthA,this.sixteenthB,1,0),this.blurPass(e,this.sixteenthB,this.sixteenthA,0,1),this.blurPass(e,this.sixteenthA,this.thirtySecondB,1,0),this.blurPass(e,this.thirtySecondB,this.thirtySecondA,0,1)),y>0)){let t=this.sunScreen,n=this.raysSource.uniforms;n.tSource.value=this.frame,n.uTexel.value.set(1/g,1/_),n.uSun.value.set(t.x,t.y),n.uAspect.value=g/Math.max(_,1),this.pass(e,this.raysSource,this.raysMask);let r=this.raysBlur.uniforms;r.uSun.value.set(t.x,t.y),r.tSource.value=this.raysMask.texture,r.uStride.value=Px/Nx,this.pass(e,this.raysBlur,this.raysA),r.tSource.value=this.raysA.texture,r.uStride.value=Px/256,this.pass(e,this.raysBlur,this.raysB)}(c||l||p)&&(e.autoClear=!0,this.depth.render(e,t,n,g,_,{ambientOcclusion:c,volume:l,light:r,sunDir:this.sunDir??n.up,mist:this.mist,exclude:this.mergedExclude(i)},this.passTo));let b=null;if(u&&(e.autoClear=!0,this.labAo.render(e,t,n,g,_,this.mergedExclude(i))&&(b=this.labAo.texture)),e.setRenderTarget(null),e.autoClear=!1,d&&(this.grade.uniforms.tLabAo.value=b,this.grade.uniforms.uLabAo.value=b?Mx:0,this.grade.uniforms.tAo.value=c?this.depth.aoTexture:null,this.grade.uniforms.uAo.value=+!!c,this.grade.uniforms.uVignette.value=o,this.grade.uniforms.uAspect.value=g/Math.max(_,1),this.pass(e,this.grade,null)),s){let t=this.composite.uniforms;t.uStrength.value=a,t.uRays.value=this.rays*y,t.uGlare.value=this.glare*y,t.uSun.value.set(this.sunScreen.x,this.sunScreen.y),t.uAspect.value=g/Math.max(_,1),t.uWide.value=+(this.effects.bloomLevels===4),t.tVolume.value=l?this.depth.volumeTexture:null,t.uVolume.value=l?this.volume:0,this.pass(e,this.composite,null)}m&&(this.gradeFrame&&this.gradeFrame.image.width===g&&this.gradeFrame.image.height===_||(this.gradeFrame?.dispose(),this.gradeFrame=new Ot(g,_)),e.copyFramebufferToTexture(this.gradeFrame),this.styleGrade.uniforms.tSource.value=this.gradeFrame,this.pass(e,this.styleGrade,null)),h&&this.labTilt.render(e,g,_,this.passTo),f&&f.render(e,n,c||l||p?this.depth:null,g,_,this.passTo),e.autoClear=v}mergedExclude(e){return!this.lens||this.lens.depthExcluded.length===0?e:(this.excludeFrom!==e&&(this.exclude=[...e,...this.lens.depthExcluded],this.excludeFrom=e),this.exclude)}sunOnScreen(e,t){if(!this.sunDir||this.rays<=0&&this.glare<=0)return 0;let n=this.sunScreen.copy(this.sunDir).transformDirection(e.matrixWorldInverse);if(n.z>-.05)return 0;n.copy(this.sunDir).multiplyScalar(1e3).add(e.position).project(e);let r=Math.max(Math.abs(n.x)*Math.min(t,1),Math.abs(n.y));return n.set(n.x*.5+.5,n.y*.5+.5,0),1-Ix(1,1.5,r)}compile(e){let t=new jt;for(let e of[this.bright,this.blur,this.grade,this.raysSource,this.raysBlur,this.composite,this.styleGrade])t.add(new U(this.quad.geometry,e));let n=$c(e,t,this.camera,t),r=e.getRenderTarget();e.setRenderTarget(null);let i=e.compileAsync(t,this.camera);return e.setRenderTarget(r),Promise.all([n,i])}dispose(){this.frame?.dispose(),this.raysMask.dispose(),this.raysA.dispose(),this.raysB.dispose(),this.raysSource.dispose(),this.raysBlur.dispose(),this.quarterA.dispose(),this.quarterB.dispose(),this.eighthA.dispose(),this.eighthB.dispose(),this.sixteenthA.dispose(),this.sixteenthB.dispose(),this.thirtySecondA.dispose(),this.thirtySecondB.dispose(),this.depth?.dispose(),this.labAo?.dispose(),this.labTilt?.dispose(),this.quad.geometry.dispose(),this.bright.dispose(),this.blur.dispose(),this.grade.dispose(),this.composite.dispose(),this.styleGrade.dispose(),this.gradeFrame?.dispose()}ensureSize(e,t){if(this.frame&&this.frame.image.width===e&&this.frame.image.height===t)return;this.frame?.dispose(),this.frame=new Ot(e,t),this.frame.minFilter=Dt,this.frame.magFilter=Dt;let n=Math.max(Math.round(e/4),1),r=Math.max(Math.round(t/4),1);this.quarterA.setSize(n,r),this.quarterB.setSize(n,r),this.eighthA.setSize(Math.max(Math.round(e/8),1),Math.max(Math.round(t/8),1)),this.eighthB.setSize(Math.max(Math.round(e/8),1),Math.max(Math.round(t/8),1));let i=Math.max(Math.round(e/16),1),a=Math.max(Math.round(t/16),1);this.sixteenthA.setSize(i,a),this.sixteenthB.setSize(i,a),this.thirtySecondA.setSize(Math.max(Math.round(e/32),1),Math.max(Math.round(t/32),1)),this.thirtySecondB.setSize(Math.max(Math.round(e/32),1),Math.max(Math.round(t/32),1)),this.raysMask.setSize(n,r),this.raysA.setSize(n,r),this.raysB.setSize(n,r)}blurPass(e,t,n,r,i){this.blur.uniforms.tSource.value=t.texture,this.blur.uniforms.uStep.value.set(r/n.width,i/n.height),this.pass(e,this.blur,n)}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}};function Ix(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}function Lx(){return new vt(1,1,{type:Nt,depthBuffer:!1,stencilBuffer:!1,minFilter:Dt,magFilter:Dt})}var Rx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,zx=`
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform float uWarm;
varying vec2 vUv;
vec3 bright(vec2 uv) {
  vec3 c = texture2D(tSource, uv).rgb;
  // Luminans, inte största kanal: den ljusblå himlen runt solen ska inte blomma, bara det vita.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float w = smoothstep(${jx.toFixed(3)}, 1.0, l);
  if (uWarm > 0.0) {
    // Renderingslabbet: tända fönster och lampor blommar också, inte bara det nästan vita.
    // Bara i skymningen (uWarm sätts när lamporna är tända): ljust och inte blått, alltså fönstren och lamporna
    // men inte den blå snön. Skenet färgas varmt (fönstrens ljus ut över väggen och snön, som referensen).
    float hi = max(c.r, max(c.g, c.b));
    float glow = smoothstep(0.8, 0.97, hi) * smoothstep(-0.04, 0.04, c.r - c.b);
    if (glow > w) {
      return mix(c * w, vec3(1.0, 0.62, 0.3) * hi * glow * 1.3, glow);
    }
  }
  return c * w;
}
void main() {
  // Fyra bilinjära tappar täcker 4 × 4 pixlar (nedskalning till ¼).
  vec3 c = bright(vUv + uTexel * vec2(-1.0, -1.0)) + bright(vUv + uTexel * vec2(1.0, -1.0))
         + bright(vUv + uTexel * vec2(-1.0, 1.0)) + bright(vUv + uTexel * vec2(1.0, 1.0));
  gl_FragColor = vec4(c * 0.25, 1.0);
}
`,Bx=`
uniform sampler2D tSource;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  // Gauss med nio vikter, fem bilinjära tappar.
  vec3 c = texture2D(tSource, vUv).rgb * 0.2270270;
  c += texture2D(tSource, vUv + uStep * 1.3846154).rgb * 0.3162162;
  c += texture2D(tSource, vUv - uStep * 1.3846154).rgb * 0.3162162;
  c += texture2D(tSource, vUv + uStep * 3.2307692).rgb * 0.0702703;
  c += texture2D(tSource, vUv - uStep * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,Vx=`
uniform vec3 uTint;
uniform float uVignette;
uniform float uAspect;
uniform sampler2D tAo;
uniform float uAo;
uniform sampler2D tLabAo;
uniform float uLabAo;
varying vec2 vUv;
void main() {
  vec2 c = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = length(c) / length(vec2(uAspect, 1.0) * 0.5);
  float v = 1.0 - uVignette * smoothstep(0.45, 1.0, d);
  float ao = uAo > 0.0 ? texture2D(tAo, vUv).r : 1.0;
  if (uLabAo > 0.0) ao *= mix(1.0, texture2D(tLabAo, vUv).r, uLabAo);
  gl_FragColor = vec4(uTint * v * ao, 1.0);
}
`,Hx=`
uniform sampler2D tSource;
uniform float uContrast;
uniform float uSaturation;
uniform vec3 uShadowTint;
uniform float uShadowLift;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSource, vUv).rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(l), c, uSaturation), 0.0);
  // S-kurva som behåller svart och vitt (snön förblir vit, mellantonerna får kontrast).
  vec3 s = c * c * (3.0 - 2.0 * c);
  c = mix(c, s, uContrast);
  // Kallt fyllnadsljus i skuggorna: mest i mörka partier, inget i snön.
  c += uShadowTint * uShadowLift * (1.0 - l) * (1.0 - l);
  gl_FragColor = vec4(min(c, vec3(1.0)), 1.0);
}
`,Ux=`
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform vec2 uSun;
uniform float uAspect;
varying vec2 vUv;
void main() {
  // Det ljusaste nära solen: himlen och skenet runt solen (snön och träden är mörkare i motljus).
  vec3 c = (texture2D(tSource, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSource, vUv + uTexel * vec2(1.0, -1.0)).rgb
          + texture2D(tSource, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSource, vUv + uTexel * vec2(1.0, 1.0)).rgb) * 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
  float near = exp(-dot(d, d) * 6.0);
  gl_FragColor = vec4(vec3(smoothstep(0.72, 0.97, l) * near), 1.0);
}
`,Wx=`
uniform sampler2D tSource;
uniform vec2 uSun;
uniform float uStride;
varying vec2 vUv;
void main() {
  // Radiell oskärpa mot solen; vikterna avtar utåt.
  vec2 step = (uSun - vUv) * uStride;
  vec2 uv = vUv;
  float sum = 0.0;
  float weight = 1.0;
  float total = 0.0;
  for (int i = 0; i < ${Nx}; i++) {
    sum += texture2D(tSource, uv).r * weight;
    total += weight;
    weight *= 0.955;
    uv += step;
  }
  gl_FragColor = vec4(vec3(sum / total), 1.0);
}
`,Gx=`
uniform sampler2D tNear;
uniform sampler2D tWide;
uniform float uStrength;
uniform sampler2D tRays;
uniform sampler2D tMask;
uniform float uRays;
uniform float uGlare;
uniform vec2 uSun;
uniform vec3 uSunColor;
uniform float uAspect;
uniform sampler2D tWider;
uniform sampler2D tWidest;
uniform float uWide;
uniform sampler2D tVolume;
uniform float uVolume;
varying vec2 vUv;
void main() {
  vec3 b = texture2D(tNear, vUv).rgb * 0.7 + texture2D(tWide, vUv).rgb * 0.9;
  if (uWide > 0.0) {
    // Vidare, svagare nivåer: ett mjukt sken långt ut från solen och lamporna.
    b = b * 0.85 + texture2D(tWider, vUv).rgb * 0.7 + texture2D(tWidest, vUv).rgb * 0.6;
  }
  b *= uStrength;
  if (uVolume > 0.0) {
    b += mix(uSunColor, vec3(1.0), 0.25) * texture2D(tVolume, vUv).r * uVolume;
  }
  if (uRays > 0.0 || uGlare > 0.0) {
    vec3 warm = mix(uSunColor, vec3(1.0), 0.35);
    b += warm * texture2D(tRays, vUv).r * uRays * 0.9;
    // Reflexen: hur mycket av solen som syns (masken vid solen, några tappar).
    float vis = 0.0;
    vis += texture2D(tMask, uSun).r;
    vis += texture2D(tMask, uSun + vec2(0.006, 0.0)).r;
    vis += texture2D(tMask, uSun - vec2(0.006, 0.0)).r;
    vis += texture2D(tMask, uSun + vec2(0.0, 0.01)).r;
    vis += texture2D(tMask, uSun - vec2(0.0, 0.01)).r;
    vis = smoothstep(0.1, 0.8, vis * 0.2);
    vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
    float r = length(d);
    float veil = exp(-r * 7.0) * 0.22 + exp(-r * 2.2) * 0.05;
    // Två spöken på linjen genom bildens mitt (mot och bortom mitten).
    vec2 g1 = (vUv - mix(uSun, vec2(0.5), 1.45)) * vec2(uAspect, 1.0);
    vec2 g2 = (vUv - mix(uSun, vec2(0.5), 1.9)) * vec2(uAspect, 1.0);
    float ghosts = (1.0 - smoothstep(0.03, 0.045, length(g1))) * 0.025
                 + (1.0 - smoothstep(0.05, 0.085, length(g2))) * 0.018;
    b += (warm * veil + vec3(0.75, 0.85, 1.0) * ghosts) * uGlare * vis;
  }
  gl_FragColor = vec4(min(b, vec3(1.0)), 1.0);
}
`;function Kx(e){return new ft({uniforms:{uSunDir:e.uSunDir,uFogColor:e.uFogColor,uFogSunColor:e.uFogSunColor,uSkyZenith:e.uSkyZenith,uSkyHorizon:e.uSkyHorizon,uSunDisc:e.uSunDisc,uTwilight:e.uTwilight,uHalo:e.uHalo,uCloudCover:e.uCloudCover,uCirrus:e.uCirrus,uCloudLit:e.uCloudLit,uCloudShade:e.uCloudShade,uCloudOffset:e.uCloudOffset,uCirrusOffset:e.uCirrusOffset,uMoonDir:e.uMoonDir,uMoonDisc:e.uMoonDisc,uMoonSize:e.uMoonSize,uSkyBand:e.uSkyBand,uStars:e.uStars,uAurora:e.uAurora,uSkyTime:e.uSkyTime,uSkyWarmth:e.uSkyWarmth,uMist:e.uMist,uMistColor:e.uMistColor},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,fragmentShader:qx,side:1,depthWrite:!1,depthFunc:3,fog:!1})}var qx=`
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform vec3 uFogSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform float uSunDisc;
uniform float uTwilight;
uniform float uHalo;
uniform float uCloudCover;
uniform float uCirrus;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform vec2 uCloudOffset;
uniform vec2 uCirrusOffset;
uniform vec3 uMoonDir;
uniform float uMoonDisc;
uniform float uMoonSize;
uniform float uSkyBand;
uniform float uStars;
uniform float uAurora;
uniform float uSkyTime;
uniform float uSkyWarmth;
uniform vec4 uMist;
uniform vec3 uMistColor;
varying vec3 vDir;

float skyHash3(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}

float skyHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float skyNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyHash(i), skyHash(i + vec2(1.0, 0.0)), u.x),
             mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const mat2 OCTAVE = mat2(1.6, 1.2, -1.2, 1.6);
float fbm5(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * skyNoise(p);
    p = OCTAVE * p + 17.3;
    amp *= 0.5;
  }
  return sum / 0.96875;
}
float fbm3(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    sum += amp * skyNoise(p);
    p = OCTAVE * p + 31.7;
    amp *= 0.5;
  }
  return sum / 0.875;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float sd = dot(dir, uSunDir);
  float sdp = max(sd, 0.0);
  vec2 sunXz = normalize(uSunDir.xz + vec2(1e-5));
  vec2 dirXz = normalize(dir.xz + vec2(1e-5));
  // Begränsad: rakt ovanför solen kan avrundningen ge något över 1, och då blir pow(0.5 − 0.5 · az, …) nedan NaN (en
  // prickad lodrät linje i himlen när solen står i bild).
  float az = clamp(dot(sunXz, dirXz), -1.0, 1.0);

  // uSkyBand (1 utanför zonerna) gör horisontbandet smalare: Månskogens varma band och djupblått ovanför.
  vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(smoothstep(0.0, 0.75 / uSkyBand, h), 0.55));
  // Låg sol (morgon, eftermiddag, skymning): rikare gradient i flera steg mot solen. Ett varmt band
  // längs horisonten (starkast under solen), gyllene ljus ovanför det, en blek, nästan vit övergång
  // och sedan det blå, som är djupare och mer mättat bort från solen.
  if (uSkyWarmth > 0.0) {
    float hp = max(h, 0.0);
    float toward = 0.5 + 0.5 * az;
    float warmBand = exp(-hp * 10.0) * (0.3 + 0.7 * toward * toward);
    float goldBand = exp(-pow((hp - 0.1) / 0.09, 2.0)) * toward * toward * toward;
    float paleBand = exp(-pow((hp - 0.22) / 0.12, 2.0)) * toward * toward;
    sky = mix(sky, uFogSunColor, clamp(warmBand * 0.6 * uSkyWarmth, 0.0, 1.0));
    sky = mix(sky, mix(uFogSunColor, vec3(1.0, 0.92, 0.76), 0.55), goldBand * 0.35 * uSkyWarmth);
    sky = mix(sky, mix(sky, vec3(0.93, 0.93, 0.9), 0.5), paleBand * 0.22 * uSkyWarmth);
    sky *= mix(vec3(1.0), vec3(0.84, 0.92, 1.06), smoothstep(0.15, 0.8, hp) * (1.0 - toward) * 0.6 * uSkyWarmth);
  }
  // Skymning: aftonrodnad nära horisonten mot solen; mitt emot jordskuggan (mörkare blå) under ett
  // svagt rosa band (Venusbältet).
  if (uTwilight > 0.0) {
    float glow = pow(0.5 + 0.5 * az, 3.0) * exp(-max(h, 0.0) * 6.0);
    sky = mix(sky, uFogSunColor, clamp(glow * 0.9 * uTwilight, 0.0, 1.0));
    // Ett violett skikt mellan aftonrodnaden och det mörkblå (ozonets blå timme).
    float violet = exp(-pow((max(h, 0.0) - 0.2) / 0.13, 2.0)) * (0.4 + 0.6 * (0.5 + 0.5 * az));
    sky = mix(sky, mix(uSkyHorizon, vec3(0.62, 0.45, 0.7), 0.55), violet * 0.35 * uTwilight);
    float anti = pow(0.5 - 0.5 * az, 1.5) * uTwilight;
    float belt = smoothstep(0.03, 0.09, h) * (1.0 - smoothstep(0.12, 0.3, h));
    sky = mix(sky, mix(uFogSunColor, uSkyHorizon, 0.55), belt * anti * 0.45);
    sky = mix(sky, uSkyZenith * 0.9, (1.0 - smoothstep(0.0, 0.06, h)) * anti * 0.5);
  }

  vec3 col = sky;
  // Natthimlen bakom molnen: stjärnor, norrsken och måne.
  if (h > 0.0 && (uStars > 0.0 || uAurora > 0.0)) {
    float above = smoothstep(0.0, 0.2, h);
    if (uStars > 0.0) {
      // En stjärna i var ~30:e cell (~0,26°) på riktningssfären, minst en pixel stor; få ljusa.
      vec3 sp = dir * 220.0;
      vec3 cell = floor(sp);
      float rnd = skyHash3(cell);
      if (rnd > 0.965) {
        vec3 pos = vec3(skyHash3(cell + 1.3), skyHash3(cell + 2.7), skyHash3(cell + 5.1));
        float px = length(fwidth(sp));
        float radius = max(px * 0.55, 0.03);
        float star = 1.0 - smoothstep(radius, radius + px, length(fract(sp) - pos));
        float mag = pow(skyHash3(cell + 9.1), 4.0);
        float twinkle = 0.7 + 0.3 * sin(uSkyTime * (3.0 + 6.0 * fract(rnd * 31.0)) + rnd * 80.0);
        col += vec3(0.86, 0.9, 1.0) * star * (0.18 + 1.6 * mag) * twinkle * uStars * above;
      }
    }
    if (uAurora > 0.0) {
      // Norrsken i norr (−z): draperier med skarp, grön underkant och violett topp som tonar uppåt.
      // Underkantens höjd böljar längs azimuten; strålarna är brus nästan bara längs azimuten.
      float phi = atan(dir.x, -dir.z);
      float t = uSkyTime;
      float spread = 1.0 - smoothstep(0.9, 1.7, abs(phi + 0.15));
      float aur = 0.0;
      vec3 aurCol = vec3(0.0);
      for (int k = 0; k < 2; k++) {
        float fk = float(k);
        float base = 0.24 + 0.06 * fk + 0.05 * sin(phi * (3.1 + fk) + t * 0.05 + fk * 2.0)
                   + 0.02 * sin(phi * 9.0 - t * 0.09);
        float up = h - base;
        float edge = up > 0.0 ? exp(-up * (5.0 + 2.5 * fk)) : exp(-up * up * 700.0);
        float rays = skyNoise(vec2(phi * 38.0 + t * 0.25 + fk * 7.0, h * 1.5 + t * 0.03));
        rays = 0.35 + 0.65 * smoothstep(0.25, 0.85, rays);
        float a = edge * rays * (0.6 - 0.25 * fk);
        aur += a;
        aurCol += a * mix(vec3(0.15, 0.95, 0.5), vec3(0.6, 0.25, 0.85), smoothstep(0.02, 0.2, up));
      }
      float pulse = 0.75 + 0.25 * sin(t * 0.11) * sin(t * 0.07 + 1.3);
      col += aurCol * 0.42 * spread * pulse * uAurora * smoothstep(0.0, 0.08, h);
    }
  }
  if (uMoonDisc > 0.0) {
    float md = max(dot(dir, uMoonDir), 0.0);
    // Skivan (radien uMoonSize, ~0,5° i världen) och en svag gloria som växer med skivan.
    float grow = uMoonSize / ${ge.toFixed(6)};
    col += vec3(0.92, 0.95, 1.0) * (smoothstep(cos(uMoonSize), cos(uMoonSize * 0.61), md) * 1.5 + pow(md, 900.0 / (grow * grow)) * 0.1 * grow + pow(md, 40.0) * 0.03) * uMoonDisc;
  }

  // Moln ovanför horisonten.
  float cloudShadow = 0.0;
  if (h > 0.0) {
    vec2 uv = dir.xz / (h + 0.08);
    float horizonFade = smoothstep(0.0, 0.12, h);
    // Cirrus: långsträckta fjädermoln högt upp, strimmor längs vinden.
    if (uCirrus > 0.0) {
      vec2 q = mat2(0.8, -0.6, 0.6, 0.8) * uv * 0.5;
      q = vec2(q.x * 0.35, q.y * 2.2) + uCirrusOffset;
      float c = fbm3(q) * 0.7 + fbm3(q * vec2(4.0, 1.5)) * 0.3;
      float a = smoothstep(0.5, 0.85, c) * uCirrus * 0.6 * horizonFade;
      vec3 cc = mix(uCloudLit, uFogSunColor, pow(sdp, 4.0) * 0.6) * (1.0 + pow(sdp, 8.0) * 0.4);
      col = mix(col, cc, a);
      cloudShadow = a * 0.3;
    }
    if (uCloudCover > 0.0) {
      vec2 p = uv * 1.4 + uCloudOffset;
      float n = fbm5(p);
      float thr = mix(0.74, 0.2, uCloudCover);
      float d = smoothstep(thr, thr + 0.26, n) * horizonFade;
      if (d > 0.0) {
        // Självskugga: tätare mot solen ger mörkare moln; kärnan mörkare än kanterna.
        float toward = fbm5(p + sunXz * 0.18);
        float lit = 1.0 - smoothstep(thr, thr + 0.45, toward) * 0.75;
        lit *= 1.0 - smoothstep(0.35, 1.0, d) * 0.25;
        vec3 cc = mix(uCloudShade, uCloudLit, clamp(lit + uSunDisc * 0.1, 0.0, 1.0));
        // Silverkant: tunna kanter lyser i motljus.
        float edge = clamp(1.0 - d, 0.0, 1.0) * d * 4.0;
        cc += uFogSunColor * pow(sdp, 6.0) * edge * 0.7 * uSunDisc;
        // Avlägsna moln tonar mot diset.
        cc = mix(cc, mix(uFogColor, uFogSunColor, pow(sdp, 6.0) * 0.55), (1.0 - smoothstep(0.02, 0.3, h)) * 0.6);
        col = mix(col, cc, d);
        cloudShadow = max(cloudShadow, d);
      }
    }
  }

  // Sol: sken, glans och skiva (skivan > 1 till bloom), dämpade bakom moln.
  float clear = 1.0 - cloudShadow * 0.92;
  col += uFogSunColor * pow(sdp, 18.0) * 0.28 * (0.35 + 0.65 * uSunDisc);
  col += uFogSunColor * (pow(sdp, 260.0) * 0.14 + pow(sdp, 3000.0) * 2.2) * uSunDisc * clear;
  // 22°-halo (iskristaller): svag ring, rödaktig insida.
  if (uHalo > 0.0) {
    float ang = acos(clamp(sd, -1.0, 1.0));
    float ring = exp(-pow((ang - 0.384) / 0.011, 2.0));
    float inner = exp(-pow((ang - 0.372) / 0.008, 2.0));
    col += (vec3(1.0, 0.97, 0.94) * ring * 0.075 + vec3(0.05, 0.02, 0.0) * inner) * uHalo * clear;
  }

  // Dis vid horisonten: samma färg som dimman långt bort, med ett ljusare band precis ovanför
  // horisonten som fjällens silhuetter avtecknar sig mot.
  vec3 haze = mix(uFogColor, uFogSunColor, pow(sdp, 6.0) * 0.55);
  float band = exp(-abs(h - 0.012) * 40.0);
  col = mix(col, haze * (1.0 + band * 0.05), (1.0 - smoothstep(-0.01, 0.16, h)) * (1.0 - cloudShadow * 0.5));
  col = mix(col, haze, 1.0 - smoothstep(-0.02, 0.01, h));
  // Dimbanken (se materials.ts) när kameran står i eller strax ovanför den: siktlinjen uppåt går genom
  // resten av banken, så horisonten försvinner i dimman och himlen klarnar uppåt.
  if (uMist.x > 0.0) {
    float column = max(uMist.y - cameraPosition.y, 0.0) + exp(-uMist.z * max(cameraPosition.y - uMist.y, 0.0)) / uMist.z;
    float m = uMist.x * min(column / max(h, 1e-4), 4000.0);
    col = mix(col, mix(uMistColor, uFogSunColor, pow(sdp, 6.0) * 0.5), 1.0 - exp(-m));
  }
  gl_FragColor = vec4(col, 1.0);
}
`,Jx=13,Yx=4,Xx=6,Zx=2.5,Qx=.2,$x=.022,eS=36,tS=.32,nS=[-40,30],rS=55e3,iS=new Map;function aS(e){let t=iS.get(e);if(!t){let n=F(e,`snowfall`);t=new Float32Array(rS*4);for(let e=0;e<t.length;e++)t[e]=n.next();iS.set(e,t)}return t}var oS=class{points;uniforms;count=0;driftTimeS=null;treeLineM;constructor(e,t,n=-1/0){this.treeLineM=n;let r=aS(e),i=new V;i.setAttribute(`position`,new L(new Float32Array(rS*3),3)),i.setAttribute(`seed`,new L(r,4)),i.setDrawRange(0,0),this.uniforms={uTime:{value:0},uBox:{value:new I(30,Jx,30)},uInnerBox:{value:new I(10,Xx,10)},uBelow:{value:new gn(Yx,Zx)},uFall:{value:1},uWind:{value:new gn},uDrift:{value:new I},uGust:{value:0},uSize:{value:new gn(.006,.012)},uPixelScale:{value:1e3},uViewport:{value:new gn(1920,1080)},uColor:{value:new B},uBackColor:{value:new B},uOpacity:{value:.9},uCrystal:{value:0},uGround:{value:new gn}};let a=new ft({uniforms:{...this.uniforms,uSunDir:t.uSunDir,uLamps:t.uLamps,uLampCount:t.uLampCount,uLampNear:t.uLampNear},vertexShader:lS,fragmentShader:uS,transparent:!0,depthWrite:!1,blending:1,fog:!1});this.points=new Yt(i,a),this.points.frustumCulled=!1,this.points.renderOrder=10,this.points.name=`snowfall`}configure(e,t=1){let n=e.snowfall,r=Math.min(Math.round(n.count*t),rS);this.points.geometry.setDrawRange(0,r),this.points.visible=r>0,this.count=r;let i=this.uniforms;i.uCrystal.value=n.crystal,i.uGround.value.x=n.ground,i.uFall.value=n.fallMps,i.uWind.value.set(n.windMps[0],n.windMps[1]),i.uGust.value=n.gust,i.uSize.value.set(n.sizeM[0],n.sizeM[1]);let a=new B(e.hemiSky).multiplyScalar(e.hemiIntensity*.32),o=new B(e.lightColor).multiplyScalar(e.lightIntensity*.035),s=a.add(o),c=Math.max(s.r,s.g,s.b,.001);c>.5?s.multiplyScalar(.5/c):c<.3&&s.multiplyScalar(.3/c),cS(i.uColor.value,s),cS(i.uBackColor.value,new B(e.sunGlow).multiplyScalar(e.sunDisc>0?1.6:.5)),i.uOpacity.value=1}update(e,t,n){let r=this.uniforms;r.uTime.value=e;let i=r.uDrift.value,a=sS(e,r.uGust.value);if(this.driftTimeS===null)i.set(r.uWind.value.x*a,r.uFall.value*e,r.uWind.value.y*a);else{let t=a-sS(this.driftTimeS,r.uGust.value);i.x+=r.uWind.value.x*t,i.z+=r.uWind.value.y*t,i.y+=r.uFall.value*(e-this.driftTimeS)}this.driftTimeS=e;let o=this.uniforms.uGround.value;if(o.x>0){let e=t.position.y-this.treeLineM,n=Math.min(Math.max((e-nS[0])/(nS[1]-nS[0]),0),1);o.y=n*n*(3-2*n),this.points.visible=this.count>0&&(o.y>0||o.x<1)}this.uniforms.uPixelScale.value=n.y/(2*Math.tan(t.fov*Math.PI/360)),this.uniforms.uViewport.value.copy(n)}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}};function sS(e,t){return e+t*(-.55/.37*Math.cos(e*.37)-.3/1.13*Math.cos(e*1.13+1.7))}function cS(e,t){let n={r:0,g:0,b:0};t.getRGB(n,pn),e.r=n.r,e.g=n.g,e.b=n.b}var lS=`
attribute vec4 seed;
uniform float uTime;
uniform vec3 uBox;
uniform vec3 uInnerBox;
uniform vec2 uBelow;
uniform float uFall;
uniform vec2 uWind;
uniform vec3 uDrift;
uniform float uGust;
uniform vec2 uSize;
uniform float uPixelScale;
uniform vec2 uViewport;
uniform vec3 uSunDir;
uniform vec4 uLamps[24];
uniform int uLampCount;
uniform vec4 uLampNear;
uniform float uCrystal;
uniform vec2 uGround;
varying float vAlpha;
varying float vBack;
varying float vLamp;
varying float vRim;
varying vec2 vHalf;
varying float vRadius;
varying float vSize;
varying float vSoft;

// Flingans läge vid tiden t (före modulo) och dess hastighet.
vec3 flakeDrift(float t, float phase, float fallFactor, float windAmount, out vec3 velocity) {
  float fall = uFall * fallFactor;
  // Vindbyar gemensamma för alla flingor (g(t) = 1 + a·sin(ωt) …), integrerade analytiskt.
  float gustVel = 1.0 + uGust * (0.55 * sin(t * 0.37) + 0.3 * sin(t * 1.13 + 1.7));
  // Virvlar per flinga, större i vind.
  float a = 0.3 + 0.12 * windAmount;
  float av = 0.15 + 0.1 * windAmount;
  vec3 swirl = vec3(sin(t * 1.3 + phase) * a, sin(t * 0.8 + phase * 2.3) * av, cos(t * 0.9 + phase * 1.7) * a);
  vec3 swirlVel = vec3(cos(t * 1.3 + phase) * 1.3 * a, cos(t * 0.8 + phase * 2.3) * 0.8 * av, -sin(t * 0.9 + phase * 1.7) * 0.9 * a);
  velocity = vec3(uWind.x * gustVel, -fall, uWind.y * gustVel) + swirlVel;
  return vec3(uDrift.x, -fallFactor * uDrift.y, uDrift.z) + swirl;
}

vec2 toPixels(vec4 clip) {
  return (clip.xy / clip.w * 0.5 + 0.5) * uViewport;
}

void main() {
  float t = uTime;
  float windAmount = length(uWind);
  float fallFactor = 0.75 + 0.5 * seed.w;
  float phase = seed.w * 6.2832;
  vec3 velocity;
  vec3 drift = flakeDrift(t, phase, fallFactor, windAmount, velocity);
  // Inre eller yttre låda; läget relativt kameran modulo lådan, lådans botten under kameran.
  bool inner = fract(seed.w * 13.71) < ${Qx.toFixed(2)};
  vec3 box = inner ? uInnerBox : uBox;
  vec3 origin = cameraPosition - vec3(box.x * 0.5, inner ? uBelow.y : uBelow.x, box.z * 0.5);
  vec3 p = mod(seed.xyz * box + drift - origin, box) + origin;
  // Yrsnö längs marken: en andel av flingorna (uGround.x, så att en övertoning mot annat väder är
  // mjuk) ligger i ett lågt lager kring kamerans fötter och syns bara ovanför trädgränsen.
  float groundFlake = fract(seed.w * 5.37) < uGround.x ? 1.0 : 0.0;
  p.y = origin.y + (p.y - origin.y) * mix(1.0, ${tS.toFixed(2)}, groundFlake);
  vec3 rel = p - cameraPosition;
  float dist = length(rel);
  vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float depth = clip.w;
  float size = mix(uSize.x, uSize.y, fract(seed.w * 7.13));
  float px = size * uPixelScale / max(depth, 0.05);
  // Rörelsestreck: läget en exponeringstid tidigare, i pixlar relativt läget nu.
  vec4 clipPrev = projectionMatrix * viewMatrix * vec4(p - velocity * ${$x.toFixed(3)}, 1.0);
  vec2 streak = clipPrev.w > 0.05 ? toPixels(clipPrev) - toPixels(clip) : vec2(0.0);
  float len = length(streak);
  if (len > ${eS.toFixed(1)}) streak *= ${eS.toFixed(1)} / len;
  len = min(len, ${eS.toFixed(1)});
  // Punkten centreras mellan nu och då och täcker hela strecket.
  float diameter = max(px, mix(1.5, 2.0, uCrystal));
  float pointSize = diameter + len + 2.0;
  gl_Position = clip;
  gl_Position.xy += streak * 0.5 / uViewport * 2.0 * clip.w;
  gl_PointSize = pointSize;
  vSize = pointSize;
  vHalf = streak * 0.5;
  vRadius = diameter * 0.5;
  // Under 1,5 px: behåll storleken och sänk täckningen i stället (ingen glimtande aliasing). Ett
  // långt streck sprider samma ljus över större yta och blir svagare.
  float coverage = clamp(px / 1.5, 0.0, 1.0) * (diameter + 1.0) / (diameter + 1.0 + len * 0.35);
  vRim = (1.0 - smoothstep(3.0, 7.0, px)) * (1.0 - uCrystal);
  // Tona mot lådans kanter, närmast kameran och längst bort.
  vec3 q = abs((p - origin) / box - 0.5) * 2.0;
  float edge = 1.0 - smoothstep(0.7, 1.0, max(q.x, max(q.y, q.z)));
  // Närmast kameran är flingorna oskarpa: mjukare och svagare.
  float near = smoothstep(0.3, 0.9, dist) * mix(0.35, 1.0, smoothstep(0.8, 3.0, dist));
  vSoft = 1.0 - smoothstep(1.0, 3.0, dist);
  vAlpha = coverage * edge * near;
  vBack = pow(max(dot(rel / max(dist, 1e-3), uSunDir), 0.0), 10.0);
  vAlpha *= mix(1.0, uGround.y, groundFlake);
  if (uCrystal > 0.0) {
    // Iskristaller: alltid en hel punkt (ingen tonad täckning), nästan osynliga utom i motljus, där
    // de lyser och blixtrar till när en kristall vänder sig mot solen (egen takt och fas per kristall).
    float flash = pow(max(sin(t * (1.3 + 2.4 * fract(seed.w * 31.7)) + phase * 7.0), 0.0), 12.0);
    float forward = pow(max(dot(rel / max(dist, 1e-3), uSunDir), 0.0), 3.0);
    float sparkle = forward * (0.45 + 3.0 * flash) + 0.3 * flash;
    vAlpha = mix(vAlpha, edge * near * clamp(0.05 + sparkle, 0.0, 1.0), uCrystal);
    // Ljusare än himlen bakom (> 1 fångas av bloom).
    vBack = mix(vBack, sparkle * 2.5, uCrystal);
  }
  // Elljuset: flingorna i lampornas ljuskägla lyser varmt.
  float lamp = 0.0;
  for (int i = 0; i < 24; i++) {
    if (i >= uLampCount) break;
    vec3 d = uLamps[i].xyz - p;
    lamp += uLamps[i].w * 14.0 / (dot(d, d) + 4.0);
  }
  vec3 dn = uLampNear.xyz - p;
  lamp += uLampNear.w * 14.0 / (dot(dn, dn) + 4.0);
  vLamp = min(lamp, 2.0);
}
`,uS=`
uniform vec3 uColor;
uniform vec3 uBackColor;
uniform float uOpacity;
varying float vAlpha;
varying float vBack;
varying float vLamp;
varying float vRim;
varying vec2 vHalf;
varying float vRadius;
varying float vSize;
varying float vSoft;

void main() {
  // Pixelns läge relativt punktens centrum (gl_PointCoord går nedåt, skärmen uppåt).
  vec2 local = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y) * vSize;
  // Avstånd till strecket från läget nu (+vHalf … −vHalf, se vertexshadern).
  vec2 a = -vHalf;
  vec2 ba = 2.0 * vHalf;
  float h = dot(ba, ba) > 1e-4 ? clamp(dot(local - a, ba) / dot(ba, ba), 0.0, 1.0) : 0.5;
  float d = length(local - a - ba * h);
  float r = d / max(vRadius, 0.75);
  float alpha = (1.0 - smoothstep(mix(0.45, 0.0, vSoft), 1.0, r)) * vAlpha * uOpacity;
  if (alpha < 0.004) discard;
  // Ljus kärna och mörkare kant: flingan syns både mot ljus himmel och mot mörk skog.
  // Bara små flingor (några pixlar) får kanten; stora, nära flingor blir annars ringar.
  vec3 base = mix(min(uColor * 1.45, vec3(0.97)), uColor * 0.72, smoothstep(0.15, 0.85, r) * vRim);
  vec3 col = base + uBackColor * vBack + vec3(1.0, 0.8, 0.56) * vLamp;
  gl_FragColor = vec4(col, alpha);
}
`,dS=9,fS=2.2,pS=1600,mS=new Map;function hS(e){let t=mS.get(e);if(!t){let n=F(e,`zone-motes`);t=new Float32Array(pS*4);for(let e=0;e<t.length;e++)t[e]=n.next();mS.set(e,t)}return t}var gS={density:0,color:`#ffd27a`},_S=class{points;uniforms;constructor(e){let t=new V;t.setAttribute(`position`,new L(new Float32Array(pS*3),3)),t.setAttribute(`seed`,new L(hS(e),4)),t.setDrawRange(0,0),this.uniforms={uTime:{value:0},uBox:{value:new I(56,dS,56)},uBelow:{value:fS},uColor:{value:new B},uStrength:{value:0},uPixelScale:{value:1e3}};let n=new ft({uniforms:this.uniforms,vertexShader:vS,fragmentShader:yS,transparent:!0,depthWrite:!1,blending:2,fog:!1});this.points=new Yt(t,n),this.points.frustumCulled=!1,this.points.renderOrder=11,this.points.name=`zone-motes`,this.points.visible=!1}configure(e,t=1){let n=Math.min(Math.max(e.density,0),1),r=Math.min(Math.round(n*pS*t),pS);this.points.geometry.setDrawRange(0,r),this.points.visible=r>0,this.uniforms.uColor.value.setStyle(e.color,`srgb-linear`),this.uniforms.uStrength.value=.35+.65*Math.min(n*2,1)}update(e,t,n){this.uniforms.uTime.value=e,this.uniforms.uPixelScale.value=n.y/(2*Math.tan(t.fov*Math.PI/360))}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}},vS=`
attribute vec4 seed;
uniform float uTime;
uniform vec3 uBox;
uniform float uBelow;
uniform float uPixelScale;
varying float vAlpha;
varying float vCore;

void main() {
  float t = uTime;
  float phase = seed.w * 6.2832;
  // Långsam vandring (0,4–1,2 m) och en svag stigning som börjar om nere vid marken.
  float wander = 0.4 + 0.8 * fract(seed.w * 3.71);
  vec3 drift = vec3(
    sin(t * 0.21 + phase) * wander,
    t * (0.05 + 0.08 * fract(seed.w * 5.13)) + sin(t * 0.37 + phase * 1.7) * 0.35,
    cos(t * 0.17 + phase * 2.3) * wander
  );
  vec3 origin = cameraPosition - vec3(uBox.x * 0.5, uBelow, uBox.z * 0.5);
  vec3 p = mod(seed.xyz * uBox + drift - origin, uBox) + origin;
  // Tätare nära marken: höjden dras nedåt (kvadraten av slumptalet).
  float h = (p.y - origin.y) / uBox.y;
  p.y = origin.y + h * h * uBox.y;
  vec3 rel = p - cameraPosition;
  float dist = length(rel);
  vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.0);
  // 3–7 cm stora glöd, minst 2 px så att de syns på avstånd.
  float size = mix(0.03, 0.07, fract(seed.w * 7.13));
  float px = size * uPixelScale / max(clip.w, 0.05);
  gl_Position = clip;
  gl_PointSize = clamp(px * 3.0, 2.0, 28.0);
  // Pulsen: varje glöd andas i sin egen takt och slocknar ibland nästan helt.
  float pulse = 0.5 + 0.5 * sin(t * (0.6 + 0.9 * fract(seed.w * 11.3)) + phase * 3.1);
  pulse = 0.15 + 0.85 * pulse * pulse;
  // Tona mot lådans kanter i sidled och uppåt, och närmast kameran.
  vec3 q = abs((p - origin) / uBox - 0.5) * 2.0;
  float edge = 1.0 - smoothstep(0.6, 1.0, max(q.x, q.z));
  float top = 1.0 - smoothstep(0.75, 1.0, h * h);
  float near = smoothstep(0.8, 2.5, dist);
  // Små punkter på avstånd blir svagare i stället för att flimra.
  float coverage = clamp(px * 3.0 / 2.0, 0.0, 1.0);
  vAlpha = pulse * edge * top * near * coverage;
  vCore = clamp(px / 4.0, 0.0, 1.0);
}
`,yS=`
uniform vec3 uColor;
uniform float uStrength;
varying float vAlpha;
varying float vCore;

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(c, c);
  if (r2 > 1.0) discard;
  // Mjuk gloria och en ljus kärna (nära vit, så att efterbehandlingens bloom tar den).
  float halo = exp(-r2 * 4.0);
  float core = exp(-r2 * 28.0) * vCore;
  vec3 color = uColor * halo + vec3(1.0, 0.97, 0.9) * core * 0.8;
  gl_FragColor = vec4(color * vAlpha * uStrength, 1.0);
}
`,bS=40,xS=1500,SS=220,CS=7,wS=50,TS=180;function ES(e,t){let n=DS(e,t),r=n.next();for(;!r.done;)r=n.next();return r.value}function*DS(e,t){let n=Math.hypot(t[0],t[1])||1,r=t[0]/n,i=t[1]/n,a=e.fogBaseHeightM+SS,o=e.bounds,s=[];for(let t=o.minZ-xS;t<=o.maxZ+xS;t+=bS){for(let n=o.minX-xS;n<=o.maxX+xS;n+=bS){let o=e.heightAt(n,t);if(o<a)continue;let c=e.heightAt(n-r*wS,t-i*wS),l=e.heightAt(n+r*wS,t+i*wS);o-c>CS&&o-l>CS&&s.push({x:n,y:o,z:t})}yield}s.sort((e,t)=>t.y-e.y||e.x-t.x||e.z-t.z);let c=[];for(let e of s){if(c.length/3>=TS)break;let t=!0;for(let n=0;n<c.length&&t;n+=3){let r=c[n]-e.x,i=c[n+2]-e.z;t=r*r+i*i>=19600}t&&c.push(e.x,e.y,e.z)}return{crests:new Float32Array(c),count:c.length/3}}var OS=class{points;uniforms={uTime:{value:0},uWindDir:{value:new gn(1,0)},uStrength:{value:0},uPixelScale:{value:1e3},uLit:{value:new B},uShade:{value:new B}};positions=new Float32Array(7560);seeds=new Float32Array(10080);world;wind;search=null;crestCount=0;constructor(e,t,n,r=!1,i=null){this.world=e,this.wind=n;let a=new V;a.setAttribute(`position`,new L(this.positions,3)),a.setAttribute(`seed`,new L(this.seeds,4)),a.setDrawRange(0,0);let o=Math.hypot(n[0],n[1])||1;this.uniforms.uWindDir.value.set(n[0]/o,n[1]/o),this.points=new Yt(a,new ft({uniforms:{...this.uniforms,uSunDir:t.uSunDir,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uFogFalloff:t.uFogFalloff,uFogBase:t.uFogBase},vertexShader:AS,fragmentShader:jS,transparent:!0,depthWrite:!1,blending:1,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=9,this.points.name=`spindrift`,this.points.visible=!1,i?this.fill(i):r?this.search=DS(this.world,this.wind):this.fill(ES(this.world,this.wind))}searchStep(){let e=this.search;if(!e)return!0;let t=e.next();for(let n=0;n<4&&!t.done;n++)t=e.next();return t.done?(this.search=null,this.fill(t.value),!0):!1}fillFrom(e){this.search=null,this.fill(e)}fill(e){this.crestCount=e.count;let t=F(this.world.seed,`spindrift`);for(let n=0;n<e.count;n++)for(let r=0;r<14;r++){let i=n*14+r;this.positions[i*3]=e.crests[n*3],this.positions[i*3+1]=e.crests[n*3+1],this.positions[i*3+2]=e.crests[n*3+2],this.seeds[i*4]=(r+t.next())/14,this.seeds[i*4+1]=t.next(),this.seeds[i*4+2]=t.next(),this.seeds[i*4+3]=t.next()}let n=this.points.geometry;n.getAttribute(`position`).needsUpdate=!0,n.getAttribute(`seed`).needsUpdate=!0,n.setDrawRange(0,e.count*14),this.points.visible=this.uniforms.uStrength.value>0&&this.crestCount>0}configure(e){this.uniforms.uStrength.value=e.spindrift,this.points.visible=e.spindrift>0&&this.crestCount>0;let t=new B(e.lightColor).multiplyScalar(e.lightIntensity*.09).add(new B(e.hemiSky).multiplyScalar(e.hemiIntensity*.22)),n=new B(e.hemiSky).multiplyScalar(e.hemiIntensity*.25);kS(this.uniforms.uLit.value,t),kS(this.uniforms.uShade.value,n)}update(e,t,n){this.uniforms.uTime.value=e,this.uniforms.uPixelScale.value=n/(2*Math.tan(t.fov*Math.PI/360))}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}};function kS(e,t){let n={r:0,g:0,b:0};t.getRGB(n,pn),e.r=Math.min(n.r,1),e.g=Math.min(n.g,1),e.b=Math.min(n.b,1)}var AS=`
attribute vec4 seed;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uStrength;
uniform float uPixelScale;
uniform vec3 uSunDir;
uniform float uFogDensity;
uniform float uFogFalloff;
uniform float uFogBase;
varying float vAlpha;
varying float vLight;
varying float vFog;
varying vec2 vSeed;
varying vec2 vAlong;
varying float vAspect;

void main() {
  // Tussens cykel: 6–10 s, egen fas; ålder 0 vid krönet, 1 utblåst över läsidan.
  float life = 6.0 + 4.0 * seed.y;
  float age = fract(uTime / life + seed.x);
  vec3 wind = vec3(uWindDir.x, 0.0, uWindDir.y);
  vec3 across = vec3(-uWindDir.y, 0.0, uWindDir.x);
  vec3 p = position + wind * (4.0 + 110.0 * age) + across * (seed.z - 0.5) * 60.0;
  p.y += 2.0 + 14.0 * age - 12.0 * age * age;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;
  gl_Position = clip;
  // Vindens riktning i bilden (för den avlånga formen).
  vec4 clipAhead = projectionMatrix * viewMatrix * vec4(p + wind * 20.0, 1.0);
  vec2 sdir = clipAhead.xy / max(clipAhead.w, 0.01) - clip.xy / max(clip.w, 0.01);
  float slen = length(sdir);
  vAlong = slen > 1e-5 ? sdir / slen : vec2(1.0, 0.0);
  // Sedd längs vinden blir tussen rundare.
  vec3 toP = normalize(p - cameraPosition);
  vAspect = mix(3.2, 1.2, abs(dot(toP, wind)));
  float sizeM = (8.0 + 26.0 * age) * vAspect;
  float depth = max(-mv.z, 1.0);
  float px = sizeM * uPixelScale / depth;
  gl_PointSize = clamp(px, 3.0, 480.0);
  float fadeNear = smoothstep(40.0, 140.0, depth);
  vAlpha = uStrength * pow(sin(3.14159 * age), 1.2) * (0.5 + 0.5 * seed.w) * fadeNear
         * clamp(px / 6.0, 0.0, 1.0);
  // Solsidan ljusare: tussen belyses inifrån när solen står bakom den (framåtspridning).
  vLight = 0.55 + 0.45 * max(uSunDir.y, 0.0) + 0.6 * pow(max(dot(toP, uSunDir), 0.0), 6.0);
  // Världens höjddimma längs siktlinjen (samma integral som materialen).
  vec3 rel = p - cameraPosition;
  float dist = length(rel);
  float k = uFogFalloff * rel.y;
  float integral = abs(k) > 1e-4 ? (1.0 - exp(-k)) / k : 1.0 - 0.5 * k;
  vFog = 1.0 - exp(-uFogDensity * exp(-uFogFalloff * (cameraPosition.y - uFogBase)) * dist * integral);
  vSeed = seed.zw;
}
`,jS=`
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uFogColor;
varying float vAlpha;
varying float vLight;
varying float vFog;
varying vec2 vSeed;
varying vec2 vAlong;
varying float vAspect;

float puffHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float puffNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(puffHash(i), puffHash(i + vec2(1.0, 0.0)), u.x),
             mix(puffHash(i + vec2(0.0, 1.0)), puffHash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  // Avlång tuss längs vinden: ellips med storaxeln längs vAlong (gl_PointCoord går nedåt).
  vec2 c = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y) * 2.0;
  vec2 e = vec2(dot(c, vAlong), dot(c, vec2(-vAlong.y, vAlong.x)) * vAspect);
  float r = length(e);
  // Trasig, mjuk tuss: brus i två skalor (sträckt längs vinden) gör kanten flikig och strimmig.
  vec2 q = vec2(e.x * 1.5, e.y * 4.0) + vSeed * 17.0;
  float n = puffNoise(q) * 0.65 + puffNoise(q * 2.7) * 0.35;
  float a = (1.0 - smoothstep(0.2, 1.0, r + (n - 0.5) * 0.7)) * vAlpha;
  if (a < 0.003) discard;
  vec3 col = mix(uShade, uLit, clamp(vLight * (0.7 + 0.5 * n), 0.0, 1.4));
  col = mix(col, uFogColor, vFog);
  gl_FragColor = vec4(col, a * 0.42 * (1.0 - vFog * 0.6));
}
`,MS=class{current;listeners=new Set;shading=new Map;glowList=[];cloudSeed;constructor(e,t){this.current=e,this.cloudSeed=t}subscribe=e=>(this.listeners.add(e),()=>this.listeners.delete(e));snapshot=()=>this.current;publish(e){let t=this.current;if((e.atmosphere??t.atmosphere)!==t.atmosphere||(e.fogBaseM??t.fogBaseM)!==t.fogBaseM||e.focusWorld!==void 0&&e.focusWorld!==t.focusWorld){this.current={...t,...e};for(let e of this.listeners)e()}}register(e){return this.shading.set(e.world,e),this.glowList=[...this.shading.values()].map(e=>e.glow),()=>{this.shading.get(e.world)===e&&(this.shading.delete(e.world),this.glowList=[...this.shading.values()].map(e=>e.glow))}}region(e){return e===null?void 0:this.shading.get(e)}get glows(){return this.glowList}},NS=(0,q.createContext)(null);function PS(){let e=(0,q.useContext)(NS);if(!e)throw Error(`WorldView behöver SceneRegions (scenens atmosfär, ADR-0033)`);return e}function FS(e,t){return e>=16||t>12}var IS=1500,LS=12e3,RS=400,zS=2e3,BS=[],VS={x:0,y:0,z:0},HS=1/0;function US(e){let t=F(e.seed,`clouds`);return new gn(t.range(0,1e3),t.range(0,1e3))}function WS({world:e,uniforms:t,quality:n,focus:r,getTimeMs:i,offset:a=VS}){let o=PS(),s=(0,q.useSyncExternalStore)(o.subscribe,()=>o.snapshot().atmosphere),c=(0,q.useSyncExternalStore)(o.subscribe,()=>o.snapshot().fogBaseM),l=pr(e=>e.frameloop),u=(0,q.useCallback)(()=>{let t=o.snapshot().focusWorld;return t===null||t===e.id},[o,e.id]),d=Pv(o.subscribe,u,l!==`never`),f=(0,q.useMemo)(()=>new Me(e,t),[e,t]),p=(0,q.useMemo)(()=>new gn,[]),m=Dr(),h=n.effects;return(0,q.useLayoutEffect)(()=>{KS(t,s,c-a.y),f.configure(s)},[t,s,c,a.y,f]),(0,q.useLayoutEffect)(()=>{ze(t,h.weatherDetail)},[t,h]),(0,q.useLayoutEffect)(()=>{f.setLightEnabled(d),d||JS(t,void 0)},[f,d,t]),(0,q.useLayoutEffect)(()=>o.register({world:e.id,offset:a,uniforms:t,glow:f.glowPoints}),[o,e,a,t,f]),Mr(f,eC),hr(({gl:e,camera:n})=>{let a=i()/1e3;if(qe(t,o.cloudSeed,o.snapshot().atmosphere.clouds.windMps,a),n instanceof Kt){e.getDrawingBufferSize(p);let t=r.current;d?f.update(m.local(n),p.y,t.x,t.y,t.z,a):f.update(m.local(n),p.y,HS,0,0,a)}},.5),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`primitive`,{object:f.group}),(0,J.jsx)(`primitive`,{object:f.light})]})}function GS({world:e,origin:t=VS,quality:n,focus:r,getTimeMs:i,postEnabled:a,lens:o=null,depthExcluded:s=BS}){let c=PS(),l=(0,q.useRef)(c.snapshot().focusWorld),u=(0,q.useSyncExternalStore)(c.subscribe,()=>c.snapshot().atmosphere),d=(0,q.useSyncExternalStore)(c.subscribe,()=>c.snapshot().fogBaseM),f=pr(e=>e.get),p=pr(e=>e.camera),m=(0,q.useRef)(null),h=(0,q.useRef)(null),g=(0,q.useRef)(1/0),_=(0,q.useRef)({x:0,y:0,z:0}),v=n.effects,y=(0,q.useMemo)(()=>je(e.profile.atmosphere,e.profile.surface,e.fogBaseHeightM,e.treeLineM,e.regions?.ditchPattern??null),[e]),b=(0,q.useMemo)(()=>{let e=new U(new mt(1,32,16),Kx(y));return e.frustumCulled=!1,e.renderOrder=-1e3,e.name=`sky`,e},[y]),x=(0,q.useMemo)(()=>new oS(e.seed,y,e.treeLineM+t.y),[e,y,t.y]),S=(0,q.useMemo)(()=>new _S(e.seed),[e]),C=pr(e=>e.frameloop!==`never`),w=Mf(e),T=w&&!C?(0,q.use)(w.memo(`crests`,()=>w.request({kind:`crests`,wind:[he[0],he[1]]},IS).catch(()=>ES(e,he)))):null,E=(0,q.useMemo)(()=>new OS(e,y,he,C,T),[e,y,C,T]),D=(0,q.useMemo)(()=>new Or({x:t.x,y:t.y,z:t.z}),[t.x,t.y,t.z]),O=$n(e=>e.ready),k=Af();(0,q.useEffect)(()=>{if(!O||!C)return;if(w){let e=!0,t=null;return w.request({kind:`crests`,wind:[he[0],he[1]]},IS).then(t=>{e&&E.fillFrom(t)},n=>{e&&!Vn(n)&&(t=k.add({priority:IS,step:()=>E.searchStep()}))}),()=>{e=!1,t?.cancel()}}let e=k.add({priority:IS,step:()=>E.searchStep()});return()=>e.cancel()},[O,C,E,k,w]);let A=(0,q.useMemo)(()=>new Fx,[]);(0,q.useLayoutEffect)(()=>{$n.getState().ready||A.compile(f().gl)},[A,f]);let j=c.cloudSeed,M=(0,q.useMemo)(()=>({right:new I,up:new I,p:new I,lightDir:new I,size:new gn}),[]);(0,q.useLayoutEffect)(()=>{KS(y,u,d),ze(y,v.weatherDetail),x.configure(u,v.snowfallScale),S.configure(u.motes??gS,Math.min(v.snowfallScale,1)),E.configure(u);let e=u.post.grade,t=Tn();A.configure(e&&t!==1?{...u.post,grade:{...e,saturation:e.saturation*t}}:u.post),A.configureSun(y.uSunDir.value,u.sunGlow,u.rays,u.glare,u.rays*.9+u.sunDisc*.25*(.4+.6*u.clearAir));let n=u.lightAzimuthDeg*Math.PI/180,r=u.lightElevationDeg*Math.PI/180;M.lightDir.set(Math.cos(r)*Math.cos(n),Math.sin(r),Math.cos(r)*Math.sin(n))},[y,u,d,x,S,E,A,M,v]),(0,q.useLayoutEffect)(()=>{A.configureEffects(v)},[A,v]),(0,q.useLayoutEffect)(()=>{let e=v.nearAo||bn(`ao`),t=v.warmBloom||bn(`bloom`),n=bn(`tilt`);A.configureLab({ao:e,aoRangeM:v.nearAo?v.nearAoRangeM:250,aoTrees:!v.nearAo||v.nearAoTrees,tilt:n,warmBloom:t})},[A,v]),(0,q.useLayoutEffect)(()=>{A.setLabDusk(u.lamps.on)},[A,u]);let N=bn(`fill`),ee=(0,q.useMemo)(()=>{if(!N)return null;let e=new Tt;return Cn(u,e),e},[N,u]);(0,q.useLayoutEffect)(()=>{A.configureMist(y.uMist.value)},[A,y]),(0,q.useLayoutEffect)(()=>(A.setLens(o),()=>A.setLens(null)),[A,o]);let te=(0,q.useRef)({glows:null,list:BS}),ne=(0,q.useCallback)(()=>{let e=te.current,t=c.glows;return e.glows!==t&&(e.glows=t,e.list=[b,x.points,S.points,E.points,...t,...s]),e.list},[c,b,x,S,E,s]);(0,q.useLayoutEffect)(()=>{te.current.glows=null},[ne]),(0,q.useLayoutEffect)(()=>{A.setBloomEnabled(a)},[A,a]),(0,q.useLayoutEffect)(()=>{let{gl:e,scene:t}=f(),n={toneMapping:e.toneMapping,exposure:e.toneMappingExposure,fog:t.fog,background:t.background},r=vn(u);return e.toneMapping=r.toneMapping,e.toneMappingExposure=u.exposure*r.exposureScale,t.fog=new bt(new B(u.fogColor),u.fogDensity),t.background=new B(u.fogColor),()=>{e.toneMapping=n.toneMapping,e.toneMappingExposure=n.exposure,t.fog=n.fog,t.background=n.background}},[f,u]),(0,q.useLayoutEffect)(()=>{let{gl:e}=f(),t=e.info.autoReset;return e.info.autoReset=!1,()=>{e.info.autoReset=t}},[f]),(0,q.useLayoutEffect)(()=>{let e=f().camera;if(!(e instanceof Kt)||e.far>=LS)return;let t=e.far;return e.far=LS,e.updateProjectionMatrix(),()=>{e.far=t,e.updateProjectionMatrix()}},[f,p]),Mr(b,XS),Mr(x,QS),Mr(S,ZS),Mr(E,$S),Mr(A,tC),(0,q.useLayoutEffect)(()=>{m.current?.shadow.camera.layers.enable(5),h.current?.shadow.camera.layers.enable(5)},[v.farShadowMapSize]),hr(()=>{let e=m.current;if(!e)return;let i=r.current;YS(e,i,t,M,n.shadowMapSize,n.shadowExtentM,RS);let a=h.current,o=_.current,s=Math.hypot(i.x-o.x,i.y-o.y,i.z-o.z);a&&FS(++g.current,s)&&(g.current=0,o.x=i.x,o.y=i.y,o.z=i.z,a.shadow.needsUpdate=!0,YS(a,i,t,M,v.farShadowMapSize,v.farShadowExtentM,zS))}),hr(({gl:e,scene:t,camera:n,frameloop:r})=>{let a=i()/1e3;qe(y,j,u.clouds.windMps,a),JS(y,c.region(l.current)),e.getDrawingBufferSize(M.size),n instanceof Kt&&(x.update(a,n,M.size),S.points.visible&&S.update(a,n,M.size),E.update(a,D.local(n),M.size.y)),(r===`never`||$n.getState().ready)&&(e.info.reset(),A.render(e,t,n,m.current,ne()))},1);let re=n.shadowExtentM;return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(qS,{focusRef:l}),(0,J.jsx)(`primitive`,{object:b}),(0,J.jsx)(`primitive`,{object:x.points}),(0,J.jsx)(`primitive`,{object:S.points}),(0,J.jsx)(`group`,{position:[t.x,t.y,t.z],children:(0,J.jsx)(`primitive`,{object:E.points})}),ee?(0,J.jsx)(`lightProbe`,{args:[ee,1]}):(0,J.jsx)(`hemisphereLight`,{args:[u.hemiSky,u.hemiGround,u.hemiIntensity]}),(0,J.jsx)(`directionalLight`,{ref:m,color:u.lightColor,intensity:u.lightIntensity,castShadow:n.shadowMapSize>0,"shadow-mapSize":[n.shadowMapSize||512,n.shadowMapSize||512],"shadow-camera-left":-re,"shadow-camera-right":re,"shadow-camera-top":re,"shadow-camera-bottom":-re,"shadow-camera-near":150,"shadow-camera-far":650,"shadow-bias":-4e-4,"shadow-normalBias":.06,"shadow-radius":v.shadowSoftness}),v.farShadowMapSize>0&&n.shadowMapSize>0&&(0,J.jsx)(`directionalLight`,{ref:h,intensity:0,castShadow:!0,"shadow-autoUpdate":!1,"shadow-mapSize":[v.farShadowMapSize,v.farShadowMapSize],"shadow-camera-left":-v.farShadowExtentM,"shadow-camera-right":v.farShadowExtentM,"shadow-camera-top":v.farShadowExtentM,"shadow-camera-bottom":-v.farShadowExtentM,"shadow-camera-near":800,"shadow-camera-far":3200,"shadow-bias":-6e-4,"shadow-normalBias":.4,"shadow-radius":1.5})]})}function KS(e,n,r){e.uFogBase.value=r,t(e,n)}function qS({focusRef:e}){let t=PS(),n=pr(e=>e.frameloop!==`never`),r=(0,q.useCallback)(()=>t.snapshot().focusWorld,[t]),i=Pv(t.subscribe,r,n);return(0,q.useLayoutEffect)(()=>{e.current=i},[e,i]),null}function JS(e,t){let n=e.uLampNear.value;if(!t){n.w=0;return}let r=t.uniforms.uLampNear.value;n.set(r.x+t.offset.x,r.y+t.offset.y,r.z+t.offset.z,r.w)}function YS(e,t,n,r,i,a,o){let s=r.lightDir,{right:c,up:l,p:u}=r;if(c.set(-s.z,0,s.x).normalize(),l.crossVectors(c,s).normalize(),u.set(t.x-n.x,t.y-n.y,t.z-n.z),i>0){let e=2*a/i,t=Math.round(u.dot(c)/e)*e-u.dot(c),n=Math.round(u.dot(l)/e)*e-u.dot(l);u.addScaledVector(c,t).addScaledVector(l,n)}u.set(u.x+n.x,u.y+n.y,u.z+n.z),e.target.position.copy(u),e.position.copy(u).addScaledVector(s,o),e.target.updateMatrixWorld()}function XS(e){e.geometry.dispose(),e.material.dispose()}function ZS(e){e.dispose()}function QS(e){e.dispose()}function $S(e){e.dispose()}function eC(e){e.dispose()}function tC(e){e.dispose()}var nC=1500,rC=new Set([`tower`,`jump`,`hill`]),iC=`(lift > 0.5 ? clamp(dTrue / ${nC.toFixed(1)}, 1.0, ${3 .toFixed(1)}) : 1.0)`;function aC(e){let t=Number.parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function oC(e,t,n,r,i,a){for(let o of[t,n,r])e.pos.push(o[0],o[1],o[2]),e.center.push(i[0],i[1],i[2]),e.color.push(a[0],a[1],a[2]),e.lift.push(e.lifted)}function sC(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=Math.cos(r),m=Math.sin(r),h=(e,r,i)=>[t+e*p+r*m,i,n-e*m+r*p],g=i/2,_=a/2,v=[[-g,-_],[g,-_],[g,_],[-g,_]];for(let t=0;t<4;t++){let[n,r]=v[t],[i,a]=v[(t+1)%4],p=h(n,r,o),m=h(i,a,o),g=h(i,a,s),_=h(n,r,s);oC(e,p,m,g,u,d),oC(e,p,g,_,u,d);let y=l,b=h(n*y,r*y,c),x=h(i*y,a*y,c);oC(e,_,g,x,u,f),oC(e,_,x,b,u,f)}if(l>0){let t=v.map(([e,t])=>h(e*l,t*l,c));oC(e,t[0],t[2],t[1],u,f),oC(e,t[0],t[3],t[2],u,f)}}var cC=.8;function lC(e,t,n,r,i,a,o,s,c=!1){let l=Math.cos(n),u=Math.sin(n),d=o*2*(r+i),f=c?o<.5?0:2:d<r?0:d<r+i?1:d<2*r+i?2:3,p=(s-.5)*.8,[m,h]=f===0?[p*r,-i/2-cC]:f===1?[r/2+cC,p*i]:f===2?[p*r,i/2+cC]:[-r/2-cC,p*i];return[e+m*l+h*u,a,t-m*u+h*l]}function uC(e,t,n,r,i,a,o,s,c){let l=[[1,0],[.7,.55],[.38,.88]],u=(e,s)=>{let[c,u]=l[e],d=s/o*Math.PI*2;return[t+Math.cos(d)*r*c,i+a*u,n+Math.sin(d)*r*c]};for(let r=0;r<o;r++){for(let t=0;t<l.length-1;t++)oC(e,u(t,r),u(t+1,r),u(t+1,r+1),s,c),oC(e,u(t,r),u(t+1,r+1),u(t,r+1),s,c);oC(e,u(l.length-1,r),[t,i+a,n],u(l.length-1,r+1),s,c)}}function dC(e,t={detail:1}){let n={pos:[],center:[],color:[],lift:[],lifted:0},r={pos:[],center:[],color:[],lift:[],kind:[]},i=(e,t,i,a)=>{r.pos.push(e[0],e[1],e[2]),r.center.push(t[0],t[1],t[2]),r.color.push(i[0],i[1],i[2]),r.lift.push(n.lifted),r.kind.push(a)},a=aC(`#ffc979`);for(let r of e.regions){let e=r.farView;if(!e)continue;let o=r.offset,s=e.items.filter(e=>e.shape===`hill`).map(e=>({x:e.x+o.x,y:e.y+o.y,z:e.z+o.z,r:e.widthM*e.scale/2}));e.items.forEach((e,c)=>{let l=F(4711,`fjarrbild-${r.world}-${c}`),u=()=>l.next(),d=e.scale,f=e.x+o.x,p=e.z+o.z,m=e.y+o.y,h=e.heightM*d,g=e.widthM*d,_=(e.depthM??e.widthM)*d,v=(e.rotationDeg??0)*Math.PI/180,y=aC(e.color),b=aC(e.roofColor??e.color),x=e.shape===`hill`?void 0:s.find(e=>Math.hypot(f-e.x,p-e.z)<=e.r&&m>=e.y);n.lifted=x||rC.has(e.shape)?1:0;let S=x?[x.x,x.y,x.z]:[f,m,p];switch(e.shape){case`tower`:{let r=e.spire??.3,o=m+h*(1-r);if(sC(n,f,p,v,g,_,m,o,m+h,r>.05?0:1,S,y,b),e.lights){for(let e=0;e<Math.round(4*t.detail);e++)i(lC(f,p,v,g,_,m+(o-m)*(.35+u()*.55),u(),u()),S,a,2);for(let e=0;e<4;e++)i(lC(f,p,v,g,_,o-(o-m)*.04,(e+.5)/4,.5),S,a,2)}break}case`block`:if(sC(n,f,p,v,g,_,m,m+h*.85,m+h,.55,S,y,b),e.lights)for(let e=0;e<Math.round(14*t.detail);e++)i(lC(f,p,v,g,_,m+h*(.15+u()*.6),u(),u()),S,a,2);break;case`roofs`:{let r=(e.toX??e.x)+o.x,s=(e.toZ??e.z)+o.z,c=Math.max(2,Math.round((e.count??12)*t.detail)),l=Math.hypot(r-f,s-p)/c,d=Math.atan2(-(s-p),r-f);for(let t=0;t<c;t++){let o=(t+.5)/c,g=f+(r-f)*o,v=p+(s-p)*o,x=h*(.75+u()*.5),S=[g,m,v];if(sC(n,g,v,d,l*.96,_,m,m+x,m+x+l*.45,0,S,y,b),e.lights)for(let e=0;e<3;e++)u()<.6&&i(lC(g,v,d,l*.96,_,m+x*(.25+u()*.55),u(),u(),!0),S,a,2)}break}case`hill`:uC(n,f,p,g/2,m,h,Math.max(8,Math.round(14*t.detail)),S,y);break;case`jump`:{sC(n,f,p,v,g,g,m,m+h,m+h,1,S,y,b);let e=Math.cos(v),r=Math.sin(v),a=h*2.2;for(let t=0;t<6;t++){let i=t/6,o=f+e*a*i,s=p-r*a*i;sC(n,o,s,v,a/6,g*.45,m,m+h*(1-i)*.95,m+h*(1-i)*.95,1,S,y,b)}i([f,m+h+1,p],S,aC(`#ff2a1a`),1);for(let n=1;n<=Math.round(6*t.detail);n++){let o=n/(6*t.detail);i([f+e*a*2.4*o,m+6-o*h*.6,p-r*a*2.4*o],S,aC(`#f4f1e6`),0)}break}case`lamps`:{let n=Math.max(3,Math.round((e.count??10)*t.detail));for(let e=0;e<n;e++){let t=e/n*Math.PI*2;i([f+Math.cos(t)*g*.5,m+h,p+Math.sin(t)*g*.5],S,a,0)}break}}})}let o=new V;o.setAttribute(`position`,new L(n.pos,3)),o.setAttribute(`center`,new L(n.center,3)),o.setAttribute(`color`,new L(n.color,3)),o.setAttribute(`lift`,new L(n.lift,1)),o.computeBoundingSphere();let s=new V;return s.setAttribute(`position`,new L(r.pos,3)),s.setAttribute(`center`,new L(r.center,3)),s.setAttribute(`color`,new L(r.color,3)),s.setAttribute(`lift`,new L(r.lift,1)),s.setAttribute(`kind`,new L(r.kind,1)),s.computeBoundingSphere(),{solids:o,lights:s}}var fC=950,pC=1200,mC=.35,hC=.5,gC=-6,_C=7,vC=1200,yC=.45,bC=`
#define FAR_HAZE_ABOVE_FOG ${hC.toFixed(2)}
#define FAR_HAZE_BAND_FROM ${gC.toFixed(1)}
#define FAR_HAZE_BAND_TO ${_C.toFixed(1)}
uniform float uDrawM;
uniform float uFadeNear;
uniform float uFadeFar;
uniform float uFogDensity;
uniform float uFogBase;
uniform float uHaze;
attribute vec3 center;
attribute float lift;
varying vec3 vColor;
varying float vFade;
varying float vHaze;
float farDistance;
vec4 farPosition() {
  vec3 world = (modelMatrix * vec4(position, 1.0)).xyz;
  vec3 mid = (modelMatrix * vec4(center, 1.0)).xyz;
  float dTrue = distance(cameraPosition, mid);
  farDistance = dTrue;
  // Höjden över världens dimbas i riktig storlek: ovanför isdimmans band är diset halverat, så att tornen och ljusen
  // står klara ovanför dimman medan marken och skarven döljs som förut (omgång 1, kritiker 2).
  float above = world.y - uFogBase;
  // Förstoringen från formens fot (center), lika åt alla håll, bara för de former som ska stå över skogen
  // (FAR_EXAGGERATION_GLSL i farViews.ts, samma uttryck som farExaggeration).
  float exaggeration = ${iC};
  world = mid + (world - mid) * exaggeration;
  float k = min(uDrawM / max(dTrue, 1.0), 1.0);
  vec3 p = cameraPosition + (world - cameraPosition) * k;
  vFade = smoothstep(uFadeNear, uFadeFar, dTrue);
  vHaze = (1.0 - exp(-uFogDensity * uHaze * dTrue)) * mix(1.0, FAR_HAZE_ABOVE_FOG, smoothstep(FAR_HAZE_BAND_FROM, FAR_HAZE_BAND_TO, above));
  vColor = color;
  return projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,xC=`
float bayer4(vec2 f) {
  vec2 b = floor(mod(f, 4.0));
  float i = b.x + b.y * 4.0;
  return (mod(i * 7.0 + floor(i / 4.0) * 3.0, 16.0) + 0.5) / 16.0;
}
`;function SC(e){return new ft({uniforms:{uDrawM:{value:850},uFadeNear:{value:fC},uFadeFar:{value:pC},uHaze:{value:mC},uFogDensity:e.uFogDensity,uFogBase:e.uFogBase,uFogColor:e.uFogColor},vertexColors:!0,vertexShader:`
      ${bC}
      void main() { gl_Position = farPosition(); }
    `,fragmentShader:`
      uniform vec3 uFogColor;
      varying vec3 vColor;
      varying float vFade;
      varying float vHaze;
      ${xC}
      void main() {
        if (vFade < bayer4(gl_FragCoord.xy)) discard;
        gl_FragColor = vec4(mix(vColor, uFogColor, vHaze), 1.0);
      }
    `,fog:!1,side:2})}function CC(e,t){return new ft({uniforms:{uDrawM:{value:850},uFadeNear:{value:fC},uFadeFar:{value:pC},uHaze:{value:mC*.5},uFogDensity:e.uFogDensity,uFogBase:e.uFogBase,uFogColor:e.uFogColor,uWindowGlow:e.uWindowGlow,uPointPx:{value:11*t},uWindowFull:{value:vC},uWindowMin:{value:yC}},vertexColors:!0,vertexShader:`
      uniform float uWindowGlow;
      uniform float uPointPx;
      uniform float uWindowFull;
      uniform float uWindowMin;
      attribute float kind;
      varying float vOn;
      varying float vWindow;
      ${bC}
      void main() {
        gl_Position = farPosition();
        // Fönster, strålkastare och elljus tänds med kvällsljuset; hinderljuset lyser alltid.
        vOn = abs(kind - ${1 .toFixed(1)}) < 0.5 ? 1.0 : uWindowGlow;
        // Bara fönstren krymper med avståndet, som riktiga fönster; de andra ljusen står kvar.
        vWindow = abs(kind - ${2 .toFixed(1)}) < 0.5 ? 1.0 : 0.0;
        float size = vWindow > 0.5 ? clamp(uWindowFull / farDistance, uWindowMin, 1.0) : 1.0;
        gl_PointSize = vOn > 0.01 ? uPointPx * size : 0.0;
      }
    `,fragmentShader:`
      uniform vec3 uFogColor;
      varying vec3 vColor;
      varying float vFade;
      varying float vHaze;
      varying float vOn;
      varying float vWindow;
      ${xC}
      void main() {
        if (vOn < 0.01 || vFade < bayer4(gl_FragCoord.xy)) discard;
        // En liten kärna och en mjuk gloria, som lyktorna nära (glow_card); ljuset tränger igenom diset bättre än
        // formen (halva diset).
        float r = length(gl_PointCoord - 0.5) * 2.0;
        float glow = exp(-r * r * 9.0) * 0.6 + smoothstep(0.32, 0.12, r);
        if (glow < 0.01) discard;
        // Fönstrens kärna förstärks bara lite, så att de håller sin varma färg och inte blir vita mot himlen; de andra
        // ljusen (hinderljuset, strålkastarna och elljuset) lyser som förut.
        float boost = vWindow > 0.5 ? 0.85 + 0.5 * vOn : 1.0 + vOn;
        gl_FragColor = vec4(mix(vColor * boost, uFogColor, vHaze) * glow * vOn, 1.0);
      }
    `,fog:!1,depthWrite:!1,transparent:!0,blending:2})}function wC(e){e.solids.geometry.dispose(),e.solids.material.dispose(),e.lights.geometry.dispose(),e.lights.material.dispose()}function TC(e,t=1){let{solids:n,lights:r}=dC(dr()),i=new U(n,SC(e));i.frustumCulled=!1,i.name=`far-views`,i.userData.aoFar=!0;let a=new Yt(r,CC(e,t));return a.frustumCulled=!1,a.name=`far-views-lights`,a.userData.aoFar=!0,{solids:i,lights:a}}function EC({uniforms:e,pixelRatio:t=1}){let n=(0,q.useMemo)(()=>TC(e,t),[e,t]);return Mr(n,wC),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`primitive`,{object:n.solids}),(0,J.jsx)(`primitive`,{object:n.lights})]})}function DC(){return{uRegionCut:{value:new Pt},uRegionFade:{value:0},uRegionMode:{value:0}}}function OC(e,t,n){t?(e.uRegionCut.value.set(t.rect.minX,t.rect.minZ,t.rect.maxX,t.rect.maxZ),e.uRegionMode.value=t.role===`hub`?1:2,e.uRegionFade.value=n):e.uRegionMode.value=0}function kC(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${r}-regioncut`,e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.uniforms.uRegionCut=t.uRegionCut,r.uniforms.uRegionFade=t.uRegionFade,r.uniforms.uRegionMode=t.uRegionMode,r.fragmentShader=`uniform vec4 uRegionCut;
uniform float uRegionFade;
uniform float uRegionMode;
${r.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  if (uRegionMode > 0.5) {
    bool inRect = vWorldPos.x >= uRegionCut.x && vWorldPos.x <= uRegionCut.z
      && vWorldPos.z >= uRegionCut.y && vWorldPos.z <= uRegionCut.w;
    // 4×4 Bayer i skärmrummet: samma tröskel för navet och regionen.
    vec2 b = floor(mod(gl_FragCoord.xy, 4.0));
    vec2 b2 = floor(mod(b, 2.0));
    vec2 b1 = floor(b * 0.5);
    float t = (4.0 * (2.0 * b2.x * (1.0 - b2.y) + 3.0 * (1.0 - b2.x) * b2.y + b2.x * b2.y)
      + (2.0 * b1.x * (1.0 - b1.y) + 3.0 * (1.0 - b1.x) * b1.y + b1.x * b1.y) + 0.5) / 16.0;
    // Regionen ritar bara i sin rektangel (en grov ruta som korsar kanten klipps här), navet bara utanför när
    // regionen är intonad.
    if (uRegionMode > 1.5 ? (!inRect || t >= uRegionFade) : (inRect && t < uRegionFade)) discard;
  }`)}`},e}var AC=Xh,jC={terrain:Ve,vegetation:Ve,cut:null};function MC(e,t,n,r,i=dr()){if(!t.includes(i.hub))return jC;if(e===i.hub){let e=i.regions.filter(e=>t.includes(e.world)&&n.includes(e.world));if(e.length===0)return jC;let a=e=>({minX:e.rect.minX+e.offset.x,minZ:e.rect.minZ+e.offset.z,maxX:e.rect.maxX+e.offset.x,maxZ:e.rect.maxZ+e.offset.z}),o=e[0];return{terrain:{within:null,without:e.filter(e=>r.includes(e.world)).map(a)},vegetation:{within:null,without:e.map(a)},cut:{rect:a(o),role:`hub`,region:o.world}}}let a=i.regions.find(t=>t.world===e);if(!a||!t.includes(e))return jC;let o=n.includes(i.hub),s=n.includes(e);if(s&&!o)return jC;let c={within:{...a.rect},without:[]};return{terrain:c,vegetation:c,cut:s?{rect:{...a.rect},role:`region`,region:e}:null}}var NC=class{started=new Map;finished=new Set;changed=!1;nowS=0;check=(e,t)=>{this.finished.has(t)||(this.nowS-e)/AC<1||(this.finished.add(t),this.changed=!0)};start(e,t,n){this.started.has(e)||this.started.set(e,n?-1/0:t)}stop(e){this.started.delete(e),this.finished.delete(e)&&(this.changed=!0)}value(e,t){let n=this.started.get(e);return n===void 0?0:Math.min(Math.max((t-n)/AC,0),1)}advance(e){this.nowS=e,this.started.forEach(this.check);let t=this.changed;return this.changed=!1,t}get done(){return[...this.finished]}get regions(){return[...this.started.keys()]}},PC=2,FC=()=>0,IC=200,LC=2500,RC=15e3,zC=`#edf1f9`,BC={x:0,y:0,z:0},VC=()=>1,HC=1200,UC=50;function WC(e){return e>0?Math.min(e,HC):HC}function GC({world:e,getFocus:t,quality:n=`high`,water:r=null,streaming:i=`auto`,deferFirstChunks:a=!1,initialFocus:o=null,statsRef:s,getTimeMs:c=FC,route:l=null,extras:u,offset:d=BC,layout:f=jC,getCutFade:p=VC}){let m=pr(e=>e.frameloop),h=pr(e=>e.gl),_=pr(e=>e.viewport.dpr),v=(0,q.useCallback)(e=>{t(e),e.x-=d.x,e.y-=d.y,e.z-=d.z},[t,d.x,d.y,d.z]),y=i===`auto`?m===`never`?`sync`:`worker`:i,b=Mv(e.id,n),x=PS(),S=(0,q.useCallback)(()=>{let t=x.snapshot().focusWorld;return t===null||t===e.id},[x,e.id]),C=Pv(x.subscribe,S,m!==`never`)?b.trackside.bandRangeM:WC(b.trackside.bandRangeM),w=Mf(e),T=(0,q.useMemo)(()=>Vv(e),[e]),E=(0,q.useMemo)(()=>Hv(e),[e]),D=w&&y===`sync`?(0,q.use)(w.memo(`first:${n}:${o?`${Math.round(o.x)}:${Math.round(o.z)}`:`-`}`,()=>Promise.all([o?w.memo(`chunks:${n}:${Math.round(o.x)}:${Math.round(o.z)}`,()=>Zn(e,Qe(e),b,w,o.x,o.z)):Promise.resolve(null),Ub(w,e.trails,{others:e.trails,keepClear:T,litterAt:E})]))):null,O=w&&y===`worker`&&o?zn(w,`${a?`near`:`first-view`}:${n}:${Math.round(o.x)}:${Math.round(o.z)}`,$n.getState().ready,()=>Zn(e,Qe(e),b,w,o.x,o.z,{...a?{withinM:IC,timeoutMs:LC}:{timeoutMs:RC},onProgress:(e,t)=>Wn(`ground`,e,t)})):null,k=O?(0,q.use)(O):null,A=D?.[0]??k,j=D?.[1]??null,M=(0,q.useMemo)(()=>je(e.profile.atmosphere,e.profile.surface,e.fogBaseHeightM,e.treeLineM,e.regions?.ditchPattern??null),[e]),N=(0,q.useMemo)(()=>DC(),[]),ee=(0,q.useMemo)(()=>new Or({x:d.x,y:d.y,z:d.z}),[d.x,d.y,d.z]);(0,q.useLayoutEffect)(()=>{M.uWorldOffset.value.set(d.x,d.y,d.z)},[M,d.x,d.y,d.z]);let te=(0,q.useMemo)(()=>(t,n)=>e.heightAt(t,n),[e]),ne=(0,q.useMemo)(()=>e.trails.map((t,n)=>({route:t,above:e.trails.slice(0,n)})),[e]),re=(0,q.useMemo)(()=>l?Dn(l,e.landmarks):e.landmarks,[l,e]),ie=(0,q.useMemo)(()=>l?yn(l,e.landmarks):[],[l,e]),ae=(0,q.useMemo)(()=>({minor:b.trackside.minorProps}),[b]),oe=e.profile.terrain.drifts?e.profile.atmosphere.snowColor:void 0,se=(0,q.useMemo)(()=>g(e),[e]),P=(0,q.useMemo)(()=>Ne(e),[e]),ce=(0,q.useMemo)(()=>ie.length>0?[...e.landmarks,...ie]:e.landmarks,[e,ie]),le=(0,q.useRef)({x:0,y:0,z:0}),ue=(0,q.useRef)({streaming:null,terrainMeshes:null,impostorMaterial:null,vegetationVersion:0}),de=(0,q.useRef)(null),fe=(0,q.useMemo)(()=>O_(h),[h]);(0,q.useEffect)(()=>()=>fe.dispose(),[fe]);let pe=(0,q.useRef)(!1),me=(0,q.useRef)(!1),he=(0,q.useRef)(null),ge=(0,q.useRef)({instances:0,drawn:()=>({})});(0,q.useLayoutEffect)(()=>{let t=new Iv(e,b,y,a&&y===`worker`,w,A),n=new T_(e.profile,M);kC(n.material,N);let r=he.current,i=ue.current;return r?.add(n.group),i.streaming=t,i.terrainMeshes=n,i.impostorMaterial&&n.setImpostorMaterial(i.impostorMaterial),de.current=n,()=>{r?.remove(n.group),t.dispose(),n.dispose(),i.streaming=null,i.terrainMeshes=null,de.current=null}},[e,b,y,M,a,w,A,N]),(0,q.useLayoutEffect)(()=>{let e=ue.current.streaming;e?.terrain.setOwnership(f.terrain),e?.vegetation.setOwnership(f.vegetation)},[f,e,b,y,M,a,w,A]);let _e=(0,q.useRef)(f);return(0,q.useLayoutEffect)(()=>{_e.current=f},[f]),(0,q.useLayoutEffect)(()=>{if(s)return s.current=()=>{let e=ue.current.streaming;return{...e?.stats()??{terrainCached:0,terrainDisplayed:0,terrainPending:0,vegetationCached:0,vegetationPending:0},terrainMeshes:de.current?.meshCount??0,vegetationInstances:ge.current.instances,impostorMeshes:de.current?.impostors.meshCount??0,impostorInstances:de.current?.impostors.instanceCount??0,vegetationDrawn:ge.current.drawn(),settled:e?.settled??!1}},()=>{s.current=null}},[s]),hr(()=>{let e=le.current;v(e);let t=_e.current.cut;OC(N,t,t?p(t.region):0);let n=ue.current.streaming;if(!n)return;let r=n.update(e.x,e.z);if(n.settled&&(me.current=!0),r.terrain||pe.current){let e=de.current,t=m!==`never`&&me.current;e&&(pe.current=!e.sync(n.terrain,t?fe.upload:null,PC))}r.vegetation&&ue.current.vegetationVersion++},-.4),(0,J.jsx)(wr.Provider,{value:ee,children:(0,J.jsxs)(`group`,{ref:he,name:`world`,position:[d.x,d.y,d.z],children:[(0,J.jsx)(iv,{step:7,children:(0,J.jsx)(WS,{world:e,uniforms:M,quality:b,focus:le,getTimeMs:c,offset:d})}),e.id===dr().hub&&(0,J.jsx)(EC,{uniforms:M,pixelRatio:_}),ne.map(({route:t,above:n},r)=>(0,J.jsx)(Wb,{route:t,above:n,priority:r,uniforms:M,others:e.trails,keepClear:T,litterAt:E,needles:b.trackside.needles,rangeM:C,focus:le,pool:w,prebuilt:j?.[r]??null,...oe?{packedSnowColor:zC}:{}},t.id)),(0,J.jsx)(ox,{trails:e.trails,seed:e.seed,litterAt:E,settings:b.trackside,focus:le,uniforms:M,snowy:oe!==void 0,pool:w}),(0,J.jsx)(rv,{step:1,children:(0,J.jsx)(ux,{world:e,uniforms:M})}),(0,J.jsxs)(rv,{step:1,children:[(0,J.jsx)(ch,{terrain:e,uniforms:M}),e.canals&&(0,J.jsx)($v,{terrain:e,uniforms:M})]}),(0,J.jsx)(rv,{step:2,children:(0,J.jsx)(ah,{landmarks:re,heightAt:te,uniforms:M,detail:ae,driftSnowColor:oe,snowSurfaceAt:se})}),(0,J.jsx)(rv,{step:3,children:(0,J.jsx)(Vp,{landmarks:ce,trails:e.trails,setPieces:P,heightAt:te,uniforms:M,snowColor:e.profile.atmosphere.snowColor})}),(0,J.jsx)(rv,{step:4,children:(0,J.jsx)(q.Suspense,{fallback:(0,J.jsx)(ev,{}),children:(0,J.jsx)(Tv,{terrain:e,uniforms:M,gates:ie,water:r})})}),(0,J.jsx)(rv,{step:5,children:(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ey,{terrain:e,uniforms:M}),(0,J.jsx)(kb,{terrain:e,uniforms:M,quality:n,getTimeMs:c}),(0,J.jsx)(my,{terrain:e,route:l,uniforms:M,quality:n,getTimeMs:c}),(0,J.jsx)(yb,{styleId:r,terrain:e,uniforms:M,quality:n,getTimeMs:c}),(0,J.jsx)(ah,{landmarks:ie,heightAt:te,uniforms:M,detail:ae,driftSnowColor:oe,snowSurfaceAt:se})]})}),u?.(M),(0,J.jsx)(iv,{step:6,children:(0,J.jsx)(KC,{terrain:e,uniforms:M,settings:b,shared:ue,focus:le,stats:ge})})]})})}function KC({terrain:e,uniforms:t,settings:n,shared:r,focus:a,stats:o}){let s=pr(e=>e.get),c=(0,q.useMemo)(()=>i(e),[e]),l=kr(c,t),u=(0,q.useRef)(null),[d]=(0,q.useState)(()=>new Fv),f=(0,q.useRef)(null),p=Dr(),m=e.profile.atmosphere.snowColor;(0,q.useLayoutEffect)(()=>{let e=new Ng(c,l,n,t,m),r=u.current,{scene:i}=s();r?.add(e.group),f.current=e,d.reset(),o.current={instances:0,drawn:()=>e.counts()};let h=g_(i,t=>e.update(p.local(t),a.current.x,a.current.z));return()=>{h(),r?.remove(e.group),e.dispose(),f.current=null}},[c,l,n,t,m,s,a,o,p,d]);let h=tv(),g=Af();(0,q.useLayoutEffect)(()=>{if(e.profile.vegetation.trees.length===0)return;let i=v_(e=>{let t=c.findIndex(t=>t.assetId===e);if(t<0)throw Error(`Impostoratlasen saknar trädet ${e}`);let{geometry:n,material:r}=l[t].lod0;return{geometry:n,material:r}}),{gl:a,frameloop:o}=s(),u=r.current,d=null,f=null,p=null,m=!0,_=null,v=()=>{let e=x_(a,i),r=n.lod,o=S_(e,t,{fadeNearM:r.maxTreeDistanceM*.85,fadeFarM:r.maxTreeDistanceM});u.impostorMaterial=o,u.terrainMeshes?.setImpostorMaterial(o),p=()=>{u.impostorMaterial=null,u.terrainMeshes?.setImpostorMaterial(null),o.dispose(),e.dispose()}};if(h&&o!==`never`&&$n.getState().ready){d=h.hold();let e=b_(a,i);f=e,e.linked.then(()=>{if(!m)return;let t=0;_=g.add({priority:UC,step:()=>m?t<e.materials.length?(df(a,[e.materials[t++]]),!1):(v(),e.dispose(),f=null,d?.(),d=null,!0):!0})})}else v();return()=>{m=!1,_?.cancel(),f?.dispose(),d?.(),p?.()}},[e,c,l,n,t,s,r,h,g]);let _=$n(e=>e.ready),v=pr(e=>e.frameloop!==`never`)&&_,y=(0,q.useRef)(0);return hr((e,t)=>{let n=f.current,i=r.current?.streaming;n&&i&&(y.current+=t,n.setGrowing(v&&d.synced),n.setTime(y.current),d.due(r.current.vegetationVersion)&&(n.setCells(i.vegetation.ready()),o.current.instances=n.instanceCount))},-.3),(0,J.jsx)(`group`,{ref:u})}var qC={x:0,y:0,z:0},JC=class{cache=new Map;origin;map;constructor(e,t=dr()){this.origin=e,this.map=t}of(e){if(e===null||this.origin===null)return qC;let t=this.cache.get(e);return t||(t=ar(e,this.origin,this.map),this.cache.set(e,t)),t}},YC=class{inner;worldAt;offsets;constructor(e,t,n){this.inner=e,this.worldAt=t,this.offsets=n}get id(){return this.inner.id}get name(){return this.inner.name}get loop(){return this.inner.loop}get lengthM(){return this.inner.lengthM}get widthM(){return this.inner.widthM}get checkpoints(){return this.inner.checkpoints}get sections(){return this.inner.sections}get moments(){return this.inner.moments}wrap(e){return this.inner.wrap(e)}offsetAt(e){return this.offsets.of(this.worldAt(e))}sampleAt(e,t){this.inner.sampleAt(e,t);let n=this.offsetAt(e);return t.position.x+=n.x,t.position.y+=n.y,t.position.z+=n.z,t}heightAt(e){return this.inner.heightAt(e)+this.offsetAt(e).y}gradientAt(e){return this.inner.gradientAt(e)}positionXZ(e,t){this.inner.positionXZ(e,t);let n=this.offsetAt(e);return t.x+=n.x,t.z+=n.z,t}},XC=class{paths=new Map;worldAt;offsets;constructor(e,t){this.worldAt=e,this.offsets=t}of(e){let t=this.paths.get(e);return t||(t=new YC(e,this.worldAt,this.offsets),this.paths.set(e,t)),t}};function ZC(e,t,n,r){return e.heightAt(n-t.x,r-t.z)+t.y}var QC=class{worlds=[];fallback;constructor(e){this.fallback=e}set(e){this.worlds=e}of(e){let t=e??this.fallback;for(let e of this.worlds)if(e.id===t)return e;return null}};function $C(e,t,n){return(r,i,a)=>{let o=e(a),s=n(o);return s?ZC(s,t.of(o),r,i):NaN}}function ew(e,t,n,r=dr()){let i=n.flatMap(e=>{let n=r.regions.find(t=>t.world===e.id);if(!n||e.id===t)return[];let i=ar(e.id,t,r),a=n.rect;return[{world:e,o:i,minX:a.minX+i.x,minZ:a.minZ+i.z,maxX:a.maxX+i.x,maxZ:a.maxZ+i.z}]});return(t,n)=>{for(let e of i)if(t>=e.minX&&t<=e.maxX&&n>=e.minZ&&n<=e.maxZ)return e.world.heightAt(t-e.o.x,n-e.o.z)+e.o.y;return e.heightAt(t,n)}}function tw(e,t){let n=e.trails.find(e=>e.id===t.trail);if(!n)return null;let r=`end`in t?t.end===`start`?0:n.lengthM:t.sM,i=n.positionXZ(Math.min(r,n.lengthM),{x:0,z:0});return[i.x,i.z]}function nw(e,t,n=dr()){let r=n.regions.find(e=>e.world===t.id);if(!r||e.id!==n.hub)return[];let i=or(t.id,n),a=r.rect,o={minX:a.minX+i.x,minZ:a.minZ+i.z,maxX:a.maxX+i.x,maxZ:a.maxZ+i.z},s=[];for(let n of sr(r)){let r;if(n.points)r=n.points.map(([e,t])=>[e,t]);else{let a=tw(e,n.hub),o=tw(t,n.region);if(!a||!o)continue;r=[a,[o[0]+i.x,o[1]+i.z]]}let a=[0];for(let e=1;e<r.length;e++){let[t,n]=r[e-1],[i,o]=r[e];a.push(a[e-1]+Math.hypot(i-t,o-n))}s.push({world:t.id,points:r,lengths:a,rect:o})}return s}var rw=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)};function iw(e,t,n){let r=e.rect;if(t>=r.minX&&t<=r.maxX&&n>=r.minZ&&n<=r.maxZ)return 1;let i=e.points,a=e.lengths[e.lengths.length-1];if(a<=0)return 0;let o=1/0,s=0;for(let r=1;r<i.length;r++){let[a,c]=i[r-1],[l,u]=i[r],d=l-a,f=u-c,p=d*d+f*f,m=p>0?Math.min(Math.max(((t-a)*d+(n-c)*f)/p,0),1):0,h=a+d*m-t,g=c+f*m-n,_=h*h+g*g;_<o&&(o=_,s=e.lengths[r-1]+Math.sqrt(p)*m)}let c=1-rw((Math.sqrt(o)-300)/300);return rw(s/a)*c}function aw(e){return e.times.length===Le.length&&e.weathers.length===Ue.length}function ow(e,t,n){let r=Le.indexOf(e.times[0]),i=Le.indexOf(e.times[e.times.length-1]),a=Math.min(Math.max(Le.indexOf(t),r),i);return{timeOfDay:Le[a],weather:e.weathers.includes(n)?n:e.weathers[0]}}function sw(e,t){let n=e>>>0;for(let e=0;e<t.length;e++)n=Math.imul(n,31)+t.charCodeAt(e)>>>0;return n}function cw(e,t,n){return aw(n)?e:Sn(e,0,{seed:sw(e.seed,t),mountain:!1,times:n.times,weathers:n.weathers})}var lw=class{cache=new Map;schedule;constructor(e){this.schedule=e}of(e,t){let n=this.cache.get(e);return n||(n=cw(this.schedule,e,t),this.cache.set(e,n)),n}},uw=4,dw=10,fw=32;function pw(e,t){if(t!==null){for(let n=0;n<e.length;n++)if(e[n].world.id===t)return e[n]}}function mw(e){let t=lr(e.id);return t?ur(t).atmosphere:hw}var hw={times:Le,weathers:Ue},gw=()=>0,_w=()=>0,vw={x:0,y:0,z:0},yw={zones:null,index:-1,step:0},bw={world:null,step:0};function xw({frame:e,frameOffset:t=vw,regions:n,getFocus:r,getFocusWorld:i,quality:a=`high`,timeOfDay:o=xe,weather:s=Je,getTimeMs:c=gw,timeFlow:l=!1,schedule:u=null,getProgress:d=_w,onAtmosphere:f,lens:p=null,depthExcluded:m,children:g}){let _=Mv(e.id,a),v=(0,q.useRef)({x:0,y:0,z:0}),y=dr(),b=(0,q.useMemo)(()=>n.find(e=>e.world.id===y.hub)?.world??null,[n,y]),x=(0,q.useMemo)(()=>{if(!b)return[];let e=[];for(let t of n)t.world.id!==b.id&&e.push(...nw(b,t.world,y));return e},[b,n,y]),S=(0,q.useMemo)(()=>or(e.id,y),[e,y]),[C,w]=(0,q.useState)({step:0,ride:void 0}),T=C.step,E=(0,q.useMemo)(()=>kn(e),[e]),D=(0,q.useMemo)(()=>({x:0,y:0,z:0}),[]);hr(()=>{if(!l&&!u)return;let n=Math.floor(c()/1e3/uw);if(n===C.step&&(C.ride||!u))return;let i;u&&(r(D),i=xn(e.treeLineM,E,D.x-t.x,D.y-t.y,D.z-t.z,d())),w({step:n,ride:i})});let O=(0,q.useMemo)(()=>i||(()=>{let t=v.current;for(let e of x){let n=e.rect,r=t.x+S.x,i=t.z+S.z;if(r>=n.minX&&r<=n.maxX&&i>=n.minZ&&i<=n.maxZ)return e.world}return b?.id??e.id}),[i,x,S,b,e]),[k,A]=(0,q.useState)(yw),M=(0,q.useRef)(yw),N=(0,q.useMemo)(()=>({weight:0}),[]),[ee,te]=(0,q.useState)(bw),ne=(0,q.useRef)(bw),[re,ie]=(0,q.useState)(null),ae=(0,q.useRef)(null);hr(()=>{let e=v.current;r(e);let t=O();t!==ae.current&&(ae.current=t,ie(t));let i=null,a=0;for(let t of x){let n=iw(t,e.x+S.x,e.z+S.z);n>a&&(a=n,i=t.world)}let o=Math.round(a*fw),s=ne.current;o===0&&(i=null),(i!==s.world||o!==s.step)&&(ne.current={world:i,step:o},te(ne.current));let c=pw(n,t),l=c?.world.atmosphereZones??null,u=-1,d=0;c&&l&&l.length>0&&(u=oe(l,e.x-c.offset.x,e.z-c.offset.z,N),d=u<0?0:Math.round(N.weight*dw));let f=M.current;(f.zones!==l||u!==f.index||d!==f.step)&&(M.current={zones:l,index:u,step:d},A(M.current))},-.45);let se=(0,q.useMemo)(()=>u?new lw(u):null,[u]),P=(0,q.useMemo)(()=>e=>{let t=mw(e);if(se)return On(e.profile.atmosphere,se.of(e.id,t),T*uw,C.ride);let n=ow(t,o,s);return l?fe(e.profile.atmosphere,n.timeOfDay,n.weather,T*uw):j(e.profile.atmosphere,n.timeOfDay,n.weather)},[o,s,l,se,T,C.ride]),ce=(0,q.useMemo)(()=>{let r=b??e,i=n.find(e=>e.world===r),a=r.fogBaseHeightM+(i?.offset.y??t.y),o=pw(n,ee.world),s=o?ee.step/fw:0;if(!o||s<=0)return{atmosphere:P(r),fogBaseM:a};let c=o.world.fogBaseHeightM+o.offset.y,l=P(o.world);return s>=1?{atmosphere:l,fogBaseM:c}:{atmosphere:_e(P(r),l,s),fogBaseM:a+(c-a)*s}},[b,e,t.y,n,ee,P]),le=(0,q.useMemo)(()=>{let e=k.zones,t=e?e[k.index]:void 0;return!t||k.step===0?ce.atmosphere:h(ce.atmosphere,t,k.step/dw)},[ce,k]),ue=(0,q.useMemo)(()=>new MS({atmosphere:le,fogBaseM:ce.fogBaseM,focusWorld:null},US(e)),[e]);return(0,q.useLayoutEffect)(()=>{ue.publish({atmosphere:le,fogBaseM:ce.fogBaseM,focusWorld:re})},[ue,le,ce,re]),(0,q.useEffect)(()=>{f?.(le)},[f,le]),(0,J.jsxs)(NS.Provider,{value:ue,children:[(0,J.jsx)(GS,{world:e,origin:t,quality:_,focus:v,getTimeMs:c,postEnabled:a!==`low`,lens:p,...m?{depthExcluded:m}:{}}),g]})}var Sw=[],Cw=()=>En(Rn.getState());function ww(e){let t=pr(e=>e.frameloop===`never`),n=Pv(Rn.subscribe,Cw,!t),r=(0,q.useMemo)(()=>new NC,[]),i=(0,q.useRef)(0),[a,o]=(0,q.useState)(Sw);(0,q.useLayoutEffect)(()=>{let e=n?n.split(`,`):[],a=t||!$n.getState().ready;for(let t of e)r.start(t,i.current,a);for(let t of r.regions)e.includes(t)||r.stop(t);vv(e)},[n,t,r]),hr(e=>{i.current=e.clock.elapsedTime,r.advance(i.current)&&o(r.done)},-.45);let s=(0,q.useMemo)(()=>{let t=n?n.split(`,`):[];return new Map(e.map(n=>[n,MC(n,e,t,a)]))},[e,n,a]);return{layoutOf:(0,q.useCallback)(e=>s.get(e)??jC,[s]),getCutFade:(0,q.useCallback)(e=>r.value(e,i.current),[r])}}var Tw=140,Ew=50,Dw=`
attribute vec4 aSeed;
attribute vec4 aTree;
attribute vec4 aShape;
uniform float uTime;
uniform float uScale;
uniform float uLife;
varying float vAlpha;
void main() {
  // aTree: stammens fot (xyz) och byns start; aShape: riktning mot spåret (xz), kronradie, höjd.
  float clump = aSeed.w < 0.5 ? 1.0 : 0.0;
  float delay = clump > 0.5 ? aSeed.z * 0.9 : 0.15 + aSeed.z * 1.2;
  float age = uTime - aTree.w - delay;
  float life = clump > 0.5 ? uLife : uLife - delay;
  if (age < 0.0 || age > life) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }
  float H = aShape.w;
  // Grenarna på spårsidan: höjd 35–85 % av trädet, ute vid kronans kant på den höjden.
  float h = mix(0.35, 0.85, aSeed.x) * H;
  float r = aShape.z * (1.0 - h / H) * 1.05 + 0.25;
  float a = (aSeed.y - 0.5) * 1.7;
  vec2 d = aShape.xy;
  vec2 dir = vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
  vec3 p = vec3(aTree.x, aTree.y + h, aTree.z) + vec3(dir.x, 0.0, dir.y) * r;
  // Fall med luftmotstånd (gränsfart vt, tidskonstant tau) och en knuff utåt som avtar.
  float vt = clump > 0.5 ? mix(3.5, 5.5, aSeed.x) : mix(0.5, 1.1, aSeed.y);
  float tau = clump > 0.5 ? 0.45 : 0.6;
  float fall = vt * (age - tau * (1.0 - exp(-age / tau)));
  float out_ = (clump > 0.5 ? 0.8 : 2.4) * (1.0 - exp(-age / 0.8)) * (0.4 + aSeed.z);
  p.y -= fall;
  p.xz += dir * out_ + vec2(-dir.y, dir.x) * (aSeed.x - 0.5) * out_ * 1.2;
  float ground = aTree.y + 0.05;
  float landed = smoothstep(ground + 0.4, ground, p.y);
  p.y = max(p.y, ground);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float u = age / life;
  float size = clump > 0.5 ? mix(0.16, 0.38, aSeed.y) : mix(0.5, 2.4, sqrt(u)) * mix(0.7, 1.2, aSeed.x);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.05), 0.0, 200.0);
  float fade = clump > 0.5
    ? (1.0 - landed) * (1.0 - smoothstep(0.85, 1.0, u))
    : 0.6 * smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.4, 1.0, u));
  vAlpha = fade * smoothstep(0.5, 2.0, -mv.z);
}
`,Ow=`
uniform vec3 uFogColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  float a = vAlpha * exp(-3.0 * d) * (1.0 - smoothstep(0.7, 1.0, d));
  if (a < 0.003) discard;
  // Snöns ljus följer dimmans färg (tid på dygnet och väder): vit på dagen, blå och mörk i skymning.
  vec3 color = min(vec3(1.0), uFogColor * 1.2 + 0.06);
  gl_FragColor = vec4(color, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,kw=class{points;geometry;material;tree;shape;written;engine;constructor(e,t){this.engine=e;let n=e.poolSize(As),r=n*Tw;this.geometry=new V,this.geometry.setAttribute(`position`,new K(new Float32Array(r*3),3));let i=new Float32Array(r*4);for(let e=0;e<r;e++){let t=e%Tw;i[e*4]=Ae(71,t,1),i[e*4+1]=Ae(71,t,2),i[e*4+2]=Ae(71,t,3),i[e*4+3]=t<Ew?0:1}this.geometry.setAttribute(`aSeed`,new K(i,4)),this.tree=new K(new Float32Array(r*4).fill(-1e6),4),this.shape=new K(new Float32Array(r*4),4),this.tree.setUsage(St),this.shape.setUsage(St),this.geometry.setAttribute(`aTree`,this.tree),this.geometry.setAttribute(`aShape`,this.shape),this.material=new ft({vertexShader:Dw,fragmentShader:Ow,uniforms:{uTime:{value:0},uScale:{value:1},uLife:{value:Vs},uFogColor:t},transparent:!0,depthWrite:!1,blending:1}),this.points=new Yt(this.geometry,this.material),this.points.name=`tree-snow`,this.points.frustumCulled=!1,this.points.renderOrder=2,this.points.visible=n>0,this.written=Array.from({length:n},()=>({id:``,puff:NaN}))}update(e,t,n){this.material.uniforms.uTime.value=e,this.material.uniforms.uScale.value=n/(2*Math.tan(t.fov*Math.PI/360));let r=this.engine.active.get(As);if(!r)return;let i=!1;for(let e=0;e<this.written.length;e++){let t=this.written[e],n=!1;for(let t of r)t.slot===e&&(n=!0);if(!n&&t.id!==``){t.id=``;for(let t=0;t<Tw;t++)this.tree.setW(e*Tw+t,-1e6);i=!0}}for(let e of r){let t=e.placement,n=e.state,r=this.written[e.slot];if(r.id!==t.id||r.puff!==n.puff){r.id=t.id,r.puff=n.puff;for(let r=0;r<Tw;r++){let i=e.slot*Tw+r;this.tree.setXYZW(i,t.x,t.y,t.z,n.puffStartS),this.shape.setXYZW(i,t.dirX,t.dirZ,t.crownM,t.heightM)}i=!0}}i&&(this.tree.needsUpdate=!0,this.shape.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Aw({engine:e,uniforms:t,getRider:n}){let r=(0,q.useMemo)(()=>e.poolSize(`treesnow`)?new kw(e,t.uFogColor):null,[e,t]);(0,q.useEffect)(()=>()=>r?.dispose(),[r]);let i=pr(e=>e.size);return hr(({camera:t})=>{if(!r)return;let a=n();e.update(a),r.update(a.timeS,t,i.height)}),r?(0,J.jsx)(`primitive`,{object:r.points}):null}var jw=2.3,Mw=1.3;function Nw(e){return e>0?jw/Math.tan(e):1/0}function Pw(e){if(!e)return null;let t=e.position.x-e.target.position.x,n=e.position.y-e.target.position.y,r=e.position.z-e.target.position.z,i=Math.hypot(t,n,r);return i>0?Math.asin(n/i):null}function Fw(e){let t=[e];for(let e=t.pop();e;e=t.pop()){let n=e;if(n.isDirectionalLight&&n.castShadow&&n.intensity>0)return n;for(let n=e.children.length-1;n>=0;n--)t.push(e.children[n])}return null}var Iw=3,Lw=class{sun=null;searches=0;perScaleM=0;reset(){this.sun=null,this.searches=0,this.perScaleM=0}update(e,t){let n=this.sun!==null&&!this.sun.parent;if((n||this.sun===null&&this.searches<Iw&&t%60==1)&&(this.sun=Fw(e),this.searches++),n||t%60==1){let e=Pw(this.sun);this.perScaleM=e===null?0:Nw(e)}}reachM(e){return Math.min(this.perScaleM*e,24)}},Rw=class{frustum=new hn;viewProjection=new H;inverse=new H;sphere=new ht(new I,1);update(e){e.updateMatrixWorld(),this.inverse.copy(e.matrixWorld).invert(),this.viewProjection.multiplyMatrices(e.projectionMatrix,this.inverse),this.frustum.setFromProjectionMatrix(this.viewProjection)}visible(e,t,n,r,i){return this.sphere.center.set(e,t+jw*r/2,n),this.sphere.radius=Mw*r+i,this.frustum.intersectsSphere(this.sphere)}},zw=class e{static UNSET=255;lod;shown;lod1FromM;lod2FromM;hysteresisM;constructor(t,n,r,i){this.lod1FromM=n,this.lod2FromM=r,this.hysteresisM=i,this.lod=new Uint8Array(t).fill(e.UNSET),this.shown=new Uint8Array(t).fill(e.UNSET)}select(t,n){let r=this.lod[t],i=r===e.UNSET?n<this.lod1FromM?0:n<this.lod2FromM?1:2:r;return i===0&&n>this.lod1FromM+this.hysteresisM?i=1:i===1&&n<this.lod1FromM-this.hysteresisM?i=0:i===2&&n<this.lod2FromM-this.hysteresisM&&(i=n<this.lod1FromM?0:1),i===1&&n>this.lod2FromM+this.hysteresisM&&(i=2),this.lod[t]=i,i!==r}crowdLevel(e){return this.lod[e]===2?2:0}skinned(e){return this.lod[e]!==2}show(e,t){let n=this.lod[e],r=t?n:2;return r!==this.shown[e]&&(this.shown[e]=r,!0)}},Bw={jacket:1,hat:2,pants:3,skin:4,pack:5},Vw=new B(`#1f2f5a`),Hw=[0,1,-.1],Uw=[{size:[.15,.74,.2],at:[-.09,.37,0],part:Bw.pants},{size:[.15,.74,.2],at:[.09,.37,0],part:Bw.pants},{size:[.46,.58,.3],at:[0,1.03,0],part:Bw.jacket},{size:[.22,.23,.23],at:[0,1.44,.01],part:Bw.skin},{size:[.25,.11,.26],at:[0,1.58,0],part:Bw.hat},{size:[.3,.38,.16],at:[0,1.05,-.23],part:Bw.pack}];function Ww(){let e=Uw.map(e=>{let t=new G(e.size[0],e.size[1],e.size[2]).toNonIndexed();return t.translate(e.at[0],e.at[1],e.at[2]),t.setAttribute(`aPart`,new K(new Float32Array(t.attributes.position.count).fill(e.part),1)),t}),t=Wt(e);return e.forEach(e=>e.dispose()),t}var Gw=[{clip:`Idle`,t:.8},{clip:`Cheer`,t:.4},{clip:`Offer`,t:.7}];function Kw(e,t){return e===`Offer`?2:e===`Cheer`||e===`Wave`?+!!t:0}function qw(e,t,n,r){let i=an(e),a=new qt(i),o=t.find(e=>e.name===n)??t[0];a.clipAction(o).play(),a.setTime(r),i.updateMatrixWorld(!0);let s=[],c=new I;i.traverse(e=>{let t=e;if(!t.isSkinnedMesh||e.name.startsWith(`Mugg`))return;t.skeleton.update();let n=t.geometry,r=n.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)t.getVertexPosition(e,c).applyMatrix4(t.matrixWorld),i[e*3]=c.x,i[e*3+1]=c.y,i[e*3+2]=c.z;let a=new Float32Array(r*2),o=n.attributes.uv;for(let e=0;e<r;e++)a[e*2]=o.getX(e),a[e*2+1]=o.getY(e);let l=new V;l.setAttribute(`position`,new K(i,3)),l.setAttribute(`uv`,new K(a,2)),l.setAttribute(`aPart`,new K(new Float32Array(r).fill(+!!e.name.startsWith(`Ryggsack`)),1)),l.setIndex(n.index.clone()),l.computeVertexNormals(),s.push(l)}),a.stopAllAction();let l=Wt(s);return s.forEach(e=>e.dispose()),l}var Jw=[`iJacket`,`iHat`,`iPants`,`iSkin`,`iPack`];function Yw(e,t,n){let r=new B(n);e[t*3]=r.r,e[t*3+1]=r.g,e[t*3+2]=r.b}function Xw(e,t){for(let n of Jw)e.setAttribute(n,new Mt(new Float32Array(t*(n===`iPack`?1:3)),n===`iPack`?1:3))}var Zw=`attribute float aPart;
attribute vec3 iJacket;
attribute vec3 iHat;
attribute vec3 iPants;
attribute vec3 iSkin;
attribute float iPack;`,Qw=`#include <emissivemap_fragment>
totalEmissiveRadiance += (diffuseColor.rgb * 0.85 + vec3(0.14, 0.14, 0.17)) * uFill;`;function $w(e){let t=new W({color:`#ffffff`,roughness:.85,metalness:0});return t.onBeforeCompile=t=>{t.uniforms.uPack={value:Vw},t.uniforms.uFill={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${Zw}
uniform vec3 uPack;
varying vec3 vTint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTint = aPart < 1.5 ? iJacket : aPart < 2.5 ? iHat : aPart < 3.5 ? iPants : aPart < 4.5 ? iSkin : uPack;
// Ryggsäcken skalas in mot jackans mitt på formerna utan.
if (aPart > 4.5) transformed = mix(vec3(${Hw.join(`, `)}), transformed, iPack);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint;
uniform float uFill;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vTint;`).replace(`#include <emissivemap_fragment>`,Qw)},t.customProgramCacheKey=()=>`askadare-lod2`,t}function eT(e,t,n){let r=new W({map:e,roughness:.85,metalness:0});return r.onBeforeCompile=e=>{e.uniforms.uMask={value:t},e.uniforms.uFill={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${Zw}
varying vec3 vJacket;
varying vec3 vHat;
varying float vStraps;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vJacket = iJacket;
vHat = iHat;
vStraps = 1.0 - iPack;
if (aPart > 0.5) transformed = mix(vec3(${Hw.join(`, `)}), transformed, iPack);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uMask;
uniform float uFill;
varying vec3 vJacket;
varying vec3 vHat;
varying float vStraps;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  vec3 mk = texture2D(uMask, vMapUv).rgb;
  vec3 base = diffuseColor.rgb;
  float lum = dot(base, vec3(0.2126, 0.7152, 0.0722));
  float rj = (base.r - base.g) / max(base.r, 1e-3);
  float jacketness = smoothstep(0.4, 0.55, rj) * (1.0 - smoothstep(0.06, 0.12, base.b / max(base.r, 1e-3)));
  float bluish = smoothstep(0.3, 0.5, (base.b - base.r) / max(base.b, 1e-3));
  vec3 jac = vJacket * min(lum / ${Ya.toFixed(3)}, 1.6);
  vec3 hat = vHat * min(lum / ${Xa.toFixed(3)}, 1.6);
  diffuseColor.rgb = mix(mix(mix(base, jac, mk.r * jacketness), hat, mk.g * bluish), vJacket, mk.b * vStraps);
}`).replace(`#include <emissivemap_fragment>`,Qw)},r.customProgramCacheKey=()=>`askadare-baked`,r}function tT(e,t,n,r){let i=e.length,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i),u=new Float32Array(i*16);e.forEach((e,n)=>{Yw(a,n,e.kind===`funktionar`?t:e.jacket??`#d8642a`),Yw(o,n,e.hat??`#24477f`),Yw(s,n,e.pants),Yw(c,n,e.skin),l[n]=+(e.kind===`hejare`);let r=e.scale*(e.kind===`barn`?.62:1),i=Math.cos(e.yaw),d=Math.sin(e.yaw);u.set([i*r,0,-d*r,0,0,r,0,0,d*r,0,i*r,0,e.x,e.y,e.z,1],n*16)});let d=new dt;d.name=`askadare-crowd`;let f=[],p=[],m=new Uint8Array(i),h=new Uint8Array(i),g=!0,_=(e,t,n,r,a,o,s,c=null)=>{let l=e??new V;e&&Xw(l,i);let u=new R(l,t,i);u.name=r,s&&(u.userData.aoFar=!0),u.castShadow=o,u.receiveShadow=!0,u.frustumCulled=!1,u.count=0,c&&(u.visible=!1),d.add(u),p.push({mesh:u,match:n,box:a,make:c,ready:c===null}),f.push(t,u),e&&f.push(e)},v=new Map,y=2,b=0,x=(e,t,n,r)=>{let i=v.get(e);if(!i){if(y<=0)return null;y--,b++,i=qw(t,n,r.clip,r.t),v.set(e,i),f.push(i)}return i.clone()},S=e.map(e=>e.clusterId?.startsWith(`stadium`)??!1);for(let t of[!1,!0]){let i=t?`-stadion`:``;r&&Gw.forEach((a,o)=>{_(null,eT(r.color,r.mask,n),n=>m[n]===1&&S[n]===t&&Kw(e[n].clip,h[n]===1)===o,`askadare-baked-${a.clip.toLowerCase()}${i}`,!1,!1,t,()=>x(`lod1-${a.clip}`,r.lod1,r.clips,a)),_(null,eT(r.color,r.mask,n),n=>m[n]===3&&S[n]===t&&Kw(e[n].clip,h[n]===1)===o,`askadare-baked0-${a.clip.toLowerCase()}${i}`,!1,!0,t,()=>x(`lod0-${a.clip}`,r.lod0,r.clips,a))}),_(Ww(),$w(n),e=>m[e]===2&&S[e]===t,`askadare-lod2${i}`,!0,!1,t)}let C=0,w=e=>{let t=e.make();if(!t)return!1;Xw(t,i);let n=e.mesh.geometry;return e.mesh.geometry=t,n.dispose(),f.push(t),e.ready=!0,!0},T={baked:0,box:0};return{group:d,setLevel(e,t){m[e]!==t&&(m[e]=t,g=!0)},setExcited(e,t){let n=+!!t;h[e]!==n&&(h[e]=n,(m[e]===1||m[e]===3)&&(g=!0))},flush(){if(g){g=!1,T.baked=0,T.box=0,C=0,y=2;for(let e of p){if(!e.ready){let t=!1;for(let n=0;n<i&&!t;n++)t=e.match(n);if(!t)continue;if(!w(e)){C++;continue}}let{mesh:t}=e,n=t.geometry,r=t.instanceMatrix.array,d=n.getAttribute(`iJacket`).array,f=n.getAttribute(`iHat`).array,p=n.getAttribute(`iPants`).array,m=n.getAttribute(`iSkin`).array,h=n.getAttribute(`iPack`).array,g=0;for(let t=0;t<i;t++)e.match(t)&&(r.set(u.subarray(t*16,t*16+16),g*16),d.set(a.subarray(t*3,t*3+3),g*3),f.set(o.subarray(t*3,t*3+3),g*3),p.set(s.subarray(t*3,t*3+3),g*3),m.set(c.subarray(t*3,t*3+3),g*3),h[g]=l[t],g++);t.count=g,t.visible=g>0,t.instanceMatrix.needsUpdate=!0;for(let e of Jw)n.getAttribute(e).needsUpdate=!0;e.box?T.box+=g:T.baked+=g}C>0&&(g=!0)}},counts:()=>({...T}),pending:()=>C,bakes:()=>b,compileTargets(){let e=new Map;for(let t of p)t.make&&!e.has(t.mesh.castShadow)&&e.set(t.mesh.castShadow,t);if(e.size===0)return null;let t=new dt,n=new V;n.setAttribute(`position`,new K(new Float32Array(9),3)),n.setAttribute(`normal`,new K(new Float32Array([0,1,0,0,1,0,0,1,0]),3)),n.setAttribute(`uv`,new K(new Float32Array(6),2)),n.setAttribute(`aPart`,new K(new Float32Array(3),1)),Xw(n,1);let r=[];for(let i of e.values()){let e=new R(n,i.mesh.material,1);e.castShadow=i.mesh.castShadow,e.receiveShadow=i.mesh.receiveShadow,e.frustumCulled=!1,t.add(e),r.push(e)}return{group:t,dispose(){for(let e of r)e.dispose();n.dispose()}}},dispose(){for(let e of f)e.dispose()}}}var nT=25,rT=60,iT=3,aT=2,oT=15,sT=3;function cT(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}function lT(e,t,n){let r=e.clusterId?.startsWith(`stadium`)??!1;if(n.celebrating&&t<200||r&&n.status!==`idle`&&n.status!==`finished`&&n.elapsedMs<9e3)return!0;let i=od+(1-od)*(1-cT(12,90,t));return e.clusterId?.startsWith(`shelter`)&&(i=Math.min(i,.3)),i>e.temper}function uT({plan:e,owned:t,getTimeS:n,getRide:r,timeOfDay:i,lowTexture:a=!1,crowdMode:o=`baked`,statsRef:s}){let c=Nr(),l=Ja(a),u=mr(l.lod0,!0,!0,c),d=mr(l.lod1,!0,!0,c),f=pr(e=>e.camera),p=pr(e=>e.scene),m=pr(e=>e.gl),h=(0,q.useMemo)(()=>new Rw,[]),g=(0,q.useMemo)(()=>to(u.scene),[u.scene]),_=i===`evening`?.16:0,v=(0,q.useMemo)(()=>{let t=new dt;t.name=`askadare`;let n=[];e.figures.forEach((e,r)=>{if(!e.near)return;let i=no([u.scene,d.scene],u.animations,g,{kind:$a(e.kind),jacket:e.jacket,hat:e.hat,clip:e.clip,scale:e.scale,speed:e.speed,phase:e.phase,fill:_}),a=e.clusterId?.startsWith(`stadium`)??!1;for(let n of i.lods)a&&(n.root.userData.aoFar=!0),n.root.position.set(e.x,e.y,e.z),n.root.rotation.y=e.yaw,n.root.visible=!1,t.add(n.root);n.push({figure:i,index:r,x:e.x,z:e.z})});let r=o===`baked`&&g.color&&g.mask?{lod0:u.scene,lod1:d.scene,clips:u.animations,color:g.color,mask:g.mask}:null,i=tT(e.figures,ki[0]??`#f2d21a`,_,r);return t.add(i.group),t.visible=!1,{group:t,near:n,crowd:i,hasBaked:r!==null}},[e,u,d,g,_,o]);(0,q.useEffect)(()=>()=>{for(let e of v.near)ro(e.figure);v.crowd.dispose()},[v]);let y=$n(e=>e.ready);(0,q.useEffect)(()=>{if(!y)return;let e=v.crowd.compileTargets();if(!e)return;let t=!0,n=e.group.children.map(e=>e.material);return m.compileAsync(e.group,f,p).then(()=>{t&&df(m,n),e.dispose()}),()=>{t=!1}},[v,m,f,p,y]),(0,q.useEffect)(()=>()=>{if(t)for(let n of e.ownedClusterIds)t.delete(n)},[t,e]);let b=(0,q.useRef)({frame:0,lastT:NaN,shown:!1,group:null,sun:new Lw,levels:new zw(0,nT,rT,iT),crowd:new Uint8Array});return(0,q.useEffect)(()=>{b.current.levels=new zw(v.near.length,nT,rT,iT),b.current.sun.reset(),b.current.crowd=new Uint8Array(e.figures.length).fill(255),b.current.lastT=NaN,b.current.shown=!1,b.current.group=v.group},[v,e]),hr(()=>{let i=b.current,a=++i.frame,o=n(),c=o-i.lastT,l=c>=0&&c<.5?Math.min(c*sT,1):1;i.lastT=o;let u=f.position,d=r(),m=d.position;i.sun.update(p,a),h.update(f);let g=i.levels,_=0,y=0;for(let t=0;t<v.near.length;t++){let n=v.near[t],r=Math.hypot(n.x-u.x,n.z-u.z);g.select(t,r)&&v.crowd.setLevel(n.index,g.crowdLevel(t));let s=g.lod[t],c=e.figures[n.index],f=!g.skinned(t)||h.visible(n.x,c.y,n.z,c.scale,i.sun.reachM(c.scale)),p=g.show(t,f);if(p&&so(n.figure,g.shown[t]),n.figure.reacts){let e=+!!lT(c,Math.hypot(n.x-m.x,n.z-m.z),d);oo(n.figure,e,l)}f&&(s===0?(ao(n.figure,n.figure.lods[0],o,m.x,m.z),_++):s===1&&((p||a%aT===0)&&ao(n.figure,n.figure.lods[1],o,m.x,m.z),y++))}for(let t=0;t<e.figures.length;t++){let n=e.figures[t];if(n.near)continue;let r=Math.hypot(n.x-u.x,n.z-u.z),a=i.crowd[t],o=2;if(v.hasBaked){let e=a===1||a===3?r<63:r<57;(a===3?r<=16:r<oT-iT/3)?o=3:e&&(o=1)}o!==a&&(i.crowd[t]=o,v.crowd.setLevel(t,o)),o!==2&&v.crowd.setExcited(t,lT(n,Math.hypot(n.x-m.x,n.z-m.z),d))}if(v.crowd.flush(),!i.shown&&v.crowd.pending()===0&&(i.shown=!0,i.group&&(i.group.visible=!0),t))for(let n of e.ownedClusterIds)t.add(n);if(s){let e=v.crowd.counts();s.current.lod0=_,s.current.lod1=y,s.current.baked=e.baked,s.current.box=e.box,s.current.skinned=_+y}},.9),(0,J.jsx)(`primitive`,{object:v.group})}var dT={granskogsslingan:[{sM:898,lateralM:-6.5,kind:`hejare`,clip:`Cheer`},{sM:905,lateralM:6.5,kind:`barn`,clip:`Cheer`},{sM:1540,lateralM:6,kind:`hejare`,clip:`Wave`},{sM:2386.9,lateralM:-10.5,kind:`funktionar`,clip:`Offer`},{sM:2391,lateralM:-8.6,kind:`utan`,clip:`Wave`},{sM:2383.5,lateralM:-9,kind:`barn`,clip:`Cheer`},{sM:3600,lateralM:6,kind:`hejare`,clip:`Cheer`},{sM:3684.5,lateralM:-10.5,kind:`utan`,clip:`Idle`,yawOffsetRad:.8},{sM:3690.5,lateralM:-10.5,kind:`hejare`,clip:`Wave`,yawOffsetRad:-.8},{sM:18.5,lateralM:-6.8,kind:`funktionar`,clip:`Offer`},{sM:22,lateralM:6.5,kind:`funktionar`,clip:`Offer`},{sM:3985,lateralM:-8.5,kind:`hejare`,clip:`Cheer`},{sM:3987.5,lateralM:-8.8,kind:`barn`,clip:`Cheer`}],faltslingan:[{sM:85.5,lateralM:57.5,kind:`utan`,clip:`Idle`,yawOffsetRad:Math.PI},{sM:90,lateralM:58,kind:`barn`,clip:`Idle`,yawOffsetRad:Math.PI},{sM:552,lateralM:6,kind:`hejare`,clip:`Cheer`},{sM:1295,lateralM:6,kind:`utan`,clip:`Wave`},{sM:1605,lateralM:-4.8,kind:`hejare`,clip:`Cheer`},{sM:1790,lateralM:4.8,kind:`hejare`,clip:`Wave`}],t1:[{sM:1505,lateralM:-6,kind:`utan`,clip:`Wave`},{sM:2070,lateralM:5.5,kind:`hejare`,clip:`Cheer`},{sM:2088,lateralM:6.5,kind:`barn`,clip:`Cheer`},{sM:2110,lateralM:6,kind:`hejare`,clip:`Wave`},{sM:2423,lateralM:6.5,kind:`utan`,clip:`Wave`}],trollskogsrundan:[{sM:739,lateralM:5.6,kind:`funktionar`,clip:`Offer`,hat:`#c7322b`,pants:`#1b1d22`,skin:`#e2b393`,yawOffsetRad:.53},{sM:1148,lateralM:7.4,kind:`hejare`,clip:`Cheer`,jacket:`#b8282d`,hat:`#f1ede4`,pants:`#22283a`,skin:`#c48d6a`,yawOffsetRad:.53},{sM:1157,lateralM:5.2,kind:`barn`,clip:`Cheer`,jacket:`#2a8a8c`,hat:`#e8b730`,pants:`#2e2f33`,skin:`#e2b393`,yawOffsetRad:.53},{sM:1163.5,lateralM:8.4,kind:`hejare`,clip:`Wave`,jacket:`#6b2f7a`,hat:`#e07aa8`,pants:`#1d2a24`,skin:`#7b4f37`,yawOffsetRad:.53},{sM:1168,lateralM:6.8,kind:`utan`,clip:`Wave`,jacket:`#1f3d7a`,hat:`#ff7a1a`,pants:`#3a3328`,skin:`#e2b393`,yawOffsetRad:.53}]};function fT(e){return dT[e]??[]}var pT={"slusstrappan-prov":{count:[1,3],spots:[{sM:2910,lateralM:-9,kind:`utan`,clip:`Wave`},{sM:3115,lateralM:-8,kind:`hejare`,clip:`Wave`},{sM:3300,lateralM:15,kind:`utan`,clip:`Idle`,yawOffsetRad:.6},{sM:3340,lateralM:-11,kind:`utan`,clip:`Wave`},{sM:3525,lateralM:-8,kind:`barn`,clip:`Cheer`},{sM:3640,lateralM:17,kind:`hejare`,clip:`Wave`},{sM:3765,lateralM:-8,kind:`utan`,clip:`Idle`,yawOffsetRad:-.5}]}};function mT(e,t){let n=pT[e];if(!n)return[];let[r,i]=n.count,a=Math.min(r+Math.floor(Ae(t,1,910)*(i-r+1)),n.spots.length);return n.spots.map((e,n)=>({spot:e,key:Ae(t,n+2,911)})).sort((e,t)=>e.key-t.key).slice(0,a).map(e=>e.spot).sort((e,t)=>e.sM-t.sM)}var hT={stadium:{near:6},stand:{near:4},climb:{near:6},station:{near:3},shelter:{near:3}},gT=36,_T=120,vT=new Set([`clap`,`wave`,`flag`,`cowbell`]);function yT(e,t,n){return e.action===`serve`?`funktionar`:e.heightScale<.75?`barn`:Ae(t,n,9)<(vT.has(e.action)?.75:.15)?`hejare`:`utan`}function bT(e,t,n,r){if(e===`funktionar`)return`Offer`;let i=vT.has(t);return e===`barn`?i?`Cheer`:`Idle`:e===`hejare`?Ae(n,r,5)<.7?`Cheer`:`Wave`:i&&Ae(n,r,6)<.5?`Wave`:`Idle`}function xT(e,t,n,r,i,a,o,s){return{x:e.x,y:e.y,z:e.z,yaw:o===`crowd`?e.yaw+(Ae(r,i,4)-.5)*.4:e.yaw,kind:t,clip:n,jacket:wi[e.jacket%wi.length],hat:Ei[e.hat%Ei.length],pants:Ti[e.pants%Ti.length],skin:Di[e.skin%Di.length],scale:o===`crowd`?.9+Ae(r,i,1)*.2:.94+Ae(r,i,1)*.12,speed:.92+Ae(r,i,2)*.18,phase:Ae(r,i,3)*6,temper:e.temper,near:a,group:o,clusterId:s}}function ST(e,t){let n=Math.min(t,e),r=[];for(let t=0;t<n;t++)r.push(Math.floor(t*e/n));return r}function CT(e,t,n,r){let i=m();t.sampleAt(r?t.lengthM:e.sM,i);let a={x:i.position.x,z:i.position.z,tx:i.tangent.x,tz:i.tangent.z},o=e.spectators.map((e,t)=>{let n=e.x-a.x,r=e.z-a.z;return{i:t,along:n*a.tx+r*a.tz,lateral:Math.abs(-n*a.tz+r*a.tx)}}),s=r?o.filter(e=>e.along<=2&&e.along>=-36):o.filter(e=>Math.abs(e.along)<=gT),c=s.sort((e,t)=>e.lateral-t.lateral).slice(0,Math.min(n*4,Math.max(n,Math.ceil(s.length/2)))).sort((e,t)=>e.along-t.along);return new Set(ST(c.length,n).map(e=>c[e].i))}function wT(e,t,n){return CT(e,t,n,e.kind===`stadium`&&t.lengthM-e.sM<_T)}function TT(e,t,n,r){let i=wT(e,t,hT[e.kind].near),a=e.kind;return e.spectators.map((t,o)=>{let s=r+o,c=i.has(o),l=yT(t,n,s);return xT(t,l,bT(l,t.action,n,s),n,s,c,c?a:`crowd`,e.id)})}function ET(e,t,n,r,i=1e5){let a=m();return r.map((r,o)=>{let s=i+o;e.sampleAt(r.sM,a);let c=a.position.x+a.right.x*r.lateralM,l=a.position.z+a.right.z*r.lateralM,u=Math.sign(r.lateralM)||1,d=xT({x:c,y:t(c,l),z:l,yaw:Math.atan2(-u*a.right.x,-u*a.right.z)+(r.yawOffsetRad??0),action:`idle`,phase:0,heightScale:1,jacket:Math.floor(Ae(n,s,40)*wi.length),pants:Math.floor(Ae(n,s,50)*Ti.length),hat:Math.floor(Ae(n,s,60)*Ei.length),skin:Math.floor(Ae(n,s,70)*Di.length),temper:Ae(n,s,80)},r.kind,r.clip,n,s,!0,`spot`,null);return{...d,jacket:r.jacket??d.jacket,hat:r.hat??d.hat,pants:r.pants??d.pants,skin:r.skin??d.skin}})}function DT(e,t,n,r){if(!(e instanceof Te))return[];let i=[];return Object.keys(dT).forEach((a,o)=>{if(a===e.id)return;let s=t.find(e=>e.id===a),c=e.legs.filter(e=>e.track.id===a);if(!s||c.length===0)return;let l=dT[a],u=ET(s,n,r,l,1e5+1e3*(o+1));l.forEach((e,t)=>{let n=OT(s,c,e.sM);if(n===0)return;let r=u[t];i.push(n===1||!e.yawOffsetRad?r:{...r,yaw:r.yaw-2*e.yawOffsetRad})})}),i}function OT(e,t,n){let r=e.lengthM;for(let i of t){let t=i.direction===1?n-i.fromM:i.fromM-n;if(e.loop&&(t=(t%r+r)%r),t>=0&&t<=i.lengthM)return i.direction}return 0}function kT(e){let{route:t,crowd:n,heightAt:r,seed:i,spots:a=fT(t.id),trails:o}=e,s=n.clusters.filter(e=>hT[e.kind]!==void 0),c=[],l=0;for(let e of s)c.push(...TT(e,t,i,l)),l+=e.spectators.length;return c.push(...ET(t,r,i,a)),c.push(...ET(t,r,i,mT(t.id,i),2e5)),o&&c.push(...DT(t,o,r,i)),{figures:c,ownedClusterIds:s.map(e=>e.id)}}function AT(e){return e.engine.poolSize(`elk`)?(0,J.jsx)(q.Suspense,{fallback:null,children:(0,J.jsx)(RT,{...e})}):null}var jT=150,MT=Gd;MT.forEach(e=>mr.preload(e));var NT=new H,PT=new Jt,FT=new I,IT=new I(1,1,1),LT=new I(0,1,0);function RT({engine:e,uniforms:t,getRider:n}){let r=mr(MT[0]),i=mr(MT[1]),a=e.poolSize(`elk`),o=(0,q.useMemo)(()=>[r,i].map(e=>{let{geometry:n,material:r}=Er(e.scene);return{geometry:n,material:be(r,t)}}),[r,i,t]);Mr(o,e=>e.forEach(e=>{e.geometry.dispose(),e.material.dispose()}));let s=(0,q.useMemo)(()=>o.map((e,t)=>{let n=new R(e.geometry,e.material,a);return n.name=t===0?`event-elks`:`event-elks-lod1`,n.castShadow=!0,n.frustumCulled=!1,n.count=0,n}),[o,a]);return(0,q.useEffect)(()=>()=>s.forEach(e=>e.dispose()),[s]),hr(({camera:t})=>{e.update(n()),zT(s[0],s[1],e,t)}),(0,J.jsx)(J.Fragment,{children:s.map(e=>(0,J.jsx)(`primitive`,{object:e},e.name))})}function zT(e,t,n,r){let i=0,a=0;for(let o of n.active.get(`elk`)??[]){let n=o.state;n.visible&&(FT.set(n.x,n.y,n.z),PT.setFromAxisAngle(LT,n.yaw),NT.compose(FT,PT,IT),r.position.distanceTo(FT)<jT?e.setMatrixAt(i++,NT):t.setMatrixAt(a++,NT))}e.count=i,t.count=a,e.instanceMatrix.needsUpdate=!0,t.instanceMatrix.needsUpdate=!0}function BT(e){return e.engine.poolSize(`snowmobile`)?(0,J.jsx)(q.Suspense,{fallback:null,children:(0,J.jsx)(JT,{...e})}):null}var VT=100,HT=Wd,UT=new H,WT=new Jt,GT=new wt(0,0,0,`YZX`),KT=new I,qT=new I(1,1,1);function JT({engine:e,uniforms:t,getRider:n}){let r=e.poolSize(Fr),{scenes:i,sheets:a}=Cr(HT),o=(0,q.useMemo)(()=>i.map(e=>br(e,t,a,{windowGlow:!0,windowGlowAlways:!0})),[i,a,t]);Mr(o,e=>e.forEach(e=>e.dispose()));let s=(0,q.useMemo)(()=>o.map((e,t)=>{let n=new R(e.asset.geometry,e.asset.material,r);return n.name=t===0?`event-snowmobiles`:`event-snowmobiles-lod1`,n.castShadow=!0,n.frustumCulled=!1,n.count=0,n}),[o,r]);return(0,q.useEffect)(()=>()=>s.forEach(e=>e.dispose()),[s]),hr(({camera:t})=>{e.update(n()),YT(s[0],s[1],e,t)}),(0,J.jsx)(J.Fragment,{children:s.map(e=>(0,J.jsx)(`primitive`,{object:e},e.name))})}function YT(e,t,n,r){let i=0,a=0;for(let o of n.active.get(`snowmobile`)??[]){let n=o.state;if(!n.visible)continue;KT.set(n.x,n.y,n.z),GT.set(n.roll,n.yaw,n.pitch),WT.setFromEuler(GT);let s=(.2+.8*n.fadeIn)*n.fadeOut;qT.set(s,s,s),UT.compose(KT,WT,qT),r.position.distanceTo(KT)<VT?e.setMatrixAt(i++,UT):t.setMatrixAt(a++,UT)}e.count=i,t.count=a,e.instanceMatrix.needsUpdate=!0,t.instanceMatrix.needsUpdate=!0}function XT(e){return e.engine.placement(e.liftId)?(0,J.jsx)(q.Suspense,{fallback:null,children:(0,J.jsx)(nE,{...e})}):null}var ZT=new H,QT=new Jt,$T=new I,eE=new I(1,1,1),tE=new I(0,1,0);function nE({engine:e,liftId:t,uniforms:n,getRider:r}){let{scenes:i,sheets:a}=Cr((0,q.useMemo)(()=>hc.map(e=>yr(e)),[])),o=(0,q.useMemo)(()=>i.map(e=>br(e,n,a)),[i,a,n]);Mr(o,e=>{for(let t of e)t.dispose()});let s=(0,q.useMemo)(()=>o.map((e,t)=>{let n=new R(e.asset.geometry,e.asset.material,14);return n.name=`ski-lift-bars-${t}`,n.castShadow=!0,n.frustumCulled=!1,n.count=0,n}),[o]);return(0,q.useEffect)(()=>()=>{for(let e of s)e.dispose()},[s]),hr(()=>{e.update(r()),rE(s,e.stateOf(t))}),(0,J.jsx)(J.Fragment,{children:s.map(e=>(0,J.jsx)(`primitive`,{object:e},e.name))})}function rE(e,t){let n=e.length;for(let t of e)t.count=0;if(t){for(let r=0;r<t.bars.length;r++){let i=t.bars[r],a=e[r%n];$T.set(i.x,i.y,i.z),QT.setFromAxisAngle(tE,i.yaw),eE.set(1,i.scale,1),ZT.compose($T,QT,eE),a.setMatrixAt(a.count++,ZT)}for(let t of e)t.instanceMatrix.needsUpdate=!0}}export{As as $,Bp as A,rf as B,X_ as C,th as D,$m as E,Af as F,Id as G,tf as H,Of as I,qc as J,zd as K,gf as L,Vf as M,jf as N,um as O,kf as P,sc as Q,mf as R,B_ as S,ih as T,Wd as U,nf as V,Fd as W,Nc as X,Yc as Y,Gs as Z,ZC as _,Ga as _t,uT as a,Ja as at,Mv as b,Lw as c,to as ct,xw as d,ao as dt,Hs as et,QC as f,oo as ft,$C as g,Ma as gt,JC as h,wi as ht,kT as i,Fo as it,Lp as j,km as k,Aw as l,$a as lt,XC as m,Ei as mt,BT as n,ts as nt,Rw as o,no as ot,YC as p,so as pt,Gc as q,AT as r,us as rt,zw as s,ro as st,XT as t,Ts as tt,ww as u,co as ut,ew as v,Fr as vt,sh as w,Cv as x,GC as y,$r as yt,cf as z};