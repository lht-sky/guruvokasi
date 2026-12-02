/**
 * Penerima upload "Produk Saya" — Jobsheet Virtual JS-ASAS-DP3D-XII
 * Tempel di script.google.com (Proyek baru), jalankan setup() sekali,
 * lalu Terapkan > Deployment baru > Aplikasi web:
 *   Jalankan sebagai: Saya · Yang memiliki akses: Siapa saja
 * Foto masuk ke folder Drive FOLDER, data ke Google Sheet SHEET di folder yang sama.
 */
const FOLDER = 'Produk 3D XII TMI';
const SHEET = 'Data Produk 3D XII TMI';
const APP = 'JS-ASAS-DP3D-XII';
const HEAD = ['Waktu kirim', 'Kelas', 'Absen', 'Nama', 'Nama produk', 'Fungsi', 'Tinggi lapisan (mm)', 'Infill (%)',
  'Waktu cetak (menit)', 'Massa (gram)', 'Cek mandiri', 'Kendala', 'Perbaikan', 'Foto', 'Nilai guru (1-4)', 'Catatan guru'];

function setup() { folder_(); sheet_(); }

function doGet() { return out_({ ok: true, app: APP }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.app !== APP) return out_({ ok: false, err: 'app' });
    lock.waitLock(20000);
    const fd = folder_(), sh = sheet_();
    const absen = String(d.absen || '0').replace(/\D/g, '').padStart(2, '0').slice(-2);
    const nama = String(d.nama || 'Murid').replace(/[^A-Za-z0-9 ]/g, '').trim().replace(/\s+/g, '_').slice(0, 40);
    const stamp = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'HHmmss');
    const links = [];
    (d.foto || []).slice(0, 3).forEach((u, i) => {
      const m = /^data:image\/jpeg;base64,(.+)$/.exec(String(u));
      if (!m) return;
      const bytes = Utilities.base64Decode(m[1]);
      if (bytes.length > 2000000) return;
      const f = fd.createFile(Utilities.newBlob(bytes, 'image/jpeg', `${absen}_${nama}_${i + 1}_${stamp}.jpg`));
      links.push(f.getUrl());
    });
    const t = v => String(v == null ? '' : v).slice(0, 300);
    sh.appendRow([new Date(), t(d.kelas), absen, t(d.nama), t(d.produk), t(d.fungsi), t(d.layer), t(d.infill),
      t(d.waktu), t(d.massa), (d.cek || []).map(t).join('; '), t(d.kendala), t(d.perbaikan), links.join('\n'), '', '']);
    return out_({ ok: true, n: links.length });
  } catch (err) {
    return out_({ ok: false, err: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function folder_() {
  const it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

function sheet_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('SS');
  if (id) { try { return SpreadsheetApp.openById(id).getSheets()[0]; } catch (e) {} }
  const ss = SpreadsheetApp.create(SHEET);
  DriveApp.getFileById(ss.getId()).moveTo(folder_());
  const sh = ss.getSheets()[0];
  sh.appendRow(HEAD);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  p.setProperty('SS', ss.getId());
  return sh;
}
