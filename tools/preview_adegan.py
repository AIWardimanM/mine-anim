"""python tools/preview_adegan.py -> dist/preview-gali.html (gali, muat, air/lumpur)"""
import pathlib
r=pathlib.Path(__file__).resolve().parent.parent
js='\n'.join((r/'engine'/f).read_text(encoding='utf-8') for f in ('assets.js','material.js','adegan.js'))
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;background:#bcd;font:16px sans-serif;overflow:hidden"><div style="position:fixed;top:8px;left:8px">
<select id="m"><option value="8a5a32">Overburden</option><option value="4b3018">Top soil</option><option value="161616">Batubara</option><option value="4a3a2a">Lumpur</option><option value="2e1c10">Gambut</option></select>
<select id="a"></select></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>/*J*/
const $=i=>document.getElementById(i),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,1,500);sc.add(new THREE.HemisphereLight(0xffffff,0x665544,.9));const L=new THREE.DirectionalLight(0xffffff,.6);L.position.set(5,10,8);sc.add(L);
const tanah=new THREE.Mesh(new THREE.BoxGeometry(60,.2,60),new THREE.MeshLambertMaterial({color:0xb58a5c}));tanah.position.y=-.2;sc.add(tanah);
let A,air;function mulai(){if(A)sc.remove(A.grup);A=adegan(sc,parseInt($('m').value,16))}
function sump(){if(air)sc.remove(air);air=cairan($('a').value,11,9);air.position.set(-11,0,3);sc.add(air)}
for(const j in CAIR)$('a').add(new Option(j.replace('_',' '),j));$('m').onchange=mulai;$('a').onchange=sump;mulai();sump();
let az=.5,x;R.domElement.style.touchAction='none';R.domElement.onpointerdown=e=>x=e.clientX;onpointerup=()=>x=null;onpointermove=e=>{if(x!=null){az-=(e.clientX-x)*.008;x=e.clientX}};
(function f(ms){A.step((ms||0)/1000);const d=34*Math.max(1,1.3/cam.aspect);cam.position.set(Math.sin(az)*d,d*.65,Math.cos(az)*d);cam.lookAt(-1,1,0);R.render(sc,cam);requestAnimationFrame(f)})(0);
</script>'''
(r/'dist').mkdir(exist_ok=True)
(r/'dist/preview-gali.html').write_text(html.replace('/*J*/',js),encoding='utf-8'); print('dist/preview-gali.html')
