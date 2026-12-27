/* Percobaan interaktif tiap unit. LAB.nama(el, selesai) menggambar di el dan
   memanggil selesai() saat semua misi tercapai. */
const LAB={};
{
const S='fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
/* daftar misi yang tercentang sendiri */
function misi(el,daftar,selesai){
  const ok=daftar.map(()=>0),ul=document.createElement('ul');ul.className='misi';
  const gambar=()=>ul.innerHTML=daftar.map((d,i)=>`<li class="${ok[i]?'ok':''}"><b aria-hidden="true">${ok[i]?'✓':''}</b><span>${d}${ok[i]?' <em>Tercapai</em>':''}</span></li>`).join('');
  gambar();el.append(ul);
  return i=>{if(ok[i])return;ok[i]=1;gambar();if(ok.every(Boolean))selesai()};
}
const div=(el,html,cls='')=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;el.append(d);return d};
const seg=(nama,ops,v)=>`<div class="seg" role="group" aria-label="${nama}">${ops.map(([k,t])=>`<button type="button" data-seg="${nama}" data-v="${k}" aria-pressed="${k==v}">${t}</button>`).join('')}</div>`;
const geser=(id,t,min,max,st,v)=>`<label class="gs" for="${id}"><span>${t}: <b id="${id}v"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}"></label>`;
/* mengurutkan langkah dengan mengetuk */
function urut(el,judul,langkah,alasan,selesai){
  const d=div(el,`<h3>${judul}</h3><p class="mut">Ketuk langkah sesuai urutannya, mulai dari yang pertama.</p><ol class="urut"></ol><div class="op"></div><p class="kab" role="status"></p>`);
  let n=0;const ac=langkah.map((_,i)=>i).sort(()=>Math.random()-.5);
  if(ac.every((x,i)=>x==i))ac.reverse();
  d.querySelector('.op').innerHTML=ac.map(i=>`<button type="button" class="kart" data-i="${i}">${langkah[i]}</button>`).join('');
  d.querySelector('.op').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=d.querySelector('.kab');
    if(+b.dataset.i==n){b.remove();d.querySelector('.urut').insertAdjacentHTML('beforeend',`<li>${langkah[n]}</li>`);n++;k.textContent=n==langkah.length?'Urutannya benar semua.':'Benar. Lanjutkan.';k.className='kab ok';if(n==langkah.length)selesai()}
    else{k.textContent=alasan[n];k.className='kab no'}};
}

/* PRA-1 */
LAB.nalar=(el,selesai)=>{
  let a=0,b=0,m='dan';const lihat={};
  const m1=misi(el,['Pakai aturan DAN, lalu coba keempat keadaan','Temukan keadaan: DAN membuat mesin diam, tetapi ATAU membuatnya bekerja','Urutkan langkah menjalankan mesin'],selesai);
  const d=div(el,'');
  const jalan=x=>x=='dan'?a&&b:a||b;
  const gambar=()=>{const on=jalan(m);if(m=='dan')lihat[a+''+b]=1;
    d.innerHTML=`${seg('m',[['dan','DAN'],['atau','ATAU']],m)}<p style="margin-top:12px">Mesin bekerja jika pelindung tertutup <b>${m.toUpperCase()}</b> tombol ditekan.</p>
    <svg class="fig" viewBox="0 0 320 190" role="img" aria-label="Mesin press ${on?'bekerja':'diam'}"><path d="M60 180V20H260V180M40 180H280" ${S}/><rect x="120" y="20" width="80" height="26" fill="currentColor"/><rect x="146" y="46" width="28" height="${on?70:30}" fill="currentColor" opacity=".55"/><rect x="116" y="${on?116:76}" width="88" height="16" fill="currentColor"/><rect x="100" y="${150}" width="120" height="12" fill="currentColor" opacity=".35"/><rect x="${a?74:74}" y="${a?60:24}" width="172" height="${a?112:16}" fill="#3aa0e8" opacity=".3" stroke="#3aa0e8" stroke-width="3"/><circle cx="286" cy="40" r="13" fill="${on?'#19b35a':'none'}" stroke="currentColor" stroke-width="3"/><circle cx="286" cy="100" r="${b?11:15}" fill="#e0480f"/></svg>
    <p class="hasil ${on?'on':''}">Mesin ${on?'bekerja':'diam'}</p>
    <div class="row"><button type="button" data-t="a" aria-pressed="${!!a}">Pelindung: ${a?'tertutup':'terbuka'}</button><button type="button" data-t="b" aria-pressed="${!!b}">Tombol: ${b?'ditekan':'dilepas'}</button></div>`;
    if(Object.keys(lihat).length==4)m1(0);if(a!=b&&m=='atau')m1(1)};
  d.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.t=='a')a=+!a;else if(x.dataset.t=='b')b=+!b;else m=x.dataset.v;const f=x.dataset.t?`[data-t=${x.dataset.t}]`:`[data-v=${m}]`;gambar();d.querySelector(f).focus()};gambar();
  urut(el,'Urutkan: menjalankan mesin dengan aman',['Memakai kacamata pelindung','Memeriksa kabel dan benda kerja','Menutup pelindung mesin','Menekan tombol START','Menekan tombol STOP setelah selesai'],
   ['Belum. Lindungi dirimu dulu sebelum mendekati mesin.','Belum. Periksa keadaan mesin sebelum ditutup.','Belum. Pelindung ditutup sebelum mesin dinyalakan.','Belum. Mesin perlu dinyalakan dulu.','Belum. Akhiri dengan mematikan mesin.'],()=>m1(2));
};

/* PRA-2 */
LAB.satuan=(el,selesai)=>{
  const soal=[['250','mA','A',250],['20','mA','A',20],['4.700','Ω','kΩ',4700]];let i=0,g=0;
  const m=misi(el,['Ubah 250 mA menjadi A','Ubah 20 mA menjadi A','Ubah 4.700 Ω menjadi kΩ','Temukan harga 7 baterai dengan perbandingan'],selesai);
  const d=div(el,'');
  const gambar=()=>{const s=soal[i],v=s[3]/10**g,ok=g==3;
    d.innerHTML=`<p>Membagi 1.000 berarti menggeser koma tiga tempat ke kiri. Berapa kali koma harus digeser?</p><div class="angka"><span>${s[0]} ${s[1]}</span><b class="num">${F(v)}</b><span>digeser ${g} kali${ok?`, hasilnya dalam ${s[2]}`:''}</span></div>
    <div class="row"><button type="button" data-g="1" ${g>3?'disabled':''}>Geser koma ke kiri</button><button type="button" data-g="-1" ${g<1?'disabled':''}>Kembali</button><button type="button" class="pri" data-g="c">Periksa</button></div><p class="kab" role="status"></p>`};
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g=='c'){const k=d.querySelector('.kab'),s=soal[i];
      if(g==3){m(i);const t=`${s[0]} ${s[1]} = ${F(s[3]/1000)} ${s[2]}.`;if(i<2){i++;g=0;gambar();const q=d.querySelector('.kab');q.textContent=t+' Lanjut ke angka berikutnya.';q.className='kab ok'}else{k.textContent=t+' Ketiganya benar.';k.className='kab ok'}}
      else{k.textContent=g<3?'Belum. Seribu punya tiga angka nol.':'Kelebihan. Seribu hanya punya tiga angka nol.';k.className='kab no'}return}
    g+=+b.dataset.g;gambar()};gambar();
  const h=div(el,`<h3>Harga baterai</h3><p>Harga 3 baterai Rp12.000. Geser jumlahnya. Perhatikan harga untuk satu baterai selalu sama.</p>${geser('lBat','Jumlah baterai',1,10,1,3)}<div class="btg"></div><p class="hasil"></p>`);
  const p=()=>{const n=+h.querySelector('input').value;h.querySelector('#lBatv').textContent=n;h.querySelector('.btg').innerHTML='<i></i>'.repeat(n);h.querySelector('.hasil').textContent=`${n} × Rp4.000 = ${RP(n*4000)}`;if(n==7)m(3)};
  h.oninput=p;p();
};

/* PRA-3 */
LAB.rumus=(el,selesai)=>{
  let c='j',v=40,t=2,j=120;const m=misi(el,['Cari jarak: gandakan kecepatan dari 40 menjadi 80, waktunya tetap 2 jam','Cari waktu: buat perjalanan 120 km selesai dalam 2 jam','Cari kecepatan: buat hasilnya tepat 30 km/jam'],selesai);
  const d=div(el,'');
  const isi=()=>{const L={j:['Jarak = kecepatan × waktu',v*t,'km',600],t:['Waktu = jarak : kecepatan',j/v,'jam',12],v:['Kecepatan = jarak : waktu',j/t,'km/jam',300]}[c];
    const langkah={j:`${v} × ${t} = <b>${F(v*t)} km</b>`,t:`${j} : ${v} = <b>${F(Math.round(j/v*100)/100)} jam</b>`,v:`${j} : ${t} = <b>${F(Math.round(j/t*100)/100)} km/jam</b>`}[c];
    d.querySelector('.rmx').innerHTML=`<p class="rm">${L[0]}<br>${langkah}</p><div class="btgg"><i style="width:${Math.min(100,L[1]/L[3]*100)}%"></i></div>`;
    for(const [k,x] of [['v',v+' km/jam'],['t',t+' jam'],['j',j+' km']]){const o=d.querySelector('#l'+k+'v');if(o)o.textContent=x}
    if(c=='j'&&v==80&&t==2)m(0);if(c=='t'&&j==120&&v==60)m(1);if(c=='v'&&j/t==30)m(2)};
  const gambar=()=>{d.innerHTML=seg('c',[['j','Cari jarak'],['t','Cari waktu'],['v','Cari kecepatan']],c)+(c!='v'?geser('lv','Kecepatan',10,100,10,v):'')+(c!='t'?geser('lt','Waktu',1,6,1,t):'')+(c!='j'?geser('lj','Jarak',30,300,30,j):'')+'<div class="rmx" aria-live="polite"></div>';isi()};
  d.onclick=e=>{const b=e.target.closest('[data-seg]');if(b){c=b.dataset.v;if(c=='t')j=120;gambar();d.querySelector(`[data-v=${c}]`).focus()}};
  d.oninput=e=>{const x=+e.target.value;if(e.target.id=='lv')v=x;if(e.target.id=='lt')t=x;if(e.target.id=='lj')j=x;isi()};gambar();
};

/* PRA-4 */
LAB.energi=(el,selesai)=>{
  const m=misi(el,['Buat paku menancap penuh tanpa menaikkan gaya dari 40 N','Pasangkan keempat alat dengan energi hasilnya'],selesai);
  const d=div(el,`<svg class="fig" viewBox="0 0 320 190" role="img" aria-label="Paku ditekan ke kayu"></svg>${geser('lg','Gaya',10,80,10,40)}${geser('la','Luas ujung paku',1,8,1,8)}<p class="rm"></p>`);
  const p=()=>{const g=+d.querySelector('#lg').value,a=+d.querySelector('#la').value,t=g/a,y=Math.min(60,t/40*60);d.querySelector('#lgv').textContent=g+' N';d.querySelector('#lav').textContent=a+' mm²';
    const w=a*4;d.querySelector('svg').innerHTML=`<rect x="20" y="110" width="280" height="75" fill="#b98247"/><path d="M20 130H300M20 160H300" stroke="#8d5f2e" stroke-width="2"/><g transform="translate(160 ${y})"><rect x="-34" y="30" width="68" height="9" fill="currentColor"/><path d="M-16 39H16V90L${w/2} 112H${-w/2}L-16 90Z" fill="#8b98a5" stroke="currentColor" stroke-width="2"/><path d="M0 2V24M-8 16L0 25L8 16" stroke="#e0480f" stroke-width="5" fill="none"/></g>${y>=60?'<rect x="20" y="172" width="280" height="0"/>':''}`;
    d.querySelector('.rm').innerHTML=`tekanan = gaya : luas<br>${g} : ${a} = <b>${F(Math.round(t*100)/100)} N/mm²</b>`;if(g==40&&t>=40)m(0)};
  d.oninput=p;p();
  const A=[['Setrika','Panas'],['Kipas angin','Gerak'],['Lampu','Cahaya'],['Speaker','Bunyi']];let pil=null,n=0;
  const e=div(el,`<h3>Pasangkan alat dan energinya</h3><p class="mut">Ketuk alat, lalu ketuk energi yang terutama dihasilkan.</p><div class="pas"><div>${A.map((x,i)=>`<button type="button" class="kart" data-a="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><div>${[2,0,3,1].map(i=>`<button type="button" class="kart" data-b="${i}">${A[i][1]}</button>`).join('')}</div></div><p class="kab" role="status"></p>`);
  e.onclick=x=>{const b=x.target.closest('button');if(!b||b.disabled)return;const k=e.querySelector('.kab');
    if(b.dataset.a){pil=b.dataset.a;e.querySelectorAll('[data-a]').forEach(q=>q.setAttribute('aria-pressed',q==b));return}
    if(pil==null){k.textContent='Pilih alatnya dulu.';k.className='kab';return}
    if(pil==b.dataset.b){const q=e.querySelector(`[data-a="${pil}"]`);q.disabled=b.disabled=true;k.textContent=`Benar. ${A[pil][0]} terutama menghasilkan ${A[pil][1].toLowerCase()}.`;k.className='kab ok';pil=null;if(++n==4)m(1)}
    else{k.textContent='Belum cocok. Apa tujuan utama alat itu?';k.className='kab no'}};
};

/* PRA-5 */
LAB.rangkaian=(el,selesai)=>{
  let kiri='lepas',celah='kosong',sak=0;const kond={sendok:1,koin:1,paku:1},kete=new Set();
  const nm={kosong:'Kosong',sendok:'Sendok logam',sedotan:'Sedotan plastik',koin:'Koin',karet:'Karet gelang',paku:'Paku besi',kayu:'Kayu kering'};
  const m=misi(el,['Nyalakan lampunya','Temukan dua benda lain yang juga bisa menyalakan lampu','Matikan lampu hanya dengan sakelar'],selesai);
  const d=div(el,'');let nyala=false;
  const gambar=()=>{const on=kiri=='min'&&kond[celah]&&sak;
    if(on){m(0);kete.add(celah);if(kete.size>=3)m(1)}
    const s=on?'Lampu menyala. Jalurnya tertutup dari kutub + sampai kutub −.':kiri=='lepas'?'Lampu mati. Kabel kiri belum tersambung, jadi belum ada jalan pulang.':kiri=='plus'?'Lampu mati. Kedua ujung tersambung ke kutub yang sama.':celah=='kosong'?'Lampu mati. Masih ada celah pada kabel.':!kond[celah]?`Lampu mati. ${nm[celah]} adalah isolator.`:'Lampu mati. Sakelarnya masih terbuka.';
    d.innerHTML=`<svg class="fig" viewBox="0 0 360 230" role="img" aria-label="${s}">${on?'<circle cx="180" cy="46" r="40" fill="#ffd60a" opacity=".55"/>':''}<circle cx="180" cy="46" r="20" fill="${on?'#ffe766':'none'}" stroke="currentColor" stroke-width="3"/><path d="M166 32l28 28m0-28l-28 28" ${S}/>
     <rect x="130" y="160" width="100" height="42" rx="4" ${S}/><rect x="230" y="172" width="8" height="18" fill="currentColor"/><path d="M144 181h14M202 181h14M209 174v14" ${S}/>
     <path d="M200 46H320V84M320 134V181H238" ${S}/><circle cx="320" cy="84" r="5" fill="currentColor"/><circle cx="320" cy="134" r="5" fill="currentColor"/><path d="M320 134L${sak?320:346} ${sak?84:92}" stroke="#e0480f" stroke-width="5" stroke-linecap="round"/><text x="${sak?262:252}" y="114" font-size="14" fill="currentColor">sakelar</text>
     <path d="M160 46H40V84M40 134V${kiri=='lepas'?160:kiri=='min'?'181H130':'218H254V188H238'}" ${S}/>
     <rect x="26" y="84" width="28" height="50" rx="4" fill="${celah=='kosong'?'none':kond[celah]?'#9aa7b4':'#d99a5b'}" stroke="currentColor" stroke-width="2" ${celah=='kosong'?'stroke-dasharray="5 4"':''}/><text x="62" y="114" font-size="14" fill="currentColor">${nm[celah]}</text></svg>
     <p class="kab ${on?'ok':''}" role="status">${s}</p>
     <p class="lb">Ujung kabel kiri</p>${seg('kiri',[['lepas','Lepas'],['plus','Ke kutub +'],['min','Ke kutub −']],kiri)}
     <p class="lb">Isi celah kabel</p>${seg('celah',Object.entries(nm),celah)}
     <p class="lb">Sakelar</p>${seg('sak',[['0','Buka'],['1','Tutup']],sak)}`;
    nyala=!!on};
  d.onclick=e=>{const b=e.target.closest('[data-seg]');if(!b)return;const k=b.dataset.seg,v=b.dataset.v,dulu=nyala;if(k=='kiri')kiri=v;if(k=='celah')celah=v;if(k=='sak')sak=+v;gambar();if(k=='sak'&&dulu&&!nyala)m(2);d.querySelector(`[data-seg=${k}][data-v="${v}"]`).focus()};gambar();
};

/* PRA-6 */
LAB.ohm=(el,selesai)=>{
  const R=[30,15,10,5];let v=1,r=0,awal=null;
  const m=misi(el,['Perbesar arus tanpa menambah baterai','Buat arusnya tepat 0,3 A','Buat arus 0,3 A dengan pasangan baterai dan hambatan yang lain'],selesai);
  const dp=new Set();let vt=v;
  const d=div(el,`<div class="dua"><svg viewBox="0 0 220 210" role="img" aria-label="Botol air mineral berlubang"></svg><svg viewBox="0 0 220 210" role="img" aria-label="Rangkaian baterai dan hambatan"></svg></div>${geser('lh','Tinggi air = jumlah baterai',1,4,1,1)}${geser('ll','Besar lubang (makin besar, hambatan makin kecil)',0,3,1,0)}<p class="rm" aria-live="polite"></p>`);
  const p=()=>{v=+d.querySelector('#lh').value;const r0=r;r=+d.querySelector('#ll').value;const V=v*1.5,I=V/R[r],[a,b]=d.querySelectorAll('svg'),h=v*32,y=176-h,ps=1.5+I/1.2*16,jx=18+Math.sqrt(v)*34;
    d.querySelector('#lhv').textContent=v;d.querySelector('#llv').textContent=['sangat kecil','kecil','sedang','besar'][r];
    a.innerHTML=`<path d="M46 10h28v14c0 10 18 12 18 28v124a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V52c0-16 18-18 18-28z" ${S}/><rect x="30" y="${y}" width="60" height="${182-y}" fill="#3aa0e8" opacity=".6"/><path d="M92 166q${jx} 0 ${jx+14} 40" fill="none" stroke="#3aa0e8" stroke-width="${ps}"/>`;
    let c='';for(let i=0;i<v;i++)c+=`<rect x="${22+i*42}" y="150" width="34" height="26" rx="3" ${S}/><rect x="${56+i*42}" y="158" width="5" height="10" fill="currentColor"/>`;
    b.innerHTML=`<path d="M22 163H8V50H70M150 50H210V163H${19+v*42}" ${S}/>${c}<path d="M70 50l7-12 13 24 13-24 13 24 13-24 13 24 8-12" ${S}/><text x="110" y="26" text-anchor="middle" font-size="16" fill="currentColor">${R[r]} Ω</text><text x="110" y="200" text-anchor="middle" font-size="16" fill="currentColor">${F(V)} V</text><path d="M40 84H${40+30+I/1.2*110}" stroke="#e0480f" stroke-width="${3+I*10}"/><path d="M${66+I/1.2*110} ${72}l16 12-16 12z" fill="#e0480f"/><text x="40" y="118" font-size="16" fill="currentColor">arus ${F(I)} A</text>`;
    d.querySelector('.rm').innerHTML=`I = V : R<br>${F(V)} V : ${R[r]} Ω = <b>${F(I)} A</b>`;
    if(r>r0&&v==vt)m(0);vt=v;if(Math.abs(I-.3)<1e-6){dp.add(v+'-'+r);m(1);if(dp.size>1)m(2)}};
  d.oninput=p;p();
};

/* PRA-7 */
LAB.aman=(el,selesai)=>{
  const m=misi(el,['Nilai delapan keadaan: aman atau bahaya','Urutkan tindakan saat ada yang tersengat'],selesai);let n=0;
  const d=div(el,AMAN.map((a,i)=>`<div class="kead" data-i="${i}"><p>${a[0]}</p><div class="row"><button type="button" data-v="1">Aman</button><button type="button" data-v="0">Bahaya</button></div><p class="kab" role="status"></p></div>`).join(''));
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.closest('.kead'),a=AMAN[k.dataset.i],ok=+b.dataset.v==a[1],s=k.querySelector('.kab');s.textContent=(ok?'Benar. ':a[1]?'Ini sebenarnya aman. ':'Ini berbahaya. ')+a[2];s.className='kab '+(ok?'ok':'no');k.querySelectorAll('button').forEach(x=>{x.disabled=true;x.setAttribute('aria-pressed',x==b)});if(++n==AMAN.length)m(0)};
  urut(el,'Ada teman tersengat. Apa urutannya?',['Tidak menyentuh korban','Mematikan MCB atau sakelar utama','Memanggil guru dan menghubungi 119','Memeriksa kesadaran dan napas korban setelah listrik pasti mati'],
   ['Belum. Langkah pertama melindungi dirimu sendiri.','Belum. Sumber listriknya masih hidup.','Belum. Panggil bantuan dulu.','Tinggal satu langkah lagi.'],()=>m(1));
};

/* PRA-8 */
LAB.senter=(el,selesai)=>{
  const B=['Baterai','Lampu','Sakelar','Kabel'];
  const K=[['Senter mati setelah baterainya baru diganti.',0,'Satu dari dua baterai terpasang terbalik. Arahnya dibetulkan, lalu lampu menyala.'],
           ['Senter jatuh, lalu mati. Baterainya baik di senter lain.',1,'Kawat di dalam lampu putus karena jatuh. Lampunya diganti, lalu menyala.'],
           ['Senter berkedip saat digoyang.',3,'Salah satu sambungan kabel longgar. Setelah dikencangkan, nyalanya stabil.']];
  const m=misi(el,K.map((_,i)=>'Perbaiki senter '+(i+1)),selesai);let i=0,c=0;
  const d=div(el,'');
  const gambar=()=>{c=0;d.innerHTML=`<h3>Senter ${i+1}</h3><p>${K[i][0]} Bagian mana yang kamu periksa dulu?</p><div class="op">${B.map((b,x)=>`<button type="button" class="kart" data-b="${x}">${b}</button>`).join('')}</div><p class="kab" role="status"></p>`};
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=d.querySelector('.kab');if(b.dataset.n){i++;gambar();return}
    c++;if(+b.dataset.b==K[i][1]){m(i);k.className='kab ok';k.textContent=K[i][2]+` Ditemukan dalam ${c} pemeriksaan.`;d.querySelectorAll('.kart').forEach(x=>x.disabled=true);if(i<2)k.insertAdjacentHTML('afterend','<button type="button" class="pri" data-n="1">Senter berikutnya</button>')}
    else{b.disabled=true;k.className='kab no';k.textContent=B[b.dataset.b]+' ternyata baik. Baca lagi petunjuknya.'}};
  gambar();
};
}
