"""python tools/preview_karakter.py -> dist/preview-karakter.html"""
import pathlib,json
from muat import gabung
r=pathlib.Path(__file__).resolve().parent.parent
js='\n'.join((r/'engine'/f).read_text(encoding='utf-8') for f in ('assets.js','karakter.js'))
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:#dfe5ea;overflow:hidden;touch-action:none"><div style="position:fixed;top:8px;left:8px"><select id="k"></select><select id="g"></select><select id="h"></select><label><input type="checkbox" id="wj">Wajah</label><label><input type="checkbox" id="ht">HT</label><label><input type="checkbox" id="kc">Kacamata</label><label><input type="checkbox" id="st">Sarung</label></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>/*J*/
const MO=/*M*/null,$=i=>document.getElementById(i),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(devicePixelRatio);R.setSize(innerWidth,innerHeight);R.outputEncoding=THREE.sRGBEncoding;document.body.appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,innerWidth/innerHeight,.1,100);sc.add(new THREE.HemisphereLight(0xffffff,0x666666,.8));const L=new THREE.DirectionalLight(0xffffff,.7);L.position.set(4,5,3);sc.add(L,new THREE.GridHelper(6,12));
for(const k in KARAKTER)$('k').add(new Option(k.replace('pekerja_mip_','').replace(/_/g,' '),k));for(const k in MO)if(k.startsWith('pekerja.'))$('g').add(new Option(k.split('.')[1],k));for(const k in HELM)$('h').add(new Option(k));
let o;function pilih(){if(o)sc.remove(o);o=karakter({...KARAKTER[$('k').value],helm:$('h').value,ht:$('ht').checked,kacamata:$('kc').checked,sarung:$('st').checked});sc.add(o)}
for(const i of['k','g','h','ht','kc','st'])$(i).onchange=pilih;pilih();let az=1.2,x;R.domElement.onpointerdown=e=>x=e.clientX;onpointerup=()=>x=null;onpointermove=e=>{if(x!=null){az-=(e.clientX-x)*.01;x=e.clientX}};
(function f(t){gerak(o,MO[$('g').value],(t||0)/1000);const wj=$("wj").checked,d=wj?1.15:4.2*Math.max(1,.8/cam.aspect),ty=wj?1.63:.92;cam.position.set(Math.sin(az)*d,wj?ty:1.3,Math.cos(az)*d);cam.lookAt(0,ty,0);R.render(sc,cam);requestAnimationFrame(f)})(0);
</script>'''
(r/'dist').mkdir(exist_ok=True)
(r/'dist/preview-karakter.html').write_text(html.replace('/*J*/',js).replace('/*M*/null',json.dumps(gabung('pustaka/gerakan_dasar'))),encoding='utf-8'); print('dist/preview-karakter.html')
