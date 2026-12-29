"""python tools/preview_jalan.py -> dist/preview-jalan.html (jenis jalan dan rambu)"""
import pathlib
r=pathlib.Path(__file__).resolve().parent.parent
js='\n'.join((r/'engine'/f).read_text(encoding='utf-8') for f in ('assets.js','jalan.js'))
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:#bcd;overflow:hidden"><select id="s" style="position:fixed;top:8px;left:8px;font-size:18px"></select>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>/*J*/
const $=i=>document.getElementById(i),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,.5,800),ray=new THREE.Raycaster();sc.add(new THREE.HemisphereLight(0xffffff,0x665544,1));
for(const k of[...Object.keys(JALAN),'jalan_persimpangan',...Object.keys(RAMBU)])$('s').add(new Option(k.replace(/_/g,' '),k));
let o,dt,sign;function pilih(){if(o)sc.remove(o);if(dt)sc.remove(dt);const k=$('s').value;sign=k in RAMBU;o=ASSETS[k]();sc.add(o);o.updateMatrixWorld(true);dt=null;
 if(!sign&&k!=='jalan_tikungan'){dt=ASSETS.dump_truck();dt.scale.setScalar(2);sc.add(dt)}}
$('s').onchange=pilih;pilih();
(function f(ms){const t=(ms||0)/1000;if(dt){const x=(t*8%70)-35,z=$('s').value==='jalan_satu_arah'?0:6;const tinggi=a=>{ray.set(new THREE.Vector3(a,60,z),new THREE.Vector3(0,-1,0));const h=ray.intersectObject(o.children[0])[0];return h?h.point.y:1};
  const a=tinggi(x-5),b=tinggi(x+5);dt.position.set(x,(a+b)/2,z);dt.rotation.z=Math.atan2(b-a,10);gerak(dt,{durasi:1.5,tracks:{'roda*.rz':[[0,0],[1,-360]]}},t)}
 const d=sign?9:85*Math.max(1,1.2/cam.aspect);cam.position.set(sign?d*.3:-d*.7,sign?3.5:d*.55,sign?d:d*.6);cam.lookAt(0,sign?2:1,0);R.render(sc,cam);requestAnimationFrame(f)})(0);
</script>'''
(r/'dist').mkdir(exist_ok=True)
(r/'dist/preview-jalan.html').write_text(html.replace('/*J*/',js),encoding='utf-8'); print('dist/preview-jalan.html')
