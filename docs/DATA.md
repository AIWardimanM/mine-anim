# Format data
- topografi.csv: header `x,y,z`, meter, satu sistem koordinat per project.
- project.json: name, crs, startDate, days, cell, exaggeration, phases[], units[].
- phases: id, type (clearing|road|cut|fill|coal), title, desc, start, end (hari ke-).
  road: line, width, z0, z1. Lainnya: polygon; cut/fill/coal: targetRL.
- units: code, asset (id di catalog.json), path, start, end, speed.

## Data berat
File mentah (.dxf, .tif) disimpan di luar repo; yang masuk repo hanya hasil kompres.
Cara pakai: lihat bagian atas tools/kompres_dxf.py dan tools/kompres_tiff.py.
build.py membaca topografi.csv atau topografi.csv.gz. Ortofoto .jpg belum ditampilkan mesin.
- unit boleh memakai `aksi` (nama di pustaka/aksi_kegiatan), mis. "hauling_ob".
