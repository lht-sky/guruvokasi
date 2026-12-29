/* Servis Tycoon — model 3D kipas angin meja 16 inci (45 W, 3 kecepatan, motor kapasitor) + tampilan urai */
(function(){
'use strict';
const {scene,mat,mesh,box,cyl,sph,at,grp}=G;const M=(r,l,c,o,s)=>cyl(r,r,l,c,o,s).rotateX(Math.PI/2);
const STEEL={metalness:.45,roughness:.3},Y=.42;
const F=G.fan={parts:{},E:0,rpm:0,target:0,shake:0};const root=F.root=new THREE.Group();root.scale.setScalar(1.5);scene.add(root);root.visible=false;
function part(id,name,home,exp,tray,...kids){const g=new THREE.Group();kids.forEach(k=>g.add(k));g.position.set(...home);root.add(g);g.traverse(o=>o.userData.part=id);const p=F.parts[id]={id,name,g,home:new THREE.Vector3(...home),exp:new THREE.Vector3(...exp),tray,out:false};return p;}
/* dudukan */
{const btn=[0,1,2,3].map(i=>at(box(.026,.022,.026,i?'#f5f5f5':'#d62828'),-.054+i*.036,.064,.085));F.btns=btn;
 const num=G.labelPlane('0   1   2   3',.15,.022,{bg:'#eef2f5',fg:'#111',fs:60});num.rotation.x=-Math.PI/2;num.position.set(0,.0566,.115);
 const b=grp(at(cyl(.135,.15,.03,'#eef2f5',{roughness:.4},36),0,.015,0),at(box(.19,.03,.15,'#eef2f5',{roughness:.4}),0,.041,.07),num,...btn,at(cyl(.02,.024,.3,'#1f8bff',{roughness:.4}),0,.18,-.02),at(box(.05,.05,.06,'#1f8bff'),0,.335,-.04));b.traverse(o=>o.userData.part='sakelar');root.add(b);F.base=b;}
/* kabel + steker */
{const A=[[0,.02,-.14],[.1,.012,-.2],[.26,.012,-.18],[.36,.012,-.06],[.4,.02,.083]],B=[[0,.02,-.14],[.05,.012,-.27],[.13,.012,-.44],[.17,.08,-.62],[.16,.36,-.762]];
 const geo=k=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(A.map((p,i)=>new THREE.Vector3(...p.map((v,j)=>G.lerp(v,B[i][j],k))))),50,.005,8);
 const kb=mesh(geo(0),mat('#f5f5f5'));kb.frustumCulled=false;root.add(kb);
 const s=grp(cyl(.02,.017,.035,'#f5f5f5').rotateX(Math.PI/2),at(cyl(.0028,.0028,.022,'#d9b46a',STEEL).rotateX(Math.PI/2),-.0095,0,.028),at(cyl(.0028,.0028,.022,'#d9b46a',STEEL).rotateX(Math.PI/2),.0095,0,.028));root.add(s);F.plug=s;
 const pose=k=>{kb.geometry.dispose();kb.geometry=geo(k);s.position.set(G.lerp(.4,.16,k),G.lerp(.02,.36,k)+Math.sin(k*Math.PI)*.05,G.lerp(.1,-.78,k));s.rotation.y=k*Math.PI;};pose(0);
 F.plugged=false;let id=0;F.setPlug=(on,cepat)=>{const me=++id;if(F.plugged===on&&!cepat)return;F.plugged=on;if(cepat){pose(on?1:0);return;}G.anim(.7,k=>{if(me===id)pose(on?G.ease(k):1-G.ease(k));},()=>{if(me===id)G.sfx('build');});};
 F.cable=at(new THREE.Object3D(),.27,.02,-.17);root.add(F.cable);F.cableN=at(new THREE.Object3D(),.12,.02,-.2);root.add(F.cableN);}
/* kisi-kisi (instanced) */
function grill(R,depth,c,n,dir){const g=new THREE.Group(),m=mat(c,{metalness:.5,roughness:.35});const ge=new THREE.CylinderGeometry(.0013,.0013,1,5);const im=new THREE.InstancedMesh(ge,m,n*2);const o=new THREE.Object3D(),a=new THREE.Vector3(),b=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);let i=0;
 const pr=[[.035,depth],[R*.72,depth*.92],[R,0]];for(let k=0;k<n;k++){const t=k/n*Math.PI*2;for(let s=0;s<2;s++){a.set(Math.cos(t)*pr[s][0],Math.sin(t)*pr[s][0],pr[s][1]*dir);b.set(Math.cos(t+.05*s)*pr[s+1][0],Math.sin(t+.05*s)*pr[s+1][0],pr[s+1][1]*dir);
  o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());o.scale.set(1,a.distanceTo(b),1);o.updateMatrix();im.setMatrixAt(i++,o.matrix);}}
 im.frustumCulled=false;g.add(im);[[R,0,.0038],[R*.72,depth*.92*dir,.0018],[.036,depth*dir,.003]].forEach(q=>g.add(at(mesh(new THREE.TorusGeometry(q[0],q[2],6,56),m),0,0,q[1])));
 const h=new THREE.Mesh(new THREE.CylinderGeometry(R,R,.03,24),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.rotation.x=Math.PI/2;h.position.z=depth*dir*.5;g.add(h);return g;}
const gf=grill(.2,.05,'#dfe6ec',44,1);gf.add(at(M(.038,.006,'#1f8bff',{roughness:.4},28),0,0,.052));
part('grillF','Grill depan',[0,Y,.055],[0,Y,.56],{p:[-.5,.03,.1],r:[-Math.PI/2,0,0]},gf);
part('tutup','Tutup baling (ulir kiri)',[0,Y,.088],[0,Y,.46],{p:[.42,.03,.27],r:[-Math.PI/2,0,0]},M(.019,.02,'#1660b8',null,20),at(M(.012,.012,'#0d3f7a',null,16),0,0,.012));
/* baling */
{const g=new THREE.Group();const m=mat('#4fb0ff',{transparent:true,opacity:.86,roughness:.2});m.side=THREE.DoubleSide;for(let k=0;k<3;k++){const ge=new THREE.PlaneGeometry(1,1,12,12),p=ge.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5;const r=.026+v*.15,wd=(.62+.5*Math.sin(v*2.6))*(1-.18*Math.pow(v,6)),a=(u-.5)*wd*1.5+v*.35;p.setXYZ(i,Math.cos(a)*r,Math.sin(a)*r,(u-.5)*.055*(1-.35*v));}ge.computeVertexNormals();const b=mesh(ge,m);b.rotation.z=k*Math.PI*2/3;g.add(b);}
 g.add(M(.03,.04,'#1f8bff',{roughness:.35},28));part('baling','Baling-baling',[0,Y,.045],[0,Y,.38],{p:[.5,.05,.02],r:[-Math.PI/2,0,0]},g);F.blade=g;}
part('grillB','Grill belakang + ring pengunci',[0,Y,.045],[0,Y,.27],{p:[-.5,.09,.1],r:[Math.PI/2,0,0]},grill(.2,.045,'#dfe6ec',44,-1),at(M(.034,.012,'#f5f5f5',null,24),0,0,-.03));
/* motor */
const oval=(c)=>{const g=grp(M(.062,.085,c,{roughness:.4},32));const d=mesh(new THREE.SphereGeometry(.062,28,12,0,Math.PI*2,0,Math.PI/2),mat(c,{roughness:.4}));d.rotation.x=-Math.PI/2;d.position.z=-.042;d.scale.y=.5;g.add(d);for(let i=0;i<5;i++)g.add(at(box(.05,.004,.006,'#0d3f7a'),0,-.024+i*.012,-.066));return g;};
part('cover','Tutup motor',[0,Y,-.055],[0,Y,-.44],{p:[.3,.07,-.2],r:[Math.PI/2,0,0]},oval('#1f8bff'));
const brk=(z)=>{const g=grp(M(.05,.006,'#c3cad0',STEEL,28),at(M(.017,.016,'#c3cad0',STEEL,20),0,0,z*.006));[0,1,2,3].forEach(i=>{const a=i*Math.PI/2+Math.PI/4;g.add(at(M(.004,.012,'#6b757d',STEEL,10),Math.cos(a)*.043,Math.sin(a)*.043,0));});return g;};
part('bushF','Bushing depan',[0,Y,-.006],[0,Y,.15],null,brk(1),at(M(.0095,.02,'#c98a3a',{metalness:.7,roughness:.35},20),0,0,.004));
{const g=new THREE.Group();const s=new THREE.Shape();s.absarc(0,0,.05,0,Math.PI*2);const h=new THREE.Path();h.absarc(0,0,.0275,0,Math.PI*2);s.holes.push(h);for(let i=0;i<7;i++){g.add(at(mesh(new THREE.ExtrudeGeometry(s,{depth:.0038,bevelEnabled:false,curveSegments:28}),mat(i%2?'#7d878f':'#98a2aa',STEEL)),0,0,-.016+i*.0045));}
 for(let i=0;i<8;i++){const a=i*Math.PI/4,ct=new THREE.TorusGeometry(.0125,.0052,8,18).rotateY(Math.PI/2).scale(1,1,1.85),c=mesh(ct,mat(i%2?'#b5562a':'#d07a35',{metalness:.55,roughness:.35}));c.position.set(Math.cos(a)*.038,Math.sin(a)*.038,0);c.rotation.z=a;g.add(c);}
 part('stator','Stator + kumparan',[0,Y,-.032],[0,Y,-.04],null,g);}
{const g=grp(M(.026,.032,'#aeb7be',{metalness:.7,roughness:.4},28),at(M(.0042,.17,'#eef2f5',STEEL,14),0,0,.03));for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const b=at(box(.0025,.0025,.034,'#5d666d'),Math.cos(a)*.0262,Math.sin(a)*.0262,0);g.add(b);}part('rotor','Rotor + poros',[0,Y,-.032],[0,Y,.05],null,g);F.rotor=g;}
part('bushB','Bushing belakang',[0,Y,-.062],[0,Y,-.17],null,brk(-1),at(M(.0095,.02,'#c98a3a',{metalness:.7,roughness:.35},20),0,0,-.004));
{const w=(x,c)=>{const cv=new THREE.CatmullRomCurve3([[x,-.009,0],[x*1.4,-.024,.004],[x*.6,-.04,.012]].map(p=>new THREE.Vector3(...p)));return mesh(new THREE.TubeGeometry(cv,14,.0013,6),mat(c));};const l=G.labelPlane(['1,5 µF ±5%','400 VAC'],.038,.018,{bg:'#15181d',fg:'#fff',fs:60});l.position.z=.0082;part('kap','Kapasitor',[0,Y+.056,-.075],[0,Y+.12,-.13],null,box(.042,.022,.016,'#15181d',{roughness:.35}),l,w(-.01,'#f5f5f5'),w(.01,'#d62828'));}
part('tf','Thermofuse',[.034,Y+.036,-.016],[.09,Y+.085,-.01],null,cyl(.0042,.0042,.018,'#f5f1e0').rotateZ(Math.PI/2),at(cyl(.001,.001,.02,'#c9d1d8',STEEL).rotateZ(Math.PI/2),-.018,0,0),at(cyl(.001,.001,.02,'#c9d1d8',STEEL).rotateZ(Math.PI/2),.018,0,0));
/* api (untuk konsekuensi salah) */
F.fire=new THREE.Group();for(let i=0;i<9;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.02,.07,8),new THREE.MeshBasicMaterial({color:[0xff5a00,0xffb300,0xff2a00][i%3],transparent:true,opacity:.9}));f.position.set(G.rand(-.04,.04),Y+.05+G.rand(0,.04),G.rand(-.08,0));f.userData.p=i;F.fire.add(f);}F.fire.visible=false;root.add(F.fire);
const V=new THREE.Vector3(),Q=new THREE.Quaternion(),EU=new THREE.Euler();let snd=0;
G.updaters.add((dt,t)=>{if(!root.visible)return;const k=Math.min(1,dt*7);for(const id in F.parts){const p=F.parts[id];if(p.out){V.set(...p.tray.p);Q.setFromEuler(EU.set(...p.tray.r));}else{V.lerpVectors(p.home,p.exp,F.E);Q.identity();}p.g.position.lerp(V,k);p.g.quaternion.slerp(Q,k);}
 F.rpm=G.lerp(F.rpm,F.target,Math.min(1,dt*(F.target?1.1:.8)));if(F.rpm>.05){F.blade.rotation.z-=F.rpm*dt;F.rotor.rotation.z-=F.rpm*dt;}
 F.stator=F.parts.stator;root.position.x=F.px+(F.shake?Math.sin(t*90)*.0022:0);F.btns.forEach((b,i)=>b.position.y=i&&i===F.sp?.056:.064);
 if(F.fire.visible)F.fire.children.forEach(f=>{f.scale.setScalar(.7+Math.abs(Math.sin(t*9+f.userData.p))*.8);});
 snd-=dt;if(snd<=0&&F.sp){snd=.5;if(F.shake)G.sfx('hum');else if(F.target){G.sfx('whir');if(F.squeak)G.sfx('squeak');}}});
F.px=0;F.sp=0;
F.place=p=>{root.visible=!!p;if(!p)return;F.px=p.x;root.position.copy(p);};
F.reset=()=>{F.setPlug(false,true);for(const id in F.parts)F.parts[id].out=false;F.E=0;F.target=0;F.sp=0;F.shake=0;F.squeak=false;F.fire.visible=false;};
F.power=(fault,s)=>{F.sp=s;F.shake=0;F.squeak=false;const v=[0,9,14,20][s];if(!s||!F.plugged||fault==='tf'||fault==='kabel'||(fault==='sw'&&s===2)){F.target=0;return;}if(fault==='kap'){F.target=0;F.shake=1;return;}if(fault==='bush'){F.target=2.6;F.squeak=true;return;}F.target=v;};
})();
