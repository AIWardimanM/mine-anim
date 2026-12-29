"""python tools/rangkum.py -> RINGKASAN.md (jangan diedit manual)"""
import collections,subprocess,datetime,re
from muat import r,baca,aksi
from model import cari
cat=baca('assets/catalog.json');G=baca('pustaka/glosarium/glosarium.json');K=baca('pustaka/glosarium/kategori.json')
teks=lambda p:(r/p).read_text(encoding='utf-8') if (r/p).exists() else ''
def jalan(*a):
    try: return subprocess.run(a,cwd=r,capture_output=True,text=True,encoding='utf-8').stdout.strip()
    except OSError: return ''
FUNGSI={'engine':'mesin animasi, bentuk aset, pemuat GLB','assets':'katalog, model per kategori, peta','pustaka':'glosarium, gerakan dasar, aksi kegiatan','projects':'data tiap project','tools':'build, cek, preview, kompres, rangkum','skill':'skill untuk asisten AI','docs':'roadmap, format data, penamaan, changelog'}
o=['# Ringkasan repo (otomatis)',f'Dibuat: {datetime.date.today()}','Tujuan: animasi 3D urutan kerja tambang dari data.','','## Fungsi folder']+[f'- {k}/: {v}' for k,v in FUNGSI.items()]
o+=['','## Alat bantu']+[f"- {f.name}: {(re.findall(r'\"\"\"(.*)',f.read_text(encoding='utf-8')) or ['-'])[0].rstrip(chr(34))}" for f in sorted((r/'tools').glob('*.py'))]
o+=['','## Aset',f"- Status katalog: {dict(collections.Counter(v['status'] for v in cat.values()))}",f"- Model .glb asli terpasang: {', '.join(cari(cat)) or 'belum ada'}"]
o+=['','## Glosarium (terisi/total)']+[f"- {k} {n}: {sum(g['kategori']==k and g['status']=='terisi' for g in G)}/{sum(g['kategori']==k for g in G)}" for k,n in K.items()]
A=aksi();o+=['','## Aksi kegiatan',f"- {len(A)} aksi, {sum(a['status']=='draf' for a in A.values())} masih draf",'','## Project']+[f'- {p.parent.name}' for p in sorted((r/'projects').glob('*/project.json')) if not p.parent.name.startswith('_')]
o+=['','## Roadmap']+[l for l in teks('docs/ROADMAP.md').splitlines() if l.startswith('|')]
o+=['','## Changelog terbaru']+[l for l in teks('docs/CHANGELOG.md').splitlines() if l.startswith('-')][-8:]
o+=['','## Commit terbaru']+['- '+l for l in jalan('git','log','-10','--date=short','--pretty=%ad %an: %s').splitlines()]
(r/'RINGKASAN.md').write_text('\n'.join(o)+'\n',encoding='utf-8');print('RINGKASAN.md')
