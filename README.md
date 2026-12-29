# mine-anim
Animasi 3D urutan kerja tambang dari data.

    engine/    mesin animasi dan bentuk aset
    assets/    catalog.json + models/ (per kategori)
    pustaka/   glosarium, gerakan_dasar, aksi_kegiatan
    projects/  data per project
    tools/     build, cek, preview, kompres
    skill/     skill untuk asisten AI
    docs/      roadmap, format data, penamaan, AI lain

## Mulai
    pip install -r requirements.txt
    python tools/cek.py
    python tools/build.py projects/contoh
    python tools/preview_aset.py

Hasil ada di dist/. Aturan kerja: CONTRIBUTING.md (tim) dan AGENTS.md (AI).
