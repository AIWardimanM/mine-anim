# Panduan melengkapi aset (cicil dari atas)

## Alur untuk setiap model
1. Unduh atau buat model. Catat sumber dan lisensi di README folder kategorinya.
2. Di Blender: satuan meter, hadap +X, titik asal di dasar, Ctrl+A (Apply All Transforms).
3. Ekspor glTF Binary (.glb), nama sesuai docs/PENAMAAN.md, versi mulai v01.
4. `python tools/cek.py`, lalu `python tools/preview_aset.py`, buka dist/preview-aset.html.
5. Ubah status di assets/catalog.json jadi "tersedia", `python tools/rangkum.py`, commit.

## Tahap 0: persiapan
- [ ] Pasang Blender, Python, GitHub Desktop
- [ ] `pip install -r requirements.txt`, buka preview aset di browser

## Tahap 1: tanpa 3D (hanya isi teks)
- [ ] Warna di H_pengawas/<perusahaan>/seragam.json (format "#rrggbb")
- [ ] Definisi glosarium, satu kategori per sesi, ubah status jadi "terisi"

## Tahap 2: benda diam paling ringan (di bawah 500 segitiga)
- [ ] Vegetasi: pohon_hutan, semak, rumput_cover_crop, bibit_nursery
      (V_pohon_hutan_<model>_v01.glb)
- [ ] Material: top_soil, overburden, batubara_rom, kayu, lumpur (E_<id>_<model>_v01.glb)
Catatan: hutan di animasi project masih kerucut bawaan template.html; model pohon baru tampil di preview/unit.

## Tahap 3: infrastruktur diam (di bawah 3.000)
- [ ] gorong_gorong, nursery, truck_scale, settling_pond, crusher, cpp
- [ ] Rambu: cocokkan bentuk dan warna dengan SNI 6351 dan SOP sebelum dipakai

## Tahap 4: alat sederhana (di bawah 3.000)
- [ ] genset, pompa, tower_lamp, total_station, gnss_rtk
- [ ] light_vehicle dan compactor: roda terpisah, nama node diawali "roda" (drum: "drum")

## Tahap 5: alat bersendi (di bawah 5.000)
- [ ] dozer: node "blade"
- [ ] dump truck HD785: node "vessel", muatan bernama "muatan", roda "roda..."

## Tahap 6: paling rumit
- [ ] Excavator: swing > boom > stick > bucket (induk > anak), titik asal tiap node di engselnya
- [ ] Pekerja: badan > (kepala, lenganL, lenganR); kakiL, kakiR

## Tahap 7: detail
- [ ] Varian per tipe (PC200, PC400, PC1250, PC2000, D65-D375)
- [ ] Tekstur, sudut gerak di pustaka/gerakan_dasar, aksi dicocokkan dengan SOP

## Selesai jika
Nama benar, tampil di preview dengan ukuran wajar, gerak benar, lisensi tercatat.
