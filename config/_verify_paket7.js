// Verifikasi menyeluruh Paket 7 sebelum seed ke database / push ke GitHub.
// Tidak menyentuh database. Jalankan: node config/_verify_paket7.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const seedPath = path.join(dir, 'seed-soal-paket7.js');
const src = fs.readFileSync(seedPath, 'utf8');
const tmp = path.join(dir, '_seed7_verify_tmp.js');
fs.writeFileSync(tmp, src.replace(/seedSoalPaket7\(\)\.catch\([\s\S]*$/, 'module.exports = { soalData, validasiSoal };'));

let mod;
try {
  mod = require(tmp);
} finally {
  fs.unlinkSync(tmp);
}

const { soalData, validasiSoal } = mod;
const FE = '/mnt/sdcard/skd-academy/frontend/';
const problem = [];
const warn = [];
const ok = (m) => console.log('  OK   ' + m);
const bad = (m) => { problem.push(m); console.log('  GAGAL ' + m); };
const wrn = (m) => { warn.push(m); console.log('  WARN  ' + m); };

// ── 1. Struktur dasar ─────────────────────────────────────────────
console.log('\n[1] Struktur soal');
const ids = soalData.map((s) => s.id);
const duplikatId = ids.filter((v, i) => ids.indexOf(v) !== i);
ids.length === 110 ? ok('110 soal') : bad('jumlah soal ' + ids.length + ', harus 110');
const hilangId = [];
for (let i = 1; i <= 110; i++) if (!ids.includes(i)) hilangId.push(i);
hilangId.length === 0 ? ok('nomor 1-110 lengkap, tidak ada yang dobel') : bad('nomor hilang: ' + hilangId.join(','));

const mValidasi = validasiSoal(soalData);
mValidasi.length === 0 ? ok('validasiSoal bawaan seed: 0 masalah') : bad('validasiSoal: ' + mValidasi.length + ' masalah');

// ── 2. Teks, pilihan, pembahasan ─────────────────────────────────
console.log('\n[2] Kelengkapan isi');
const kosong = soalData.filter((s) => !s.teks || !s.teks.trim());
kosong.length === 0 ? ok('semua teks soal terisi') : bad('teks kosong: ' + kosong.map((s) => s.id).join(','));

const tanpaBahas = soalData.filter((s) => !s.pembahasan || !s.pembahasan.trim());
tanpaBahas.length === 0 ? ok('semua pembahasan terisi') : bad('pembahasan kosong: ' + tanpaBahas.map((s) => s.id).join(','));

const opsiSalah = [];
const opsiKosong = [];
for (const s of soalData) {
  if (!Array.isArray(s.pilihan) || s.pilihan.length !== 5) { opsiSalah.push(s.id); continue; }
  const huruf = s.pilihan.map((p) => p.huruf).join('');
  if (huruf !== 'ABCDE') opsiSalah.push(s.id + ' (urutan ' + huruf + ')');
  if (s.pilihan.some((p) => !p.teks || !String(p.teks).trim())) opsiKosong.push(s.id);
}
opsiSalah.length === 0 ? ok('semua soal punya 5 opsi A-E berurutan') : bad('opsi tidak lengkap: ' + opsiSalah.join(', '));
opsiKosong.length === 0 ? ok('tidak ada opsi berteks kosong') : bad('opsi kosong pada: ' + opsiKosong.join(','));

const kunciSalah = soalData.filter((s) => !['A', 'B', 'C', 'D', 'E'].includes(s.kunci));
kunciSalah.length === 0 ? ok('semua kunci berupa huruf A-E') : bad('kunci tidak sah: ' + kunciSalah.map((s) => s.id).join(','));

// ── 3. Kategori & jumlah ─────────────────────────────────────────
console.log('\n[3] Komposisi per subtes');
const kat = { TWK: [], TIU: [], TKP: [] };
for (const s of soalData) kat[s.kategori] ? kat[s.kategori].push(s.id) : bad('kategori tidak dikenal: ' + s.id);
console.log('  TWK ' + kat.TWK.length + ' soal (' + Math.min(...kat.TWK) + '-' + Math.max(...kat.TWK) + ')');
console.log('  TIU ' + kat.TIU.length + ' soal (' + Math.min(...kat.TIU) + '-' + Math.max(...kat.TIU) + ')');
console.log('  TKP ' + kat.TKP.length + ' soal (' + Math.min(...kat.TKP) + '-' + Math.max(...kat.TKP) + ')');
kat.TWK.length === 30 ? ok('TWK 30 soal') : bad('TWK ' + kat.TWK.length + ' soal');
kat.TIU.length === 35 ? ok('TIU 35 soal') : bad('TIU ' + kat.TIU.length + ' soal');
kat.TKP.length === 45 ? ok('TKP 45 soal') : bad('TKP ' + kat.TKP.length + ' soal');

// ── 4. Kunci vs pembahasan ───────────────────────────────────────
console.log('\n[4] Konsistensi kunci dengan pembahasan');
const beda = [];
for (const s of soalData) {
  const m = /Kunci\s*:\s*([A-E])/i.exec(s.pembahasan || '');
  if (m && m[1].toUpperCase() !== s.kunci) beda.push(s.id + ' (kunci ' + s.kunci + ', pembahasan menulis ' + m[1].toUpperCase() + ')');
}
beda.length === 0 ? ok('setiap "Kunci: X" di pembahasan sama dengan field kunci') : bad('beda: ' + beda.join('; '));

// TIU: apakah opsi yang salah dibahas? hitung kemunculan huruf "A." "B." dst
const takDibahas = [];
for (const s of soalData.filter((x) => x.kategori === 'TIU' && !x.teks.includes('<img'))) {
  const teks = s.pembahasan || '';
  const salah = 'ABCDE'.split('').filter((h) => h !== s.kunci);
  const disebut = salah.filter((h) => new RegExp('(^|[\\s>])' + h + '(\\s|\\.|\\)|:)' , 'm').test(teks));
  if (disebut.length < 3) takDibahas.push(s.id + ' (' + disebut.length + '/4 opsi salah dibahas)');
}
takDibahas.length === 0
  ? ok('semua TIU teks membahas minimal 3 dari 4 opsi salah')
  : wrn('pembahasan kurang membahas opsi: ' + takDibahas.join('; '));

// ── 5. TKP: poin ────────────────────────────────────────────────
console.log('\n[5] TKP — poin jawaban');
const poinMasalah = [];
for (const s of kat.TKP.map((id) => soalData.find((x) => x.id === id))) {
  const poin = s.pilihan.map((p) => p.poin);
  if (poin.some((p) => !Number.isInteger(p) || p < 1 || p > 5)) { poinMasalah.push(s.id + ' poin tidak 1-5'); continue; }
  if (new Set(poin).size !== 5) poinMasalah.push(s.id + ' poin tidak unik (' + poin.join(',') + ')');
  const maks = Math.max(...poin);
  const kunciPoin = s.pilihan.find((p) => p.huruf === s.kunci).poin;
  if (kunciPoin !== maks) poinMasalah.push(s.id + ' kunci bernilai ' + kunciPoin + ' bukan maksimum ' + maks);
}
poinMasalah.length === 0 ? ok('45 soal TKP: poin 1-5 unik, kunci selalu bernilai tertinggi') : bad(poinMasalah.join('; '));

// ── 6. Duplikasi ────────────────────────────────────────────────
console.log('\n[6] Duplikasi');
const norm = (t) => (t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const imgOf = (t) => { const m = /src=['"]([^'"]+)['"]/.exec(t || ''); return m ? m[1] : ''; };
const seen = new Map();
const dup = [];
for (const s of soalData) {
  const k = norm(s.teks) + '|' + imgOf(s.teks);
  if (seen.has(k)) dup.push(seen.get(k) + ' = ' + s.id);
  else seen.set(k, s.id);
}
dup.length === 0 ? ok('tidak ada teks soal yang identik') : bad('duplikat: ' + dup.join(', '));

// ── 7. Sebaran kunci ────────────────────────────────────────────
console.log('\n[7] Sebaran kunci');
for (const k of ['TWK', 'TIU', 'TKP']) {
  const list = soalData.filter((s) => s.kategori === k).map((s) => s.kunci);
  const dist = {};
  for (const h of 'ABCDE') dist[h] = list.filter((x) => x === h).length;
  const maks = Math.max(...Object.values(dist));
  const batas = Math.ceil(list.length * 0.35);
  console.log('  ' + k + ': ' + JSON.stringify(dist) + ' (maks wajar ' + batas + ')');
  if (maks > batas) bad(k + ' terlalu menumpuk di satu huruf (' + maks + ')');
}
ok('sebaran kunci dalam batas');

// ── 8. Gambar ───────────────────────────────────────────────────
console.log('\n[8] Referensi gambar');
const refs = [];
for (const s of soalData) {
  const hay = (s.teks || '') + ' ' + (s.pembahasan || '');
  let m;
  const re = /src=['"]([^'"]+)['"]/g;
  while ((m = re.exec(hay)) !== null) refs.push({ id: s.id, path: m[1] });
}
const tidakAda = refs.filter((r) => !fs.existsSync(FE + r.path));
const ukuranAneh = refs.filter((r) => {
  if (!fs.existsSync(FE + r.path)) return false;
  const st = fs.statSync(FE + r.path);
  return st.size < 8000;
});
console.log('  total referensi gambar: ' + refs.length + ' (' + new Set(refs.map((r) => r.path)).size + ' berkas unik)');
tidakAda.length === 0 ? ok('semua berkas gambar ada') : bad('hilang: ' + tidakAda.map((r) => r.path).join(', '));
ukuranAneh.length === 0 ? ok('semua berkas gambar > 8 KB') : wrn('berkas terlalu kecil: ' + ukuranAneh.map((r) => r.path).join(', '));

// setiap soal bergambar harus punya pasangan gambar soal + pembahasan
const bergambar = soalData.filter((s) => (s.teks || '').includes('<img'));
const takPunyaBahas = bergambar.filter((s) => !(s.pembahasan || '').includes('<img'));
takPunyaBahas.length === 0 ? ok('setiap soal bergambar punya gambar pembahasan') : bad('pembahasan tanpa gambar: ' + takPunyaBahas.map((s) => s.id).join(','));

// ── 9. Pola penulisan ───────────────────────────────────────────
console.log('\n[9] Pola penulisan');
const nonAscii = soalData.filter((s) => /[“”‘’]/.test(s.teks + s.pembahasan));
nonAscii.length === 0 ? ok('tidak ada tanda kutip lengkung (aman untuk HTML)') : wrn('kutip lengkung pada: ' + nonAscii.map((s) => s.id).join(','));
const sisaTemplate = soalData.filter((s) => /lorem|TODO|xxx|\.\.\.\./i.test(s.teks));
sisaTemplate.length === 0 ? ok('tidak ada sisa teks template') : bad('sisa template: ' + sisaTemplate.map((s) => s.id).join(','));

console.log('\n════════ RINGKASAN ════════');
console.log('MASALAH : ' + problem.length);
console.log('PERINGATAN: ' + warn.length);
if (problem.length) problem.forEach((p) => console.log('  - ' + p));
if (warn.length) warn.forEach((w) => console.log('  - ' + w));
process.exit(problem.length ? 1 : 0);
