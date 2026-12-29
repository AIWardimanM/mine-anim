# Penamaan dan titik gerak
- File: `<kategori>_<jenis>_<model|generik>_v01.glb`, mis. A_excavator_generik_v01.glb
- Karyawan: `H_pekerja_<perusahaan>_<peran>_v01.glb`
- id aset: huruf kecil + garis bawah (sama dengan catalog.json). id gerak: `<jenis>.<gerakan>`
- Hadap +X, atas +Y, meter. Titik asal aset di dasar; titik asal tiap node = engselnya.

| Aset | Node (induk > anak) |
|---|---|
| excavator | swing > boom > stick > bucket |
| dump_truck | vessel, roda* |
| dozer | blade |
| compactor | drum, roda* |
| light_vehicle | roda* |
| pekerja | badan > (kepala, lenganL, lenganR); kakiL, kakiR |

Sudut di pustaka/gerakan_dasar/ hanya ilustrasi, bukan spesifikasi alat. Model .glb harus memakai nama node yang sama.

## Model per merek dan tipe
id: `<jenis>_<tipe>` (excavator_pc2000). File: `<kategori>_<jenis>_<merek>-<tipe>_v01.glb`.
Status: belum (tidak ada bentuk) > kasar (bentuk dasar diskalakan) > tersedia (model detail terpasang).
Skala hanya perbandingan kasar, bukan dimensi pabrikan.

| id | File pengganti |
|---|---|
| excavator_pc200 | A_excavator_komatsu-pc200_v01.glb |
| excavator_pc400 | A_excavator_komatsu-pc400_v01.glb |
| excavator_pc1250 | A_excavator_komatsu-pc1250_v01.glb |
| excavator_pc2000 | A_excavator_komatsu-pc2000_v01.glb |
| dozer_d65 | A_dozer_komatsu-d65_v01.glb |
| dozer_d85 | A_dozer_komatsu-d85_v01.glb |
| dozer_d155 | A_dozer_komatsu-d155_v01.glb |
| dozer_d375 | A_dozer_komatsu-d375_v01.glb |
| dump_truck_hd785 | B_dump_truck_komatsu-hd785_v01.glb |

## Mutu HD dan LD
`<nama>_v01_hd.glb` (detail) dan `<nama>_v01_ld.glb` (ringan). Tanpa akhiran = dipakai untuk keduanya.
Nama node titik gerak harus sama di kedua file.
Build: `python tools/build.py projects/contoh ld|hd|auto` (bawaan ld; atau "mutu" di project.json). auto: HD saat kamera lebih dekat dari "jarakLOD" (bawaan 120).
Patokan alat: LD di bawah 5 ribu segitiga; HD sekitar 50 ribu.
