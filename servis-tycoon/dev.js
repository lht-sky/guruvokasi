/* Servis Tycoon — kerangka alat 3D: bagian, tampilan urai, kabel dan steker yang benar-benar dicolok */
(function(){
'use strict';
const {scene,mat,mesh,cyl,at,grp}=G;const ST={metalness:.3,roughness:.3};G.ST=ST;
G.SOCK=new THREE.Vector3(7.84,1.47,-.76);
G.device=(sc,cs,lay)=>{const D={parts:{},E:0,sp:0,plugged:false,fx:{}};const root=D.root=new THREE.Group();root.scale.setScalar(sc);root.visible=false;scene.add(root);const V=a=>new THREE.Vector3(...a);
 D.part=(id,name,home,exp,tray,...kids)=>{const g=new THREE.Group();kids.forEach(k=>g.add(k));g.position.set(...home);root.add(g);g.traverse(o=>o.userData.part=id);return D.parts[id]={id,name,g,home:V(home),exp:V(exp),tray,out:false};};
 D.add=(...k)=>k.forEach(x=>root.add(x));
 /* kabel */
 const u=1/sc,r=.0075*u,kb=mesh(new THREE.BufferGeometry(),mat('#f2f2f2'));kb.frustumCulled=false;root.add(kb);
 const plug=D.plug=grp(cyl(.03*u,.025*u,.052*u,'#f2f2f2').rotateX(Math.PI/2));[-1,1].forEach(s=>plug.add(at(cyl(.0042*u,.0042*u,.033*u,'#d9b46a',ST).rotateX(Math.PI/2),s*.0142*u,0,.042*u)));root.add(plug);
 const s=new THREE.Vector3();const A=lay.map(V);A.unshift(V(cs));const fl=A[A.length-1].y;
 const pose=k=>{let pts=A.map(p=>p.clone());const end=A[A.length-1].clone();let pe=end.clone();if(k>0){root.updateMatrixWorld();s.copy(G.SOCK);root.worldToLocal(s);const B=[V(cs),new THREE.Vector3(cs[0]*.8+s.x*.2,Math.min(cs[1],fl+.02),cs[2]*.65+s.z*.35),new THREE.Vector3(s.x*.9,fl+.02*u,cs[2]*.3+s.z*.7),new THREE.Vector3(s.x,fl+(s.y-fl)*.35,s.z*.93+cs[2]*.07),new THREE.Vector3(s.x,s.y,s.z+.055*u)];
   const S=new THREE.CatmullRomCurve3(A);pts=B.map((b,i)=>S.getPoint(i/4).lerp(b,k));pe.lerp(new THREE.Vector3(s.x,s.y,s.z+.03*u),k);pe.y+=Math.sin(k*Math.PI)*.06*u;pts[4]=pe.clone().add(new THREE.Vector3(0,0,(k>.5?1:-1)*.026*u));}
  else pts[pts.length-1].z-=.026*u;kb.geometry.dispose();kb.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,r,8);plug.position.copy(pe);plug.rotation.y=k*Math.PI;};pose(0);
 let me=0;D.setPlug=(on,now)=>{const id=++me;if(D.plugged===on&&!now)return;D.plugged=on;if(now){pose(on?1:0);return;}G.anim(.7,k=>{if(id===me)pose(on?G.ease(k):1-G.ease(k));},()=>{if(id===me)G.sfx('build');});};
 D.mark=(x,y,z)=>{const o=at(new THREE.Object3D(),x,y,z);root.add(o);return o;};
 D.place=(p,ry)=>{root.visible=!!p;if(p)root.position.copy(p);if(ry!==undefined)root.rotation.y=ry;};
 D.look=()=>{};D.set=(f,i)=>{D.sp=i;D.look(D.plugged?f:null,i,D.plugged);};
 D.reset=()=>{for(const id in D.parts)D.parts[id].out=false;D.E=0;D.sp=0;D.setPlug(false,true);D.look(null,0,false);};
 const T=new THREE.Vector3(),Q=new THREE.Quaternion(),E=new THREE.Euler();
 G.updaters.add((dt,t)=>{if(!root.visible)return;const k=Math.min(1,dt*7);for(const id in D.parts){const p=D.parts[id];if(p.out){T.set(...p.tray[0]);Q.setFromEuler(E.set(...(p.tray[1]||[0,0,0])));}else{T.lerpVectors(p.home,p.exp,D.E);Q.identity();}p.g.position.lerp(T,k);p.g.quaternion.slerp(Q,k);}D.tick&&D.tick(dt,t);});
 return D;};
/* gambar rangkaian model tangga: L di kiri, N di kanan */
G.ladder=(h,rungs,links,extra)=>{const W=520;let s='',tx='';const T=(x,y,t,a)=>tx+=`<text x="${x}" y="${y}" text-anchor="${a||'middle'}">${t}</text>`;let dots='';const dot=(x,y)=>dots+=`<circle cx="${x}" cy="${y}" r="4.3"/>`;
 rungs.forEach(r=>{const y=r.y,x0=r.x0||40,x1=r.x1||480;let x=x0;dot(x0,y);dot(x1,y);(r.e||[]).forEach(([cx,k,l])=>{const w={sw:22,fu:26,r:28,lp:17,m:19,c:6,mcb:22}[k];s+=`<path d="M${x} ${y}H${cx-w}"/>`;x=cx+w;
   if(k==='sw'||k==='mcb'){s+=`<path d="M${cx-w} ${y}L${cx+w-3} ${y-17}" stroke="#c62828"/>${k==='mcb'?`<path d="M${cx+w-7} ${y-6}l12 12m0 -12l-12 12"/>`:''}`;dot(cx-w,y);if(k==='sw')dot(cx+w,y);}
   if(k==='fu')s+=`<rect x="${cx-w}" y="${y-9}" width="${2*w}" height="18"/><path d="M${cx-w} ${y}H${cx+w}"/>`;if(k==='r')s+=`<rect x="${cx-w}" y="${y-10}" width="${2*w}" height="20" fill="#fff"/>`;
   if(k==='lp')s+=`<circle cx="${cx}" cy="${y}" r="17"/><path d="M${cx-12} ${y-12}l24 24m0 -24l-24 24"/>`;if(k==='m'){s+=`<circle cx="${cx}" cy="${y}" r="19"/>`;T(cx,y+6,'M~');}if(k==='c')s+=`<path d="M${cx-6} ${y-15}v30M${cx+6} ${y-15}v30"/>`;
   T(cx,y+36,l);});s+=`<path d="M${x} ${y}H${x1}"/>`;});
 const ys=rungs.map(r=>r.y);const lm=Math.max(...rungs.filter(r=>!r.x0).map(r=>r.y)),rm=Math.max(...rungs.filter(r=>!r.x1||r.x1===480).map(r=>r.y));s+=`<path d="M40 26V${lm}M480 26V${rm}"/>`;(links||[]).forEach(l=>s+=`<path d="M${l[0]} ${l[1]}V${l[2]}"/>`);T(40,18,'L');T(480,18,'N');
 return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;max-height:52vh;background:#fff;border-radius:10px;display:block" role="img" aria-label="Gambar rangkaian"><g fill="none" stroke="#12325e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s}${extra||''}</g><g fill="#12325e">${dots}</g><g font-family="Fredoka,Arial" font-size="14" font-weight="600" fill="#22303c">${tx}</g></svg>`;};
})();
