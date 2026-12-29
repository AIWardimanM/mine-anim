import json,pathlib
r=pathlib.Path(__file__).resolve().parent.parent
def baca(p): return json.loads((r/p).read_text(encoding='utf-8'))
def gabung(d):
    out={}
    for f in sorted((r/d).glob('*.json')): out.update(json.loads(f.read_text(encoding='utf-8')))
    return out
def aksi(): return {f"{f.stem}.{k}":v for f in (r/'pustaka/aksi_kegiatan').glob('*.json') for k,v in json.loads(f.read_text(encoding='utf-8')).items()}
