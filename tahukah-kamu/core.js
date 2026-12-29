/* Tahukah Kamu? TOI — mesin 3D: bahan, model bersama, label, kamera */
(function(){
'use strict';
const TK=window.TK={eps:[],FX:18};
const col=c=>new THREE.Color(c).convertSRGBToLinear();
const clamp=TK.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=TK.lerp=(a,b,t)=>a+(b-a)*t;
TK.ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
TK.near=(a,b,rate,dt)=>{const d=b-a,m=rate*dt;return Math.abs(d)<=m?b:a+Math.sign(d)*m;};
TK.mat=(c,o)=>{o=o||{};const m=new THREE.MeshStandardMaterial({roughness:o.r==null?.7:o.r,metalness:o.m||0});m.color=col(c);
  if(o.op!=null){m.transparent=true;m.opacity=o.op;m.depthWrite=false;m.side=THREE.DoubleSide;}
  if(o.e){m.emissive=col(o.e);m.emissiveIntensity=o.ei==null?1:o.ei;}return m;};
function add(p,g,c,x,y,z,o){const m=new THREE.Mesh(g,c&&c.isMaterial?c:TK.mat(c,o));m.position.set(x||0,y||0,z||0);
  const t=o&&o.op!=null;m.castShadow=!t;m.receiveShadow=!t;if(t)m.renderOrder=5;p.add(m);return m;}
TK.B=(p,w,h,d,c,x,y,z,o)=>add(p,new THREE.BoxGeometry(w,h,d),c,x,y,z,o);
TK.C=(p,r,h,c,x,y,z,ax,o)=>{const a=Array.isArray(r)?r:[r,r];const g=new THREE.CylinderGeometry(a[0],a[1],h,(o&&o.s)||24,1,!!(o&&o.open));
  if(ax==='x')g.rotateZ(-Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return add(p,g,c,x,y,z,o);};
TK.S=(p,r,c,x,y,z,o)=>add(p,new THREE.SphereGeometry(r,20,14),c,x,y,z,o);
TK.T=(p,r,t,c,x,y,z,o)=>add(p,new THREE.TorusGeometry(r,t,10,40),c,x,y,z,o);
TK.G=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g;};
/* silinder yang tumbuh dari titik 0 ke arah +x (untuk isi udara, batang, dsb.) */
TK.grow=(p,r,c,x,y,z,o)=>{const g=new THREE.CylinderGeometry(r,r,1,20);g.rotateZ(-Math.PI/2);g.translate(.5,0,0);return add(p,g,c,x,y,z,o);};
/* pipa/kabel bersudut */
TK.pipe=(p,pts,r,c,o)=>{const v=pts.map(q=>new THREE.Vector3(...q)),path=new THREE.CurvePath();
  for(let i=1;i<v.length;i++)path.add(new THREE.LineCurve3(v[i-1],v[i]));
  const g=TK.G(p),m=TK.mat(c,o);
  for(let i=1;i<v.length;i++){const L=v[i].distanceTo(v[i-1]),q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,10),m);q.position.copy(v[i]).add(v[i-1]).multiplyScalar(.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v[i].clone().sub(v[i-1]).normalize());q.castShadow=true;g.add(q);
    if(i<v.length-1){const s=new THREE.Mesh(new THREE.SphereGeometry(r*1.05,10,8),m);s.position.copy(v[i]);g.add(s);}}
  g.userData.path=path;g.userData.mat=m;return g;};
/* butiran yang mengalir di sepanjang jalur (arus, udara, air) */
TK.flow=(ctx,p,pts,n,c,r)=>{const v=pts.map(q=>new THREE.Vector3(...q)),seg=[];let tot=0;
  for(let i=1;i<v.length;i++){const L=v[i].distanceTo(v[i-1]);seg.push([tot,L,v[i-1],v[i]]);tot+=L;}
  const g=TK.G(p),m=new THREE.MeshBasicMaterial({color:col(c)}),geo=new THREE.SphereGeometry(r||.05,8,6),ds=[];
  for(let i=0;i<n;i++){const d=new THREE.Mesh(geo,m);g.add(d);ds.push(d);}
  const F={v:0,s:0,g};
  ctx.ups.push(dt=>{g.visible=Math.abs(F.v)>.01;if(!g.visible)return;F.s+=F.v*dt;
    ds.forEach((d,i)=>{let s=((F.s+i*tot/n)%tot+tot)%tot;for(const q of seg)if(s<=q[0]+q[1]+1e-6){d.position.lerpVectors(q[2],q[3],(s-q[0])/q[1]);break;}});});
  return F;};
/* papan tulis/grafik */
TK.board=(ctx,p,w,h,x,y,z,fn,every)=>{const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*h/w);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  TK.B(p,w+.12,h+.12,.06,'#26323c',x,y,z-.04);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);p.add(m);let k=9;
  ctx.ups.push(dt=>{k+=dt;if(k<(every||.08))return;k=0;const g=c.getContext('2d');g.fillStyle='#101c25';g.fillRect(0,0,c.width,c.height);fn(g,c.width,c.height);t.needsUpdate=true;});return m;};
TK.txt=(g,s,x,y,px,c,al,wt)=>{g.font=`${wt||600} ${px}px "Barlow Condensed","Arial Narrow",sans-serif`;g.fillStyle=c;g.textAlign=al||'left';g.textBaseline='middle';g.fillText(s,x,y);};
/* tulisan tetap pada permukaan */
TK.sign=(p,s,w,h,bg,fg,x,y,z)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
  let px=c.height*.72;g.font=`700 ${px}px "Barlow Condensed",sans-serif`;const tw=g.measureText(s).width;if(tw>470)px*=470/tw;TK.txt(g,s,256,c.height*.54,px,fg,'center',700);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);p.add(m);return m;};
TK.lamp=(p,r,c,x,y,z)=>{const m=TK.S(p,r,c,x,y,z,{e:c,ei:0,r:.35});m.on=k=>{m.material.emissiveIntensity=+k;m.material.color.copy(col(c)).multiplyScalar(.35+.65*k);};m.on(0);return m;};

/* ---------- model bersama ---------- */
function face(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#1b1b1b';x.beginPath();x.ellipse(38,50,7,10,0,0,7);x.fill();x.beginPath();x.ellipse(90,50,7,10,0,0,7);x.fill();
  x.lineWidth=7;x.lineCap='round';x.strokeStyle='#1b1b1b';x.beginPath();x.arc(64,72,22,.15*Math.PI,.85*Math.PI);x.stroke();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
/* murid TOI berwearpack, sama gayanya dengan Pabrik Elektronik Tycoon */
TK.orang=(p,x,y,z,ry,o)=>{o=Object.assign({baju:'#1f3a68',garis:'#ffd23f',helm:null,hijab:null},o||{});const g=TK.G(p,x,y,z);g.rotation.y=ry||0;const sk='#d9a066';
  TK.B(g,.52,.62,.27,o.baju,0,1.1,0);if(o.garis){TK.B(g,.53,.05,.28,o.garis,0,.98,0);TK.B(g,.53,.02,.28,'#e8eef2',0,.94,0);}
  const h=TK.G(g,0,1.62,0);TK.C(h,.19,.38,sk,0,0,0);const f=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({map:face(),transparent:true}));f.position.z=.195;h.add(f);
  if(o.hijab){const m=add(h,new THREE.CylinderGeometry(.215,.215,.44,20,1,true,Math.PI*.22,Math.PI*1.56),o.hijab,0,.02,0);m.material.side=THREE.DoubleSide;m.rotation.y=0;TK.C(h,[.1,.215],.1,o.hijab,0,.27,0);TK.C(h,[.2,.3],.2,o.hijab,0,-.27,0);}
  else if(!o.helm){TK.B(h,.4,.13,.4,'#2b1d14',0,.2,-.01);TK.B(h,.4,.26,.08,'#2b1d14',0,.06,-.17);}
  if(o.helm){TK.C(h,[.13,.23],.17,o.helm,0,.24,0);TK.C(h,.26,.03,o.helm,0,.16,.03);}
  const limb=(lx,ly,a)=>{const q=TK.G(g,lx,ly,0);TK.B(q,a?.2:.24,a?.56:.74,a?.22:.25,a?o.baju:(o.garis?o.baju:'#3b4652'),0,a?-.26:-.38,0);if(a)TK.B(q,.18,.13,.2,sk,0,-.6,0);else TK.B(q,.26,.12,.32,'#1b1b1b',0,-.74,.03);return q;};
  return {g,h,aL:limb(-.37,1.38,1),aR:limb(.37,1.38,1),lL:limb(-.13,.8),lR:limb(.13,.8)};};
/* silinder pneumatik tembus pandang; set(k) 0 = masuk, 1 = maju */
TK.silinder=(p,x,y,z,L,r)=>{r=r||.16;const g=TK.G(p,x,y,z);TK.C(g,r,L,'#cfe0ea',L/2,0,0,'x',{op:.28,open:true});
  TK.C(g,r*1.12,.1,'#59656f',0,0,0,'x',{m:.5});TK.C(g,r*1.12,.1,'#59656f',L,0,0,'x',{m:.5});
  const A=TK.grow(g,r*.9,'#2f9be0',0,0,0,{op:.55}),K=TK.grow(g,r*.9,'#2f9be0',0,0,0,{op:.55}),pis=TK.C(g,r*.93,.1,'#2b333a',0,0,0,'x',{m:.4}),rod=TK.grow(g,r*.28,'#d5dbe0',0,0,0,{m:.7,r:.3});rod.scale.x=L+.12;
  const tip=TK.C(g,r*.55,.08,'#8b969f',0,0,0,'x',{m:.5});
  return {g,tip,set(k,maju){k=clamp(k,0,1);const px=.12+k*(L-.24);pis.position.x=rod.position.x=px;tip.position.x=px+L+.12;A.scale.x=px;K.position.x=px;K.scale.x=L-px;A.visible=maju;K.visible=!maju;return px+L+.16;}};};
TK.konveyor=(p,x0,x1,y,z,w)=>{const L=x1-x0,c=(x0+x1)/2;const g=TK.G(p);TK.B(g,L,.1,w,'#2b3238',c,y-.05,z);TK.B(g,L,.16,.06,'#e0a52a',c,y-.08,z+w/2+.03);TK.B(g,L,.16,.06,'#e0a52a',c,y-.08,z-w/2-.03);
  for(const x of [x0,x1])TK.C(g,.08,w,'#7d8890',x,y-.08,z,'z',{m:.5});for(const x of [x0+.4,x1-.4])for(const s of [-1,1])TK.B(g,.1,y-.12,.1,'#59656f',x,(y-.12)/2,z+s*(w/2));
  const n=Math.floor(L/.5),sl=[];for(let i=0;i<n;i++)sl.push(TK.B(g,.05,.012,w*.96,'#4c565e',0,y+.004,z));
  return {set(d){sl.forEach((s,i)=>s.position.x=x0+(((d+i*L/n)%L)+L)%L);}};};
TK.motor=(p,x,y,z,s,c)=>{const g=TK.G(p,x,y,z);g.scale.setScalar(s||1);c=c||'#2f6fa3';TK.C(g,.4,1.1,c,0,.5,0,'x',{m:.2});for(let i=0;i<9;i++)TK.C(g,.45,.035,c,-.4+i*.1,.5,0,'x',{m:.2});TK.C(g,.42,.2,'#33414c',-.62,.5,0,'x');TK.B(g,.9,.12,.8,'#33414c',0,.06,0);TK.B(g,.36,.24,.3,'#33414c',0,.98,0);
  const r=TK.G(g,.55,.5,0);TK.C(r,.07,.5,'#c4ccd2',.22,0,0,'x',{m:.7,r:.3});TK.C(r,.27,.1,'#dfe4e8',.42,0,0,'x',{m:.3});TK.B(r,.03,.42,.1,'#d3392b',.48,0,0);return {g,spin(a){r.rotation.x+=a;}};};
/* relay/kontaktor terbuka: kumparan menarik jangkar, kontak menutup */
TK.kontaktor=(p,x,y,z,s,n)=>{n=n||1;const g=TK.G(p,x,y,z);g.scale.setScalar(s||1);TK.B(g,1.3,.1,.8,'#2b3238',0,.05,0);TK.B(g,1.3,1.75,.06,'#46525c',0,.95,-.42);
  TK.C(g,.12,.6,'#8b969f',0,.4,0);const coil=TK.C(g,.26,.42,'#c1742f',0,.36,0,null,{e:'#ff8a1f',ei:0});const jk=TK.G(g,0,0,0);TK.B(jk,1,.1,.5,'#aab4bb',0,0,0,{m:.5});TK.B(jk,.1,.5,.1,'#d8dde1',0,.25,0);
  const bars=[];for(let i=0;i<n;i++){const zz=(i-(n-1)/2)*.24;bars.push(TK.B(jk,.72,.07,.13,'#d99a3a',0,.52,zz,{m:.5}));for(const q of [-1,1]){TK.B(g,.3,.07,.14,'#d99a3a',q*.45,1.06,zz,{m:.5});TK.B(g,.05,1.02,.1,'#59656f',q*.58,.55,zz);}}
  let k=0;return {g,upd(on,dt){k=TK.near(k,on?1:0,7,dt);jk.position.y=.98-.28*k;coil.material.emissiveIntensity=on?.55:0;return k>.95;}};};
TK.tombol=(p,x,y,z,c)=>{const g=TK.G(p,x,y,z);TK.B(g,.44,.44,.2,'#d8b13a',0,0,0);TK.C(g,.15,.06,'#59656f',0,0,.12,'z');const b=TK.C(g,.12,.12,c,0,0,.18,'z',{e:c,ei:.15});return {g,set(k){b.position.z=k?.13:.19;b.material.emissiveIntensity=k?.7:.15;}};};
TK.mobil=(p,c)=>{const g=TK.G(p);TK.B(g,1.3,.34,.62,c,0,.36,0,{r:.45});TK.B(g,.72,.28,.54,'#3a4a56',-.05,.66,0,{r:.3});TK.B(g,.7,.06,.54,c,-.05,.82,0);for(const x of [-.4,.4])for(const z of [-.3,.3])TK.C(g,.15,.1,'#1c2126',x,.15,z,'z');TK.B(g,.04,.1,.45,'#f4e6b0',.66,.38,0);return g;};

/* ---------- panggung ---------- */
let R,scene,cam,view,labBox,cur=null,labs=[],sun;
const C={t:new THREE.Vector3(0,1.5,0),d:9,y:.4,p:.25},W={t:new THREE.Vector3(0,1.5,0),d:9,y:.4,p:.25};TK.camNow=C;
let rate=9,def=null;
TK.init=function(v,cv,lb){view=v;labBox=lb;R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();scene.background=new THREE.Color('#8fa5b0');scene.fog=new THREE.Fog(new THREE.Color('#8fa5b0').getHex(),26,70);cam=new THREE.PerspectiveCamera(38,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xe8f0f5,0x6a6f66,.62));sun=new THREE.DirectionalLight(0xfff1d8,.72);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  new ResizeObserver(size).observe(view);size();ctl(cv);};
function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;if(TK.angkat)cam.setViewOffset(w,h,0,h*TK.angkat/2,w,h);cam.updateProjectionMatrix();}
function drop(o){o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map)m.material.map.dispose();m.material.dispose();}});}
const GR={rumah:['#8b7a67','#c2b197'],jalan:['#5d666c','#9fb3bd'],umum:['#7d8a86','#a9b9b4']};
TK.load=function(ep){if(cur){scene.remove(cur.root);drop(cur.root);}labs=[];labBox.textContent='';
  const root=new THREE.Group();scene.add(root);const S=Object.assign({beat:0,t:0,auto:true},ep.init?ep.init():{});const ctx={S,ups:[],
    lab(p,x,y,z,s,beats,cls){const o=TK.G(p,x,y,z),e=document.createElement('span');e.className='lbl '+(cls||'');labBox.append(e);labs.push({o,e,s,beats:beats||[1],last:null,v:new THREE.Vector3()});}};
  const h=TK.G(root,0,0,0),f=TK.G(root,TK.FX,0,0),q=GR[ep.zona];
  TK.B(h,17,.2,8,q[0],0,-.1,.6,{r:.95});if(ep.zona!=='jalan'&&!ep.noWall){TK.B(h,17,6,.15,q[1],0,3,-3.3,{r:.95});TK.B(h,17,.16,.2,'#6d6152',0,.08,-3.2);}
  TK.B(f,17,.2,8,'#69767c',0,-.1,.6,{r:.95});TK.B(f,17,6,.15,'#8ba0ac',0,3,-3.3,{r:.9});for(let i=0;i<12;i++)TK.B(f,.06,6,.06,'#7a909d',-7.7+i*1.4,3,-3.2);TK.B(f,17,.02,.1,'#e0b02f',0,.01,3.5);TK.B(f,17,.28,.17,'#c9a02c',0,.14,-3.2);
  TK.B(root,TK.FX-17,.06,1.6,'#cfa93a',TK.FX/2,-.08,1);
  const cut=TK.G(h);ctx.cut=cut;const u1=ep.home(h,ctx,cut),u2=ep.fab(f,ctx);
  cur={ep,root,ctx,S,cut,u1,u2};return S;};
TK.beat=function(b,snap){const S=cur.S,e=cur.ep;S.beat=b;S.auto=b!==1;cur.cut.visible=b>0;if(e.onBeat)e.onBeat(S,b);const c=b===2?e.camF:b===1?(e.camC||e.camH):e.camH;def=c;home(snap);labs.forEach(l=>l.last=null);};
function home(snap){const f=cur.S.beat===2?TK.FX:0;W.t.set(def[0]+f,def[1],def[2]);W.d=def[3];W.y=def[4]||0;W.p=def[5]==null?.2:def[5];rate=2.6;if(snap){C.t.copy(W.t);C.d=W.d;C.y=W.y;C.p=W.p;}}
TK.home=()=>home(false);
TK.pan=(dx,dy)=>{const s=.0022*W.d;W.t.x-=Math.cos(W.y)*dx*s;W.t.z+=Math.sin(W.y)*dx*s;W.t.y=clamp(W.t.y+dy*s,-.5,6);const f=cur.S.beat===2?TK.FX:0;W.t.x=clamp(W.t.x,f-7,f+7);W.t.z=clamp(W.t.z,-5,6);rate=12;};
TK.zoom=k=>{W.d=clamp(W.d*k,2.5,22);rate=12;};
function ctl(cv){const P=new Map();let mid=null,ds=0;cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}P.set(e.pointerId,{x:e.clientX,y:e.clientY,p:e.button===2||e.button===1||e.shiftKey});mid=null;});
  cv.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
    if(P.size===1){if(q.p)TK.pan(dx,dy);else{W.y-=dx*.006;W.p=clamp(W.p+dy*.005,-.02,1.4);rate=14;}}
    else if(P.size===2){const [a,b]=[...P.values()],m={x:(a.x+b.x)/2,y:(a.y+b.y)/2},d=Math.hypot(a.x-b.x,a.y-b.y);if(mid){TK.pan(m.x-mid.x,m.y-mid.y);if(d>10)TK.zoom(ds/d);}mid=m;ds=d;}});
  const up=e=>{P.delete(e.pointerId);mid=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!document.body.classList.contains('tayang')&&!e.shiftKey&&!cv.matches(':focus'))return;e.preventDefault();TK.zoom(1+Math.sign(e.deltaY)*.1);},{passive:false});}
const v=new THREE.Vector3();
TK.step=function(dt){if(!cur)return;const S=cur.S;S.t+=dt;for(const u of cur.ctx.ups)u(dt);if(S.beat!==2||C.t.x<TK.FX*.7)cur.u1(dt,S.t);if(S.beat===2||C.t.x>TK.FX*.3)cur.u2(dt,S.t);
  TK.kamera(dt);};
let ang=0;TK.angkat=0;/* bagian bawah layar yang tertutup teks tayang */
TK.kamera=function(dt){if(ang!==TK.angkat){ang=TK.angkat;const w=view.clientWidth,h=view.clientHeight;if(ang)cam.setViewOffset(w,h,0,h*ang/2,w,h);else cam.clearViewOffset();}

  const k=1-Math.exp(-rate*dt);C.t.lerp(W.t,k);C.d=lerp(C.d,W.d,k);C.y=lerp(C.y,W.y,k);C.p=lerp(C.p,W.p,k);
  const D=C.d*Math.max(1,1.5/cam.aspect)*(1+ang*.7),cp=Math.cos(C.p);cam.position.set(C.t.x+Math.sin(C.y)*cp*D,C.t.y+Math.sin(C.p)*D,C.t.z+Math.cos(C.y)*cp*D);cam.lookAt(C.t);
  sun.position.set(C.t.x+5,12,8);sun.target.position.set(C.t.x,0,0);};
TK.draw=function(){if(!cur)return;R.render(scene,cam);const w=view.clientWidth,h=view.clientHeight,used=[];
  for(const l of labs){let on=l.beats.includes(cur.S.beat);const s=on?(typeof l.s==='function'?l.s(cur.S):l.s):'';if(!s)on=false;
    if(on){l.o.getWorldPosition(v).project(cam);on=v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05;}
    if(!on){l.e.style.display='none';continue;}l.e.style.display='';if(s!==l.last){l.e.textContent=s;l.last=s;l.w=l.e.offsetWidth;l.h=l.e.offsetHeight;}
    if(!l.w){l.w=l.e.offsetWidth;l.h=l.e.offsetHeight;}
    let x=clamp((v.x+1)/2*w-l.w/2,4,w-l.w-4),y=clamp((1-v.y)/2*h-l.h/2,4,h-l.h-4);
    for(let i=0;i<8;i++){const c=used.find(u=>x<u[0]+u[2]+3&&x+l.w+3>u[0]&&y<u[1]+u[3]+3&&y+l.h+3>u[1]);if(!c)break;y=y+l.h/2<c[1]+c[3]/2?c[1]-l.h-4:c[1]+c[3]+4;}
    used.push([x,y,l.w,l.h]);l.e.style.transform=`translate(${x}px,${y}px)`;}};
TK.S_=()=>cur&&cur.S;TK.nf=(v,d)=>v.toFixed(d).replace('.',',');
})();
