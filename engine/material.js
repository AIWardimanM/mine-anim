// Material hidup: gundukan yang bisa digali + air/lumpur beriak
function gundukan(warna,R=5,H=3.5,n=48){const geo=new THREE.PlaneGeometry(R*2.6,R*2.6,n,n);geo.rotateX(-Math.PI/2);
 const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:warna,flatShading:true,side:2})),p=geo.attributes.position,sel=R*2.6/n,N=n+1;
 const reset=()=>{for(let i=0;i<p.count;i++){const d=Math.hypot(p.getX(i),p.getZ(i));p.setY(i,d<R?H*(1-d/R)+.12*Math.sin(i*7.3):-.05)}up()};
 const up=()=>{p.needsUpdate=true;geo.computeVertexNormals()};
 // gali di (x,z) lokal; longsor meratakan sisi yang terlalu curam
 const gali=(x,z,r,laju)=>{for(let i=0;i<p.count;i++){const d=Math.hypot(p.getX(i)-x,p.getZ(i)-z);if(d<r&&p.getY(i)>0)p.setY(i,Math.max(0,p.getY(i)-laju*(1-d/r)))}longsor();up()};
 function longsor(){const max=sel*.9;for(let i=0;i<p.count;i++)for(const j of[i+1,i+N]){if(j>=p.count||(j===i+1&&j%N===0))continue;const b=p.getY(i)-p.getY(j),l=(Math.abs(b)-max)/2;
   if(l>0){const s=Math.sign(b)*l;p.setY(i,p.getY(i)-s);p.setY(j,p.getY(j)+s)}}}
 reset();return{mesh,gali,reset}}
const CAIR={ // warna, tinggi gelombang, kecepatan, aliran, opasitas
 air_sump:[0x2a6f8f,.12,1.5,0,.85],air_genangan:[0x5b8fa8,.04,1,0,.7],air_keruh:[0x9a7b4f,.1,1.4,.5,.92],
 air_slurry:[0x6e5a45,.07,2,3,1],lumpur_sump:[0x4a3a2a,.09,.5,.2,1]};
function cairan(jenis,w=10,d=8){const[c,amp,v,alir,op]=CAIR[jenis],geo=new THREE.PlaneGeometry(w,d,40,32);geo.rotateX(-Math.PI/2);
 const p=geo.attributes.position,col=new Float32Array(p.count*3),dasar=new THREE.Color(c),t0=new THREE.Color();geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 if(jenis==='air_genangan')for(let i=0;i<p.count;i++){const x=p.getX(i)/(w/2),z=p.getZ(i)/(d/2),r=Math.hypot(x,z),a=Math.atan2(z,x),m=.85+.15*Math.sin(a*3)*Math.cos(a*2);if(r>m){p.setX(i,p.getX(i)*m/r);p.setZ(i,p.getZ(i)*m/r)}}
 const mesh=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({vertexColors:true,transparent:op<1,opacity:op,shininess:jenis==='lumpur_sump'?15:90,flatShading:true,side:2}));
 const gerakAir=t=>{for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.sin(x*1.3-t*(v+alir))+Math.sin(z*1.9+t*v*.8);p.setY(i,amp*a*.5+.15);
   t0.copy(dasar).offsetHSL(0,0,.05*Math.sin((x-t*alir)*2.2+Math.sin(z*2+t))).toArray(col,i*3)}p.needsUpdate=geo.attributes.color.needsUpdate=true;geo.computeVertexNormals()};
 gerakAir(0);mesh.onBeforeRender=()=>gerakAir(performance.now()/1000);return mesh}
for(const j in CAIR)ASSETS[j]=()=>{const g=new THREE.Group();g.add(cairan(j));return g};
