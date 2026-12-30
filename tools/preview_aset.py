"""python tools/preview_aset.py -> dist/preview-aset.html (semua aset dan gerakan)"""
import pathlib,json
from muat import gabung,baca
from model import tanam
r=pathlib.Path(__file__).resolve().parent.parent
js='\n'.join((r/'engine'/f).read_text(encoding='utf-8') for f in ('assets.js','vegetasi.js','dummy.js','dummy_area.js','material.js','jalan.js','alat.js','karakter.js','pemuat.js'))
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:#dde;font:16px sans-serif"><select id="s" style="margin:8px;font-size:18px;max-width:95%"></select><div id="v"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script><script>/*A*/</script><script>
(async()=>{await siapkan(/*G*/null);
const MO=/*M*/null,CA=/*C*/null;lengkapi(CA);const R=new THREE.WebGLRenderer({antialias:true,alpha:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,500),$=i=>document.getElementById(i);
const n=Math.min(innerWidth,700);R.setSize(n,n);$('v').appendChild(R.domElement);sc.add(new THREE.HemisphereLight(0xffffff,0x666666,1),new THREE.GridHelper(30,30));
for(const a in CA){const d=CA[a].dasar||a,g=Object.keys(MO).filter(k=>k.startsWith(d+'.'));for(const k of g.length?g:[''])$('s').add(new Option(a+(k?' | '+k.split('.')[1]:'')+' ('+CA[a].status+')',a+'|'+k))}
let o,m;function pilih(){if(o)sc.remove(o);const[a,k]=$('s').value.split('|');m=MO[k];o=buatAset(a,CA);sc.add(o);
const s=new THREE.Box3().setFromObject(o),d=Math.max(3,s.getSize(new THREE.Vector3()).length()*1.6),t=s.getCenter(new THREE.Vector3());cam.position.set(d*.6,d*.45,d*.7);cam.lookAt(t)}
$('s').onchange=pilih;pilih();(function f(t){gerak(o,m,t/1000);R.render(sc,cam);requestAnimationFrame(f)})(0);
})();
</script>'''
(r/'dist').mkdir(exist_ok=True)
(r/'dist/preview-aset.html').write_text(html.replace('/*A*/',js).replace('/*G*/null',json.dumps(tanam(baca('assets/catalog.json')))).replace('/*M*/null',json.dumps(gabung('pustaka/gerakan_dasar'))).replace('/*C*/null',json.dumps(baca('assets/catalog.json'))),encoding='utf-8')
print('dist/preview-aset.html')
