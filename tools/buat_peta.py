"""python tools/buat_peta.py -> index provinsi, SVG (2D), GLB (3D), dist/preview-peta.html"""
import json,pathlib,re,trimesh
from shapely.geometry import shape
r=pathlib.Path(__file__).resolve().parent.parent; d=r/'assets/peta/indonesia'
idx,polys=[],[]
for f in json.loads((d/'provinsi.geojson').read_text(encoding='utf-8'))['features']:
    p=f['properties']; nama=p['PROVINSI']; g=shape(f['geometry']).buffer(0); i=re.sub(r'\W+','_',nama.lower())
    ps=[q for q in getattr(g,'geoms',[g]) if q.area>.001] or [g]
    big=max(ps,key=lambda q:q.area); c=big.representative_point()
    idx.append({"id":i,"kode":p['KODE_PROV'],"nama":nama,"pusat":[round(c.x,3),round(c.y,3)],"batas":[round(v,3) for v in g.bounds]})
    polys+=[(i,q) for q in ps]
(d/'provinsi_index.json').write_text(json.dumps(idx,indent=1,ensure_ascii=False),encoding='utf-8')
ring=lambda q:'M'+'L'.join(f'{x:.2f},{-y:.2f}' for x,y in q.exterior.coords)+'Z'
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="94.5 -7 47 19" width="1410" height="570">'
for p in idx:
    svg+=f'<g id="prov_{p["id"]}" fill="#4f8a4b" stroke="#fff" stroke-width="0.04"><title>{p["nama"]}</title>'+''.join(f'<path d="{ring(q)}"/>' for i,q in polys if i==p['id'])+'</g>'
svg+=''.join(f'<text x="{p["pusat"][0]}" y="{-p["pusat"][1]}" font-size="0.45" text-anchor="middle" fill="#000">{p["nama"]}</text>' for p in idx)
(d/'indonesia_2d.svg').write_text(svg+'</svg>',encoding='utf-8')
sc=trimesh.Scene()
for n,(i,q) in enumerate(polys):
    m=trimesh.creation.extrude_polygon(q,height=.5); m.apply_translation([-118,2,0]); m.apply_transform(trimesh.transformations.rotation_matrix(-1.5707963,[1,0,0]))
    sc.add_geometry(m,node_name=f'prov_{i}_{n}')
sc.export(d/'indonesia_3d.glb')
D=json.dumps({"idx":idx,"poly":[[i,[[round(x,2),round(y,2)] for x,y in q.exterior.coords]] for i,q in polys]})
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#1b3a5c;font:16px sans-serif;overflow:hidden">
<select id="s" style="position:fixed;top:8px;left:8px;font-size:18px"><option value="">Seluruh Indonesia</option></select><div id="n" style="position:fixed;bottom:16px;left:16px;color:#fff;font:bold 24px sans-serif"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>
const D=/*D*/null,R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,.1,500),ms=[],$=i=>document.getElementById(i);sc.add(new THREE.HemisphereLight(0xffffff,0x333333,1));
for(const[id,a]of D.poly){const m=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(a.map(p=>new THREE.Vector2(p[0]-118,p[1]+2))),{depth:.4,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:0x4f8a4b}));m.rotation.x=-Math.PI/2;m.userData.id=id;sc.add(m);ms.push(m);m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,60),new THREE.LineBasicMaterial({color:0xffffff})))}
for(const p of D.idx)$('s').add(new Option(p.nama,p.id));
const t=new THREE.Vector3(),goal=new THREE.Vector3();let dist,now;
function fokus(id){const p=D.idx.find(q=>q.id===id);const[a,b,c,d]=p?p.batas:[95,-11,141,6];goal.set((a+c)/2-118,0,-((b+d)/2+2));
 const h=Math.tan(20*Math.PI/180)*2;dist=Math.max((c-a)/(h*cam.aspect),(d-b)/h,2)*1.25;ms.forEach(m=>m.material.color.set(m.userData.id===id?0xf2b705:0x4f8a4b));$('n').textContent=p?p.nama:'Indonesia';$('s').value=p?p.id:'';history.replaceState(null,'','#'+(p?p.id:''))}
$('s').onchange=()=>fokus($('s').value);fokus(location.hash.slice(1));t.copy(goal);now=dist;
(function f(){t.lerp(goal,.06);now+=(dist-now)*.06;cam.position.set(t.x,now*.8,t.z+now*.6);cam.lookAt(t);R.render(sc,cam);requestAnimationFrame(f)})();
</script>'''.replace('/*D*/null',D)
(r/'dist').mkdir(exist_ok=True); (r/'dist/preview-peta.html').write_text(html,encoding='utf-8'); print(len(idx),'provinsi')
