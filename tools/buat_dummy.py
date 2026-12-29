"""Daftarkan semua aset (A-F + vegetasi) di catalog; yang belum punya bentuk ditandai dummy."""
import json,pathlib
r=pathlib.Path(__file__).resolve().parent.parent
c=json.loads((r/'assets/catalog.json').read_text(encoding='utf-8'))
G=json.loads((r/'pustaka/glosarium/glosarium.json').read_text(encoding='utf-8'))
for k,v in c.items():
    if v['status']=='belum': v['status']='dummy'
for g in G:
    if g['kategori'] in 'ABCDEF' and g['id'] not in c: c[g['id']]={"grup":g['kategori'],"status":"dummy"}
for n in ['pohon_hutan','semak','rumput_cover_crop','bibit_nursery']: c.setdefault(n,{"grup":"vegetasi","status":"dummy"})
(r/'assets/catalog.json').write_text(json.dumps(c,indent=1),encoding='utf-8')
