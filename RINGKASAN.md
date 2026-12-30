# Ringkasan repo (otomatis)
Dibuat: 2026-12-29
Tujuan: animasi 3D urutan kerja tambang dari data.

## Fungsi folder
- engine/: mesin animasi, bentuk aset, pemuat GLB
- assets/: katalog, model per kategori, peta
- pustaka/: glosarium, gerakan dasar, aksi kegiatan
- projects/: data tiap project
- tools/: build, cek, preview, kompres, rangkum
- skill/: skill untuk asisten AI
- docs/: roadmap, format data, penamaan, changelog

## Alat bantu
- buat_dummy.py: Daftarkan semua aset (A-F + vegetasi) di catalog; yang belum punya bentuk ditandai dummy.
- buat_peta.py: python tools/buat_peta.py -> index provinsi, SVG (2D), GLB (3D), dist/preview-peta.html
- build.py: python tools/build.py projects/contoh  ->  dist/contoh.html
- cek.py: -
- dxf_ke_json.py: python tools/dxf_ke_json.py gambar.dxf garis.json  (polyline per layer; salin ke line/polygon di project.json)
- impor_model.py: Ubah unduhan Sketchfab (.zip / folder glTF / .glb) menjadi .glb sesuai aturan repo.
- kompres_dxf.py: Perkecil DXF menjadi .json.gz
- kompres_tiff.py: DEM  : python tools/kompres_tiff.py dem dem.tif topografi.csv.gz --cell 5
- model.py: Pilih file .glb asli (bukan dummy): versi tertinggi, mutu ld | hd | auto.
- muat.py: -
- pasang_logo.py: python tools/pasang_logo.py  -> tempel PNG resmi dari H_pengawas/mip/logo/ ke GLB karakter.
- pasang_skill.py: Salin skill/ ke lokasi yang dibaca asisten lokal. Jalankan setelah mengubah SKILL.md.
- preview_adegan.py: python tools/preview_adegan.py -> dist/preview-gali.html (gali, muat, air/lumpur)
- preview_aset.py: python tools/preview_aset.py -> dist/preview-aset.html (semua aset dan gerakan)
- preview_clearing.py: python tools/preview_clearing.py -> dist/preview-clearing.html (land clearing di lahan gambut / mangrove)
- preview_jalan.py: python tools/preview_jalan.py -> dist/preview-jalan.html (jenis jalan dan rambu)
- preview_karakter.py: python tools/preview_karakter.py -> dist/preview-karakter.html
- rangkum.py: python tools/rangkum.py -> RINGKASAN.md (jangan diedit manual)
- struktur.py: python tools/struktur.py -> docs/STRUKTUR.md (daftar semua folder dan file)

## Aset
- Status katalog: {'tersedia': 56, 'dummy': 52, 'kasar': 31}
- Model .glb asli terpasang: pekerja_mip_pria_standar, pekerja_mip_wanita, pekerja_mip_pria_baju_dimasukkan, pekerja_mip_wanita_baju_keluar, pekerja_mip_wanita_jilbab, pekerja_mip_pria_lengan_gulung

## Glosarium (terisi/total)
- A Alat gali, dorong, padat: 3/5
- B Angkut dan kendaraan: 2/5
- C Alat pendukung: 0/4
- D Alat survei: 0/6
- E Material: 2/18
- F Area dan infrastruktur: 5/47
- G Desain dan geometri: 1/10
- H Personel: 0/10
- I Dokumen: 0/6
- J Kegiatan: 0/24

## Aksi kegiatan
- 26 aksi, 26 masih draf

## Project
- contoh

## Roadmap
| No | Item | PJ | Status |
|---|---|---|---|
| 1 | Kerangka repo dan contoh fiktif | - | selesai |
| 2 | Uji tampilan contoh di Chrome | | belum |
| 3 | Pemuat model .glb (perlu uji di browser) | | proses |
| 4 | Model excavator, DT, dozer, compactor, LV | | belum |
| 5 | Variasi vegetasi | | belum |
| 6 | Material: tanah, batubara, air, perkerasan | | belum |
| 7 | Animasi alat (swing, loading, dumping) | | belum |
| 8 | Kamera per fase dan callout elevasi | | belum |
| 9 | Lengkapi glosarium alat dan pengawas | | belum |
| 10 | Project pertama dengan data asli (perlu izin) | | belum |
| 11 | Tampilkan ortofoto sebagai tekstur medan | | belum |
| 12 | Isi seragam dan model pengawas per perusahaan | | belum |
| 13 | Efek gali masuk ke animasi project (bukan hanya adegan uji) | | belum |

## Changelog terbaru
- 2026-12-29: aset jalan tambang (10 bentuk) dan 15 rambu ilustrasi.
- 2026-12-29: tools/impor_model.py untuk unduhan Sketchfab.
- 2026-12-29: model mutu HD/LD dan pilihan auto.
- 2026-12-29: gambut, 8 jenis vegetasi, pohon tumbang saat land clearing.
- 2026-12-29: aset default alat dari daftar peralatan, LV Hilux dan Triton.
- 2026-12-29: 6 karakter PT MIP (HD/LD), sendi lengkap, 7 gerakan.
- 2026-12-29: karakter memakai skinning, sendi tambahan, kurva gerak halus.
- 2026-12-29: detail wajah (mata berkedip, hidung, bibir, telinga, rambut) dan lekuk badan.

## Commit terbaru
