"""Perkecil DXF menjadi .json.gz
python tools/kompres_dxf.py desain.dxf garis.json.gz [--toleransi 0.5] [--layer PIT,JALAN]"""
import argparse,gzip,json,os,ezdxf
def dp(p,t):  # Douglas-Peucker (XY)
    if len(p)<3: return p
    keep={0,len(p)-1}; st=[(0,len(p)-1)]
    while st:
        a,b=st.pop(); ax,ay=p[a][:2]; dx,dy=p[b][0]-ax,p[b][1]-ay; L=(dx*dx+dy*dy)**.5
        best,m=0,None
        for i in range(a+1,b):
            px,py=p[i][0]-ax,p[i][1]-ay
            d=abs(dx*py-dy*px)/L if L else (px*px+py*py)**.5
            if d>best: best,m=d,i
        if best>t: keep.add(m); st+=[(a,m),(m,b)]
    return [p[i] for i in sorted(keep)]
a=argparse.ArgumentParser(); a.add_argument('masuk'); a.add_argument('keluar')
a.add_argument('--toleransi',type=float,default=.5); a.add_argument('--layer'); o=a.parse_args()
pilih=set(o.layer.split(',')) if o.layer else None; out={}; skip={}
for e in ezdxf.readfile(o.masuk).modelspace():
    t=e.dxftype(); lay=e.dxf.layer
    if pilih and lay not in pilih: continue
    if t=='LWPOLYLINE': p=[(x,y,e.dxf.elevation) for x,y in e.get_points('xy')]; tutup=e.closed
    elif t=='POLYLINE' and (e.is_2d_polyline or e.is_3d_polyline): p=[tuple(v.dxf.location) for v in e.vertices]; tutup=e.is_closed
    elif t=='LINE': p=[tuple(e.dxf.start),tuple(e.dxf.end)]; tutup=False
    else: skip[t]=skip.get(t,0)+1; continue
    if tutup and p: p.append(p[0])
    out.setdefault(lay,[]).append([[round(v,2) for v in q] for q in dp(p,o.toleransi)])
with gzip.open(o.keluar,'wt') as f: json.dump(out,f,separators=(',',':'))
print(f'{os.path.getsize(o.masuk)/1e6:.2f} MB -> {os.path.getsize(o.keluar)/1e6:.2f} MB; dilewati: {skip}')
