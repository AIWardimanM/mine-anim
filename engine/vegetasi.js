// Vegetasi prosedural (bentuk stilasi, bukan replika botani). Titik asal di pangkal batang.
const VEG={ // [tinggi batang, jari batang, warna batang, warna daun, jenis tajuk, lebar]
 meranti:[7,.22,0x8b7358,0x2f6b2a,'kubah',2.2],kapur:[8,.2,0x9a8a74,0x3f7a55,'kubah',1.8],
 ulin:[5.5,.3,0x4a3528,0x1f4d22,'kubah',1.9],tarap:[4,.18,0x7a6a50,0x4f8a2a,'kubah',2.4],
 mahang:[3.5,.1,0x8a8a70,0x78a83a,'payung',1.8],nipah:[.3,.25,0x5a4a30,0x5f8f2f,'pelepah',3.6],
 bakau:[3,.14,0x6b4a3a,0x2e5e38,'akar',1.5],pedada:[3.5,.2,0x7a6a5a,0x5a8a5a,'napas',2]};
const HABITAT={hutan:['meranti','kapur','ulin','tarap','mahang'],mangrove:['bakau','pedada','nipah']};
function geoPohon(id){const[h,r,cb,cd,jenis,w]=VEG[id],pos=[],col=[],c=new THREE.Color();
 const add=(g,warna,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=[1,1,1])=>{const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(...s));
  const n=g.index?g.toNonIndexed():g;n.applyMatrix4(m);c.set(warna);const a=n.attributes.position.array;for(let i=0;i<a.length;i+=3){pos.push(a[i],a[i+1],a[i+2]);col.push(c.r,c.g,c.b)}};
 add(new THREE.CylinderGeometry(r*.7,r,h,6),cb,0,h/2);
 const daun=(x,y,z,s)=>add(new THREE.IcosahedronGeometry(1,0),cd,x,y,z,0,x,0,s);
 if(jenis==='pelepah')for(let i=0;i<9;i++){const a=i*.7;add(new THREE.ConeGeometry(.35,w,4),cd,Math.cos(a)*w*.3,w*.4,Math.sin(a)*w*.3,0,-a,-.65,[1,1,.3])}
 else if(jenis==='payung')daun(0,h+.2,0,[w,w*.3,w]);
 else{daun(0,h+w*.3,0,[w,w*.75,w]);daun(w*.55,h-.3,.3,[w*.6,w*.5,w*.6]);daun(-w*.45,h,-w*.35,[w*.65,w*.55,w*.65])}
 if(jenis==='akar')for(let i=0;i<7;i++){const a=i*.9;add(new THREE.CylinderGeometry(.05,.05,1.5,4),cb,Math.cos(a)*.45,.6,Math.sin(a)*.45,0,-a,.65)}
 if(jenis==='napas')for(let i=0;i<14;i++)add(new THREE.ConeGeometry(.07,.55,4),cb,Math.cos(i*2.4)*(.4+i*.08),.25,Math.sin(i*2.4)*(.4+i*.08));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
const MAT_POHON=()=>new THREE.MeshLambertMaterial({vertexColors:true,side:2});
for(const id in VEG)ASSETS[id]=()=>{const g=new THREE.Group();g.add(new THREE.Mesh(geoPohon(id),MAT_POHON()));return g};
// rebah: k 0..1, mempercepat seperti pohon jatuh, sedikit memantul
function sudutRebah(k){k=Math.max(0,Math.min(1,k));return(k<.85?(k/.85)**2.2:1-.06*Math.sin((k-.85)/.15*Math.PI))*Math.PI/2*.96}
ASSETS.gambut=()=>{const g=cone(0x2e1c10,5,2.6);for(let i=0;i<60;i++){const a=i*2.4,d=(i%10)*.45,f=box(g,.8,.07,.07,0x6b4a2a,Math.cos(a)*d,2.6*(1-d/5)+.05,Math.sin(a)*d);f.rotation.y=i}return g};
