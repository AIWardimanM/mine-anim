"""Pilih file .glb asli (bukan dummy): versi tertinggi, mutu ld | hd | auto."""
import base64,re
from muat import r
def cari(cat,mutu='ld'):
    ada={}
    pecah=lambda s:re.match(r'(.*?_v(\d+))(?:_(hd|ld))?$',s)
    files=[f for f in (r/'assets/models').rglob('*.glb') if '_dummy_' not in f.stem and pecah(f.stem)]
    for f in sorted(files,key=lambda f:int(pecah(f.stem)[2])):
        x=pecah(f.stem); n,q=x[1],x[3] or ''
        w=re.match(r'H_pekerja_([a-z0-9]+)_[a-z0-9-]+_v\d+$',n)
        if w and not any(n.rsplit('_v',1)[0]==v.get('file','').split('/')[-1].rsplit('_v',1)[0] for v in cat.values()): ada.setdefault(f'pekerja|{w[1]}',{})[q]=f; continue
        for i,v in cat.items():
            if 'file' in v: pola=re.escape(re.sub(r'_v\d+\.glb$','',v['file'].split('/')[-1]))
            else: pola=('V' if v['grup']=='vegetasi' else v['grup'])+f'_{i}_[a-z0-9-]+'
            if re.match(pola+r'_v\d+$',n): ada.setdefault(i,{})[q]=f
    urut=('hd','','ld') if mutu=='hd' else ('ld','','hd')
    out={k:next(d[q] for q in urut if q in d) for k,d in ada.items()}
    if mutu=='auto':
        out.update({k+'#hd':d['hd'] for k,d in ada.items() if 'hd' in d and d['hd']!=out[k]})
    return out
def tanam(cat,pakai=None,mutu='ld'):
    return {k:base64.b64encode(f.read_bytes()).decode() for k,f in cari(cat,mutu).items() if pakai is None or re.split(r'[|#]',k)[0] in pakai}
