/* Halaman jalur dan halaman unit Siap TOI. Alamat: #pra-1 … #pra-8, kosong = jalur. */
{
const APP=document.getElementById('app'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const LULUS=70,NK=8;                                   // batas lulus kuis, banyak soal kuis
let P=get('siaptoi-v1',{});                            // P['PRA-1']={n:nilai terbaik,c:percobaan,cat:teks,cek:[]}
const simpan=()=>set('siaptoi-v1',P),pu=k=>P[k]||(P[k]={n:null,c:0});
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const siap=q=>{const x=typeof q=='function'?q():q;return{t:x[0],b:x[1][0],o:acak(x[1]),e:x[2]}};
const awal=()=>get('siap-toi-awal',null),akhir=()=>get('siap-toi-akhir',null),ID=()=>get('siaptoi-id',null)||awal();
const lulus=k=>k=='PRA-8'?!!akhir():(pu(k).n||0)>=LULUS;

function jalur(){
  const a=awal(),z=akhir(),n=UNIT.filter(u=>lulus(u.k)).length,lanjut=UNIT.find(u=>!lulus(u.k)&&(!a||a.low.includes(u.k)))||UNIT.find(u=>!lulus(u.k));
  APP.innerHTML=`<div class="hero"><div class="w"><h1>Siap TOI</h1><p>Bekal dasar sebelum masuk materi Teknik Otomasi Industri. Kerjakan tes awal, pelajari unit yang ditandai, lalu nyalakan lampu di ujung jalur.</p>
   <div class="row" style="margin-top:18px">${a?(lanjut?`<a class="btn pri" href="#${lanjut.k.toLowerCase()}">${n?'Lanjutkan':'Mulai'}: ${lanjut.n}</a>`:''):'<a class="btn pri" href="tes-awal/">Kerjakan tes awal</a>'}</div></div></div>
  <div class="w"><ol class="jalur">
   <li class="${a?'ok':''}"><span class="b">${a?'✓':'0'}</span><a href="tes-awal/"><h2>Tes awal</h2><p>${a?`<em>Nilai ${a.nilai}.</em> ${a.low.length?'Pelajari unit yang ditandai.':'Semua bagian sudah aman.'}`:'18 soal, 35 menit. Menunjukkan unit yang perlu kamu pelajari.'}</p></a></li>
   ${UNIT.map((u,i)=>{const s=pu(u.k),ok=lulus(u.k),sr=a&&a.low.includes(u.k)&&!ok;return`<li class="${ok?'ok':''}"><span class="b">${ok?'✓':i+1}</span><a href="#${u.k.toLowerCase()}"><h2>${u.n}</h2><p>${u.ring}</p><p>${s.n!=null?`<em>Nilai kuis ${s.n}.</em> `:''}${sr?'<em class="sar">Perlu kamu pelajari.</em>':''}</p></a></li>`}).join('')}
   <li class="${z?'ok':''}"><span class="b" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M8 17c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8zM9 20h6" fill="${z?'#fff':'none'}" stroke="currentColor" stroke-width="2"/></svg></span><div style="padding:6px 0"><h2>${z?'Kamu siap masuk TOI':'Lampu belum menyala'}</h2><p>${z?`Tes akhir ${z.nilai}${a?`, tes awal ${a.nilai}`:''}.`:'Selesaikan tes akhir di unit terakhir.'}</p></div></li>
  </ol>${n||a?`<div class="row"><button id="bSal">Salin ringkasan untuk guru</button><button id="bGm">Ganti murid</button></div><p class="kab no" id="gk" role="status"></p>`:''}</div>`;
  const g=document.getElementById('bGm');if(g)g.onclick=()=>{if(!g.dataset.y){g.dataset.y=1;g.textContent='Ya, hapus kemajuan di HP ini';document.getElementById('gk').textContent='Kemajuan dan nama murid ini akan dihapus dari HP. Nilai yang sudah tercatat di guru tetap ada.';return}for(const k of['siaptoi-v1','siaptoi-id','siap-toi-awal','siap-toi-akhir','pra0-v1','pra8-v1','pra0-v1-x','pra8-v1-x'])localStorage.removeItem(k);P={};jalur()};
  const b=document.getElementById('bSal');if(b)b.onclick=async()=>{const id=ID()||{},t=`Siap TOI — ${id.n||''} (${id.k||''})\nTes awal: ${a?a.nilai:'-'}\n${UNIT.slice(0,7).map(u=>`${u.k}: ${pu(u.k).n==null?'-':pu(u.k).n}`).join('\n')}\nTes akhir: ${z?z.nilai:'-'}`;try{await navigator.clipboard.writeText(t);b.textContent='Tersalin'}catch(e){b.textContent='Gagal menyalin'}};
}

/* satu soal pilihan; langsung=true menampilkan pembahasan begitu dijawab */
function soal(q,nm,no){return`<div class="sl" data-q="${nm}"><p id="t${nm}">${no}${q.t}</p><div class="op" role="radiogroup" aria-labelledby="t${nm}">${q.o.map((o,i)=>`<label><input type="radio" name="${nm}" value="${i}"><span>${o}</span></label>`).join('')}</div><p class="kab" role="status"></p></div>`}
function nilaiSoal(el,q){const c=el.querySelector('input:checked'),k=el.querySelector('.kab'),ok=c&&q.o[c.value]==q.b;k.className='kab '+(ok?'ok':'no');k.textContent=(ok?'Benar. ':`${c?'Belum tepat':'Belum dijawab'}. Jawabannya: ${q.b}. `)+q.e;el.querySelectorAll('input').forEach(x=>x.disabled=true);return ok}

const LKM=`<section class="lk"><div class="w"><h2>4. Buat senter sederhana</h2>
 <div class="awas" style="margin-top:14px"><b>Keselamatan.</b> Pakai baterai saja, jangan listrik rumah. Jangan menyambung kedua kutub baterai langsung. Jika baterai atau kabel terasa panas, lepas baterainya.</div>
 <p><b>Alat dan bahan:</b> 2 baterai AA 1,5 V, dudukan baterai, 1 bola lampu senter 2,5–3 V, 1 sakelar kecil, kabel, isolasi, gunting, dan kardus atau pipa bekas.</p><p class="mut">Jika memakai LED merah, pasang resistor 100 Ω berurutan dengan LED. Kaki panjang LED menghadap kutub positif.</p>
 <div id="cek"></div>
 <h3>Catat pengamatanmu</h3><label class="lb" for="p1">Apa yang terjadi saat satu baterai dibalik? Jelaskan sebabnya.</label><textarea id="p1" rows="3"></textarea><label class="lb" for="p2">Kerusakan apa yang kamu temukan, dan bagaimana memperbaikinya?</label><textarea id="p2" rows="3"></textarea>
 <h3>Penilaian guru</h3><table class="t"><tr><th>Yang dinilai<th>Nilai 4<th>Nilai 1</tr><tr><td>Rangkaian<td>Menyala, sambungan kuat dan rapi<td>Belum menyala</tr><tr><td>Keselamatan<td>Semua aturan diikuti tanpa diingatkan<td>Berulang kali diingatkan</tr><tr><td>Mencari kerusakan<td>Runtut dan ada alasannya<td>Menebak tanpa memeriksa</tr><tr><td>Penjelasan<td>Menjelaskan jalur arus dengan kata sendiri<td>Belum dapat menjelaskan</tr></table></div></section>
 <section class="lk"><div class="w"><h2>5. Tes akhir</h2><p style="margin-top:10px">Setelah unit yang kamu perlukan selesai, kerjakan tes akhir. Bentuknya sama dengan tes awal, tetapi soalnya berbeda.</p><a class="btn pri" href="tes-akhir/">Kerjakan tes akhir</a></div></section>`;
const LGK=['Pasang baterai pada dudukan. Kutub + bertemu kutub −.','Sambung kabel dari kutub + ke sakelar.','Sambung sakelar ke satu kontak lampu.','Sambung kontak lampu yang lain ke kutub −.','Periksa semua sambungan. Minta guru memeriksa sebelum dinyalakan.','Tutup sakelar. Lampu menyala.','Masukkan rangkaian ke kardus atau pipa, lalu rapikan.'];

function unit(u){
  const s=pu(u.k),i=UNIT.indexOf(u),tb=siap([u.tebak[0],u.tebak[1],u.tebak[2]]),akh=u.k=='PRA-8';
  const lat=acak(u.bank).slice(0,3).map(siap);let kuis=[],t0=0;
  APP.innerHTML=`<div class="hero"><div class="w"><p style="margin:0 0 8px;font-size:17px"><a href="#">Jalur Siap TOI</a> · ${u.k} · ${u.jp} JP</p><h1>${u.n}</h1><p>${u.ring}</p></div></div>
  <section class="lk"><div class="w"><p class="lb" style="margin-top:0">Setelah unit ini kamu dapat:</p><ul>${u.tuj.map(x=>`<li>${x}</li>`).join('')}</ul></div></section>
  <section class="lk"><div class="w"><h2>1. Tebak dulu</h2><div id="tb">${soal(tb,'tb','')}</div></div></section>
  <section class="lk"><div class="w"><h2>2. Coba sendiri</h2><div id="lab"></div><p class="kab" id="labok" role="status"></p></div></section>
  ${akh?'':`<section class="lk"><div class="w"><h2>3. Jelaskan dengan kata sendiri</h2><p style="margin-top:10px">Bayangkan temanmu tidak masuk. Jelaskan yang baru kamu temukan dalam dua atau tiga kalimat, tanpa menyalin.</p><textarea id="cat" rows="4" aria-label="Penjelasanmu"></textarea><p class="mut" style="margin-top:6px">Tersimpan di HP ini. Bacakan kepada teman atau gurumu.</p></div></section>
  <section class="lk"><div class="w"><h2>4. Intinya</h2><div style="margin-top:12px">${u.inti}</div></div></section>`}
  <section class="lk"><div class="w"><h2>${akh?'3. ':''}Di industri</h2><p style="margin-top:10px">${u.ind}</p>${u.lanjut.length?`<p>Perdalam di simulasi:</p><div class="row">${u.lanjut.map(l=>`<a class="btn" href="${l[1]}">${l[0]}</a>`).join('')}</div>`:''}</div></section>
  ${akh?LKM:`<section class="lk"><div class="w"><h2>5. Latihan</h2><div id="lat">${lat.map((q,x)=>soal(q,'l'+x,x+1+'. ')).join('')}</div></div></section>
  <section class="lk"><div class="w"><h2>6. Kuis</h2><div id="kz"></div></div></section>`}
  <div class="w" style="padding-top:30px"><div class="row">${i?`<a class="btn" href="#${UNIT[i-1].k.toLowerCase()}">Unit sebelumnya</a>`:''}<a class="btn" href="#">Jalur</a>${i<UNIT.length-1?`<a class="btn" href="#${UNIT[i+1].k.toLowerCase()}">Unit berikutnya</a>`:''}</div></div>`;
  const $=x=>document.getElementById(x);
  $('tb').onchange=()=>nilaiSoal($('tb').querySelector('.sl'),tb);
  LAB[u.lab]($('lab'),()=>{$('labok').textContent=akh?'Semua senter sudah diperbaiki.':'Semua misi selesai. Lanjut ke bagian 3.';$('labok').className='kab ok'});
  if(akh){$('cek').innerHTML='<h3>Langkah kerja</h3>'+LGK.map((l,x)=>`<label class="cek"><input type="checkbox" data-c="${x}" ${(s.cek||[])[x]?'checked':''}><span>${x+1}. ${l}</span></label>`).join('');$('cek').onchange=e=>{s.cek=s.cek||[];s.cek[e.target.dataset.c]=e.target.checked;simpan()};
    for(const k of['p1','p2']){$(k).value=s[k]||'';$(k).oninput=()=>{s[k]=$(k).value;simpan()}}return}
  $('cat').value=s.cat||'';$('cat').oninput=()=>{s.cat=$('cat').value;simpan()};
  $('lat').onchange=e=>{const el=e.target.closest('.sl');nilaiSoal(el,lat[+el.dataset.q.slice(1)])};
  const buka=baru=>{const id=baru===true?null:ID();
    $('kz').innerHTML=`<p style="margin-top:10px">${NK} soal. Lulus jika nilaimu paling sedikit ${LULUS}. Kuis boleh diulang, soal dan angkanya berubah.</p>${s.n!=null?`<p>Nilai terbaikmu: <b>${s.n}</b></p>`:''}<form id="fk">${id?`<p class="mut">Atas nama ${esc(id.n)}, ${esc(id.k)}. <button type="button" id="gn" style="min-height:40px;padding:4px 12px;font-size:15px">Ganti</button></p>`:`<label class="lb" for="kn">Nama lengkap</label><input id="kn" maxlength="60" autocomplete="name"><label class="lb" for="kk">Kelas</label><input id="kk" maxlength="20" placeholder="Contoh: X TOI"><p class="kab no" id="ke" role="alert"></p>`}<button class="pri">Mulai kuis</button></form>${window.catatAktif?'<p class="mut" style="margin-top:10px">Nama, kelas, dan nilaimu tercatat di lembar nilai guru.</p>':''}`;
    if($('gn'))$('gn').onclick=()=>buka(true);
    $('fk').onsubmit=e=>{e.preventDefault();if(!id){const n=$('kn').value.trim(),k=$('kk').value.trim();if(!n||!k){$('ke').textContent='Isi nama dan kelas dulu.';return}set('siaptoi-id',{n,k})}mulai()}};
  const mulai=()=>{t0=Date.now();kuis=acak(u.bank).slice(0,NK).map(siap);$('kz').innerHTML=kuis.map((q,x)=>soal(q,'k'+x,x+1+'. ')).join('')+'<p class="kab no" id="kw" role="alert"></p><button class="pri" id="kp">Periksa jawaban</button>';
    $('kp').onclick=()=>{const el=[...$('kz').querySelectorAll('.sl')],ks=el.filter(x=>!x.querySelector('input:checked')).length;if(ks&&!$('kp').dataset.y){$('kw').textContent=`${ks} soal belum dijawab. Tekan sekali lagi untuk tetap mengumpulkan.`;$('kp').dataset.y=1;return}
      const b=el.map((x,j)=>nilaiSoal(x,kuis[j])).filter(Boolean).length,n=Math.round(b/NK*100);s.n=Math.max(s.n||0,n);s.c++;simpan();
      const id=ID();catat({js:u.k+' Siap TOI',t0,nama:id.n,kelas:id.k,coba:s.c,skor:b+'/'+NK,nilai:n,menit:Math.max(1,Math.round((Date.now()-t0)/6e4)),rinci:'Kuis '+u.n});
      $('kp').remove();$('kw').remove();$('kz').insertAdjacentHTML('afterbegin',`<div class="rm" id="hs" tabindex="-1" style="margin:14px 0"><div class="num ang">${n}</div>${b} dari ${NK} benar. ${n>=LULUS?'Kamu lulus unit ini.':'Belum lulus. Baca pembahasannya, lalu ulangi.'}</div>`);
      $('kz').insertAdjacentHTML('beforeend','<p style="margin-top:18px"><button id="ku">Ulangi kuis</button></p>');$('ku').onclick=()=>{mulai();$('kz').scrollIntoView()};$('hs').focus();$('hs').scrollIntoView({block:'center'})}};
  buka();
}
function tampil(){const u=UNIT.find(x=>'#'+x.k.toLowerCase()==location.hash);document.title=(u?u.n+' — ':'')+'Siap TOI';u?unit(u):jalur();scrollTo(0,0)}
addEventListener('hashchange',tampil);tampil();
}
