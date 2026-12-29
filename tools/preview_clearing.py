"""python tools/preview_clearing.py -> dist/preview-clearing.html (land clearing di lahan gambut / mangrove)"""
import pathlib
r=pathlib.Path(__file__).resolve().parent.parent
js='\n'.join((r/'engine'/f).read_text(encoding='utf-8') for f in ('assets.js','vegetasi.js'))
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:#bcd;overflow:hidden;touch-action:none"><select id="s" style="position:fixed;top:8px;left:8px;font-size:18px"><option value="hutan">Hutan</option><option value="mangrove">Mangrove</option></select>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>/*J*/
const $=i=>document.getElementById(i),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,1,500);sc.add(new THREE.HemisphereLight(0xffffff,0x554433,1));
const tanah=new THREE.Mesh(new THREE.BoxGeometry(90,.4,70),new THREE.MeshLambertMaterial({color:0x3a2616}));tanah.position.y=-.2;sc.add(tanah);
const dz=ASSETS.dozer();dz.scale.setScalar(1.3);sc.add(dz);let pohon=[],t0=null;
function mulai(){pohon.forEach(p=>sc.remove(p.o));pohon=[];const jenis=HABITAT[$('s').value];for(let i=0;i<150;i++){const o=ASSETS[jenis[i%jenis.length]]();o.position.set(-34+(i%15)*4.8+Math.sin(i*7)*1.5,0,-22+Math.floor(i/15)*4.8+Math.cos(i*5)*1.5);o.rotation.order='YXZ';sc.add(o);pohon.push({o,jatuh:null})}t0=null}
$('s').onchange=mulai;mulai();let az=.5,x;onpointerdown=e=>x=e.clientX;onpointerup=()=>x=null;onpointermove=e=>{if(x!=null){az-=(e.clientX-x)*.008;x=e.clientX}};
(function f(ms){t0??=ms||0;const t=((ms||0)-t0)/1000,lajur=Math.floor(t/12),maju=lajur%2===0,u=(t%12)/12,px=(maju?-42+84*u:42-84*u),pz=-20+(lajur%6)*8;
 if(lajur>=6){mulai();requestAnimationFrame(f);return}
 dz.position.set(px,0,pz);dz.rotation.y=maju?0:Math.PI;gerak(dz,{durasi:3,tracks:{'blade.py':[[0,0],[.5,-.3],[1,0]]}},t);
 for(const p of pohon){const dx=p.o.position.x-px,dzz=p.o.position.z-pz;if(p.jatuh===null&&Math.abs(dzz)<4&&Math.abs(dx)<6){p.jatuh=t;p.o.rotation.y=(maju?Math.PI/2:-Math.PI/2)+Math.sin(p.o.position.x)*.5}
  if(p.jatuh!==null)p.o.rotation.x=sudutRebah((t-p.jatuh)/1.8)}
 const d=75*Math.max(1,1.2/cam.aspect);cam.position.set(Math.sin(az)*d,d*.6,Math.cos(az)*d);cam.lookAt(0,0,0);R.render(sc,cam);requestAnimationFrame(f)})();
</script>'''
(r/'dist').mkdir(exist_ok=True)
(r/'dist/preview-clearing.html').write_text(html.replace('/*J*/',js),encoding='utf-8'); print('dist/preview-clearing.html')
