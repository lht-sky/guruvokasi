/* Tombol "← Menu" untuk semua halaman simulasi Guru Vokasi.
   Aplikasi yang dipasang (PWA) tidak punya tombol Back browser, jadi setiap
   halaman perlu jalan kembali ke menu. Cara pasang di halaman baru: tambahkan
   <script src="../menu.js"></script> tepat sebelum </body>
   (halaman dua tingkat, mis. siap-toi/tes-awal/: "../../menu.js"). */
(function () {
  if (window.top !== window) return;                     // jangan muncul di dalam iframe
  var src = document.currentScript && document.currentScript.src;
  var MENU = src ? new URL('./', src).href : '/guruvokasi/';
  var TINGGI = 34, JARAK = 10;

  function bar(el) {                                     // bilah atas: lebar, menempel di atas, tidak terlalu tinggi
    var r = el.getBoundingClientRect();
    return r.top + window.scrollY <= 40 && r.height >= TINGGI && r.height <= 240 && r.width >= window.innerWidth * 0.6;
  }
  function cariHeader() {
    var h = document.querySelector('body > header') || document.querySelector('header');
    if (h && bar(h)) return h;
    var el = document.elementFromPoint(40, 20);
    while (el && el !== document.body && el !== document.documentElement) {
      if (bar(el)) return el;
      el = el.parentElement;
    }
    return null;
  }
  function cariLayarPenuh() {                            // layar pembuka/menu yang menutupi seluruh layar
    var el = document.elementFromPoint(40, 20);
    while (el && el !== document.body && el !== document.documentElement) {
      var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (cs.position === 'fixed' && r.width >= window.innerWidth * 0.9 && r.height >= window.innerHeight * 0.9) return el;
      el = el.parentElement;
    }
    return null;
  }

  function buat() {
    var a = document.createElement('a');
    a.id = 'gv-menu';
    a.href = MENU;
    a.title = 'Kembali ke menu Guru Vokasi';
    a.setAttribute('aria-label', 'Kembali ke menu Guru Vokasi');
    a.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg><span>Menu</span>';
    var s = a.style;
    s.position = 'absolute'; s.zIndex = '2147483000'; s.height = TINGGI + 'px';
    s.display = 'inline-flex'; s.alignItems = 'center'; s.gap = '4px';
    s.padding = '0 12px 0 8px'; s.borderRadius = '999px';
    s.background = 'rgba(14,28,46,.9)'; s.color = '#fff';
    s.border = '1px solid rgba(255,255,255,.35)';
    s.boxShadow = '0 2px 8px rgba(0,0,0,.25)';
    s.font = '600 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    s.textDecoration = 'none'; s.whiteSpace = 'nowrap'; s.boxSizing = 'border-box';
    a.addEventListener('focus', function () { s.outline = '3px solid #f3b52f'; s.outlineOffset = '2px'; });
    a.addEventListener('blur', function () { s.outline = 'none'; });
    return a;
  }

  var tombol, header, padAsli = null, didalam = false;

  function atur() {
    if (!tombol || didalam) return;
    tombol.style.visibility = 'hidden';                 // supaya tidak ikut terukur
    if (header && padAsli !== null) header.style.paddingLeft = padAsli;
    header = cariHeader();
    var lebar = tombol.offsetWidth || 74;
    if (header) {
      var cs = getComputedStyle(header);
      var r = header.getBoundingClientRect();
      var melekat = cs.position === 'fixed' || cs.position === 'sticky';
      tombol.style.position = melekat ? 'fixed' : 'absolute';
      tombol.style.left = JARAK + 'px';
      var atas = melekat ? r.top : r.top + window.scrollY;
      // bilah pendek: tombol di tengah; bilah tinggi (dua baris): sejajar baris pertama
      tombol.style.top = Math.round(r.height <= 90 ? atas + (r.height - TINGGI) / 2 : atas + 8) + 'px';
      if (padAsli === null) padAsli = header.style.paddingLeft;
      var pad = parseFloat(cs.paddingLeft) || 0;
      var butuh = JARAK + lebar + 8;
      var kiriIsi = r.left + pad;
      if (kiriIsi < butuh) header.style.paddingLeft = (pad + (butuh - kiriIsi)) + 'px';
    } else {
      var lp = cariLayarPenuh(), isi = null;
      if (lp) {                                           // anak langsung layar pembuka yang memuat tulisan paling atas
        var el = document.elementFromPoint(40, 60);
        while (el && el.parentElement && el.parentElement !== lp) el = el.parentElement;
        if (el && el.parentElement === lp && el.getBoundingClientRect().height > 60) isi = el;
      }
      if (isi) {                                          // taruh di baris paling atas layar pembuka, ikut tergulir
        didalam = true;
        tombol.style.position = 'static';
        tombol.style.margin = '0 0 10px';
        tombol.style.left = tombol.style.top = '';
        isi.insertBefore(tombol, isi.firstChild);
      } else {
        tombol.style.position = 'absolute';
        tombol.style.left = JARAK + 'px';
        tombol.style.top = JARAK + 'px';
      }
    }
    tombol.style.visibility = 'visible';
  }

  function pasang() {
    if (document.getElementById('gv-menu')) return;
    tombol = buat();
    document.body.appendChild(tombol);
    atur();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(atur, 150); });
    window.addEventListener('load', function () { atur(); setTimeout(atur, 1200); });
    setInterval(function () {                             // layar pembuka ditutup/dibuka: pindahkan tombol
      if (didalam && (!tombol.isConnected || tombol.offsetParent === null)) {
        didalam = false;
        tombol.style.margin = '0';
        document.body.appendChild(tombol);
        atur();
      } else if (!didalam && !header) {
        atur();
      }
    }, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();
})();
