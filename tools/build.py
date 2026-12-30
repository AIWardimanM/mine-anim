"""python tools/build.py projects/contoh  ->  dist/contoh.html"""
import sys,json,pathlib,numpy as np
from muat import gabung,aksi
from model import tanam
from scipy.interpolate import griddata
root=pathlib.Path(__file__).resolve().parent.parent
p=pathlib.Path(sys.argv[1]).resolve()
S=json.loads((p/'project.json').read_text(encoding='utf-8'))
f=p/'topografi.csv'
if not f.exists(): f=p/'topografi.csv.gz'
a=np.loadtxt(f,delimiter=',',skiprows=1)
ox,oy=a[:,0].min(),a[:,1].min(); c=S.get('cell',5)
xs=np.arange(0,a[:,0].max()-ox+1e-6,c); ys=np.arange(0,a[:,1].max()-oy+1e-6,c)
X,Y=np.meshgrid(xs,ys[::-1])
Z=griddata((a[:,0]-ox,a[:,1]-oy),a[:,2],(X,Y),method='linear')
N=griddata((a[:,0]-ox,a[:,1]-oy),a[:,2],(X,Y),method='nearest')
Z=np.where(np.isnan(Z),N,Z)
loc=lambda l:[[x-ox,y-oy] for x,y in l]
for f in S['phases']:
    for k in ('polygon','line'):
        if k in f: f[k]=loc(f[k])
for u in S['units']: u['path']=loc(u['path'])
data={'catalog':json.loads((root/'assets/catalog.json').read_text(encoding='utf-8')),
 'motions':gabung('pustaka/gerakan_dasar'),'aksi':aksi(),
 'seragam':{d.name:json.loads((d/'seragam.json').read_text(encoding='utf-8')) for d in (root/'assets/models/H_pengawas').iterdir() if d.is_dir()},
 'scenario':S,'grid':{'nx':len(xs),'ny':len(ys),'cell':c,'z':np.round(Z,2).ravel().tolist()},
 'glossary':json.loads((root/'pustaka/glosarium/glosarium.json').read_text(encoding='utf-8'))}
cat=data['catalog']; pakai={u['asset'] for u in S['units']}; pakai|={cat.get(a,{}).get('dasar',a) for a in pakai}
mutu=sys.argv[2] if len(sys.argv)>2 else S.get('mutu','ld')
if mutu not in ('ld','hd','auto'): sys.exit('mutu: ld, hd, atau auto')
data['models']=tanam(cat,pakai,mutu)
html=(root/'engine/template.html').read_text(encoding='utf-8').replace('/*ASSETS*/','\n'.join((root/'engine'/n).read_text(encoding='utf-8') for n in ('assets.js','vegetasi.js','dummy.js','dummy_area.js','material.js','jalan.js','alat.js','karakter.js','pemuat.js'))).replace('/*DATA*/null',json.dumps(data).replace('</','<\\/'))
(root/'dist').mkdir(exist_ok=True); out=root/'dist'/f'{p.name}.html'; out.write_text(html,encoding='utf-8'); print(out,f'mutu={mutu}',f'{out.stat().st_size/1e6:.1f} MB')
