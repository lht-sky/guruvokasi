/* Zona JALAN: starter motor, pintu bus, rem truk, lampu merah */
(function(){
'use strict';
const {B,C,S:Sp,T,G,grow,pipe,flow,board,txt,sign,lamp,orang,motor,konveyor,silinder,kontaktor,tombol,mobil,ease,near,clamp,lerp}=TK;
const E=o=>TK.eps.push(o);
const aspal=p=>{B(p,17,.02,4.4,'#474f55',0,.01,1.4);for(let i=0;i<9;i++)B(p,.9,.02,.1,'#e6e2d2',-7.6+i*1.9,.025,1.4);};

E({id:'starter',zona:'jalan',nama:'Tombol starter motor',judul:'Tombol starter sekecil itu menyalakan arus puluhan ampere',
 tanya:'Motor starter butuh arus puluhan ampere. Kenapa kabel ke tombol starter di setang tetap tipis dan tidak meleleh?',
 opsi:['Tombol hanya menyalakan relay kecil, lalu relay menyambung arus besarnya','Kabel tipis itu dari emas, jadi sanggup dilewati arus puluhan ampere','Arus besarnya hanya sebentar, jadi kabel tipis selalu aman dipakai'],
 bahas:'Bunyi "cetek" itu suara relay menutup. Arus kecil dari tombol membuat kumparan jadi magnet, lalu magnet menarik kontak yang dilewati arus besar.',
 kok:'Tarik rem, lalu tekan tombol. Ikuti butiran kuning (arus kecil) dan butiran merah (arus besar). Coba juga tekan tombol tanpa menarik rem.',
 awas:'Jangan menghubungkan langsung terminal relay atau aki dengan obeng. Percikannya bisa melukai dan membakar.',
 init:()=>({rem:false,tb:false}),
 ctrl:[{k:'tog',key:'rem',label:'Tuas rem',a:'Ditarik',b:'Dilepas'},{k:'tog',key:'tb',label:'Tombol starter',a:'Ditekan',b:'Dilepas'}],
 baca:s=>s.rem&&s.tb?'Relay menutup, starter berputar.':s.tb?'Tidak terjadi apa-apa: rem belum ditarik. Itu pengaman.':s.rem?'Rem siap. Sekarang tekan tombolnya.':'Relay terbuka, starter diam.',
 pabrik:'Relay versi pabrik bernama kontaktor. Operator hanya menyentuh tombol bertegangan kontrol yang kecil, sedangkan kontaktor yang menyambung listrik 380 V ke motor. Syarat "rem DAN tombol" tadi di pabrik disebut interlock.',
 pasang:[['Tombol starter','Push button START'],['Relay starter','Kontaktor'],['Motor starter','Motor 3 fasa'],['Harus tarik rem dulu','Interlock (logika AND)']],
 sim:[['Elektromagnet: dari Klakson ke Kontaktor','simulasi-3d-elektromagnet'],['Gerbang Logika: dari Saklar ke PLC','simulasi-3d-gerbang-logika'],['Panel DOL','Simulasi_3D_Panel_DOL']],
 kaitan:'Sistem Kontrol Elektromekanik · Dasar Teknik Digital',kelas:'X, XI',
 amati:'Pada motor yang masih memakai relay starter, dengarkan bunyi "cetek" sebelum mesin berputar. Dari arah mana?',catat:'Relay dan kontaktor memakai arus ... untuk mengendalikan arus ... Bunyi "cetek" berasal dari ...',
 camH:[-.3,1.5,.2,8.2,.3,.16],camC:[.4,1.7,.4,8.2,.05,.2],camF:[0,1.8,0,8.8,-.2,.18],
 home(p,x,cut){const S=x.S;aspal(p);
  const m=G(p,-2.4,0,-.9);for(const q of[-1,1]){C(m,.42,.2,'#1c2126',q*.95,.42,0,'z');C(m,.22,.22,'#aab4bb',q*.95,.42,0,'z',{m:.5});}B(m,1.1,.12,.42,'#22272b',0,.5,0);const sd=B(m,1.05,.5,.44,'#c1392b',-.7,.95,0,{r:.4});B(m,1,.12,.4,'#22272b',-.65,1.25,0);const dp=B(m,.16,1,.55,'#c1392b',.62,.98,0,{r:.4});dp.rotation.z=.22;C(m,.05,.95,'#59656f',.8,1.05,0).rotation.z=.22;B(m,.3,.26,.4,'#c1392b',.6,1.62,0);C(m,.04,.95,'#2b3238',.55,1.72,0,'z');Sp(m,.11,'#fff0c0',.76,1.6,0,{e:'#ffe9a0',ei:.6});
  const r=kontaktor(cut,1.2,.02,.9,1,1);B(cut,.95,.62,.6,'#26323c',-.55,.32,1.1);B(cut,.95,.1,.6,'#c1392b',-.55,.66,1.1);sign(cut,'AKI 12 V',.7,.2,'#26323c','#fff',-.55,.36,1.41);const st=motor(cut,3.35,0,.9,.8,'#59656f');
  const tb=tombol(cut,.35,2.75,.3,'#3aa55d'),rm=G(cut,1.5,2.7,.3);C(rm,.05,.8,'#8b969f',0,0,0,'x',{m:.5});const tu=G(rm,-.35,-.1,.1);B(tu,.75,.06,.06,'#d5dbe0',.35,0,0,{m:.6});
  const kc=[[-.55,.75,1.1],[-.55,2.75,.6],[.35,2.75,.6],[1.5,2.5,.6],[1.5,1.9,.9],[1.2,.6,1.2]];pipe(cut,kc,.02,'#e0b02f');const f1=flow(x,cut,kc,11,'#ffe26a',.05);
  const kb=[[-.2,.75,1.1],[.35,1.08,1],[2.1,1.08,1],[2.6,.5,.9],[2.9,.5,.9]];pipe(cut,kb,.055,'#b5342a');const f2=flow(x,cut,kb,13,'#ff7a5c',.11);
  x.lab(cut,.2,3.15,.3,'Tombol');x.lab(cut,1.65,3.15,.3,'Rem');x.lab(cut,1.2,2.05,.6,s=>s.rem&&s.tb?'cetek! relay menutup':'Relay terbuka');x.lab(cut,3.35,1.25,.9,'Motor starter');x.lab(p,-2.4,2.4,-.9,s=>nyala?'brrrmm…':'',[0,1]);let nyala=false,v=0;
  return(dt,t)=>{if(S.auto){const q=t%5;S.rem=q>1&&q<4;S.tb=q>1.8&&q<3.6;}const on=r.upd(S.rem&&S.tb,dt);nyala=on;tb.set(S.tb);tu.rotation.y=lerp(tu.rotation.y,S.rem?.0:-.45,.2);f1.v=S.rem&&S.tb?1.6:0;f2.v=on?4.5:0;v=near(v,on?20:0,40,dt);st.spin(v*dt);m.position.y=on?Math.sin(t*50)*.012:0;};},
 fab(p,x){B(p,3.4,3.7,.3,'#c3c9cc',-1.5,2,-2.4);const r=kontaktor(p,-1.5,1.5,-1.7,.95,3);const t1=tombol(p,-2.7,2.6,-2.1,'#3aa55d'),t2=tombol(p,-2.7,1.9,-2.1,'#c1392b');const m=motor(p,2.2,0,.4,1.5);
  const a=[[-2.7,2.9,-2],[-2.7,3.5,-1.9],[-1.5,3.5,-1.9],[-1.5,2.1,-1.4]];pipe(p,a,.02,'#2b5fc0');const f0=flow(x,p,a,8,'#9fd0ff',.05),F=[];[-.14,0,.14].forEach((q,i)=>{const w=[[-.9,2.45,-1.7+q*2],[-.1,2.45,-1.7+q*2],[-.1,.25,-1+q*2],[1.2,.25,.1+q],[1.6,1.55,.4+q]];pipe(p,w,.045,['#8a5a2b','#22272b','#8b969f'][i]);F.push(flow(x,p,w,10,'#ff7a5c',.085));});orang(p,-3.8,0,-.6,.5,{helm:'#f0c22e'});
  x.lab(p,-1.5,3.95,-1.8,'Kontaktor',[2]);x.lab(p,2.2,2.2,.4,'Motor 3 fasa 380 V',[2]);x.lab(p,-3.3,2.95,-1.8,'START',[2]);let q=0,v=0;
  return dt=>{q=(q+dt)%6;const on=r.upd(q>1&&q<4.8,dt);t1.set(q>1&&q<1.5);t2.set(q>4.8&&q<5.2);f0.v=q>1&&q<4.8?1.6:0;F.forEach(f=>f.v=on?3.4:0);v=near(v,on?14:0,12,dt);m.spin(v*dt);};}
});

E({id:'bus',zona:'jalan',nama:'Pintu bus',judul:'Pintu bus kota berbunyi "cesss" setiap membuka',
 tanya:'Banyak pintu bus kota berbunyi "cesss" saat membuka dan menutup. Itu bunyi apa?',
 opsi:['Udara bekas pakai yang dibuang dari silinder penggerak pintu','Mesin bus yang mengeluarkan uap air panas lewat pintu','Oli rem yang disemprotkan supaya engsel pintu tetap licin'],
 bahas:'Pintunya didorong silinder berisi udara bertekanan. Ketika arah berganti, udara di sisi sebelumnya dibuang ke luar. Itulah desisnya.',
 kok:'Tekan Buka dan Tutup. Udara biru mendorong piston dari satu sisi, sedangkan udara di sisi lain dilepas lewat lubang buang katup.',
 init:()=>({buka:false}),
 ctrl:[{k:'seg',key:'buka',label:'Perintah sopir',opts:[[true,'Buka pintu'],[false,'Tutup pintu']]}],
 baca:s=>s.buka?'Udara masuk dari belakang piston: batang maju, pintu terbuka.':'Udara masuk dari depan piston: batang mundur, pintu tertutup.',
 pabrik:'Silinder yang sama mendorong barang di konveyor, menjepit benda kerja, sampai menekan komponen. Silinder di lab kita, MA25×100 pada 5 bar, mendorong dengan gaya sekitar 245 N. Kira-kira setara mengangkat beban 25 kg.',
 pasang:[['Pintu bus','Pendorong di konveyor'],['Tangki angin bus','Kompresor dan F.R.L'],['Tombol sopir','Katup solenoid Y1/Y2'],['Bunyi "cesss"','Udara buang dari katup']],
 sim:[['Pneumatik Tycoon','pneumatik-tycoon'],['Elektropneumatik 1 Silinder','']],
 kaitan:'SKEH · TP F.4.1.1, F.4.2.1, dan F.4.2.2',kelas:'XI, XII',
 amati:'Saat naik bus, dengarkan desisnya. Terdengar saat pintu mulai bergerak atau saat sudah berhenti?',catat:'Silinder pneumatik bergerak karena ... Gaya silinder MA25 pada 5 bar sekitar ... N.',
 camH:[0,1.9,.2,9.4,.3,.12],camC:[.2,2.4,.4,8,.1,.1],camF:[0,1.6,.2,9,-.35,.28],
 home(p,x,cut){const S=x.S;aspal(p);const b=G(p,0,0,-1.6),c='#2f7a72';B(b,3.4,2.7,2.2,c,-3,1.75,0,{r:.45});B(b,2.4,2.7,2.2,c,2.9,1.75,0,{r:.45});B(b,3.2,.62,2.2,c,.2,2.79,0,{r:.45});B(b,3.2,.24,2.2,'#2b3238',.2,.42,0);B(b,3.2,2.2,.1,'#8a99a0',.2,1.5,-.9);B(b,8.8,.12,2.24,'#e7b53a',-.3,1.2,.01);B(b,3.2,2.1,.3,'#8a99a0',.2,1.48,-1);
  for(const q of[-3.6,-2.3])B(b,1.05,.95,.04,'#24323b',q,2.2,1.11,{r:.2});B(b,1.6,.95,.04,'#24323b',3,2.2,1.11,{r:.2});for(const q of[-3.3,3.1]){C(p,.5,.3,'#1c2126',q,.5,-.62,'z');C(p,.26,.32,'#aab4bb',q,.5,-.61,'z',{m:.5});}sign(b,'BUS KOTA',1.7,.32,'#1c2126','#ffcf4a',-3,2.85,1.13);
  const dn=[-1,1].map(q=>{const d=G(b,0,0,1.14);B(d,.76,1.88,.05,'#d8dde1',0,1.5,0);B(d,.56,1.25,.06,'#3a5866',0,1.68,0,{r:.2});return d;});orang(b,.2,.48,-.2,0,{});
  const sl=silinder(cut,-1.9,3.65,-.1,1.25,.2);const br=B(cut,.08,.9,.08,'#d5dbe0',0,3.2,-.35,{m:.6});const kt=B(cut,.7,.34,.36,'#33485a',-1.3,4.35,-.2);sign(cut,'KATUP',.5,.16,'#33485a','#fff',-1.3,4.35,0);pipe(cut,[[-1.55,4.2,-.2],[-1.85,4,-.2],[-1.85,3.8,-.1]],.035,'#2f7fc4');pipe(cut,[[-1.05,4.2,-.2],[-.7,4,-.2],[-.7,3.8,-.1]],.035,'#2f7fc4');
  const pf=[];for(let i=0;i<9;i++){const q=Sp(p,.09,'#e6eef2',0,0,0,{op:.6});q.visible=false;pf.push(q);}
  x.lab(cut,-1.3,3.05,.1,'Silinder udara di atas pintu');x.lab(p,-1.25,4.75,0,s=>de>0?'cesss…':'',[0,1],'big');let k=0,last=false,de=0;
  return(dt,t)=>{if(S.auto)S.buka=t%5>2.2;if(S.buka!==last){last=S.buka;de=.75;}de=Math.max(0,de-dt);k=near(k,S.buka?1:0,1.5,dt);const e=ease(k);const tx=sl.set(e,S.buka);br.position.x=-1.9+tx;
   dn[0].position.x=.2-.39-e*.82;dn[1].position.x=.2+.39+e*.82;pf.forEach((q,i)=>{q.visible=de>0;const u=((.75-de)*1.6+i*.11)%1;q.position.set(-1.3+(S.buka?.3:-.3)+(i%3-1)*.3*u,4.5+u*.7,.1+(i%2)*.3*u);q.scale.setScalar(.5+u*1.6);q.material.opacity=.6*(1-u);});};},
 fab(p,x){const k=konveyor(p,-4.4,4,1,.2,1.1);const s=silinder(p,.8,1.35,-2.75,1.15,.18);s.g.rotation.y=-Math.PI/2;B(p,.7,1.1,1.4,'#59656f',.8,.55,-2.2);const pl=B(p,.7,.5,.08,'#e0a52a',.8,1.32,0);B(p,1.3,.7,1.1,'#3f7f9c',.8,.35,1.75);B(p,1.1,.02,.9,'#24434f',.8,.71,1.75);
  const n=5,gp=1.9,xp=5.2,its=[];for(let i=0;i<n;i++)its.push(B(p,.55,.5,.55,i%2?'#b98a54':'#c94f3a',0,1.27,.2));B(p,.7,1,.4,'#33485a',-1.2,2.4,-2.6);sign(p,'Y1  Y2',.6,.2,'#33485a','#ffcf4a',-1.2,2.6,-2.39);const l1=lamp(p,.07,'#4cc47e',-1.35,2.25,-2.38),l2=lamp(p,.07,'#4cc47e',-1.05,2.25,-2.38);pipe(p,[[-1.2,1.9,-2.6],[-1.2,1.35,-2.8],[.8,1.35,-2.8]],.035,'#2f7fc4');
  let d=0,k0=0;x.lab(p,.8,2.1,-1.8,'Silinder pendorong',[2]);x.lab(p,.8,1.15,2.3,'Kotak barang merah',[2]);x.lab(p,-1.2,3.2,-2.5,'Katup solenoid',[2]);orang(p,3.7,0,-1.4,-.5,{helm:'#f0c22e'});
  return dt=>{d+=dt*1.25;k.set(d);let kk=0;its.forEach((b,i)=>{const s=(d+i*gp)%(n*gp);const m=i%2===0&&s>xp;b.visible=true;if(!m){b.position.set(-4.4+s,1.27,.2);b.visible=s<8.4;}else{const u=s-xp;b.position.set(.8,1.27-.8*ease((u-.75)/.35),.2+1.55*ease(u/.75));if(u<1.3)kk=u<.75?ease(u/.75):1-ease((u-.75)/.55);}});
   s.set(kk,kk>0&&kk>=k0);l1.on(kk>0&&kk>=k0);l2.on(kk<k0||kk===0);k0=kk;const X=.12+kk*.91+1.15;pl.position.z=-2.75+X+.12;};}
});

E({id:'truk',zona:'jalan',nama:'Rem truk',judul:'Truk yang kehabisan angin malah mengerem sendiri',
 tanya:'Truk besar dan bus memakai angin untuk mengerem. Kalau anginnya bocor sampai habis, apa yang terjadi pada rem parkirnya?',
 opsi:['Rem mengunci sendiri, karena pegas kuat menjepit roda saat angin hilang','Rem blong, karena tidak ada lagi angin yang menekan kampas remnya','Tidak ada yang berubah, karena rem parkir hanya memakai kabel baja'],
 bahas:'Rem parkir truk dijepit oleh pegas. Tugas angin justru menahan pegas supaya rem terbuka. Angin habis, pegas menang, dan roda terkunci.',
 kok:'Geser tekanan anginnya. Saat tekanan cukup, udara menekan pegas dan roda bebas. Turunkan pelan-pelan, lalu lihat pegas mendorong kampas ke roda.',
 init:()=>({P:7}),
 ctrl:[{k:'rng',key:'P',label:'Tekanan angin',min:0,max:8,step:.5,unit:' bar'}],
 baca:s=>s.P>=5.5?'Pegas tertahan. Roda bebas berputar.':s.P>=3?'Pegas mulai menang. Rem mulai menggesek.':'Pegas menjepit penuh. Roda terkunci.',
 pabrik:'Prinsip ini bernama fail-safe: kalau ada yang rusak, mesin jatuh ke kondisi aman. Karena itu tombol STOP memakai kontak NC. Kalau kabelnya putus, kontaktor lepas dan mesin berhenti, bukan jalan terus tanpa bisa dihentikan.',
 pasang:[['Angin habis','Kabel kontrol putus'],['Pegas menjepit roda','Kontaktor lepas, motor berhenti'],['Rem parkir truk','Tombol STOP NC dan emergency stop']],
 sim:[['Panel DOL','Simulasi_3D_Panel_DOL'],['Bengkel Aman TOI — K3LH & 5R','bengkel-aman-toi']],
 kaitan:'K3LH · Sistem Kontrol Elektromekanik · TP F.4.1.1',kelas:'X, XI, XII',
 amati:'Perhatikan truk atau bus yang baru parkir. Terdengar "cesss" panjang? Angin mana yang sedang dibuang?',catat:'Fail-safe artinya ... Tombol STOP memakai kontak NC supaya ...',
 camH:[-.2,1.6,-.3,9.2,.35,.14],camC:[.5,1.4,.8,7.4,.12,.14],camF:[0,1.8,-.2,8.8,-.2,.16],
 home(p,x,cut){const S=x.S;aspal(p);const tr=G(p,-1,0,-1.5);B(tr,4.6,2.1,1.9,'#c8883a',-1,2,0,{r:.6});for(let i=0;i<9;i++)B(tr,.06,2,.04,'#a56d2a',-3.1+i*.53,2,.97);B(tr,1.4,1.9,1.9,'#2f5f8f',2.2,1.7,0,{r:.4});B(tr,.06,.7,1.6,'#22303a',2.9,2.1,0,{r:.2});B(tr,.9,.65,.04,'#22303a',2.25,2.15,.97,{r:.2});B(tr,6.2,.2,1.6,'#2b3238',-.1,.85,0);for(const q of[-2.6,-1.5,2.1]){C(tr,.5,.34,'#1c2126',q,.5,.82,'z');C(tr,.24,.36,'#aab4bb',q,.5,.82,'z',{m:.5});}
  const c=G(cut,-1.2,1.15,1.5);B(cut,6,2.5,.1,'#26323c',.4,1.35,.75);C(c,.62,2,'#cfe0ea',1,0,0,'x',{op:.22,open:true});C(c,.66,.1,'#59656f',0,0,0,'x',{m:.5});C(c,.66,.1,'#59656f',2,0,0,'x',{m:.5});
  // pegas
  const pts=[];for(let i=0;i<=120;i++){const a=i/120;pts.push(new THREE.Vector3(a,Math.cos(a*37.7)*.42,Math.sin(a*37.7)*.42));}const sp=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.045,6),TK.mat('#d3392b',{m:.3}));c.add(sp);
  const pt=C(c,.57,.1,'#8b969f',1,0,0,'x',{m:.5}),ud=grow(c,.55,'#2f9be0',1,0,0,{op:.5}),rd=grow(c,.09,'#d5dbe0',1,0,0,{m:.7});rd.scale.x=1.55;const ks=B(c,.16,.95,.5,'#3a2f28',2.6,0,0);
  const rl=G(cut,2.75,1.15,1.5);C(rl,.85,.32,'#1c2126',0,0,0,'z');C(rl,.5,.34,'#aab4bb',0,0,0,'z',{m:.5});for(let i=0;i<6;i++){const a=i*1.047;C(rl,.06,.4,'#59656f',Math.cos(a)*.33,Math.sin(a)*.33,0,'z');}
  x.lab(cut,-.75,2.05,1.5,'Pegas kuat');x.lab(cut,.45,.25,1.6,s=>`Udara ${TK.nf(s.P,1)} bar`);x.lab(cut,2.75,2.3,1.5,s=>s.P>=5.5?'Roda bebas':s.P>=3?'Mulai mengerem':'Roda TERKUNCI');
  x.lab(p,-3.6,.95,.2,()=>ce?'cesss…':'',[0],'big');let ce=false,k=1;return(dt,t)=>{const u=t%9;ce=S.beat===0&&u>3&&u<5;tr.position.x=-1-(S.beat===0?(u<3?9*(1-u/3)**2:u>7.5?0:0):0);if(S.auto)S.P=7;k=lerp(k,clamp((S.P-2)/4,0,1),1-Math.exp(-6*dt));const X=1.18-.42*k;sp.scale.x=X-.05;sp.position.x=.05;pt.position.x=X;ud.position.x=X;ud.scale.x=2-X;ud.material.opacity=.12+.45*S.P/8;rd.position.x=X;ks.position.x=X+1.5;const v=clamp((k-.25)/.6,0,1);rl.rotation.z-=v*7*dt;};},
 fab(p,x){B(p,2.6,3.6,.3,'#c3c9cc',-2.4,2,-2.4);const st=tombol(p,-3.2,2.7,-2.1,'#c1392b');const r=kontaktor(p,-1.9,1.3,-1.7,.9,3);const m=motor(p,1.9,0,.3,1.5);
  const w1=pipe(p,[[-3.2,2.45,-1.95],[-3.2,1.75,-1.9]],.035,'#2b5fc0'),w2=pipe(p,[[-3.2,1.45,-1.9],[-3.2,.9,-1.8],[-2.3,.9,-1.6],[-2.1,1.5,-1.5]],.035,'#2b5fc0'),wx=pipe(p,[[-3.2,1.75,-1.9],[-3.2,1.45,-1.9]],.035,'#2b5fc0'),f=flow(x,p,[[-3.2,2.45,-1.85],[-3.2,.9,-1.7],[-2.3,.9,-1.5],[-2.1,1.5,-1.4]],7,'#9fd0ff',.05);
  pipe(p,[[-1.3,1.3,-1.7],[-1.3,.2,-1],[1.4,.2,.1],[1.5,1.5,.3]],.07,'#22272b');orang(p,3.8,0,-1,-.6,{helm:'#f0c22e'});let q=0,v=0;
  x.lab(p,-3.5,3.25,-2,'STOP (kontak NC)',[2]);x.lab(p,-3.3,1.55,-1.7,()=>q>3.4?'Kabel putus!':'',[2],'hot');x.lab(p,1.9,2.2,.3,()=>q>3.4?'Berhenti dengan aman':'Motor berputar',[2]);
  return dt=>{q=(q+dt)%8;const ok=q<3.4;wx.visible=ok;w2.position.x=ok?0:-.06;f.v=ok?1.4:0;const on=r.upd(ok,dt);v=near(v,on?13:0,on?14:8,dt);m.spin(v*dt);};}
});

E({id:'lampu',zona:'jalan',nama:'Lampu merah',judul:'Dua arah lampu hijau tidak boleh menyala bersamaan',
 tanya:'Di perempatan, apa yang mencegah lampu hijau menyala di dua arah yang saling memotong?',
 opsi:['Aturan pengunci di pengendalinya: satu arah hijau, arah lain terkunci merah','Polisi di pos yang selalu siap mematikan salah satu lampu hijaunya','Kedua lampu memakai satu bohlam, jadi tidak mungkin menyala bersama'],
 bahas:'Pengendali lampu lalu lintas menjalankan urutan waktu dan memeriksa konflik. Ada juga jeda sesaat saat semua arah merah, supaya simpang kosong dulu.',
 kok:'Perhatikan urutannya: hijau, kuning, semua merah, baru arah lain hijau. Sekarang coba paksa kedua arah hijau dan lihat jawaban pengendalinya.',
 init:()=>({tk:0,tol:0}),
 ctrl:[{k:'btn',label:'Paksa dua arah hijau',act:s=>{s.tol=2.6;s.coba=(s.coba||0)+1;}}],
 baca:s=>s.tol>0?'DITOLAK. Pengunci tidak mengizinkan dua hijau.':s.fase||'',
 pabrik:'Motor yang bisa maju dan mundur punya dua kontaktor. Kalau keduanya menutup bersamaan, terjadi hubung singkat antarfasa. Maka dipasang interlock: K1 bekerja, K2 terkunci. Di PLC, pengunci yang sama ditulis di dalam program.',
 pasang:[['Hijau arah utara','Kontaktor K1 (maju)'],['Hijau arah timur','Kontaktor K2 (mundur)'],['Jeda semua merah','Jeda waktu sebelum balik arah'],['Kotak pengendali simpang','PLC dan timer']],
 sim:[['Gerbang Logika: dari Saklar ke PLC','simulasi-3d-gerbang-logika'],['Panel Forward–Reverse','Simulasi_3D_Panel_Forward-Reverse'],['Forward–Reverse Berbasis PLC (JS-PLC-01)','']],
 kaitan:'Dasar Teknik Digital · Sistem Kontrol Industri (PLC)',kelas:'X, XI, XII',
 amati:'Di lampu merah terdekat, hitung berapa detik jeda saat semua arah merah. (Amati dari trotoar, bukan sambil berkendara.)',catat:'Interlock adalah ... Pada panel forward–reverse, interlock mencegah ...',
 camH:[0,.6,.6,10.5,.55,.62],camF:[0,1.9,-.4,8.8,.2,.15],
 home(p,x){const S=x.S;B(p,17,.02,2.2,'#474f55',0,.01,.6);B(p,2.2,.022,8,'#474f55',0,.012,.6);B(p,17,.04,.05,'#e6e2d2',0,.02,-.55);B(p,17,.04,.05,'#e6e2d2',0,.02,1.75);B(p,2.1,.05,2.1,'#474f55',0,.02,.6);for(const q of[-1.45,1.45])for(let i=0;i<5;i++)B(p,.35,.03,.2,'#e6e2d2',q,.03,-.25+i*.42);
  const rm=(X,Z,c,h)=>{B(p,1.7,h,1.5,c,X,h/2,Z,{r:.8});B(p,1.8,.12,1.6,'#59463a',X,h+.05,Z);for(const a of[-.4,.4])B(p,.4,.45,.03,'#3a5866',X+a,h*.6,Z+.76);};rm(-3.6,-2.2,'#b8704a',1.5);rm(3.6,-2.2,'#7a94a0',2);for(const q of[[-2.2,-2.6],[4.8,2.9],[-4.5,3]]){C(p,.08,.6,'#6b4a2f',q[0],.3,q[1]);Sp(p,.45,'#4f7f4a',q[0],.95,q[1],{r:.95});}
  const tl=(X,Z,ry)=>{const g=G(p,X,0,Z);g.rotation.y=ry;C(g,.06,1.5,'#2b3238',0,.75,0);B(g,.42,1.1,.26,'#1c2126',0,1.95,0);return[lamp(g,.14,'#ff4a36',0,2.28,.12),lamp(g,.14,'#ffc531',0,1.95,.12),lamp(g,.14,'#3fdc7a',0,1.62,.12)];};const A=[tl(1.5,-.95,0),tl(-1.5,2.1,0)],Bk=[tl(1.6,2.2,Math.PI/2),tl(-1.6,-.95,Math.PI/2)];
  const cars=[];['#c94f3a','#3f86c2','#e0a52a'].forEach((c,i)=>cars.push({g:mobil(p,c),ax:0,s:[2.9,1.1,9.2][i],dir:1,lane:1.15}));['#d5dbe0','#4f8f6a'].forEach((c,i)=>cars.push({g:mobil(p,c),ax:1,s:[1.4,6.2][i],dir:1,lane:-.5}));
  S.cars=cars;let ph=0;x.lab(p,1.5,2.9,-.95,s=>s.tol>0?'DITOLAK':'',[0,1],'hot');
  return dt=>{S.tol=Math.max(0,S.tol-dt);ph=(ph+dt)%11;const a=ph<3.8?2:ph<4.6?1:0,b=ph>=5.5&&ph<9.3?2:ph>=9.3&&ph<10.1?1:0;S.fase=a===2?'Arah utara–selatan hijau, timur–barat terkunci merah.':b===2?'Arah timur–barat hijau, utara–selatan terkunci merah.':a||b?'Kuning: bersiap berhenti.':'Semua merah: menunggu simpang kosong.';
   const st=(L,k)=>L.forEach(q=>q.forEach((l,i)=>l.on(S.tol>0&&i===0?(Math.sin(S.tol*20)>0?1:.1):i===k?1:.06)));st(A,a);st(Bk,b);
   for(const r of[0,1]){const go=r===0?b===2:a===2,L=cars.filter(c=>c.ax===r),stop=r===0?3.1:1.6,len=r===0?11:7.6;L.forEach(c=>{const ahead=L.filter(o=>o!==c).map(o=>((o.s-c.s)%len+len)%len),g=Math.min(...ahead);let v=2.6;if(!go&&c.s<stop&&c.s>stop-1.1)v=Math.min(v,(stop-c.s)*2.4);if(g<2.15)v=0;c.v=lerp(c.v||0,Math.max(0,v),.15);let n=c.s+c.v*dt;if(!go&&c.s<stop&&n>=stop-.02){n=Math.max(c.s,stop-.02);c.v=0;}c.s=n%len;c.g.scale.setScalar(clamp(Math.min(c.s,len-c.s)/.5,.01,1));
     if(r===0){c.g.position.set(5.4-c.s,.03,c.lane);c.g.rotation.y=Math.PI;}else{c.g.position.set(c.lane,.03,4.4-c.s);c.g.rotation.y=Math.PI/2;}});}};},
 fab(p,x){B(p,4.2,3.8,.3,'#c3c9cc',-1.7,2.05,-2.4);const a=kontaktor(p,-2.7,1.6,-1.7,.95,3),b=kontaktor(p,-.8,1.6,-1.7,.95,3);sign(p,'K1',.4,.24,'#26323c','#fff',-2.7,3.65,-2.23);sign(p,'K2',.4,.24,'#26323c','#fff',-.8,3.65,-2.23);const l1=lamp(p,.1,'#4cc47e',-2.3,3.65,-2.2),l2=lamp(p,.1,'#4cc47e',-.4,3.65,-2.2);const bar=B(p,1.2,.1,.1,'#d3392b',-1.75,3.05,-1.4);const m=motor(p,2.4,0,.2,1.5);const ar=T(p,.75,.05,'#f3b52f',3.55,.76,.2);ar.rotation.y=Math.PI/2;let q=0,v=0;
  x.lab(p,-1.75,1.15,-1.2,'Interlock',[2]);x.lab(p,2.4,2.2,.2,()=>q<2.8?'Maju':q>4&&q<6.8?'Mundur':'Jeda, berhenti dulu',[2]);x.lab(p,-2.7,4.15,-1.8,()=>q>4&&q<6.8?'terkunci':'',[2]);x.lab(p,-.8,4.15,-1.8,()=>q<2.8?'terkunci':'',[2]);orang(p,4.3,0,-1.4,-.6,{helm:'#f0c22e'});
  return dt=>{q=(q+dt)%8;const A=a.upd(q<2.8,dt),Bb=b.upd(q>4&&q<6.8,dt);l1.on(A);l2.on(Bb);bar.position.x=lerp(bar.position.x,A?-1.5:Bb?-2:-1.75,.2);v=near(v,A?11:Bb?-11:0,14,dt);m.spin(v*dt);ar.visible=Math.abs(v)>1;};}
});
})();
