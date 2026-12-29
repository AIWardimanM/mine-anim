---
name: video-tambang
description: Membuat animasi 3D urutan kegiatan tambang dari repo mine-anim (aset, glosarium, topografi, koordinat). Gunakan saat pengguna minta video/animasi 3D tambang, sequence pit/disposal/jalan/settling pond, atau update project di repo tersebut.
---
# Langkah
1. Ambil repo: `git clone --depth 1 https://github.com/AIWardimanM/mine-anim`. Jika gagal (private/jaringan), minta pengguna mengunggah ZIP repo. Jangan minta token di chat.
2. Baca RINGKASAN.md dan AGENTS.md di akar repo, ikuti aturannya, lalu assets/catalog.json dan projects/<nama>/project.json.
3. Data baru: buat projects/<nama>/ berisi topografi.csv (x,y,z) dan project.json mengikuti projects/contoh.
4. Jangan mengarang koordinat, elevasi, volume, atau tanggal. Data kurang = tanyakan.
5. `python tools/build.py projects/<nama>`, lalu berikan dist/<nama>.html.
6. Aset baru: tambah fungsi di engine/assets.js dan catalog.json. Istilah baru: pustaka/glosarium/glosarium.json.
7. Sebutkan bahwa volume dihitung dari grid (perkiraan), bukan untuk rekonsiliasi resmi.
