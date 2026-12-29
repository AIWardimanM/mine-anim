# Panduan untuk semua asisten AI (baca dulu sebelum mengubah apa pun)
Repo: animasi 3D urutan kerja tambang, dikerjakan tim. Bahasa dokumen: Indonesia.

## Awal sesi
0. Baca RINGKASAN.md (kondisi terbaru). Sebelum commit jalankan `python tools/rangkum.py`.
1. Baca README.md, docs/ROADMAP.md, docs/CHANGELOG.md, docs/DATA.md.
2. Tanyakan item mana yang dikerjakan dan siapa penanggung jawabnya. Satu item per sesi.

## Aturan
- Jangan mengarang koordinat, elevasi, volume, tanggal, atau definisi teknis. Tidak ada data = tanyakan.
- Data asli perusahaan hanya boleh masuk dengan izin; jangan pernah memasukkan token atau kata sandi.
- Ubah seperlunya; jangan menulis ulang file yang tidak terkait.
- Jangan mengganti nama field di project.json atau id aset tanpa memperbarui semua pemakainya.
- Kerja di branch `fitur/<nama>`, lalu Pull Request. Jangan push langsung ke main.

## Peta file
| Mau menambah | Ubah |
|---|---|
| Aset bentuk sederhana | engine/assets.js + assets/catalog.json |
| Model .glb | assets/models/ (pemuat belum ada, lihat ROADMAP) |
| Istilah | pustaka/glosarium/glosarium.json (id, istilah, definisi, aktivitas, pengawas) |
| Project | salin projects/_template ke projects/<nama> |
| Jenis fase / tampilan | engine/template.html |

## Sebelum selesai
1. `python tools/cek.py` harus OK.
2. `python tools/build.py projects/contoh` harus berhasil.
3. Tambah satu baris di docs/CHANGELOG.md dan perbarui status di ROADMAP.
4. Sebutkan apa yang belum diuji.

## Tanpa akses git (chat Claude, ChatGPT, Gemini, dll.)
Minta pengguna mengunggah ZIP repo terbaru. Kembalikan hanya file yang berubah, dengan path lengkapnya, agar diunggah lewat branch.

## Kategori
Kategori A–J ada di pustaka/glosarium/kategori.json. Glosarium: isi definisi lalu ubah status jadi "terisi". Aset: ubah status jadi "tersedia" setelah modelnya benar-benar bisa dipakai. G, I, J hanya di glosarium (bukan model 3D).
- Aset berstatus "dummy" hanya bentuk sementara. Peta: cari id provinsi di assets/peta/indonesia/provinsi_index.json.
