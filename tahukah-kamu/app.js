/* Tahukah Kamu? TOI — alur layar: tebak → kok bisa → di pabrik, mode tayang, kuis, panduan guru */
{
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const EP=TK.eps,SITUS='https://lht-sky.github.io/guruvokasi/',ZN={rumah:'Di rumah',jalan:'Di jalan',umum:'Di tempat umum'},KEY='tkToi_v1';
let sv={beres:[]};try{sv=Object.assign(sv,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const simpan=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv));}catch(e){}};
const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
let i=0,beat=0,S=null,jeda=false,jawab={},urut={},tay=null,wdg=[];
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;

function tombol(t,c,f){const b=el('button',c,t);b.type='button';b.onclick=f;return b;}
function buka(n,b,noHash){i=(n+EP.length)%EP.length;S=TK.load(EP[i]);beat=b||0;TK.beat(beat,true);if(!noHash&&!tay)try{history.replaceState(null,'','#'+EP[i].id);}catch(e){}gambar();menu();}
function tahap(b){beat=b;if(b===1&&EP[i].init)Object.assign(S,EP[i].init());TK.beat(b,tenang);if(b===2&&!tay&&!sv.beres.includes(EP[i].id)){sv.beres.push(EP[i].id);simpan();}gambar();menu();}

function gambar(){const e=EP[i],p=$('#pane');p.textContent='';wdg=[];const sdh=jawab[e.id]!=null||sv.beres.includes(e.id);
  document.querySelectorAll('#steps button').forEach(b=>{const n=+b.dataset.b;n===beat?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');b.disabled=n>0&&!sdh;});
  p.append(el('p','zn',ZN[e.zona]),el('h2','',e.judul));[tebak,kok,pabrik][beat](e,p);}
function tebak(e,p){p.append(el('p','q',e.tanya));const o=el('div','opts');p.append(o);const u=urut[e.id]=urut[e.id]||acak([0,1,2]),j=jawab[e.id];
  u.forEach((k,n)=>{const b=tombol('', 'opt',()=>{jawab[e.id]=k;gambar();const t=$('#pane .btn.p');t&&t.focus({preventScroll:true});t&&t.scrollIntoView({block:'nearest'});});b.append(el('b','','ABC'[n]),el('span','',e.opsi[k]));if(j!=null){b.disabled=true;if(k===0)b.classList.add('ok');else if(k===j)b.classList.add('no');}o.append(b);});
  if(j!=null){const f=el('div','fb '+(j===0?'ok':'no'));f.setAttribute('role','status');f.append(el('b','',j===0?'Betul!':'Belum tepat. Jawabannya yang hijau.'),e.bahas);p.append(f);const r=el('div','row');r.append(tombol('Lihat cara kerjanya','btn p',()=>tahap(1)));p.append(r);}}
function kok(e,p){p.append(el('p','',e.kok));e.ctrl.forEach(c=>p.append(kendali(c)));const b=el('div','baca');p.append(b);wdg.push(()=>{const t=e.baca(S);if(b.textContent!==t)b.textContent=t;});
  if(e.awas){const a=el('div','awas');a.append(el('b','','Awas bahaya. '),e.awas);p.append(a);}
  const r=el('div','row');r.append(tombol('Lihat kembarannya di pabrik','btn p',()=>tahap(2)));p.append(r);wdg.forEach(f=>f());}
function kendali(c){const w=el('div','ctl');if(c.label&&c.k!=='btn')w.append(el('span','',c.label));
  if(c.k==='btn'){w.append(tombol(c.label,'btn',()=>c.act(S)));return w;}
  if(c.k==='seg'||c.k==='tog'){const s=el('div','seg'),L=c.k==='tog'?[[true,c.a],[false,c.b]]:c.opts;s.setAttribute('role','group');s.setAttribute('aria-label',c.label);const bs=L.map(([v,t])=>{const b=tombol(t,'',()=>{S[c.key]=v;if(c.key==='inv'){S.T=31;S.H=[];S.on=true;}up();});s.append(b);return[b,v];});const up=()=>bs.forEach(([b,v])=>b.setAttribute('aria-pressed',S[c.key]===v));up();w.append(s);return w;}
  if(c.k==='rng'){const s=el('div','rg'),r=el('input');Object.assign(r,{type:'range',min:c.min,max:c.max,step:c.step,value:S[c.key]});r.setAttribute('aria-label',c.label);const o=el('output'),up=()=>o.textContent=String(+(+r.value).toFixed(1)).replace('.',',')+c.unit;r.oninput=()=>{S[c.key]=+r.value;if('salah' in S)S.salah=0;up();};up();s.append(r,o);w.append(s);return w;}
  if(c.k==='pad'){const s=el('div','jog');[['◀ Kiri',-1,0],['Kanan ▶',1,0],['▲ Belakang',0,-1],['▼ Depan',0,1]].forEach(([t,x,y])=>{const b=el('button','',t);b.type='button';const stop=()=>{S.dx=0;S.dy=0;};b.onpointerdown=ev=>{ev.preventDefault();try{b.setPointerCapture(ev.pointerId);}catch(_){}S.dx=x;S.dy=y;};b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;b.oncontextmenu=ev=>ev.preventDefault();b.onclick=ev=>{if(ev.detail===0){S.dx=x;S.dy=y;setTimeout(stop,150);}};s.append(b);});w.append(s);}
  return w;}
function pabrik(e,p){p.append(el('p','',e.pabrik));const t=el('table','pair'),h=el('tr');h.append(el('th','','Di sekitarmu'),el('th','','Di pabrik'));t.append(h);e.pasang.forEach(q=>{const r=el('tr');r.append(el('td','',q[0]),el('td','',q[1]));t.append(r);});p.append(t);
  p.append(el('h3','','Lanjut ke simulasinya'));const s=el('div','sim');e.sim.forEach(([n,f])=>{if(f){const a=el('a','',n);a.href=SITUS+f+'/';a.target='_blank';a.rel='noopener';a.append(el('span','','Buka'));s.append(a);}else{const d=el('div','',n);d.append(el('small','','Segera hadir'));s.append(d);}});p.append(s);
  p.append(el('h3','','Amati di sekitarmu'),el('p','',e.amati),el('h3','','Lengkapi di buku catatanmu'));const n=el('div','note');n.append(el('p','','Tahukah Kamu: '+e.nama+' · Tanggal: ...'));e.catat.split(/(?<=\.\.\. )(?=[A-Z][a-z])|(?<=[a-z]\. )(?=[A-Z])/).forEach(q=>n.append(el('p','',q.trim())));p.append(n);
  const r=el('div','row');r.append(tombol(i<EP.length-1?'Berikutnya: '+EP[i+1].nama:'Kembali ke awal: '+EP[0].nama,'btn p',()=>{buka(i+1,0);atas();}));p.append(r);p.append(el('p','kt','Materi: '+e.kaitan+' · Kelas '+e.kelas));}
const atas=()=>$('#viewer').scrollIntoView({block:'start',behavior:tenang?'auto':'smooth'});
$('#steps').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)tahap(+b.dataset.b);};

function menu(){const z=$('#zona');z.textContent='';for(const k in ZN){const s=el('section','z-'+k);s.append(el('h3','',ZN[k]));EP.forEach((e,n)=>{if(e.zona!==k)return;const b=tombol(e.nama,'',()=>{buka(n,0);atas();});if(n===i)b.setAttribute('aria-current','true');if(sv.beres.includes(e.id))b.append(el('span','','selesai'));s.append(b);});z.append(s);}
  $('#prog').textContent=sv.beres.filter(x=>EP.some(e=>e.id===x)).length+' dari '+EP.length+' selesai';}

/* ---------- mode tayang untuk layar kelas ---------- */
const dur=t=>Math.max(7,t.split(/\s+/).length*.42+2);
function adegan(){const e=EP[tay.n],L=[[0,'Tahukah kamu?',e.tanya,0],[0,'Coba tebak dulu, lalu diskusikan dengan temanmu',e.opsi.length?urutT(e):'',3],[1,'Jawabannya',e.opsi[0]+'. '+e.bahas,0],[2,'Di pabrik',e.pabrik,0]];return L[tay.s];}
function urutT(e){const u=urut[e.id]=urut[e.id]||acak([0,1,2]);return u.map((k,n)=>'ABC'[n]+'. '+e.opsi[k]).join('\n');}
function putar(){if(i!==tay.n){buka(tay.n,0,true);}const q=adegan();if(beat!==q[0]){beat=q[0];if(beat===1&&EP[i].init)Object.assign(S,EP[i].init());TK.beat(beat,tenang);}S.auto=true;$('#ck').textContent=q[1]+(tay.s===0?'':' · '+EP[i].nama);$('#cx').textContent=q[2];$('#cx').style.whiteSpace=tay.s===1?'pre-line':'';tay.t=0;tay.d=dur(q[2])+q[3];TK.angkat=Math.min(.6,$('#capt').offsetHeight/$('#viewer').clientHeight);}
function maju(a){tay.s+=a;if(tay.s>3){tay.s=0;tay.n=(tay.n+1)%EP.length;}if(tay.s<0){tay.s=0;tay.n=(tay.n-1+EP.length)%EP.length;}putar();}
function mulai(){tay={n:i,s:0,t:0,d:9};document.body.classList.add('tayang');$('#bKeluar').hidden=false;if(jeda)setJeda(false);buka(i,0,true);putar();$('#bNext').focus();}
function keluar(){tay=null;TK.angkat=0;document.body.classList.remove('tayang');$('#bKeluar').hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});buka(i,0);}
$('#bTayang').onclick=mulai;$('#bKeluar').onclick=keluar;$('#bNext').onclick=()=>maju(1);$('#bPrev').onclick=()=>maju(-1);
function setJeda(v){jeda=v;$('#bJeda').textContent=v?'Lanjut':'Jeda';}
$('#bJeda').onclick=()=>setJeda(!jeda);
$('#bFull').onclick=()=>{const v=$('#viewer');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(v.requestFullscreen)v.requestFullscreen().catch(()=>{$('#bFull').hidden=true;});else $('#bFull').hidden=true;};
addEventListener('keydown',e=>{if(!tay||e.target.closest('input'))return;if(e.key==='ArrowRight')maju(1);else if(e.key==='ArrowLeft')maju(-1);else if(e.key==='Escape')keluar();else return;e.preventDefault();});

/* ---------- pad geser & zoom ---------- */
{let h=null;const D={u:[0,14],d:[0,-14],l:[14,0],r:[-14,0]},go=k=>{if(k==='h')TK.home();else if(k==='zi')TK.zoom(.96);else if(k==='zo')TK.zoom(1.04);else TK.pan(...D[k]);};
$('#pad').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.p;go(k);clearInterval(h);if(k!=='h')h=setInterval(()=>go(k),40);});for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>clearInterval(h));
$('#pad').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)for(let q=0;q<4;q++)go(b.dataset.p);});}

/* ---------- kuis sambungkan ---------- */
const KB={charger:['Kepala charger HP','SMPS 24 VDC di panel'],redup:['Lampu meredup saat pompa mulai menyala','Panel Star–Delta untuk start motor besar'],kipas:['Kipas berdengung tapi diam','Motor 3 fasa yang kehilangan satu fasa'],inverter:['AC inverter','VSD pengatur putaran motor'],starter:['Relay starter motor','Kontaktor motor 3 fasa'],bus:['Pintu bus yang mendesis','Silinder pneumatik pendorong'],truk:['Rem parkir truk yang mengunci saat angin habis','Tombol STOP dengan kontak NC'],lampu:['Dua lampu hijau yang saling mengunci','Interlock kontaktor K1 dan K2'],lift:['Lift naik dan turun','Hoist crane dengan motor maju-mundur'],keran:['Keran wastafel otomatis','Sensor fotoelektrik diffuse'],capit:['Mesin capit boneka','Robot gantry X–Y–Z'],paket:['Gudang sortir paket','Konveyor sortir logam dan plastik']};
const MIRIP=[['bus','paket'],['starter','lampu','lift','truk','redup'],['inverter','lift','redup','kipas'],['keran','paket']];
let kz=null;
function kuis(){const k=$('#kuis');k.textContent='';k.append(el('h2','','Kuis: temukan kembarannya'));
  if(!kz){k.append(el('p','','Enam kejadian sehari-hari. Pilih alat pabrik yang cara kerjanya paling mirip.'));if(sv.kuis!=null)k.append(el('p','kt','Nilai terbaikmu: '+sv.kuis+' dari 6'));const r=el('div','row');r.append(tombol('Mulai kuis','btn p',()=>{kz={L:acak(Object.keys(KB)).slice(0,6).map(id=>{const larang=new Set(MIRIP.filter(m=>m.includes(id)).flat().concat(id));return{id,o:acak([id,...acak(Object.keys(KB).filter(x=>!larang.has(x))).slice(0,2)])};}),n:0,b:0,j:null};kuis();}));k.append(r);return;}
  if(kz.n>5){if(sv.kuis==null||kz.b>sv.kuis){sv.kuis=kz.b;simpan();}k.append(el('p','q','Kamu menemukan '+kz.b+' dari 6 kembaran.'),el('p','',kz.b>=5?'Mantap. Matamu sudah seperti mata teknisi otomasi.':'Tonton lagi kejadian yang masih keliru, lalu coba sekali lagi.'));const r=el('div','row');r.append(tombol('Ulangi dengan soal lain','btn p',()=>{kz=null;kuis();}));k.append(r);return;}
  const q=kz.L[kz.n];k.append(el('p','kt','Soal '+(kz.n+1)+' dari 6'),el('p','q',KB[q.id][0]+' paling mirip dengan ...'));const o=el('div','opts');q.o.forEach((x,n)=>{const b=tombol('','opt',()=>{kz.j=x;if(x===q.id)kz.b++;kuis();$('#kuis .btn').focus({preventScroll:true});});b.append(el('b','','ABC'[n]),el('span','',KB[x][1]));if(kz.j){b.disabled=true;if(x===q.id)b.classList.add('ok');else if(x===kz.j)b.classList.add('no');}o.append(b);});k.append(o);
  if(kz.j){const r=el('div','row');r.append(tombol(kz.n<5?'Soal berikutnya':'Lihat hasil','btn p',()=>{kz.n++;kz.j=null;kuis();}));if(kz.j!==q.id)r.append(tombol('Tonton: '+EP.find(e=>e.id===q.id).nama,'btn',()=>{buka(EP.findIndex(e=>e.id===q.id),0);atas();}));k.append(r);}}

/* ---------- panduan guru ---------- */
{const g=$('#gisi');[['Tujuan','Murid mengaitkan peristiwa sehari-hari dengan prinsip otomasi industri, sebelum atau sesudah mengerjakan simulasi terkait.'],['Pembuka pelajaran, 5–7 menit','Pilih satu kejadian. Tampilkan pertanyaannya, minta murid memilih dan memberi alasan, baru buka cara kerjanya.'],['Layar kelas atau IFP','Tekan Putar semua. Tiap kejadian berjalan otomatis: pertanyaan, waktu menebak, jawaban, lalu pabrik. Panah kanan dan kiri di papan tombol berfungsi untuk berpindah.'],['Pertanyaan pemantik','Apa yang terjadi kalau alat ini rusak? Bagian mana yang menjadi sensor, pengendali, dan aktuator? Di mana lagi prinsip ini dipakai?'],['Tindak lanjut','Murid menulis catatan di buku dan membawa satu hasil pengamatan dari rumah atau jalan pada pertemuan berikutnya.']].forEach(([a,b])=>{const p=el('p');p.append(el('b','',a+': '),b);g.append(p);});
const w=el('div','tp'),t=el('table'),h=el('tr');['Kejadian','Elemen atau TP','Kelas'].forEach(x=>h.append(el('th','',x)));t.append(h);EP.forEach(e=>{const r=el('tr');[e.nama,e.kaitan,e.kelas].forEach(x=>r.append(el('td','',x)));t.append(r);});w.append(t);g.append(el('h3','','Peta materi'),w,el('p','kt','Kode TP baru tercantum untuk SKEH dan Sistem Robot Industri. Materi lain memakai nama elemen CP. Angka berat pada lift adalah contoh.'));}

/* ---------- mulai ---------- */
try{TK.init($('#viewer'),$('#c'),$('#labels'));}catch(e){$('#loading').textContent='Peramban ini belum mendukung 3D. Coba buka dengan Chrome terbaru.';throw e;}
const dariHash=()=>EP.findIndex(e=>'#'+e.id===location.hash);
addEventListener('hashchange',()=>{const n=dariHash();if(n>=0&&n!==i)buka(n,0);});
function start(d){const h=dariHash();let n=h>=0?h:EP.findIndex(e=>e.id===(d&&d.id));if(n<0)n=EP.findIndex(e=>e.id==='bus');if(d&&d.jawab)jawab=d.jawab;kuis();buka(n,0,true);$('#loading').remove();
  let last=performance.now(),k=0;const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden||window.TK_STOP)return;const r=$('#viewer').getBoundingClientRect();if(!tay&&(r.bottom<0||r.top>innerHeight))return;tik(jeda?0:dt);k+=dt;if(k>.2){k=0;wdg.forEach(f=>f());}};requestAnimationFrame(loop);}
function tik(dt){if(dt)TK.step(dt);else TK.kamera(.016);TK.draw();if(tay&&dt){tay.t+=dt;$('#cbar').style.width=Math.min(100,tay.t/tay.d*100)+'%';if(tay.t>tay.d)maju(1);}}
window.TK_APP={buka,tahap,EP,get S(){return S;},jawab:id=>{jawab[id]=0;gambar();}};
const hot=window.claude&&window.claude.hot;try{hot&&hot.snapshot&&hot.snapshot(()=>({id:EP[i].id,jawab}));}catch(e){}
const go=()=>{hot&&hot.ready?hot.ready(start):start((hot&&hot.data)||{});};
(document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('700 20px "Barlow Condensed"'),document.fonts.load('600 20px "Barlow Condensed"')]),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(go,go);
}
