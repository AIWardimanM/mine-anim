import sys
from muat import r,baca,gabung,aksi
cat=baca('assets/catalog.json'); G=baca('pustaka/glosarium/glosarium.json'); K=baca('pustaka/glosarium/kategori.json')
mo=gabung('pustaka/gerakan_dasar'); ak=aksi(); ids=[g['id'] for g in G]; err=[]
if len(ids)!=len(set(ids)): err.append('id glosarium ganda')
err+=[f"glosarium {g['id']}: kategori salah" for g in G if g['kategori'] not in K]
for n,a in ak.items():
    if a['kegiatan'] not in ids: err.append(f"{n}: kegiatan tidak ada di glosarium")
    err+=[f"{n}: gerakan {l['gerakan']} tidak ada" for l in a['langkah'] if l['gerakan'] and l['gerakan'] not in mo]
for p in (r/'projects').glob('*/project.json'):
    n=p.parent.name
    if n.startswith('_'): continue
    S=baca(p)
    if not list(p.parent.glob('topografi.csv*')): err.append(f'{n}: topografi tidak ada')
    err+=[f"{n}: fase {f['id']} end<=start" for f in S['phases'] if f['end']<=f['start']]
    for u in S['units']:
        c=cat.get(u['asset'])
        if not c or c['status']=='belum': err.append(f"{n}: aset {u['asset']} belum tersedia"); continue
        if u.get('aksi') and f"{c.get('dasar',u['asset'])}.{u['aksi']}" not in ak: err.append(f"{n}: aksi {u['aksi']} tidak ada")
print('\n'.join(err) or 'OK'); sys.exit(bool(err))
