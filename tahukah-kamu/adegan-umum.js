/* Zona TEMPAT UMUM: lift, keran otomatis, mesin capit, sortir paket */
(function(){
'use strict';
const {B,C,S:Sp,T,G,grow,pipe,flow,board,txt,sign,lamp,orang,motor,konveyor,silinder,kontaktor,ease,near,clamp,lerp}=TK;
const E=o=>TK.eps.push(o);

E({id:'lift',zona:'umum',nama:'Lift gedung',judul:'Lift kosong yang naik pun motornya tetap bekerja',
 tanya:'Di balik dinding, kabin lift diimbangi beban penyeimbang. Kapan kerja motor paling ringan?',
 opsi:['Saat kabin terisi kira-kira setengah, karena kedua sisinya seimbang','Saat kabin kosong, karena tidak ada orang yang perlu diangkat','Saat kabin penuh, karena beban berat membantu tali menjadi kencang'],
 bahas:'Berat penyeimbang dibuat setara kabin ditambah kira-kira 40–50% muatan penuhnya. Saat isinya setengah, motor nyaris hanya melawan gesekan.',
 kok:'Atur isi kabin, lalu naik-turunkan. Lihat selisih berat di kedua sisi tali. Motor hanya perlu melawan selisihnya, bukan mengangkat seluruh kabin.',
 init:()=>({isi:0,lt:0,y:0}),
 ctrl:[{k:'rng',key:'isi',label:'Isi kabin',min:0,max:600,step:75,unit:' kg'},{k:'seg',key:'lt',label:'Panggil ke lantai',opts:[[0,'1'],[1,'2'],[2,'3']]}],
 baca:s=>{const d=800+s.isi-1100;return d===0?'Seimbang. Kerja motor paling ringan.':d<0?`Penyeimbang lebih berat ${-d} kg. Lift kosong justru harus ditahan saat naik.`:`Kabin lebih berat ${d} kg. Motor harus menarik.`;},
 pabrik:'Lift naik dan turun dengan membalik arah putaran motor. Di pabrik, hoist dan crane memakai cara yang sama: dua dari tiga fasa ditukar oleh kontaktor, maka motor berbalik arah.',
 pasang:[['Tombol lantai','Tombol naik/turun pada pendant crane'],['Lift naik dan turun','Rangkaian forward–reverse'],['Sakelar batas lantai','Limit switch'],['Rem lift','Rem motor hoist']],
 sim:[['Panel Forward–Reverse','Simulasi_3D_Panel_Forward-Reverse'],['Forward–Reverse Berbasis PLC (JS-PLC-01)','']],
 kaitan:'Sistem Kontrol Elektromekanik · Sistem Kontrol Industri (PLC)',kelas:'XI, XII',
 amati:'Saat naik lift, baca pelat kapasitasnya. Berapa kilogram dan berapa orang batasnya?',catat:'Beban penyeimbang lift gunanya ... Motor 3 fasa berbalik arah kalau ...',noWall:true,
 camH:[0,2.6,0,10.4,.35,.14],camC:[.3,2.6,0,10,.2,.12],camF:[0,2,-.2,9.4,-.25,.2],
 home(p,x,cut){const S=x.S;B(p,17,6,.15,'#a9b9b4',0,3,-3.3);for(let i=0;i<3;i++){B(p,3.4,.16,2.4,'#b9a98c',-3,i*1.75+.02,-.6);B(p,3.4,1.6,.1,'#cdbf9f',-3,i*1.75+.88,-1.75);sign(p,'Lt '+(i+1),.5,.28,'#26323c','#f3b52f',-4.1,i*1.75+1.35,-1.68);}
  B(p,.1,5.4,1.9,'#7d8a86',-1.25,2.7,-.6,{op:.35});B(p,.1,5.4,1.9,'#7d8a86',1.55,2.7,-.6);B(p,2.7,5.4,.05,'#bfe0ea',.15,2.7,.38,{op:.16});B(p,2.9,.14,1.9,'#59656f',.15,5.45,-.6);
  const kb=G(p,-.4,0,-.6);B(kb,1.25,.08,1.3,'#59656f',0,.08,0);B(kb,1.25,.08,1.3,'#59656f',0,1.62,0);B(kb,1.25,1.5,.06,'#c4a566',0,.85,-.62);B(kb,.05,1.5,1.3,'#c4a566',-.6,.85,0,{op:.35});const org=[orang(kb,-.3,.12,-.2,.1,{}),orang(kb,.3,.12,-.25,-.1,{baju:'#7a4c86',garis:null,hijab:'#c9b458'}),orang(kb,0,.12,.25,0,{baju:'#3f7f5c',garis:null})];org.forEach(o=>o.g.scale.setScalar(.74));
  const cw=G(cut,.95,0,-.6);for(let i=0;i<5;i++)B(cw,.6,.24,.9,'#4a535a',0,.2+i*.27,0,{m:.4});
  const ro=G(cut,.27,5.75,-.6);C(ro,.62,.26,'#8b969f',0,0,0,'z',{m:.5});for(let i=0;i<5;i++)C(ro,.09,.3,'#33414c',Math.cos(i*1.257)*.36,Math.sin(i*1.257)*.36,0,'z');const t1=C(cut,.025,1,'#2b2b2b',-.35,0,-.6),t2=C(cut,.025,1,'#2b2b2b',.9,0,-.6);
  board(x,cut,2.3,2.2,3.3,2.7,-1.6,(g,w,h)=>{const a=800+S.isi,b=1100;txt(g,'BERAT DI TALI (contoh)',w/2,36,40,'#c9d6df','center');const br=(X,v,c,n)=>{const H=v/1400*(h-190);g.fillStyle=c;g.fillRect(X,h-70-H,150,H);txt(g,v+' kg',X+75,h-95-H,42,'#fff','center',700);txt(g,n,X+75,h-34,38,'#c9d6df','center');};br(110,a,'#d9a441','kabin');br(380,b,'#7f98a8','penyeimbang');},.2);
  x.lab(cw,0,-.15,.6,'Penyeimbang');x.lab(kb,0,-.2,.8,s=>`Kabin + ${s.isi} kg`);x.lab(cut,.27,6.45,-.6,'Motor dan puli');
  return(dt,t)=>{if(S.auto){S.lt=Math.floor(t/3.4)%3;S.isi=0;}const y0=S.y;S.y=near(S.y,S.lt*1.75,.95,dt);kb.position.y=S.y;cw.position.y=3.5-S.y+.1;ro.rotation.z+=(S.y-y0)/-.62;const rp=(m,b)=>{m.position.y=(5.75+b)/2;m.scale.y=5.75-b;};rp(t1,S.y+1.65);rp(t2,cw.position.y+1.45);const n=S.isi===0?0:S.isi<=225?1:S.isi<=375?2:3;org.forEach((o,i)=>o.g.visible=S.auto?i===0&&S.beat===2:i<n);};},
 fab(p,x){for(const q of[-4.2,4.2])for(const z of[-2,1.6]){B(p,.22,4.3,.22,'#d9a02c',q,2.15,z);}for(const q of[-4.2,4.2])B(p,.3,.3,4.2,'#d9a02c',q,4.35,-.2);const gd=B(p,8.6,.34,.4,'#d9a02c',0,4.6,-.2);sign(p,'2 TON',1,.26,'#d9a02c','#26323c',0,4.6,.01);
  const h=G(p,0,4.2,-.2);B(h,1,.42,.6,'#2f6fa3',0,0,0);const r=G(h,.55,0,0);C(r,.2,.1,'#dfe4e8',.06,0,0,'x');B(r,.04,.3,.08,'#d3392b',.12,0,0);const w=C(p,.03,1,'#2b2b2b',0,0,-.2),hk=G(p,0,0,-.2);T(hk,.14,.04,'#59656f',0,0,0,{m:.5});B(hk,1.7,.9,1,'#7a8a94',0,-.95,0,{m:.3});for(const a of[-.7,.7])pipe(hk,[[0,-.1,0],[a,-.5,0]],.025,'#2b2b2b');
  B(p,2.6,.35,1.6,'#6b4a2f',0,.17,-.2);const o=orang(p,-2.9,0,.9,.6,{helm:'#f0c22e'});o.aR.rotation.x=-1.1;B(p,.18,.45,.14,'#e0a52a',-2.35,1.35,1.4);const u=lamp(p,.07,'#4cc47e',-2.35,1.47,1.49),d=lamp(p,.07,'#f3b52f',-2.35,1.27,1.49);
  let q=0,y=1.8,v=0;x.lab(p,0,5.1,0,()=>v>.05?'Motor maju: beban naik':v<-.05?'Motor mundur: beban turun':'Rem menahan beban',[2]);
  return dt=>{q=(q+dt)%8.4;v=q<3?.55:q<4.2?0:q<7.2?-.55:0;y+=v*dt;y=clamp(y,1.8,3.6);if(q>8.3)y=1.8;hk.position.y=y;w.position.y=(4.1+y)/2;w.scale.y=4.1-y;r.rotation.x+=v*14*dt;u.on(v>0);d.on(v<0);};}
});

E({id:'keran',zona:'umum',nama:'Keran otomatis',judul:'Keran otomatis melihat tanganmu dengan cahaya tak kasatmata',
 tanya:'Keran wastafel di mal atau masjid menyala sendiri saat tangan mendekat. Bagaimana ia tahu ada tangan?',
 opsi:['Ia memancarkan inframerah, lalu menangkap pantulannya dari tangan','Ia merasakan panas tubuh, jadi hanya bekerja untuk tangan yang hangat','Ia mendengar suara gesekan tangan lewat mikrofon kecil di ujungnya'],
 bahas:'Umumnya ada LED inframerah dan penerima cahaya berdampingan. Tangan memantulkan cahaya kembali, lalu rangkaiannya membuka katup listrik.',
 kok:'Dekatkan tangannya. Makin dekat, makin kuat pantulannya. Begitu melewati batas, katup solenoid terbuka dan air mengalir.',
 init:()=>({j:32}),
 ctrl:[{k:'rng',key:'j',label:'Jarak tangan',min:6,max:40,step:1,unit:' cm'}],
 baca:s=>s.j<=18?'Pantulan cukup kuat. Katup terbuka, air mengalir.':'Pantulan terlalu lemah. Katup tertutup.',
 pabrik:'Sensor di mesin pengisi botol bekerja sama persis. Namanya sensor fotoelektrik tipe diffuse. Botol datang, cahaya memantul, PLC menghentikan konveyor, lalu katup solenoid mengisi. Benda hitam memantulkan lebih sedikit cahaya, jadi lebih sulit terbaca.',
 pasang:[['Tangan','Botol di konveyor'],['Mata inframerah di keran','Sensor fotoelektrik diffuse'],['Katup kecil di keran','Katup solenoid pengisi'],['Rangkaian di dalam keran','PLC']],
 sim:[['Sensor: dari Keseharian ke Pabrik','simulasi-3d-sensor']],
 kaitan:'Piranti Sensor dan Aktuator Industri',kelas:'X, XI',
 amati:'Arahkan kamera HP ke ujung remote TV sambil menekan tombolnya. Di banyak HP, cahaya inframerahnya terlihat ungu.',catat:'Sensor fotoelektrik diffuse mendeteksi benda dengan cara ... Benda warna ... lebih sulit terbaca karena ...',
 camH:[0,1.9,0,8,.4,.2],camC:[.2,1.9,.3,6.6,.5,.16],camF:[0,1.8,.2,8.6,-.25,.2],
 home(p,x,cut){const S=x.S;B(p,6,.25,2.6,'#d5d0c3',0,1,-1.6,{r:.35});B(p,5.6,.9,2.2,'#7a5138',0,.45,-1.7);C(p,[.95,.7],.3,'#e9ecec',0,1.16,-1.1,null,{r:.25});C(p,.82,.02,'#b9c4c8',0,1.32,-1.1);B(p,4.4,2.2,.06,'#5e7f8c',0,3.3,-3.15,{r:.2});for(let i=0;i<8;i++)B(p,.02,5,.03,'#97a8a2',-4.6+i*1.3,2.5,-3.2);
  const k=G(p,0,1.1,-2.1);C(k,.17,1.5,'#aeb9c0',0,.75,0,null,{m:.7,r:.25});B(k,.3,.24,1.05,'#aeb9c0',0,1.45,.42,{m:.7,r:.25});C(k,.09,.12,'#59656f',0,1.3,.85);const mt=B(k,.2,.14,.03,'#1c1416',0,1.44,.955);const ir=lamp(k,.03,'#ff5a45',-.05,1.44,.97);ir.on(1);
  const tg=G(p,0,0,0);const kulit='#d9a066';B(tg,.5,.12,.6,kulit,0,0,0);for(let i=0;i<4;i++)B(tg,.1,.1,.42,kulit,-.19+i*.127,0,-.48);B(tg,.1,.1,.32,kulit,.32,0,-.15).rotation.y=-.5;B(tg,.42,.24,.8,'#1f3a68',0,0,.68);B(tg,.43,.06,.05,'#ffd23f',0,.1,.5);
  const f1=flow(x,cut,[[-.07,2.5,-1.12],[-.07,2.5,2.2]],14,'#ff5a45',.035);let hx=1;const bk=[];for(let i=0;i<8;i++)bk.push(Sp(cut,.045,'#ffc0a8',0,0,0,{e:'#ff8a70',ei:.8}));
  const wt=flow(x,p,[[0,2.3,-1.25],[0,1.3,-1.15]],10,'#79c4ee',.06);const kat=B(cut,.4,.34,.4,'#33485a',0,1.45,-1.75);const lp=lamp(cut,.07,'#4cc47e',0,1.45,-1.53);
  let q=0;x.lab(cut,.75,2.85,-.9,'Mata inframerah');x.lab(cut,-.95,1.55,-1.5,s=>s.j<=18?'Katup terbuka':'Katup tertutup');x.lab(tg,0,.5,.2,s=>s.j.toFixed(0)+' cm',[1]);
  return(dt,t)=>{if(S.auto)S.j=23+15*Math.cos(t*1.3);const z=-1.1+S.j*.075;hx=lerp(hx,z,.2);tg.position.set(0,2.42-ease((18-S.j)/14)*.5,hx+.6);tg.rotation.x=.15;const on=S.j<=18;wt.v=on?3.4:0;lp.on(on);f1.v=2.8;q+=dt*2.6;const s=clamp(1.25-S.j/36,.12,1),L=hx+1.15;bk.forEach((b,i)=>{const u=(q+i*L/8)%L;b.position.set(.08,2.5,hx-u);b.scale.setScalar(s*1.4);b.visible=hx-u>-1.12;});cut.children[0].children.forEach(d=>d.visible=d.position.z<hx+.02);};},
 fab(p,x){const k=konveyor(p,-4.6,4.6,1,.4,1);B(p,.3,2.8,.3,'#59656f',0,1.4,-1.3);B(p,.3,.3,1.9,'#59656f',0,3.1,-.4);C(p,[.3,.12],.4,'#aeb9c0',0,2.75,.4,null,{m:.6});B(p,.4,.4,.4,'#33485a',0,3.45,.4);const lv=lamp(p,.08,'#4cc47e',0,3.45,.62);C(p,.7,1.2,'#c9d3d8',-1.8,3.5,-2.2,null,{m:.5,r:.3});pipe(p,[[-1.2,3.4,-2.2],[0,3.4,-1.8],[0,3.45,.3]],.07,'#8b969f');
  B(p,.24,.24,.5,'#2b5fa0',.0,1.35,-.65);const ls=lamp(p,.05,'#ffb02f',0,1.5,-.62);const ir=flow(x,p,[[0,1.35,-.4],[0,1.35,.15]],4,'#ff5a45',.035);const n=5,g=1.84,bt=[];for(let i=0;i<n;i++){const b=G(p,0,1,.4);C(b,.24,.75,'#cfe6ee',0,.4,0,null,{op:.4});C(b,[.09,.2],.2,'#cfe6ee',0,.86,0,null,{op:.4});const w=C(b,.21,.66,'#3f9fd4',0,.38,0,null,{op:.75});w.geometry.translate(0,.33,0);w.position.y=.05;bt.push([b,w]);}
  const wt=flow(x,p,[[0,2.55,.4],[0,1.6,.4]],8,'#5fb8ea',.06);let d=0,q=0;x.lab(p,-1.1,1.7,-.7,'Sensor diffuse',[2]);x.lab(p,.95,3.7,.4,()=>q>1.5?'Katup mengisi':'Katup tertutup',[2]);orang(p,3.2,0,-1.3,-.4,{helm:'#f0c22e'});
  return dt=>{q=(q+dt)%3.6;const mv=q<1.4;const st=Math.floor(d/g+1e-6);if(mv)d+=0;const pr=ease(q/1.4);if(q<dt)TK._b=(TK._b||0)+1;const N=TK._b||0,pos=N*g+(mv?pr*g:g);k.set(pos);bt.forEach(([b,w],i)=>{const s=(pos+i*g+.92)%(n*g);b.position.x=-4.6+s;const c=4.6;let f=s<c-.05?0.02:s>c+.05?1:clamp((q-1.5)/1.8,.02,1);w.scale.y=f;});wt.v=q>1.5&&q<3.3?3:0;lv.on(q>1.5&&q<3.3);ls.on(!mv);ir.v=1.4;};}
});

E({id:'capit',zona:'umum',nama:'Mesin capit boneka',judul:'Mesin capit boneka adalah sepupu robot pabrik',
 tanya:'Capit di mesin boneka bergerak kiri-kanan, maju-mundur, dan turun-naik. Di pabrik, susunan gerak seperti ini dipakai pada apa?',
 opsi:['Robot gantry (kartesian) yang memindahkan barang dengan sumbu X, Y, dan Z','Mesin bubut yang memutar benda kerja sambil menyayat permukaannya','Kompresor udara yang menekan angin naik-turun ke dalam tangkinya'],
 bahas:'Tiga gerakan lurus yang saling tegak lurus disebut sumbu X, Y, dan Z. Robot gantry memakai susunan yang sama untuk mengambil dan menata barang.',
 kok:'Kendalikan capitnya. Arahkan tepat di atas boneka memakai sumbu X dan Y, lalu tekan Capit untuk menjalankan sumbu Z. Meleset sedikit saja, bonekanya lolos.',
 init:()=>({X:-.9,Y:.4,fz:0,st:0,dapat:0,msg:''}),
 ctrl:[{k:'pad'},{k:'btn',label:'Capit!',act:s=>{if(!s.st){s.st=1;s.fz=0;s.msg='';}}}],
 baca:s=>s.msg||`X = ${Math.round((s.X+1.5)*40)} · Y = ${Math.round((s.Y+1)*40)} · boneka didapat: ${s.dapat}`,
 pabrik:'Bedanya, robot pabrik tidak mengira-ngira. Titik ambil dan titik taruh diajarkan sekali (teaching), lalu diulang ribuan kali dengan posisi yang nyaris sama. Capitnya disebut gripper atau end effector.',
 pasang:[['Tuas mesin capit','Teach pendant / mode jog'],['Capit','Gripper (end effector)'],['Lubang hadiah','Titik taruh di palet'],['Kabinet kaca','Pagar pengaman robot']],
 sim:[['Jobsheet Virtual Sistem Robot Industri (JS-ASAS-SRI-XII)','jobsheet-ifp-sri'],['Simulasi robot palletizing','']],
 kaitan:'Sistem Robot Industri · TP F.6.1.1, F.6.1.2, dan F.6.1.3',kelas:'XII',
 amati:'Tonton seseorang bermain mesin capit. Berapa sumbu yang bisa ia kendalikan sendiri, dan sumbu mana yang otomatis?',catat:'Tiga sumbu robot kartesian adalah ... Teaching pada robot artinya ...',
 camH:[0,2,-.4,8.8,.4,.16],camC:[0,2.1,-.2,8,.25,.34],camF:[0,1.8,0,9.4,-.3,.24],
 home(p,x){const S=x.S;const m=G(p,0,0,-.8);B(m,4.1,1.1,2.9,'#b8436b',0,.55,0,{r:.45});B(m,4.1,.12,2.9,'#e6b23a',0,1.12,0);B(m,4.2,.6,3,'#b8436b',0,4.25,0,{r:.45});sign(m,'CAPIT BONEKA',2.6,.4,'#b8436b','#ffe08a',0,4.27,1.52);for(const a of[-1.98,1.98])for(const b of[-1.38,1.38])B(m,.1,2.9,.1,'#e6b23a',a,2.6,b);B(m,3.9,2.8,.03,'#bfe0ea',0,2.6,1.4,{op:.12});B(m,3.9,2.8,.03,'#7f5a86',0,2.6,-1.4);
  B(m,.9,.02,.9,'#1c2126',-1.4,1.19,.85);B(m,.05,.5,.95,'#bfe0ea',-.92,1.42,.85,{op:.35});B(m,1,.5,.05,'#bfe0ea',-1.4,1.42,.38,{op:.35});B(m,1.2,.12,.5,'#33414c',1,1.05,1.7);C(m,.04,.35,'#d5dbe0',.7,1.25,1.7);Sp(m,.1,'#e0442f',.7,1.45,1.7);C(m,.1,.08,'#3aa55d',1.25,1.14,1.7);
  const bn=[[.1,.4,'#d99a4f'],[1.1,.7,'#6fa8c9'],[.6,-.6,'#cf6f6a'],[-.6,-.7,'#8fb56a'],[1.4,-.3,'#b98ac4']].map(([X,Y,c])=>{const g=G(m,X,1.2,Y);Sp(g,.3,c,0,.28,0,{r:.95});Sp(g,.23,c,0,.7,0,{r:.95});for(const a of[-.16,.16])Sp(g,.09,c,a,.89,0,{r:.95});for(const a of[-.08,.08])Sp(g,.03,'#1b1b1b',a,.74,.21);Sp(g,.05,'#f3e2c8',0,.66,.21);return {g,X,Y};});
  const ry=B(m,.12,.12,2.7,'#aeb9c0',0,3.8,0,{m:.5}),bl=B(m,.45,.25,.45,'#33414c',0,3.72,0);B(m,3.8,.1,.1,'#aeb9c0',0,3.88,-1.25,{m:.5});B(m,3.8,.1,.1,'#aeb9c0',0,3.88,1.25,{m:.5});const w=C(m,.03,1,'#d5dbe0',0,0,0),cp=G(m,0,3.2,0);C(cp,.18,.22,'#d5dbe0',0,0,0,null,{m:.6});const jr=[0,1,2].map(i=>{const a=G(cp,0,-.08,0);a.rotation.y=i*2.094;const b=G(a,0,0,.12);B(b,.08,.42,.05,'#d5dbe0',0,-.2,.06,{m:.6});const e=B(b,.08,.24,.05,'#d5dbe0',0,-.44,-.0,{m:.6});e.rotation.x=.7;return b;});
  let z=3.2,o=0,bawa=null,tl=0,au=0;x.lab(m,1.7,3.35,1.4,'sumbu X, Y, Z');x.lab(m,0,2.1,1.6,s=>s.msg,[1],'big');
  const reset=()=>bn.forEach(b=>{b.g.visible=true;b.g.position.set(b.X,1.2,b.Y);});
  return(dt,t)=>{if(S.auto){if(!S.st){au+=dt;const b=bn[Math.floor(t/9)%5];S.X=near(S.X,b.X,.9,dt);S.Y=near(S.Y,b.Y,.9,dt);if(au>2.8){S.st=1;S.fz=0;au=0;S.msg='';}}}
   else if(!S.st&&S.dx!=null){S.X=clamp(S.X+(S.dx||0)*1.1*dt,-1.5,1.6);S.Y=clamp(S.Y+(S.dy||0)*1.1*dt,-1,1);}
   if(!S.st&&bawa){bawa.g.position.set(bawa.X,1.2,bawa.Y);bawa=null;}if(S.st){S.fz+=dt;if(S.st===1){o=near(o,0,3,dt);z=near(z,1.98,1.3,dt);if(z<=1.981){S.st=2;S.fz=0;}}
    else if(S.st===2){o=near(o,1,3,dt);if(S.fz>.5){let bs=null,bd=9;for(const b of bn)if(b.g.visible){const d=Math.hypot(b.g.position.x-S.X,b.g.position.z-S.Y);if(d<bd){bd=d;bs=b;}}bawa=bd<.24?bs:null;S.msg=bawa?'Dapat!':'Meleset. Coba luruskan lagi.';S.st=3;}}
    else if(S.st===3){z=near(z,3.2,1.2,dt);if(z>=3.199)S.st=bawa?4:0;}
    else if(S.st===4){S.X=near(S.X,-1.4,1,dt);S.Y=near(S.Y,.85,1,dt);if(S.X===-1.4&&S.Y===.85){S.st=5;S.fz=0;}}
    else if(S.st===5){o=near(o,0,4,dt);const g=bawa.g;g.position.y-=dt*3;if(g.position.y<.6){g.visible=false;bawa=null;S.dapat++;S.st=0;S.msg='';if(bn.every(b=>!b.g.visible))reset();}}
    if(bawa&&S.st<5)bawa.g.position.set(S.X,z-1.0,S.Y);}else o=near(o,0,3,dt);
   ry.position.x=bl.position.x=cp.position.x=w.position.x=S.X;bl.position.z=cp.position.z=w.position.z=S.Y;cp.position.y=z;w.position.y=(3.7+z)/2;w.scale.y=3.7-z;jr.forEach(j=>j.rotation.x=.05-(1-o)*.55);if(S.auto&&S.st===0&&bn.filter(b=>!b.g.visible).length>2)reset();};},
 fab(p,x){for(const q of[-4,4])for(const z of[-1.9,1.5])B(p,.2,3.9,.2,'#e0a52a',q,1.95,z);for(const z of[-1.9,1.5])B(p,8.3,.24,.24,'#e0a52a',0,3.95,z);const br=B(p,.35,.3,3.6,'#33485a',0,4.15,-.2),hd=B(p,.55,.5,.5,'#2f6fa3',0,3.95,0),zt=B(p,.2,2.2,.2,'#d5dbe0',0,0,0,{m:.5}),gr=G(p,0,0,0);B(gr,.8,.12,.4,'#2b3238',0,0,0);const fj=[-1,1].map(q=>B(gr,.08,.45,.36,'#e0a52a',q*.38,-.25,0));
  const k=konveyor(p,-4.6,-1.2,1,-.2,1);B(p,2.6,.18,2,'#8a5a36',1.9,.1,-.2);for(let i=0;i<4;i++)B(p,.4,.05,2,'#a56d43',.8+i*.73,.22,-.2);
  const T0=[-1.8,1.28,-.2],sl=[];for(let i=0;i<8;i++)sl.push([1.4+(i%2)*.95,.5+Math.floor(i/4)*.52,-.6+Math.floor((i%4)/2)*.85]);const bx=sl.map(()=>B(p,.6,.5,.6,'#b98a54',0,0,0));let q=0,n=0,X=-1.8,Z=-.2,Y=2.6;
  x.lab(p,0,4.75,0,'Robot gantry X–Y–Z',[2]);x.lab(p,1.9,.75,1.1,()=>`Tertata ${n} dari 8`,[2]);x.lab(p,-3.4,1.9,-.2,'Titik ambil',[2]);orang(p,4.6,0,2.6,-.5,{helm:'#f0c22e'}).g.scale.setScalar(.95);
  return dt=>{q+=dt;const c=3.6;if(q>c){q-=c;n=(n+1);if(n>8)n=0;}const s=sl[Math.min(n,7)],e=ease,full=n>=8;let hold=false,op=1;
   if(!full){if(q<.5){Y=lerp(2.6,1.6,e(q/.5));X=T0[0];Z=T0[2];op=1-e((q-.35)/.15);}else if(q<1){hold=true;op=0;Y=lerp(1.6,2.6,e((q-.5)/.5));}else if(q<1.9){hold=true;op=0;const u=e((q-1)/.9);X=lerp(T0[0],s[0],u);Z=lerp(T0[2],s[2],u);}else if(q<2.4){hold=true;op=0;Y=lerp(2.6,s[1]+.32,e((q-1.9)/.5));}else if(q<2.8){op=e((q-2.4)/.15);Y=lerp(s[1]+.32,2.6,e((q-2.5)/.3));}else{const u=e((q-2.8)/.8);X=lerp(s[0],T0[0],u);Z=lerp(s[2],T0[2],u);}}
   br.position.x=hd.position.x=zt.position.x=gr.position.x=X;hd.position.z=zt.position.z=gr.position.z=Z;gr.position.y=Y;zt.position.y=Y+1.1;fj.forEach((f,i)=>f.position.x=(i?1:-1)*(.34+.09*op));
   const w=e((q-.6)/1.2);k.set((n+w)*1.2);bx.forEach((b,i)=>{if(i<n)b.position.set(...sl[i]);else if(i===n&&hold)b.position.set(X,Y-.32,Z);else if(i===n&&q>=2.4)b.position.set(...sl[i]);else{const d=i-n-(q>=.5?w:0);b.position.set(-1.8-d*1.2,1.28,-.2);}b.visible=b.position.x>-4.5;});};}
});

/* lini sortir: benda dibaca pemindai di xs, didorong di xp. err = selisih waktu tembak */
function sortir(p,x,o){const y=1,k=konveyor(p,-4.8,4.6,y,0,1.1),n=o.items.length,g=o.gap,len=n*g,xs=o.xs,dv=o.div.map(d=>{const s=silinder(p,d.x,y+.33,-2.75,1.05,.15);s.g.rotation.y=-Math.PI/2;B(p,.55,y+.15,1.2,'#59656f',d.x,(y+.15)/2,-2.2);const pl=B(p,.62,.46,.07,'#e0a52a',d.x,y+.3,0);B(p,1.15,.6,1.1,d.c,d.x,.3,1.65);B(p,.95,.02,.9,'#22303a',d.x,.61,1.65);return {d,s,pl};});
  const it=o.items.map((q,i)=>({m:o.mk(q,p),q,i,jt:-1,off:null}));let dist=0;
  return {step(dt,v,err){const mv=v*dt;dist+=mv;k.set(dist);const K=dv.map(()=>0);let scan=null;
    for(const b of it){const s=(dist+b.i*g)%len,X=-4.8+s;if(b.ls!=null&&s<b.ls){b.jt=-1;b.off=null;}b.ls=s;if(Math.abs(X-xs)<.3)scan=b;const j=dv.findIndex(q=>q.d.key===b.q);
      if(j>=0){const xp=dv[j].d.x;if(b.off===null&&X>xs)b.off=err;const e=b.off||0,u=(X-xp-e)/v*1.0;if(u>=0&&u<1.1)K[j]=Math.max(K[j],u<.45?ease(u/.45):1-ease((u-.45)/.6));if(b.jt<0&&u>=0&&u<.2&&Math.abs(e)<.28)b.jt=0;
        if(b.jt>=0){b.jt+=dt;b.m.position.set(xp,y+.28-.62*ease((b.jt-.45)/.3),1.65*ease(b.jt/.5));b.m.visible=true;continue;}if(b.off&&X>xp+1.2&&!b.sal){b.sal=true;o.salah&&o.salah();}if(X<xs)b.sal=false;}
      b.m.position.set(X,y+.28,0);b.m.visible=X<4.4;}
    dv.forEach((q,i)=>{q.s.set(K[i],K[i]>0&&K[i]>=(q.k0||0));q.k0=K[i];q.pl.position.z=-2.75+.12+K[i]*.81+1.05+.12;});return scan;}};}

E({id:'paket',zona:'umum',nama:'Paket belanja online',judul:'Paketmu disortir mesin yang menghitung jarak, bukan melihat',
 tanya:'Di gudang ekspedisi, ribuan paket per jam didorong ke jalur kota yang benar. Bagaimana mesin tahu kapan harus mendorong?',
 opsi:['Barcode dibaca sekali, lalu mesin menghitung laju konveyor sampai paket tiba','Setiap paket diberi magnet yang berbeda-beda sesuai kota tujuannya','Petugas menekan tombol setiap kali ada paket yang lewat di depannya'],
 bahas:'Setelah barcode dibaca, komputer melacak posisi paket lewat encoder, yaitu penghitung putaran konveyor. Pendorong bekerja tepat saat paket tiba.',
 kok:'Ubah kecepatan konveyornya. Dengan encoder, dorongan selalu pas. Sekarang matikan encodernya, sehingga mesin hanya menebak dengan waktu tetap. Apa yang terjadi saat kecepatan berubah?',
 init:()=>({v:1.4,enc:true,salah:0}),
 ctrl:[{k:'rng',key:'v',label:'Kecepatan konveyor',min:.8,max:2.2,step:.2,unit:' m/s'},{k:'tog',key:'enc',label:'Encoder',a:'Aktif',b:'Mati'}],
 baca:s=>s.enc?'Dorongan selalu pas di kecepatan berapa pun.':Math.abs(s.v-1.4)<.05?'Kebetulan pas, karena waktunya disetel untuk 1,4 m/s.':`Waktu tembak meleset. Paket salah jalur: ${s.salah}`,
 pabrik:'Di pabrik, yang disortir adalah bahan dan ukuran produk. Barcode diganti sensor induktif, kapasitif, atau fotoelektrik, dan otaknya PLC. Pendorongnya tetap silinder pneumatik.',
 pasang:[['Pemindai barcode','Sensor induktif, kapasitif, fotoelektrik'],['Komputer gudang','PLC'],['Jalur kota tujuan','Kotak logam, plastik, dan reject'],['Pendorong paket','Silinder pneumatik']],
 sim:[['Conveyor Sortir Pneumatik',''],['Jobsheet Virtual Material Handling (JS-ASAS-MH-XII)','jobsheet-ifp-mh'],['Sensor: dari Keseharian ke Pabrik','simulasi-3d-sensor']],
 kaitan:'Material Handling · Piranti Sensor dan Aktuator · SKEH',kelas:'XII',
 amati:'Lihat riwayat pelacakan paketmu. Di kota mana saja paket itu dipindai sebelum sampai ke rumah?',catat:'Encoder pada konveyor gunanya ... Sensor yang membedakan logam dan plastik adalah ...',
 camH:[-.2,1.5,0,9.6,.2,.36],camF:[-.2,1.5,0,9.6,-.2,.36],
 home(p,x){const S=x.S;const W={BDG:'#3f86c2',SBY:'#d9822f',BGR:'#5f9f5a'};const ar=G(p,-3,0,0);for(const z of[-.8,.8])B(ar,.2,2.5,.2,'#33485a',0,1.25,z);B(ar,.3,.3,1.8,'#33485a',0,2.5,0);const sc=B(ar,.05,1.2,1,'#ff4a36',0,1.7,0,{op:.3,e:'#ff4a36',ei:.7});
  const ln=sortir(p,x,{gap:1.65,xs:-3,items:['BDG','BGR','SBY','BDG','SBY','BGR'],div:[{x:.1,key:'BDG',c:W.BDG},{x:2.4,key:'SBY',c:W.SBY}],mk:(q,p)=>{const g=G(p,0,0,0);B(g,.62,.5,.6,'#b98a54',0,0,0);B(g,.64,.52,.12,W[q],0,0,0);sign(g,q,.42,.2,'#f2efe6','#1c2126',0,.02,.31);const m=sign(g,q,.42,.24,'#f2efe6','#1c2126',0,.256,.16);m.rotation.x=-Math.PI/2;return g;},salah:()=>{if(!S.enc)S.salah++;}});
  sign(p,'BANDUNG',1.05,.26,W.BDG,'#fff',.1,.32,2.21);sign(p,'SURABAYA',1.05,.26,W.SBY,'#fff',2.4,.32,2.21);orang(p,3.9,0,-1.5,-.3,{baju:'#a8433a',garis:null});let kd='';x.lab(p,-3,3,0,()=>kd?'Terbaca: '+kd:'Pemindai barcode',[1]);
  return dt=>{if(S.auto){S.v=1.4;S.enc=true;}const s=ln.step(dt,S.v,S.enc?0:(S.v/1.4-1)*3.1);sc.visible=!!s;kd=s?s.q:'';};},
 fab(p,x){const W={L:'#aeb9c0',P:'#d9822f'};const ln=sortir(p,x,{gap:1.65,xs:-2.6,items:['L','P','L','L','P','P'],div:[{x:.9,key:'L',c:'#4a6a80'}],mk:(q,p)=>{const g=G(p,0,0,0);C(g,.26,.5,W[q],0,0,0,null,{m:q==='L'?.75:0,r:.3});return g;}});
  C(p,.13,.6,'#d99a3a',-2.6,1.35,-.85,'z',{m:.5});C(p,.14,.12,'#2b5fa0',-2.6,1.35,-.55,'z');const l=lamp(p,.07,'#ffb02f',-2.6,1.58,-.9);B(p,1.6,1.2,.4,'#33485a',-2.6,3.2,-3);sign(p,'PLC',.8,.34,'#33485a','#fff',-2.6,3.45,-2.79);const L=[0,1,2,3,4].map(i=>lamp(p,.06,'#4cc47e',-3.1+i*.25,2.95,-2.78));pipe(p,[[-2.6,1.35,-1.1],[-2.6,1.6,-2.8],[-2.6,2.6,-2.9]],.03,'#22272b');sign(p,'LOGAM',.9,.26,'#4a6a80','#fff',.9,.32,2.21);
  let on=false;x.lab(p,-2.6,2.05,-.7,()=>on?'Induktif: logam!':'Sensor induktif',[2]);x.lab(p,.9,2.1,-1.6,'Silinder pendorong',[2]);orang(p,3.6,0,-1.5,-.4,{helm:'#f0c22e'});
  return(dt,t)=>{const s=ln.step(dt,1.3,0);on=!!s&&s.q==='L';l.on(on);L.forEach((q,i)=>q.on(i===0?on:Math.sin(t*3+i*2)>.3));};}
});
})();
