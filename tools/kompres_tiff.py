"""DEM  : python tools/kompres_tiff.py dem dem.tif topografi.csv.gz --cell 5
Foto : python tools/kompres_tiff.py foto ortofoto.tif foto.jpg --lebar 4096
Koordinat harus dalam meter (mis. UTM)."""
import argparse,gzip,json,os,numpy as np,rasterio
from rasterio.enums import Resampling
from PIL import Image
a=argparse.ArgumentParser(); a.add_argument('mode',choices=['dem','foto']); a.add_argument('masuk'); a.add_argument('keluar')
a.add_argument('--cell',type=float,default=5); a.add_argument('--lebar',type=int,default=4096); o=a.parse_args()
with rasterio.open(o.masuk) as s:
    if s.crs and s.crs.is_geographic: raise SystemExit('CRS masih derajat; ubah ke UTM dulu.')
    if s.transform.b or s.transform.d: raise SystemExit('Raster berotasi belum didukung.')
    b=s.bounds
    w=round((b.right-b.left)/o.cell) if o.mode=='dem' else min(o.lebar,s.width)
    h=max(1,round(w*(b.top-b.bottom)/(b.right-b.left)))
    if o.mode=='dem':
        z=s.read(1,out_shape=(h,w),resampling=Resampling.average,masked=True)
        dx,dy=(b.right-b.left)/w,(b.top-b.bottom)/h
        with gzip.open(o.keluar,'wt') as f:
            f.write('x,y,z\n')
            for (j,i),v in np.ndenumerate(z.filled(np.nan)):
                if np.isfinite(v): f.write(f'{b.left+(i+.5)*dx:.2f},{b.top-(j+.5)*dy:.2f},{v:.2f}\n')
    else:
        rgb=s.read([1,2,3],out_shape=(3,h,w),resampling=Resampling.average)
        if rgb.dtype!=np.uint8: raise SystemExit('Foto harus 8-bit.')
        Image.fromarray(rgb.transpose(1,2,0)).save(o.keluar,quality=80)
        with open(o.keluar+'.json','w') as f: json.dump({'batas':list(b),'crs':str(s.crs)},f)
print(f'{os.path.getsize(o.masuk)/1e6:.2f} MB -> {os.path.getsize(o.keluar)/1e6:.2f} MB')
