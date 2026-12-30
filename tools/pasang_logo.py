"""python tools/pasang_logo.py  -> tempel PNG resmi dari H_pengawas/mip/logo/ ke GLB karakter.
Nama file: logo_dada_kiri.png, logo_dada_kanan.png, logo_punggung.png, logo_lengan_kanan.png, logo_helm.png"""
import json,struct,pathlib
d=pathlib.Path(__file__).resolve().parent.parent/'assets/models/H_pengawas/mip'
for f in d.glob('*.glb'):
    raw=f.read_bytes(); n=struct.unpack_from('<I',raw,12)[0]; J=json.loads(raw[20:20+n]); data=bytearray(raw[28+n:]); ada=0
    for m in J['materials']:
        p=d/'logo'/f"{m.get('name','')}.png"
        if not p.exists(): continue
        b=p.read_bytes(); data.extend(b'\0'*(-len(data)%4)); J['bufferViews'].append({'buffer':0,'byteOffset':len(data),'byteLength':len(b)}); data.extend(b)
        J.setdefault('images',[]).append({'bufferView':len(J['bufferViews'])-1,'mimeType':'image/png'}); J.setdefault('textures',[]).append({'source':len(J['images'])-1})
        m['pbrMetallicRoughness'].update(baseColorTexture={'index':len(J['textures'])-1},baseColorFactor=[1,1,1,1]); m['alphaMode']='BLEND'; ada+=1
    if not ada: continue
    data.extend(b'\0'*(-len(data)%4)); J['buffers'][0]['byteLength']=len(data); j=json.dumps(J,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
    f.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(j)+len(data))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data); print(f.name,ada,'logo')
