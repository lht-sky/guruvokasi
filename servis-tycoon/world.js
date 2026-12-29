/* Servis Tycoon — dunia: bengkel servis kampung, halte dunia TOI, meja uji, meja kerja */
(function(){
'use strict';
const {scene,mat,mesh,box,cyl,sph,at,grp,cnv,tex}=G;const W=G.W={};
G.BOUNDS={x0:-24,x1:24,z0:-5.4,z1:15};
const lab=(t,w,h,bg,fg,fs)=>G.labelPlane(t,w,h,{bg,fg,fs:fs||70});
/* tanah & jalan */
function stud(a,b){const c=cnv(64,64),x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,64,64);x.fillStyle=b;x.beginPath();x.arc(33,34,15,0,7);x.fill();x.fillStyle=a;x.beginPath();x.arc(31,31,13,0,7);x.fill();const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const plane=(w,d,m,x,y,z)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);p.receiveShadow=true;scene.add(p);return p;};
const gt=stud('#5fae4b','#4f9a3e');gt.repeat.set(100,80);plane(120,96,new THREE.MeshStandardMaterial({map:gt,roughness:.95}),0,-.03,4);
plane(120,5,mat('#3f444a',{roughness:.95}),0,-.01,11.5);for(let x=-56;x<58;x+=5)plane(2.4,.16,new THREE.MeshBasicMaterial({color:0xf0f0f0}),x,.004,11.5);
plane(16,3.6,mat('#b9b2a4',{roughness:.95}),0,-.005,7.2);
/* lantai bengkel */
{const c=cnv(1280,800),x=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<10;j++){x.fillStyle=(i+j)%2?'#c9ced3':'#d9dde1';x.fillRect(i*80,j*80,80,80);}
 x.strokeStyle='#ffd23f';x.lineWidth=9;x.strokeRect(400,60,480,270);x.strokeRect(1010,250,230,300);x.fillStyle='#4a5560';x.font='700 30px Fredoka, sans-serif';x.textAlign='center';x.fillText('AREA MEJA KERJA',640,318);x.fillText('AREA UJI',1125,538);
 plane(16,10,new THREE.MeshStandardMaterial({map:tex(c),roughness:.6}),0,.002,0);}
/* dinding */
const wall=(w,h,d,x,z,c)=>{const g=grp(at(box(w,h,d,c||'#e9dfc8'),0,h/2,0),at(box(w+.02,.9,d+.02,'#1f6b8a'),0,.45,0));g.position.set(x,0,z);scene.add(g);G.addColBox(x,z,w,d);return g;};
const back=wall(16.2,3.6,.2,0,-6),left=wall(.2,3.6,10,-8.1,-1),right=wall(.2,3.6,10,8.1,-1);
const front=new THREE.Group();scene.add(front);front.add(at(box(16.4,.9,.3,'#1d3557'),0,3.7,4.1));const sg=lab('SERVIS TOI · Bengkel Elektronik Kampung',11,.7,'#1d3557','#ffe08a',150);sg.position.set(0,3.7,4.26);front.add(sg);
[-8,8].forEach(x=>{front.add(at(box(.3,3.3,.3,'#c9b98f'),x,1.65,4.1));G.addColBox(x,4.1,.3,.3);});
{const n=22;for(let i=0;i<n;i++)front.add(at(box(16.4/n,.06,1.7,i%2?'#d62828':'#f5f5f5'),-8.2+16.4/n*(i+.5),3.2,5));front.children.slice(-n).forEach(m=>m.rotation.x=.24);}
G.fadeWalls=p=>{const B=G.P.pos;back.visible=p.z>-6;left.visible=p.x>-8.1;right.visible=p.x<8.1;front.visible=!G.bench&&(B.z>4.6||p.z<4);board.visible=back.visible;W.apdG.visible=left.visible||p.x>-8.1;W.testBack.visible=p.x<8;};
/* papan alat di dinding belakang */
const board=new THREE.Group();board.position.set(0,1.95,-5.88);scene.add(board);board.add(box(4.6,1.5,.05,'#8d6e4a'));
{const b=board,tl=(x,c,l)=>{b.add(at(cyl(.035,.03,.22,c),x,-.05,.07),at(cyl(.012,.012,.3,'#c9d1d8',{metalness:.8}),x,-.3,.07));};['#d62828','#f3b52f','#1f8bff','#22b866'].forEach((c,i)=>tl(-1.95+i*.25,c));
 [['#d62828',-.6],['#1f8bff',-.15]].forEach(([c,x])=>{[-1,1].forEach(k=>{b.add(at(box(.04,.36,.03,c),x+.05*k,-.22,.06));b.children[b.children.length-1].rotation.z=.12*k;b.add(at(box(.035,.16,.03,'#8d98a0',{metalness:.7}),x-.02*k,.03,.06));});});
 b.add(at(cyl(.018,.018,.34,'#c9d1d8',{metalness:.7}),.5,-.24,.07),at(cyl(.04,.032,.24,'#1f8bff'),.5,.02,.07));
 const t=lab(['5R: alat kembali ke tempatnya'],2.4,.24,'#ffd23f','#1a1300');t.position.set(-.9,.52,.03);b.add(t);
 const s=lab(['PRINSIP SERVIS','1. Cabut dulu, baru buka','2. Ukur dulu, baru ganti','3. Uji dulu, baru serahkan'],1.5,1.1,'#ffffff','#1d3557',46);s.position.set(1.45,0,.03);b.add(s);}
/* meja kerja */
W.benchPos=new THREE.Vector3(0,.93,-3.4);
{const g=new THREE.Group();g.position.set(0,0,-3.4);scene.add(g);g.add(at(box(3.4,.08,1.5,'#a9764a',{roughness:.7}),0,.86,0),at(box(3.1,.02,1.3,'#1f7a5a',{roughness:.9}),0,.91,0));[[-1.55,-.6],[1.55,-.6],[-1.55,.6],[1.55,.6]].forEach(([x,z])=>g.add(at(box(.1,.84,.1,'#2b3036'),x,.42,z)));
 g.add(at(box(3.1,.06,1.2,'#2b3036'),0,.25,0));G.addColBox(0,-3.4,3.4,1.5);
 // solder & multimeter di meja
 const mm=grp(at(box(.17,.05,.3,'#f3b52f'),0,.025,0),at(box(.13,.012,.09,'#9fb89a'),0,.055,-.08),at(cyl(.045,.045,.02,'#15181d'),0,.058,.05));mm.position.set(1.35,.92,.42);mm.rotation.y=-.3;g.add(mm);
 g.add(at(cyl(.05,.07,.09,'#2b3036'),-1.4,.965,-.5),at(cyl(.016,.012,.22,'#1f8bff').rotateZ(-.6),-1.36,1.06,-.5));}
/* meja uji */
W.testPos=new THREE.Vector3(6.6,.93,-1);
{const g=new THREE.Group();g.position.set(6.6,0,-1);scene.add(g);g.add(at(box(1.5,.08,2,'#c9d1d8',{metalness:.3,roughness:.4}),0,.86,0),at(box(1.4,.02,1.9,'#15181d',{roughness:.95}),0,.91,0));[[-.65,-.9],[.65,-.9],[-.65,.9],[.65,.9]].forEach(([x,z])=>g.add(at(box(.08,.84,.08,'#1660b8'),x,.42,z)));G.addColBox(6.6,-1,1.5,2);
 const b=W.testBack=new THREE.Group();b.position.set(1.36,1.75,0);b.rotation.y=-Math.PI/2;g.add(b);b.add(box(1.7,.9,.1,'#e9edf0',{metalness:.2}));const l=lab(['MEJA UJI AMAN','RCD 30 mA · lampu seri · saklar darurat'],1.5,.26,'#1d3557','#fff',60);l.position.set(0,.27,.055);b.add(l);
 b.add(at(box(.16,.26,.06,'#fff'),-.5,-.08,.07),at(box(.05,.09,.05,'#1f8bff'),-.5,-.05,.11),at(cyl(.07,.07,.03,'#ffd000').rotateX(Math.PI/2),.5,-.08,.06),at(cyl(.05,.05,.07,'#d62828').rotateX(Math.PI/2),.5,-.08,.09));b.add(at(cyl(.1,.1,.03,'#ffffff',{roughness:.4},28).rotateX(Math.PI/2),.24,-.28,.06),at(cyl(.07,.07,.012,'#cfd6dc',null,28).rotateX(Math.PI/2),.24,-.28,.071));[-.014,.014].forEach(x=>b.add(at(cyl(.007,.007,.006,'#111',null,12).rotateX(Math.PI/2),.24+x,-.28,.077)));W.testLamp=at(sph(.05,'#3a4652',{emissive:'#000000'}),0,-.08,.08);b.add(W.testLamp);
 W.lamp=on=>{W.testLamp.material.color.copy(G.col(on?'#ff5a3c':'#3a4652'));W.testLamp.material.emissive.copy(G.col(on?'#ff3d1a':'#000000'));};}
/* rak suku cadang */
W.rackPos=new THREE.Vector3(5,0,-5.4);
{const g=new THREE.Group();g.position.copy(W.rackPos);scene.add(g);[-1.1,1.1].forEach(x=>g.add(at(box(.06,2.1,.5,'#1660b8'),x,1.05,0)));[.15,.75,1.35,1.95].forEach(y=>g.add(at(box(2.2,.04,.5,'#1660b8'),0,y,0)));
 const cs=['#f3b52f','#d62828','#22b866','#1f8bff'],nm=['KAPASITOR','THERMOFUSE','KABEL','SAKELAR','OLI','BUSHING','SKUN','TIMAH','SEKRUP'];nm.forEach((n,i)=>{const x=-.72+(i%3)*.72,y=.32+Math.floor(i/3)*.6;g.add(at(box(.6,.28,.4,cs[i%4]),x,y,0));const l=lab(n,.5,.12,'#fff','#111');l.position.set(x,y,.205);g.add(l);});
 const t=G.textSprite('Rak suku cadang',{h:.24,bg:'rgba(29,53,87,.9)'});t.position.set(0,2.35,0);g.add(t);G.addColBox(5,-5.4,2.3,.6);}
/* lemari K3 */
{const g=W.apdG=new THREE.Group();g.position.set(-7.6,0,-1.6);g.rotation.y=Math.PI/2;scene.add(g);g.add(at(box(1.7,2,.5,'#1f8f55'),0,1,0));[-.12,.12].forEach(x=>g.add(at(box(.02,.18,.03,'#c9d1d8',{metalness:.8}),x,1.05,.265)));const l=lab('LEMARI K3',1.3,.26,'#fff','#1f8f55',100);l.position.set(0,1.7,.256);g.add(l);
 const m=lab(['CABUT · TUNGGU DINGIN','BUANG MUATAN · UKUR 0 V'],1.3,.3,'#ffd23f','#1a1300',60);m.position.set(0,.5,.256);g.add(m);
 g.add(at(box(.3,.09,.04,'#9fd4ff',{transparent:true,opacity:.75}),-.4,2.06,.05),at(box(.32,.02,.05,'#111'),-.4,2.11,.05));[.2,.42].forEach(x=>g.add(at(box(.15,.05,.24,'#ff7a00'),x,2.03,.02)));G.addColBox(-7.6,-1.6,.6,1.7);}
/* meja penerimaan */
W.counter=new THREE.Vector3(-3.6,0,1.9);
{const g=new THREE.Group();g.position.set(-3.6,0,1.9);scene.add(g);g.add(at(box(3,1,.7,'#a9764a'),0,.5,0),at(box(3.1,.06,.8,'#f5f0e4'),0,1.03,0));const l=lab(['TERIMA SERVIS','jujur · aman · bergaransi'],2.2,.5,'#1d3557','#ffe08a',80);l.position.set(0,.55,.36);g.add(l);g.add(at(box(.34,.02,.24,'#fff'),.9,1.07,0),at(cyl(.05,.05,.03,'#f3b52f'),-1.2,1.08,.1));G.addColBox(-3.6,1.9,3,.7);}
/* rumah tetangga, pohon, halte */
const house=(x,z,c,r)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);g.add(at(box(6,3,5,c),0,1.5,0),at(box(1,2,.1,'#7a5230'),-1.4,1,2.52),at(box(1.4,1,.1,'#9fd4ff',{roughness:.1}),1.2,1.6,2.52));const f=mesh(new THREE.ConeGeometry(4.9,1.8,4),mat(r));f.rotation.y=Math.PI/4;f.position.y=3.9;f.scale.z=.9;g.add(f);G.addColBox(x,z,6,5);};
house(-14,-1,'#f0d9b5','#b5482f');house(14,-1,'#cfe3d4','#8a4b2f');house(-22,-2,'#d9cfe8','#6b3f2a');house(22,-2,'#f5e6a8','#b5482f');house(-9,19,'#cfdcec','#8a4b2f');house(9,19,'#f0c9b5','#6b3f2a');
const tree=(x,z,s)=>{const g=grp(at(box(.4,2,.4,'#7a5230'),0,1,0),at(box(2.2,1.6,2.2,'#3f8f3a'),0,2.6,0),at(box(1.5,1.1,1.5,'#4caa45'),0,3.7,0));g.scale.setScalar(s||1);g.position.set(x,0,z);scene.add(g);};[[-10,6.5],[10.4,6.8],[-18,6],[18,6.5],[-4,-11],[5,-12],[-13,-10],[0,18],[15,-11]].forEach(([x,z],i)=>tree(x,z,.8+(i%3)*.15));
W.halte=new THREE.Vector3(8,0,8);
{const g=new THREE.Group();g.position.set(8,0,8);scene.add(g);[-1.2,1.2].forEach(x=>g.add(at(box(.1,2.5,.1,'#1660b8'),x,1.25,-.4)));g.add(at(box(2.9,.1,1.3,'#f3b52f'),0,2.55,0),at(box(2,.1,.4,'#a9764a'),0,.5,-.3),at(box(1.9,.45,.06,'#2b3036'),0,.25,-.3));const l=lab(['HALTE DUNIA TOI','Pabrik · Pneumatik · Servis'],2.3,.6,'#1d3557','#ffe08a',90);l.position.set(0,1.8,-.36);g.add(l);G.addColBox(8,7.7,2.6,.5);}
/* NPC */
G.npc=function(o,x,z,yaw){const A=G.avatar(o);A.root.position.set(x,0,z);A.root.rotation.y=yaw||0;scene.add(A.root);
  G.updaters.add((dt,t)=>{if(!A.root.visible)return;A.idle(t);const dx=G.P.pos.x-A.root.position.x,dz=G.P.pos.z-A.root.position.z;let w=0;if(Math.hypot(dx,dz)<4.5){w=Math.atan2(dx,dz)-A.root.rotation.y;w=((w+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;w=G.clamp(w,-1.1,1.1);}A.head.rotation.y=G.lerp(A.head.rotation.y,w,.1);});return A;};
G.NPC={asep:G.npc({name:'Kang Asep · Kepala Servis',skin:'#c68642',cap:'#d62828'},-5.4,-4,.7)};
G.CUST=[{name:'Bu Rina',skin:'#e0ac69',hijab:'#e67eb0',uniform:false,shirt:'#c75c92'},{name:'Pak Darto',skin:'#b97a45',hair:'#8b8b8b',uniform:false,shirt:'#4a7a3a'},{name:'Mbak Sari',skin:'#e0ac69',hijab:'#5fb3b3',uniform:false,shirt:'#2f8f8f'}].map(o=>{const A=G.npc(o,-3.6,3,Math.PI);A.root.visible=false;return A;});
})();
