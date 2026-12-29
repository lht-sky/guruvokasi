/* Zona RUMAH: pengisi daya HP, lampu meredup, kipas berdengung, AC inverter */
(function(){
'use strict';
const {B,C,S:Sp,T,G,grow,pipe,flow,board,txt,sign,lamp,orang,motor,konveyor,ease,near,clamp,lerp,FX}=TK;
const E=o=>TK.eps.push(o);

E({id:'charger',zona:'rumah',nama:'Kepala charger HP',judul:'Kepala charger HP bisa sekecil itu',
 tanya:'Charger HP mengubah listrik 220 V menjadi 5 V. Kenapa ukurannya bisa kecil sekali?',
 opsi:['Listriknya dinyala-matikan puluhan ribu kali per detik, jadi trafonya cukup kecil','Listrik 220 V dibuang menjadi panas sampai tersisa 5 V saja','Di dalamnya ada baterai kecil 5 V yang diisi ulang terus-menerus'],
 bahas:'Komponen sakelar elektronik di dalamnya memotong listrik dengan sangat cepat. Makin tinggi frekuensinya, makin kecil trafo yang dibutuhkan.',
 kok:'Listrik AC diratakan dulu menjadi DC, lalu dipotong cepat oleh transistor. Trafo menurunkan tegangannya, kemudian diratakan lagi menjadi DC 5 V. Coba ubah frekuensinya dan lihat ukuran trafonya.',
 awas:'Jangan membuka kepala charger. Kapasitor di dalamnya bisa menyimpan tegangan tinggi walau sudah dicabut.',
 init:()=>({f:2}),
 ctrl:[{k:'seg',key:'f',label:'Frekuensi pemotongan',opts:[[0,'50 Hz'],[1,'1 kHz'],[2,'100 kHz']]}],
 baca:s=>['Trafo sebesar kepalan tangan. Charger jadul dulu memang berat.','Trafo mengecil, tetapi charger masih besar.','Trafo mungil. Inilah charger masa kini.'][s.f],
 pabrik:'Di panel mesin ada alat bernama SMPS 24 V. Isinya bekerja dengan cara yang sama, hanya tenaganya jauh lebih besar. Dialah yang memberi makan PLC, sensor, dan relay.',
 pasang:[['Kepala charger 5 V','SMPS 24 VDC di rel DIN'],['HP yang diisi','PLC, sensor, dan relay'],['Kabel USB','Kabel 24 V dan 0 V di panel']],
 sim:[['Power Supply Industri (SMPS) 24 VDC','simulasi-3d-power-supply-smps'],['Power Supply 24 VDC','simulasi-3d-power-supply-24vdc']],
 kaitan:'Sistem Kontrol Elektronik · Dasar Kelistrikan',kelas:'X, XI',
 amati:'Baca tulisan OUTPUT di kepala charger di rumahmu. Berapa volt dan berapa ampere?',catat:'Charger HP bisa kecil karena ... Di pabrik, alat yang cara kerjanya sama bernama ...',
 camH:[0,1.7,0,8.6,-.25,.2],camC:[0,1.9,0,7.4,-.1,.16],camF:[0,1.8,-.5,8,.3,.15],
 home(p,x,cut){const S=x.S;B(p,6.4,.16,2.6,'#8a5a36',0,.9,0);for(const a of[-2.9,2.9])B(p,.16,.85,2.2,'#6f4729',a,.42,0);
  // stopkontak + charger besar tembus pandang
  B(p,1,1,.12,'#e4e2da',-3.1,2.3,-1.1);for(const a of[-.15,.15])C(p,.06,.05,'#2b2b2b',-3.1+a,2.3,-1.02,'z');
  B(cut,3.9,1.7,1.4,'#dfe6ea',-.75,1.9,-.1,{op:.2});const kc=G(p,0,0,0);B(kc,.55,.62,.5,'#efece2',-3.1,2.3,-.78);B(kc,.2,.1,.02,'#8b969f',-3.1,2.1,-.52);pipe(kc,[[-3.1,2.02,-.7],[-3.1,1.03,-.6],[-.4,1.03,.7],[1.2,1.03,.3],[2.2,1.05,.3]],.035,'#efece2');x.ups.push(()=>kc.visible=S.beat===0);
  pipe(cut,[[-3.1,2.3,-1],[-3.1,2.3,-.1],[-2.7,2.3,-.1]],.05,'#d8d5cb');
  const dio=G(cut,-2.2,1.35,0);for(let i=0;i<4;i++){C(dio,.08,.26,'#22272b',(i%2)*.35-.17,.2+(i>1?.35:0),.1,'x');C(dio,.083,.04,'#d5dbe0',(i%2)*.35-.1,.2+(i>1?.35:0),.1,'x');}
  C(cut,.2,.62,'#24588a',-1.45,1.45,0);const mos=B(cut,.34,.42,.12,'#1d2226',-.9,1.5,.1);const led=lamp(cut,.09,'#ff9b2f',-.9,1.85,.15);
  const tr=G(cut,-.1,1.2,0);B(tr,.7,.62,.5,'#5a6268',0,.42,0,{m:.3});C(tr,.27,.42,'#c1742f',0,.42,.06);C(tr,.3,.12,'#e7c23a',0,.42,.06);
  C(cut,.15,.45,'#2b6b45',.72,1.4,0);
  B(cut,3.6,.06,1.1,'#256b48',-.75,1.12,-.05);
  pipe(cut,[[1.2,1.6,-.1],[1.6,1.6,.2],[1.7,1.05,.3],[2.2,1.05,.3]],.045,'#e8e8e4');
  const hp=G(p,2.6,1.02,.3);hp.rotation.x=-.0;B(hp,.95,.07,1.75,'#1d2429',0,.03,0);const sc=B(hp,.85,.02,1.6,'#2e7fb8',0,.075,0,{e:'#2e7fb8',ei:.35});const bat=B(hp,.5,.02,.1,'#6fe08f',0,.095,.5,{e:'#4cc47e',ei:.7});
  const f1=flow(x,cut,[[-2.7,2.3,0],[-2.2,2.05,.1],[-1.45,1.9,.1],[-.9,2.1,.1],[-.3,2,.2]],9,'#ff7a3d',.055),f2=flow(x,cut,[[.1,1.7,.2],[.72,1.85,.1],[1.2,1.6,.1],[1.6,1.6,.2]],7,'#ffe26a',.05);
  let sz=.35,b=0;
  x.lab(cut,-2.2,2.45,.1,'Dioda: AC → DC');x.lab(cut,-.9,2.35,.2,'Transistor pemotong');x.lab(cut,-.1,.95,.8,'Trafo');x.lab(cut,1.3,2.1,0,'5 V DC');x.lab(cut,-3.1,3,-1,'220 V AC');x.lab(cut,-.75,2.95,.3,'Isi charger, diperbesar');x.lab(p,-3.1,3,-.8,'Kepala charger',[0]);x.lab(p,2.6,1.6,.3,'HP sedang diisi',[0]);
  return(dt,t)=>{if(S.auto)S.f=2;const tg=[1.55,.8,.38][S.f];sz=lerp(sz,tg,1-Math.exp(-5*dt));tr.scale.setScalar(sz);tr.position.y=1.12;const r=[1.2,4,14][S.f];led.on(Math.sin(t*r*6.28)>0?1:.05);f1.v=1.3;f2.v=1.3;b=(b+dt*.25)%1;bat.scale.x=.15+b;bat.position.x=-.25*(1-b);};},
 fab(p,x){B(p,4.4,3.7,.2,'#c3c9cc',0,2.1,-1.6);B(p,4.1,3.4,.05,'#a9b2b6',0,2.1,-1.47);for(const y of[3.05,1.65])B(p,3.8,.1,.08,'#e2e6e8',0,y,-1.4,{m:.5});
  B(p,.7,1,.5,'#d4d8da',-1.4,3,-1.15);sign(p,'MCB',.5,.16,'#d4d8da','#26323c',-1.4,3.3,-.89);B(p,.12,.3,.12,'#26323c',-1.4,3,-.88);
  B(p,.95,1.15,.6,'#59656f',-.3,3,-1.1,{m:.3});sign(p,'SMPS 24 V',.8,.2,'#26323c','#f3b52f',-.3,3.3,-.79);const l=lamp(p,.05,'#4cc47e',-.3,3.05,-.78);l.on(1);
  B(p,1.7,1.05,.6,'#33485a',.2,1.6,-1.1);sign(p,'PLC',.6,.24,'#33485a','#fff',-.2,1.8,-.79);const L=[];for(let i=0;i<8;i++)L.push(lamp(p,.045,'#4cc47e',.05+i*.12,1.4,-.78));
  B(p,.42,.7,.45,'#d99a3a',1.55,1.6,-1.15);
  pipe(p,[[-1.4,2.5,-1.15],[-1.4,2.3,-1.1],[-.55,2.3,-1.1],[-.55,2.45,-1.1]],.04,'#22272b');const pl=[[-.1,2.4,-1],[-.1,2.25,-.9],[.9,2.25,-.9],[.9,2.12,-1]];pipe(p,pl,.035,'#2b5fc0');const f=flow(x,p,pl,6,'#ffe26a',.055);
  konveyor(p,-1.5,4.4,.85,1,.8);C(p,.12,.5,'#3a6fb0',3.3,1.3,.35,'z');pipe(p,[[1.55,1.25,-1],[1.55,.95,-.6],[3.3,.95,-.3],[3.3,1.3,.1]],.03,'#22272b');orang(p,-3.1,0,.6,.7,{helm:'#f0c22e'});
  x.lab(p,-.3,3.85,-1,'SMPS 24 VDC',[2]);x.lab(p,.2,.95,-.5,'PLC',[2]);x.lab(p,3.3,1.8,.3,'Sensor',[2]);
  return(dt,t)=>{f.v=.9;L.forEach((q,i)=>q.on(Math.sin(t*2+i*1.7)>.2?1:.1));};}
});

E({id:'redup',zona:'rumah',nama:'Lampu meredup',judul:'Lampu rumah meredup sekejap saat pompa air menyala',
 tanya:'Saat pompa air mulai menyala, lampu rumah meredup sebentar lalu normal lagi. Apa penyebabnya?',
 opsi:['Motor pompa menarik arus beberapa kali lipat pada saat mulai berputar','Pompa sengaja meminjam listrik dari lampu supaya bisa berputar','MCB rumah mengurangi listrik ke lampu setiap kali pompa menyala'],
 bahas:'Saat masih diam, motor bisa menarik arus sekitar 5–7 kali arus normalnya. Tegangan di kabel rumah turun sesaat, jadi lampu ikut redup.',
 kok:'Nyalakan pompa dan perhatikan grafiknya. Arus melonjak tinggi, lalu turun begitu motor mencapai putaran normal. Lampu paling redup tepat di puncak lonjakan.',
 init:()=>({on:false,tp:0}),
 ctrl:[{k:'tog',key:'on',label:'Pompa air',a:'Nyala',b:'Mati'}],
 baca:s=>s.on?(s.tp<1.2?'Arus start! Lampu meredup.':'Putaran sudah normal, arus kembali kecil.'):'Pompa mati. Tekan Nyala dan lihat lampunya.',
 pabrik:'Bayangkan motor pabrik yang ratusan kali lebih kuat dari pompa rumah. Kalau langsung dinyalakan, satu gedung bisa ikut terganggu. Maka motor besar distart bertahap: Star dulu, baru Delta. Arus start dari jaringan turun menjadi sekitar sepertiganya.',
 pasang:[['Pompa air rumah','Motor 3 fasa blower atau pompa besar'],['Lampu yang meredup','Tegangan satu pabrik ikut turun'],['Tidak ada pelunak','Panel Star–Delta']],
 sim:[['Panel Star–Delta','Simulasi_3D_Panel_Star-Delta'],['Listrik di Rumahku','simulasi-3d-listrik-rumahku']],
 kaitan:'Sistem Kontrol Elektromekanik',kelas:'X, XI, XII',
 amati:'Saat pompa atau kulkas mulai menyala, perhatikan lampu di dekatnya. Apakah meredup sekejap?',catat:'Arus start motor bisa mencapai ... kali arus normal. Panel Star–Delta gunanya ...',
 camH:[0,1.9,-.4,9,.15,.16],camF:[0,1.9,-.4,8.8,-.2,.16],
 home(p,x){const S=x.S;C(p,.02,1.1,'#2b2b2b',-1.6,4.2,-.6);C(p,[.12,.5],.38,'#2f5e57',-1.6,3.55,-.6);const bl=Sp(p,.2,'#ffdf9a',-1.6,3.3,-.6,{e:'#ffcf70',ei:1});const pt=new THREE.PointLight(0xffcf88,1,9,1.6);pt.position.set(-1.6,3,-.3);p.add(pt);
  B(p,2.2,.14,1.1,'#8a5a36',-1.7,.95,-.6);for(const a of[-2.6,-.8])B(p,.12,.9,.9,'#6f4729',a,.45,-.6);orang(p,-1.7,-.1,-1.5,.15,{baju:'#b0563a',garis:null});B(p,.7,.05,.5,'#e9e4d6',-1.6,1.05,-.4);B(p,.12,.03,.5,'#c33b2e',-1.3,1.09,-.4);
  const m=motor(p,1.6,0,.6,.85,'#2f7f6b');C(p,.35,.3,'#2f7f6b',2.35,.43,.6,'x');pipe(p,[[2.35,.6,.6],[2.35,3.2,.6],[2.35,3.6,.2]],.07,'#6f8794');const fl=flow(x,p,[[2.35,.6,.75],[2.35,3.2,.75]],7,'#63b9e8',.07);
  let I=0,rpm=0;const H=[];board(x,p,2.5,1.5,1.0,2.5,-3.1,(g,w,h)=>{txt(g,'ARUS POMPA',24,34,34,'#c9d6df');g.strokeStyle='#33485a';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(20,h-i*85);g.lineTo(w-20,h-i*85);g.stroke();}
    H.push(I);if(H.length>90)H.shift();g.strokeStyle='#f3b52f';g.lineWidth=7;g.beginPath();H.forEach((q,i)=>{const X=20+i*(w-40)/89,Y=h-24-q*46;i?g.lineTo(X,Y):g.moveTo(X,Y);});g.stroke();txt(g,I<.05?'0':TK.nf(I,1)+'× normal',w-24,34,40,I>2?'#ff8a5c':'#7fe0a4','right',700);});
  x.lab(p,-1.6,4.35,-.6,s=>I>1.8?'Lampu meredup':'Lampu normal',[0,1]);x.lab(p,1.5,1.5,.6,'Pompa air',[0,1]);
  return(dt,t)=>{if(S.auto){const q=t%6;S.on=q>1.4&&q<5.2;}if(S.on)S.tp+=dt;else S.tp=0;I=S.on?1+5*Math.exp(-Math.max(0,S.tp-.12)/.42):near(I,0,20,dt);rpm=near(rpm,S.on?1:0,S.on?1.1:.8,dt);m.spin(rpm*22*dt);fl.v=rpm>.6?2.2:0;
   const k=S.on?clamp(1-(I-1)*.13,.3,1):1;bl.material.emissiveIntensity=k*k;pt.intensity=k*k*1.05;};},
 fab(p,x){const m=motor(p,-1.7,0,.9,1.75,'#2f6fa3');B(p,2.3,3.3,.7,'#c3c9cc',2.7,1.75,-2.5);sign(p,'STAR – DELTA',1.7,.3,'#26323c','#f3b52f',2.7,3.05,-2.13);const l1=lamp(p,.12,'#f3b52f',2.3,2.5,-2.12),l2=lamp(p,.12,'#4cc47e',3.1,2.5,-2.12);sign(p,'Y',.25,.25,'#c3c9cc','#26323c',2.3,2.2,-2.13);sign(p,'Δ',.25,.25,'#c3c9cc','#26323c',3.1,2.2,-2.13);
  orang(p,3.6,0,-.7,-.7,{helm:'#f0c22e'});let q=0;const dol=s=>1+5*Math.exp(-s/1.1),sd=s=>s<2.4?(1+5*Math.exp(-s/1.6))/3:1+1.1*Math.exp(-(s-2.4)/.3);
  board(x,p,3.6,2.2,-1.5,3.2,-3.1,(g,w,h)=>{txt(g,'ARUS START MOTOR BESAR',22,34,34,'#c9d6df');const pl=(f,c)=>{g.strokeStyle=c;g.lineWidth=7;g.beginPath();for(let s=0;s<=Math.min(q,5);s+=.05){const X=22+s*(w-44)/5,Y=h-24-f(s)*48;s?g.lineTo(X,Y):g.moveTo(X,Y);}g.stroke();};pl(dol,'#ff7a5c');pl(sd,'#7fe0a4');txt(g,'langsung (DOL)',w-22,82,32,'#ff9a80','right');txt(g,'Star–Delta',w-22,122,32,'#7fe0a4','right');});
  x.lab(p,-1.7,2.4,.9,'Motor 3 fasa',[2]);x.lab(p,2.7,3.75,-2.2,()=>q<2.4?'Hubungan Star':'Hubungan Delta',[2]);
  return dt=>{q+=dt;if(q>7)q=0;l1.on(q<2.4);l2.on(q>=2.4);m.spin(dt*Math.min(14,q*5));};}
});

E({id:'kipas',zona:'rumah',nama:'Kipas berdengung',judul:'Kipas berdengung tapi tidak mau berputar',
 tanya:'Kipas angin sudah dicolok, bunyinya "nguuung", tetapi balingnya diam. Bagian apa yang paling patut dicurigai?',
 opsi:['Kapasitor lemah, jadi motor tidak tahu harus berputar ke arah mana','Stopkontak kehabisan listrik karena terlalu lama dipakai','Baling-baling plastiknya sudah tidak bisa memotong angin'],
 bahas:'Listrik rumah satu fasa hanya membuat medan magnet yang berdenyut maju-mundur. Kapasitor menggeser waktu arus di kumparan kedua, sehingga medannya benar-benar berputar.',
 kok:'Lihat panah kuning, itu arah medan magnetnya. Dengan kapasitor baik, panah berputar dan baling ikut. Dengan kapasitor rusak, panah hanya bolak-balik. Motor menarik arus, panas, dan berdengung.',
 awas:'Dengung lebih dari beberapa detik? Cabut stekernya. Kumparan bisa terbakar, dan baling bisa tiba-tiba berputar.',
 init:()=>({cap:true,on:true}),
 ctrl:[{k:'tog',key:'cap',label:'Kapasitor',a:'Baik',b:'Rusak'},{k:'tog',key:'on',label:'Steker',a:'Dicolok',b:'Dicabut'}],
 baca:s=>!s.on?'Steker dicabut. Aman untuk diperiksa.':s.cap?'Medan berputar, baling ikut berputar.':'Medan hanya berdenyut: berdengung dan makin panas.',
 pabrik:'Motor 3 fasa tidak perlu kapasitor, karena tiga fasanya sudah membuat medan berputar. Tetapi kalau satu fasa putus, gejalanya mirip kipas tadi: berdengung, arus naik, lalu kepanasan. Overload di panel memutusnya sebelum terbakar.',
 pasang:[['Kapasitor kipas','Tiga fasa R–S–T'],['Kapasitor rusak','Satu fasa putus'],['Kamu mencabut steker','Overload relay memutus kontaktor']],
 sim:[['Panel DOL','Simulasi_3D_Panel_DOL'],['Servis Tycoon (servis kipas, setrika, mesin cuci)','']],
 kaitan:'Mesin-mesin Listrik · Sistem Kontrol Elektromekanik',kelas:'X, XI, XII',
 amati:'Adakah kipas atau pompa di rumah yang sulit mulai berputar? Catat gejalanya, jangan dibongkar sendiri.',catat:'Kapasitor pada kipas gunanya ... Kalau motor 3 fasa kehilangan satu fasa, yang terjadi ...',
 camH:[0,1.9,0,8.4,-.25,.14],camC:[.4,2,0,8,-.1,.12],camF:[0,1.9,-.3,8.6,.2,.16],
 home(p,x,cut){const S=x.S;const k=G(p,-1.4,0,0);C(k,[.55,.7],.14,'#e4e8ea',0,.07,0);C(k,.07,1.6,'#e4e8ea',0,.9,0);C(k,.33,.6,'#3f7f9c',0,2.1,-.35,'z');T(k,1.05,.035,'#d5dbe0',0,2.1,.1,{m:.4});T(k,.7,.02,'#d5dbe0',0,2.1,.24,{m:.4});T(k,.35,.02,'#d5dbe0',0,2.1,.28,{m:.4});for(let i=0;i<12;i++){const b=B(k,.02,1.04,.02,'#d5dbe0',0,0,0,{m:.4});b.position.set(Math.sin(i*.5236)*.52,2.1+Math.cos(i*.5236)*.52,.2);b.rotation.z=-i*.5236;}
  const bl=G(k,0,2.1,.08);C(bl,.16,.16,'#2b5f78',0,0,0,'z');for(let i=0;i<3;i++){const a=G(bl,0,0,0);a.rotation.z=i*2.094;const w=B(a,.42,.75,.03,'#5fb0cf',0,.52,0,{op:.75});w.rotation.y=.4;}
  // cincin kumparan
  const c=G(cut,1.7,2,0);T(c,1,.14,'#59656f',0,0,0);for(let i=0;i<4;i++){const q=G(c,0,0,0);q.rotation.z=i*1.5708;const e=B(q,.5,.36,.36,i%2?'#3f86c2':'#c1742f',0,.86,0,{e:i%2?'#3f9be8':'#ff8a1f',ei:0});q.userData.e=e;}const co=c.children.slice(1).map(q=>q.userData.e);
  const ar=G(c,0,0,.05);B(ar,.12,.9,.1,'#ffd23f',0,0,0,{e:'#ffb400',ei:.6});C(ar,[0,.2],.32,'#ffd23f',0,.56,0,null,{e:'#ffb400',ei:.6});
  C(cut,.2,.55,'#d8dde1',3.4,1.1,0);const cp=C(cut,.21,.2,'#4cc47e',3.4,1.1,0);pipe(cut,[[3.4,1.4,0],[3.4,2,0],[2.85,2,0]],.03,'#2b2b2b');
  x.lab(cut,1.7,3.35,0,'Medan magnet di dalam motor');x.lab(cut,3.4,.6,0,s=>s.cap?'Kapasitor baik':'Kapasitor rusak');x.lab(p,-1.4,3.45,0,s=>s.on&&!s.cap?'nguuung…':'',[0,1],'hot');
  let v=0,a=0;return(dt,t)=>{if(S.auto){S.on=true;S.cap=false;}const ph=t*4;v=near(v,S.on&&S.cap?13:0,5,dt);bl.rotation.z-=v*dt;k.position.x=-1.4+(S.on&&!S.cap?Math.sin(t*70)*.012:0);
   ar.visible=S.on;if(S.cap){ar.rotation.z=-ph;ar.scale.y=1;}else{const s=Math.sin(ph);ar.rotation.z=s<0?Math.PI:0;ar.scale.y=Math.max(.06,Math.abs(s));}
   co.forEach((e,i)=>e.material.emissiveIntensity=!S.on?0:i%2?(S.cap?Math.abs(Math.sin(ph))*.8:0):Math.abs(Math.cos(ph))*.8);cp.material.color.set(S.cap?0x2f8f55:0xa82a1e);};},
 fab(p,x){const m=motor(p,-1.5,0,.5,1.7);const lp=['R','S','T'].map((n,i)=>{const l=lamp(p,.17,['#e0563f','#f3c23a','#5d8fe0'][i],1.5+i*.65,3.3,-2.2);sign(p,n,.24,.28,'#c3c9cc','#26323c',1.5+i*.65,2.92,-2.22);return l;});B(p,2.6,3.6,.6,'#c3c9cc',2.15,1.9,-2.55);
  B(p,.9,.65,.4,'#33414c',2.15,1.9,-2.1);sign(p,'OVERLOAD',.8,.2,'#33414c','#fff',2.15,2.07,-1.89);const tr=lamp(p,.09,'#e0442f',2.15,1.75,-1.88);pipe(p,[[2.15,.3,-2.1],[2.15,.1,-1],[-.6,.1,-.6],[-1.5,1.8,.2]],.06,'#22272b');orang(p,3.7,0,-.2,-.7,{helm:'#f0c22e'});
  let q=0,v=0;x.lab(p,-1.5,2.75,.5,()=>q<3?'Berputar normal':q<5.4?'Fasa T putus: berdengung':'Aman, sudah berhenti',[2]);x.lab(p,2.15,1.3,-1.8,()=>q>5.4?'Overload trip':'',[2],'hot');
  return(dt,t)=>{q=(q+dt)%8.5;lp.forEach((l,i)=>l.on(q<3||(i<2&&q<5.4)?1:.05));tr.on(q>5.4);v=near(v,q<3?13:0,q<3?12:6,dt);m.spin(v*dt);m.g.position.y=q>3&&q<5.4?Math.abs(Math.sin(t*60))*.02:0;};}
});

E({id:'inverter',zona:'rumah',nama:'AC inverter',judul:'AC inverter lebih hemat karena bisa "jalan santai"',
 tanya:'AC biasa dan AC inverter sama-sama mendinginkan kamar. Apa beda utamanya?',
 opsi:['AC inverter mengatur kecepatan kompresor, AC biasa hanya hidup dan mati','AC inverter memakai listrik DC dari baterai, AC biasa memakai listrik PLN','AC inverter mendinginkan tanpa kompresor, AC biasa memakai kompresor'],
 bahas:'Inverter mengubah frekuensi listrik ke motor kompresor. Saat kamar hampir dingin, kompresor cukup berputar pelan dan tidak perlu mati-hidup terus.',
 kok:'Bandingkan kedua grafiknya. AC biasa: suhu naik-turun dan daya melompat-lompat. AC inverter: tancap gas di awal, lalu bertahan pelan di suhu yang diminta.',
 init:()=>({inv:true,T:31,P:0,on:true,H:[]}),
 ctrl:[{k:'seg',key:'inv',label:'Jenis AC',opts:[[false,'AC biasa'],[true,'AC inverter']]},{k:'btn',label:'Ulang dari kamar panas',act:s=>{s.T=31;s.H=[];s.on=true;}}],
 baca:s=>`Suhu kamar ${TK.nf(s.T,1)} °C · kompresor ${Math.round(s.P*100)}%`,
 pabrik:'Di pabrik alatnya bernama VSD atau inverter. Motor 4 kutub pada 50 Hz berputar sekitar 1.500 rpm (putaran sinkron); pada 30 Hz tinggal 900 rpm. Untuk kipas dan pompa, menurunkan putaran sedikit saja sudah sangat menghemat daya.',
 pasang:[['AC inverter','VSD / inverter motor 3 fasa'],['Remote suhu 24 °C','Potensio atau perintah dari PLC'],['Kompresor pelan','Konveyor, blower, dan pompa pelan']],
 sim:[['Panel DOL (motor tanpa pengatur kecepatan)','Simulasi_3D_Panel_DOL'],['Simulasi VSD: mengatur putaran motor','']],
 kaitan:'Sistem Kontrol Elektronik (variable speed drive)',kelas:'XI, XII',
 amati:'Cari label AC di rumah, sekolah, atau minimarket. Adakah tulisan "inverter"? Berapa watt dayanya?',catat:'VSD mengatur putaran motor dengan cara mengubah ... Contohnya, 30 Hz pada motor 4 kutub menjadi ... rpm.',
 camH:[0,2.1,-.6,9,.2,.12],camC:[0,2.2,-.8,8.4,.05,.1],camF:[0,1.9,-.5,8.6,-.2,.16],
 home(p,x){const S=x.S;B(p,2.6,.75,.55,'#e6eaec',-2.3,4,-2.9);B(p,2.3,.1,.1,'#59656f',-2.3,3.72,-2.62);lamp(p,.05,'#4cc47e',-1.3,3.95,-2.6).on(1);const cold=flow(x,p,[[-3,3.6,-2.4],[-3,2.2,-1],[-2.8,1.3,.2]],7,'#a9ddf5',.06),c2=flow(x,p,[[-1.7,3.6,-2.4],[-1.7,2.2,-1],[-1.5,1.3,.2]],7,'#a9ddf5',.06);
  B(p,2.7,.5,1.8,'#7a5138',-2.3,.35,-.9);B(p,2.5,.25,1.7,'#d8cfbd',-2.3,.72,-.9);B(p,.8,.2,.5,'#8fb0c4',-2.3,.92,-1.4);orang(p,-.3,0,-.3,.5,{baju:'#7a4c86',garis:null,hijab:'#c9b458'});
  const o=G(p,2.6,0,-.3);B(o,2,1.6,.9,'#d5dadd',0,.85,0);T(o,.55,.05,'#7d8890',-.35,.9,.47);C(o,.52,.02,'#2b3238',-.35,.9,.45,'z');const f=G(o,-.35,.9,.49);for(let i=0;i<3;i++){const a=G(f,0,0,0);a.rotation.z=i*2.094;B(a,.22,.45,.03,'#8b969f',0,.27,0);}C(o,.25,.8,'#22272b',.65,.7,.35);
  board(x,p,4.4,2.3,1.5,3.2,-3.1,(g,w,h)=>{txt(g,'SUHU KAMAR',22,30,30,'#8fd0f5');txt(g,TK.nf(S.T,1)+' °C',330,30,34,'#fff','right',700);txt(g,'DAYA',w-200,30,30,'#f3b52f');txt(g,Math.round(S.P*100)+'%',w-22,30,34,'#fff','right',700);
    const Y=T=>60+(32-T)*(h-90)/11;g.strokeStyle='#3f5a6c';g.setLineDash([10,8]);g.lineWidth=3;g.beginPath();g.moveTo(20,Y(24));g.lineTo(w-20,Y(24));g.stroke();g.setLineDash([]);txt(g,'target 24',24,Y(24)+18,24,'#7f98a8');
    const ln=(k,c,fy)=>{g.strokeStyle=c;g.lineWidth=6;g.beginPath();S.H.forEach((q,i)=>{const X=20+i*(w-40)/160;i?g.lineTo(X,fy(q[k])):g.moveTo(X,fy(q[k]));});g.stroke();};ln(1,'#f3b52f',q=>h-12-q*90);ln(0,'#8fd0f5',Y);});
  x.lab(p,2.6,2,-.3,s=>s.P<.02?'Kompresor berhenti':s.P>.8?'Kompresor kencang':'Kompresor santai',[0,1]);let a=0,z=0;
  return(dt,t)=>{if(S.auto){z+=dt;if(z>9){z=0;S.inv=!S.inv;S.T=30;S.H=[];S.on=true;}}else z=0;if(S.inv)S.P=lerp(S.P,clamp(.28+(S.T-24)*.35,.15,1),1-Math.exp(-3*dt));else{if(S.T<23)S.on=false;if(S.T>25.4)S.on=true;S.P=near(S.P,S.on?1:0,6,dt);}
   S.T+=((33-S.T)*.17-S.P*5.5)*dt*.85;a+=dt;if(a>.1){a=0;S.H.push([S.T,S.P]);if(S.H.length>160)S.H.shift();}f.rotation.z-=S.P*16*dt;cold.v=c2.v=S.P>.03?.5+S.P*1.6:0;};},
 fab(p,x){B(p,1.5,2.3,.7,'#33485a',-2.7,2.2,-2.4);let hz=50;board(x,p,1.1,.6,-2.7,2.8,-2,(g,w,h)=>{txt(g,hz.toFixed(0)+' Hz',w/2,h*.52,190,'#ff8a5c','center',700);},.15);sign(p,'VSD',.8,.3,'#33485a','#fff',-2.7,1.65,-2.03);C(p,.14,.12,'#d5dbe0',-2.7,2.15,-2,'z');
  const m=motor(p,-.7,0,.2,1.2);pipe(p,[[-2.7,1.05,-2.3],[-2.7,.12,-1.6],[-.7,.12,-.6],[-.7,1.2,.1]],.05,'#22272b');const k=konveyor(p,.4,4.6,1,.2,1);const bx=[];for(let i=0;i<3;i++)bx.push(B(p,.55,.5,.55,'#b98a54',0,1.27,.2));let q=0,d=0;
  x.lab(p,-.7,1.9,.2,()=>`± ${Math.round(hz*30/10)*10} rpm`,[2]);x.lab(p,-2.7,3.75,-2.3,'VSD mengatur frekuensi',[2]);orang(p,-4,0,.3,.7,{helm:'#f0c22e'});
  return dt=>{q=(q+dt)%10;hz=lerp(hz,q<5?50:30,1-Math.exp(-1.6*dt));const v=hz/50;m.spin(v*13*dt);d+=v*1.7*dt;k.set(d);bx.forEach((b,i)=>b.position.x=.6+(d+i*1.27)%3.8);};}
});
})();
