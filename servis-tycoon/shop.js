/* Servis Tycoon — Toko Bengkel: kosmetik avatar, perluasan bengkel (menambah pendapatan), kode simpan */
(function(){
'use strict';
const {scene,box,cyl,sph,at,grp,el,btn,row,modal,closeModal,toast}=G;
const S=G.save;S.own=S.own||{};S.eq=S.eq||{};S.built=S.built||{};
const COS={suit:{t:'👕 Wearpack',L:[{id:'s0',n:'Wearpack TOI navy',p:0,body:'#1f3a68',stripe:'#ffd23f'},{id:'s1',n:'Abu-abu baja',p:150,body:'#5b6670',stripe:'#ff8a1f'},{id:'s2',n:'Merah marun',p:200,body:'#7a1f2b',stripe:'#ffd23f'},{id:'s3',n:'Hijau teknisi',p:200,body:'#1f6b45',stripe:'#e8eef2'},{id:'s4',n:'Edisi Bos Servis hitam-emas',p:600,body:'#15181d',stripe:'#f3b52f'}]},
 hat:{t:'🧢 Topi & helm',L:[{id:'h0',n:'Tanpa topi',p:0},{id:'h1',n:'Topi TOI navy',p:100,cap:'#1d3557'},{id:'h2',n:'Topi merah',p:100,cap:'#c62828'},{id:'h3',n:'Helm putih supervisor',p:250,helm:'#f5f5f5'},{id:'h4',n:'Helm emas',p:500,helm:'#f3b52f'}]},
 acc:{t:'🎒 Aksesori',L:[{id:'a0',n:'Tanpa aksesori',p:0},{id:'a1',n:'Ransel teknisi',p:200},{id:'a2',n:'Sabuk perkakas',p:250},{id:'a3',n:'Jetpack mainan',p:700}]},
 trail:{t:'✨ Jejak langkah',L:[{id:'t0',n:'Tanpa jejak',p:0},{id:'t1',n:'Jejak bintang',p:300,c:['#ffd23f','#fff3b0']},{id:'t2',n:'Jejak api',p:400,c:['#ff3d00','#ffb300']},{id:'t3',n:'Jejak pelangi',p:600,c:['#e04848','#f3b52f','#22b866','#1f8bff','#8e44ad']}]}};
Object.keys(COS).forEach(k=>{const d=COS[k].L[0].id;S.own[d]=true;if(!S.eq[k]||!S.own[S.eq[k]])S.eq[k]=d;});
const pick=k=>COS[k].L.find(x=>x.id===S.eq[k])||COS[k].L[0];
/* ---------- avatar ---------- */
G.makePlayer=()=>{const old=G.player,had=old&&old.wear;if(old)scene.remove(old.root);const su=pick('suit'),ha=pick('hat'),ac=pick('acc');
  const A=G.avatar({name:S.name,skin:'#d9a066',hair:'#1b1b1b',tagColor:'#ffe08a',body:su.body,stripe:su.stripe,cap:ha.cap||null});
  if(ha.helm){A.head.add(at(G.mesh(new THREE.SphereGeometry(.215,20,12,0,Math.PI*2,0,Math.PI/2),G.mat(ha.helm,{roughness:.35,metalness:ha.id==='h4'?.6:.05})),0,.12,0));A.head.add(at(cyl(.27,.27,.02,ha.helm),0,.13,.04));}
  if(ac.id==='a1')A.torso.add(at(box(.4,.46,.16,'#e67e22'),0,.02,-.22),at(box(.3,.14,.05,'#b85f12'),0,-.08,-.31));
  if(ac.id==='a2'){A.torso.add(at(box(.56,.09,.31,'#5a3d1a'),0,-.27,0));[-.2,.22].forEach((x,i)=>A.torso.add(at(box(.1,.16,.06,i?'#c8cdd2':'#d62828',{metalness:i?.8:0}),x,-.33,.17)));}
  if(ac.id==='a3'){[-.12,.12].forEach(x=>{A.torso.add(at(cyl(.08,.08,.44,'#c9d1d8',{metalness:.7}),x,.02,-.22));const f=at(G.mesh(new THREE.ConeGeometry(.07,.22,10),G.mat('#ff7a00',{emissive:'#ff5a00',emissiveIntensity:2})),x,-.32,-.22);f.rotation.x=Math.PI;A.torso.add(f);});}
  scene.add(A.root);G.player=A;if(had&&G.apd)G.apd(A);return A;};
const tr=[];let trT=0,trI=0,lastP=null;
G.updaters.add(dt=>{const A=G.player;if(!A)return;const t=pick('trail');for(const m of tr){if(m.userData.l>0){m.userData.l-=dt*1.7;m.material.opacity=Math.max(0,m.userData.l);m.position.y+=dt*.5;m.rotation.y+=dt*4;if(m.userData.l<=0)m.visible=false;}}
  if(!t.c){lastP=null;return;}const p=G.P.pos;if(!lastP)lastP=p.clone();trT-=dt;const moved=Math.hypot(p.x-lastP.x,p.z-lastP.z);
  if(trT<=0&&moved>.12){trT=.07;lastP.copy(p);let m=tr.find(x=>x.userData.l<=0);if(!m){if(tr.length>=28)return;m=new THREE.Mesh(new THREE.OctahedronGeometry(.1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));m.userData.l=0;scene.add(m);tr.push(m);}
    m.material.color.copy(G.col(t.c[trI++%t.c.length]));m.position.set(p.x+G.rand(-.2,.2),p.y+.12,p.z+G.rand(-.2,.2));m.userData.l=1;m.visible=true;}});
/* ---------- perluasan bengkel ---------- */
const lp=(t,w,h,bg,fg,fs)=>G.labelPlane(t,w,h,{bg:bg||'#1d3557',fg:fg||'#fff',fs:fs||60});
const BLD=[{id:'b1',ic:'💡',n:'Neon box SERVIS TOI',p:250,inc:20,d:'Papan nama menyala: pelanggan lebih mudah menemukan bengkelmu.',cam:[7,3.2,12,5.6,1.8,5.4],mk:()=>{const g=new THREE.Group();g.position.set(5.6,0,5.4);g.add(at(cyl(.06,.06,2.4,'#2b3036'),0,1.2,0),at(box(1.5,.8,.16,'#f3b52f',{emissive:'#f3b52f',emissiveIntensity:.5}),0,2.5,0));[1,-1].forEach(k=>{const l=lp(['SERVIS','kipas · setrika'],1.4,.7,'#1d3557','#ffe08a',90);l.position.set(0,2.5,.085*k);if(k<0)l.rotation.y=Math.PI;g.add(l);});G.addColBox(5.6,5.4,.3,.3);return g;}},
 {id:'b2',ic:'🛋️',n:'Ruang tunggu pelanggan',p:500,inc:45,d:'Pelanggan nyaman menunggu, ulasan bengkel membaik.',cam:[2,3,7,4.4,.6,2.6],mk:()=>{const g=new THREE.Group();g.position.set(4.4,0,2.6);g.add(at(box(2,.28,.7,'#1f8bff'),0,.36,0),at(box(2,.6,.18,'#1660b8'),0,.75,-.3),at(box(.16,.5,.7,'#1660b8'),-1,.5,0),at(box(.16,.5,.7,'#1660b8'),1,.5,0),at(box(1.9,.2,.6,'#2b3036'),0,.12,0));G.addColBox(4.4,2.6,2.2,.8);return g;}},
 {id:'b3',ic:'🛵',n:'Motor antar-jemput',p:900,inc:90,d:'Servis panggilan: jemput dan antar barang ke rumah pelanggan.',cam:[-3.6,2.4,10.4,-6,.6,6.6],mk:()=>{const g=new THREE.Group();g.position.set(-6,0,6.6);[-.6,.6].forEach(x=>g.add(at(cyl(.28,.28,.1,'#15181d').rotateX(Math.PI/2),x,.28,0),at(cyl(.13,.13,.11,'#c9d1d8',{metalness:.7}).rotateX(Math.PI/2),x,.28,0)));
   g.add(at(box(.75,.3,.26,'#d62828'),-.1,.55,0),at(box(.6,.1,.28,'#15181d'),-.2,.76,0),at(box(.12,.6,.24,'#d62828').rotateZ(.25),.48,.72,0),at(box(.06,.05,.6,'#15181d'),.42,1.04,0),at(sph(.09,'#fff6d0',{emissive:'#fff0b0'}),.58,.92,0),at(box(.45,.4,.42,'#f3b52f'),-.55,1.02,0));const l=lp('SERVIS TOI',.4,.14,'#f3b52f','#1a1300');l.position.set(-.55,1.03,.215);g.add(l);G.addColBox(-6,6.6,1.7,.6);return g;}}];
const place=(B,anim)=>{const g=B.mk();scene.add(g);if(anim)G.drop(g,9);return g;};
BLD.forEach(B=>{if(S.built[B.id])place(B,false);});
G.income=()=>BLD.reduce((a,B)=>a+(S.built[B.id]?B.inc:0),0);
G.payIncome=()=>{const v=G.income();if(v>0)G.addCoins(v,'Pendapatan fasilitas bengkel');};
/* ---------- kode simpan ---------- */
const enc=()=>'SVT1.'+btoa(unescape(encodeURIComponent(JSON.stringify(G.save))));
const dec=c=>{const o=JSON.parse(decodeURIComponent(escape(atob(String(c).trim().replace(/^SVT1\./,'')))));if(!o||typeof o.coins!=='number'||typeof o.tp!=='object')throw 0;return o;};
/* ---------- UI ---------- */
let tab='avatar';
G.openShop=()=>{modal(b=>{b.appendChild(el('div','kick','Toko Bengkel'));b.appendChild(el('h2','',`Saldo: ${G.fmt(S.coins)} ¢`));
  b.appendChild(row(btn('🧑‍🏭 Avatar',tab==='avatar'?'y':'gr',()=>{tab='avatar';G.openShop();}),btn('🏗️ Perluasan bengkel',tab==='pabrik'?'y':'gr',()=>{tab='pabrik';G.openShop();}),btn('💾 Kode simpan',tab==='simpan'?'y':'gr',()=>{tab='simpan';G.openShop();})));
  if(tab==='avatar'){b.appendChild(el('p','','Hiasan avatar hanya untuk gaya — tidak memengaruhi bintang.'));Object.keys(COS).forEach(k=>{b.appendChild(el('div','mat',`<span>${COS[k].t}</span>`));const g=el('div','cards');COS[k].L.forEach(it=>{const own=S.own[it.id],on=S.eq[k]===it.id;
      const c=el('button','ocard'+(on?' ok':''),`<span>${it.n}<small>${on?'✓ Dipakai':own?'Milikmu — ketuk untuk memakai':'🪙 '+it.p+' ¢'}</small></span>`);c.onclick=()=>{if(!own){if(S.coins<it.p){G.sfx('bad');toast(`Koin belum cukup (kurang ${G.fmt(it.p-S.coins)} ¢)`,'bad');return;}G.addCoins(-it.p,it.n);S.own[it.id]=true;}S.eq[k]=it.id;G.persist();G.sfx('ok');if(G.player)G.makePlayer();G.openShop();};g.appendChild(c);});b.appendChild(g);});}
  if(tab==='pabrik'){b.appendChild(el('div','fb info',`Setiap fasilitas menambah <b>pendapatan</b> yang dibayarkan <b>setiap kali kamu menyelesaikan satu level</b>. Pendapatan fasilitasmu sekarang: <b>+${G.income()} ¢ per level</b>.`));const g=el('div','cards');g.style.gridTemplateColumns='repeat(auto-fill,minmax(210px,1fr))';
    BLD.forEach(B=>{const own=S.built[B.id];const c=el('button','ocard'+(own?' ok':''),`<span class="ic">${B.ic}</span><span>${B.n}<small>${B.d}</small><small style="color:#ffe08a;font-weight:700">${own?'✓ Sudah dibangun':'🪙 '+G.fmt(B.p)+' ¢'} · +${B.inc} ¢ per level</small></span>`);
      c.onclick=async()=>{if(own){toast('Fasilitas ini sudah dibangun');return;}if(S.coins<B.p){G.sfx('bad');toast(`Koin belum cukup (kurang ${G.fmt(B.p-S.coins)} ¢)`,'bad');return;}G.addCoins(-B.p,B.n);S.built[B.id]=true;G.persist();closeModal();place(B,true);
        G.cinema={pos:new THREE.Vector3(B.cam[0],B.cam[1],B.cam[2]),look:new THREE.Vector3(B.cam[3],B.cam[4],B.cam[5])};G.confetti();await G.wait(3.6);G.cinema=null;toast(`${B.n} terpasang · +${B.inc} ¢ per level`,'gold');};g.appendChild(c);});b.appendChild(g);
    b.appendChild(el('p','','<small style="color:#9fb0bf">Fasilitas dipasang di dalam dan di depan bengkel.</small>'));}
  if(tab==='simpan'){b.appendChild(el('p','','Koin, bintang, dan barangmu tersimpan otomatis di <b>perangkat dan browser ini</b>. Jika berganti HP atau browser, gunakan <b>kode simpan</b>: salin di perangkat lama, lalu tempel di perangkat baru.'));
    b.appendChild(row(btn('📋 Salin kode simpan','y',()=>{const c=enc();const ok=()=>toast('Kode simpan tersalin ✓ Simpan di catatan HP-mu','ok');const fb=()=>{inp.value=c;inp.select();try{document.execCommand('copy');ok();}catch(e){toast('Salin manual dari kotak di bawah');}};try{navigator.clipboard.writeText(c).then(ok,fb);}catch(e){fb();}})));
    const inp=el('input','nm');inp.placeholder='Tempel kode simpan di sini (SVT1.…)';b.appendChild(inp);
    b.appendChild(row(btn('⬇️ Muat kode','gr',()=>{try{const o=dec(inp.value);Object.keys(G.save).forEach(k=>delete G.save[k]);Object.assign(G.save,o);G.persist();toast('Data dimuat ✓','ok');setTimeout(()=>location.reload(),700);}catch(e){G.sfx('bad');toast('Kode tidak valid — periksa lagi','bad');}})));}
  b.appendChild(row(btn('Tutup','gr',closeModal)));});};
})();
