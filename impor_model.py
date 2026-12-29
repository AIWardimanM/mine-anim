"""Ubah unduhan Sketchfab (.zip / folder glTF / .glb) menjadi .glb sesuai aturan repo.
python tools/impor_model.py unduhan.zip --daftar
python tools/impor_model.py unduhan.zip assets/models/B_angkut_kendaraan/B_dump_truck_komatsu-hd785_v01.glb --panjang 10 --putar 90 --nama "Bak=vessel,Wheel_FL=roda_fl" --tekstur 512"""
import argparse,io,json,pathlib,struct,tempfile,zipfile,base64,urllib.parse,numpy as np
from PIL import Image
a=argparse.ArgumentParser(); a.add_argument('masuk'); a.add_argument('keluar',nargs='?'); a.add_argument('--daftar',action='store_true')
a.add_argument('--panjang',type=float,help='sisi mendatar terpanjang (m)'); a.add_argument('--putar',type=float,default=0,help='derajat, agar hadap +X')
a.add_argument('--nama',default=''); a.add_argument('--tekstur',type=int,default=512); a.add_argument('--boleh-commit',action='store_true'); o=a.parse_args()
m=pathlib.Path(o.masuk)
if m.suffix.lower()=='.zip':
    t=tempfile.mkdtemp(); zipfile.ZipFile(m).extractall(t); m=pathlib.Path(t)
if m.is_dir(): m=next(f for f in m.rglob('*') if f.suffix.lower() in ('.gltf','.glb'))
raw=m.read_bytes(); bin0=b''
if m.suffix.lower()=='.glb':
    n=struct.unpack_from('<I',raw,12)[0]; J=json.loads(raw[20:20+n]); bin0=raw[28+n:]
else: J=json.loads(raw)
if 'KHR_draco_mesh_compression' in J.get('extensionsRequired',[]): raise SystemExit('Model memakai Draco; buka dan ekspor ulang lewat Blender.')
N=J.get('nodes',[])
if o.daftar:
    print('\n'.join(x.get('name',f'(node {i})') for i,x in enumerate(N))); raise SystemExit
if not o.keluar: raise SystemExit('Isi nama file keluaran.')
def baca(uri):
    if uri.startswith('data:'): return base64.b64decode(uri.split(',',1)[1])
    return (m.parent/urllib.parse.unquote(uri)).read_bytes()
# satukan semua buffer dan gambar
data=bytearray(); awal=[]
def taruh(b):
    data.extend(b'\0'*(-len(data)%4)); p=len(data); data.extend(b); return p
for b in J.get('buffers',[]): awal.append(taruh(baca(b['uri']) if 'uri' in b else bin0[:b['byteLength']]))
V=J.setdefault('bufferViews',[])
for v in V: v['byteOffset']=awal[v['buffer']]+v.get('byteOffset',0); v['buffer']=0
for g in J.get('images',[]):
    if 'uri' in g:
        im=Image.open(io.BytesIO(baca(g.pop('uri')))); im.thumbnail((o.tekstur,o.tekstur)); s=io.BytesIO()
        alfa=im.mode in ('RGBA','LA','P'); (im.convert('RGBA') if alfa else im.convert('RGB')).save(s,'PNG' if alfa else 'JPEG')
        b=s.getvalue(); V.append({'buffer':0,'byteOffset':taruh(b),'byteLength':len(b)}); g.update(bufferView=len(V)-1,mimeType='image/png' if alfa else 'image/jpeg')
# ganti nama node
for p in filter(None,o.nama.split(',')):
    lama,baru=p.split('=',1); cocok=[x for x in N if x.get('name')==lama]
    if not cocok: raise SystemExit(f'Node tidak ditemukan: {lama}')
    for x in cocok: x['name']=baru
# hitung ukuran, lalu bungkus dengan node skala/putar/dasar
def mat(x):
    if 'matrix' in x: return np.array(x['matrix'],float).reshape(4,4).T
    qx,qy,qz,w=x.get('rotation',[0,0,0,1]); M=np.eye(4)
    M[:3,:3]=np.array([[1-2*(qy*qy+qz*qz),2*(qx*qy-qz*w),2*(qx*qz+qy*w)],[2*(qx*qy+qz*w),1-2*(qx*qx+qz*qz),2*(qy*qz-qx*w)],[2*(qx*qz-qy*w),2*(qy*qz+qx*w),1-2*(qx*qx+qy*qy)]])@np.diag(x.get('scale',[1,1,1]))
    M[:3,3]=x.get('translation',[0,0,0]); return M
sc=J['scenes'][J.get('scene',0)]; pts=[]
r=np.radians(o.putar); R=np.eye(4); R[0,0]=R[2,2]=np.cos(r); R[0,2]=np.sin(r); R[2,0]=-np.sin(r)
def jalan(i,P):
    x=N[i]; P=P@mat(x)
    if 'mesh' in x:
        for pr in J['meshes'][x['mesh']]['primitives']:
            ac=J['accessors'][pr['attributes']['POSITION']]; lo,hi=ac['min'],ac['max']
            for k in range(8): pts.append((P@[*[hi[j] if k>>j&1 else lo[j] for j in range(3)],1])[:3])
    for c in x.get('children',[]): jalan(c,P)
for i in sc['nodes']: jalan(i,R)
lo,hi=np.min(pts,0),np.max(pts,0); s=o.panjang/max(hi[0]-lo[0],hi[2]-lo[2]) if o.panjang else 1
t=[-(lo[0]+hi[0])/2*s,-lo[1]*s,-(lo[2]+hi[2])/2*s]
N.append({'name':'putar','rotation':[0,float(np.sin(r/2)),0,float(np.cos(r/2))],'children':sc['nodes']})
N.append({'name':'akar','scale':[s,s,s],'translation':[float(v) for v in t],'children':[len(N)-1]}); sc['nodes']=[len(N)-1]
data.extend(b'\0'*(-len(data)%4)); J['buffers']=[{'byteLength':len(data)}]
j=json.dumps(J,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
out=pathlib.Path(o.keluar); out.parent.mkdir(parents=True,exist_ok=True)
out.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(j)+len(data))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data)
if not o.boleh_commit:
    g=pathlib.Path(__file__).resolve().parent.parent/'.gitignore'
    g.write_text(g.read_text()+f'\n{out.name}\n') if out.name not in g.read_text() else None
print(f'{out} {out.stat().st_size/1e6:.2f} MB, ukuran asli {np.round(hi-lo,2)}, skala {s:.4f}'+('' if o.boleh_commit else ' (masuk .gitignore)'))
