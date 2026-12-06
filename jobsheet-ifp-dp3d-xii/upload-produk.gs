/**
 * Penerima data Jobsheet Virtual guruvokasi
 *  1. Upload "Produk Saya" — JS-ASAS-DP3D-XII (foto + data produk 3D print)
 *  2. Log percobaan semua jobsheet virtual (percobaan ke-, nilai, waktu per tahap, indikasi)
 *
 * Pemasangan pertama: tempel di script.google.com, jalankan setup() sekali,
 *   Terapkan > Deployment baru > Aplikasi web (Jalankan sebagai: Saya · Akses: Siapa saja).
 * Memperbarui kode tanpa mengganti URL: tempel kode baru > Simpan > jalankan setup() >
 *   Terapkan > Kelola deployment > ✏️ (edit) > Versi: Versi baru > Terapkan.
 */
const FOLDER = 'Produk 3D XII TMI';
const SHEET = 'Data Produk 3D XII TMI';
const APP = 'JS-ASAS-DP3D-XII';
const HEAD = ['Waktu kirim', 'Kelas', 'Absen', 'Nama', 'Nama produk', 'Fungsi', 'Tinggi lapisan (mm)', 'Infill (%)',
  'Waktu cetak (menit)', 'Massa (gram)', 'Cek mandiri', 'Kendala', 'Perbaikan', 'Foto', 'Nilai guru (1-4)', 'Catatan guru'];

const LOG_FOLDER = 'Log Jobsheet Virtual';
const LOG_SHEET = 'Log Jobsheet Virtual';
const LOG_HEAD = ['Waktu', 'Jobsheet', 'Kejadian', 'Kelas', 'Nama / kelompok', 'Absen', 'Percobaan ke- (tercatat)',
  'Percobaan ke- (di HP)', 'Jenis', 'Mode', 'Skor aspek', 'Nilai', 'Durasi (menit)', 'Indikasi',
  'Keluar halaman (kali)', 'Di luar halaman (detik)', 'Rincian waktu tahap', 'Kode hasil', 'Anggota kelompok', 'Perangkat', 'ID'];

function setup() { folder_(); sheet_(); logSheet_(); }

function doGet() { return out_({ ok: true, app: APP, log: true }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.app === 'LOG') { lock.waitLock(20000); return out_(log_(d)); }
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

/* ---------- log percobaan ---------- */
function log_(d) {
  const sh = logSheet_();
  const data = sh.getDataRange().getValues();
  const idCol = LOG_HEAD.length - 1;
  const ids = new Set(data.slice(1).map(r => String(r[idCol])));
  const nk = v => String(v == null ? '' : v).toLowerCase().replace(/\s+/g, ' ').trim();
  const t = (v, n) => String(v == null ? '' : v).slice(0, n || 300);
  let added = 0;
  (d.items || []).slice(0, 40).forEach(it => {
    const id = t(it.id, 80);
    if (!id || ids.has(id)) return;
    const key = [it.js, nk(it.kelas), nk(it.nama), nk(it.absen)].join('|');
    let n = 0;
    for (let i = 1; i < data.length; i++) {
      const r = data[i];
      if (r[2] === it.ev && [r[1], nk(r[3]), nk(r[4]), nk(r[5])].join('|') === key) n++;
    }
    const w = new Date(it.waktu || Date.now());
    const row = [isNaN(w) ? new Date() : w, t(it.js, 40), t(it.ev, 20), t(it.kelas, 40), t(it.nama, 80), t(it.absen, 4), n + 1,
      it.coba || '', t(it.jenis, 20), t(it.mode, 20), t(it.skor, 40), t(it.nilai, 40), it.menit === '' ? '' : it.menit,
      t(it.ind), it.keluar || 0, it.luar || 0, t(it.tahap, 600), t(it.kode, 30), t(it.murid), t(it.dev, 20), id];
    sh.appendRow(row);
    data.push(row); ids.add(id); added++;
    const last = sh.getLastRow();
    if (row[13]) sh.getRange(last, 14).setBackground('#ffd6d6');
    if (it.ev === 'selesai') sh.getRange(last, 1, 1, 13).setFontWeight('bold');
  });
  return { ok: true, n: added };
}

function logSheet_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('LOG');
  if (id) { try { return SpreadsheetApp.openById(id).getSheets()[0]; } catch (e) {} }
  const it = DriveApp.getFoldersByName(LOG_FOLDER);
  const fd = it.hasNext() ? it.next() : DriveApp.createFolder(LOG_FOLDER);
  const ss = SpreadsheetApp.create(LOG_SHEET);
  DriveApp.getFileById(ss.getId()).moveTo(fd);
  const sh = ss.getSheets()[0];
  sh.setName('Log');
  sh.appendRow(LOG_HEAD);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, LOG_HEAD.length).setFontWeight('bold').setBackground('#12325e').setFontColor('#ffffff');
  sh.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  p.setProperty('LOG', ss.getId());
  return sh;
}

/* ---------- umum ---------- */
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
