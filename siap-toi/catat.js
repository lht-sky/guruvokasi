/* Pencatat hasil Siap TOI → Google Sheets "Log Jobsheet Virtual" milik guru
   (penerima yang sama dengan jobsheet virtual). Saat offline, hasil antre di HP
   lalu dikirim ketika halaman dibuka lagi dengan internet. */
(function(){
  const URL_LOG='https://script.google.com/macros/s/AKfycbxMdONfyxz0OOYpu4QbVCWwm3cA_TlOJDvuqMdo7mLwK4oDf3IIP2lXFg6pCTSl6z2b/exec';
  const AKTIF=location.hostname==='lht-sky.github.io';   // percobaan di alamat lain tidak ikut tercatat
  const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
  const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  let sibuk=false;
  function dev(){let d=get('siaptoi-dev','');if(!d){d=Math.random().toString(36).slice(2,10);set('siaptoi-dev',d)}return d}
  function kirim(){
    if(!AKTIF||sibuk||!navigator.onLine)return;
    const q=get('siaptoi-logq',[]);if(!q.length)return;sibuk=true;
    fetch(URL_LOG,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({app:'LOG',items:q})})
      .then(r=>r.json()).then(j=>{if(j&&j.ok){const ids=new Set(q.map(x=>x.id));set('siaptoi-logq',get('siaptoi-logq',[]).filter(x=>!ids.has(x.id)))}})
      .catch(()=>{}).finally(()=>{sibuk=false});
  }
  /* o: {js, t0, nama, kelas, coba, skor, nilai, menit, rinci} */
  window.catat=function(o){
    const q=get('siaptoi-logq',[]);
    q.push({id:dev()+'-'+o.js+'-'+o.t0,ev:'selesai',js:o.js,waktu:new Date().toISOString(),dev:dev(),coba:o.coba||'',jenis:'perorangan',mode:'SIAP TOI',
      kelas:o.kelas,nama:o.nama,absen:'',murid:'',skor:o.skor,nilai:o.nilai,menit:o.menit,ind:'',keluar:0,luar:0,tahap:o.rinci||'',kode:''});
    set('siaptoi-logq',q.slice(-40));kirim();
  };
  window.catatAktif=AKTIF;
  window.addEventListener('online',kirim);setTimeout(kirim,3000);
})();
