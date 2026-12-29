// Adegan uji: gali - muat - angkut muatan - dumping, plus sump
const SIKLUS=10,BUCKET_PENUH=4;
const GALI={durasi:SIKLUS,tracks:{"swing.ry":[[0,0],[.35,0],[.55,90],[.75,90],[.95,0],[1,0]],
 "boom.rz":[[0,15],[.2,0],[.35,45],[.55,55],[.75,55],[1,15]],"stick.rz":[[0,-50],[.2,-110],[.35,-100],[.65,-68],[1,-50]],
 "bucket.rz":[[0,20],[.2,-30],[.35,-90],[.55,-90],[.7,30],[1,20]]}};
function adegan(sc,warna){const g=new THREE.Group();sc.add(g);
 const ex=ASSETS.excavator(),dt=ASSETS.dump_truck(),pile=gundukan(warna);g.add(ex,dt,pile.mesh);pile.mesh.position.set(8,0,0);dt.position.set(1,0,-7.3);
 const bk=ex.getObjectByName('bucket'),vs=dt.getObjectByName('vessel'),mu=dt.getObjectByName('muatan'),mat=new THREE.MeshLambertMaterial({color:warna});mu.material=mat;
 const isi=new THREE.Mesh(new THREE.DodecahedronGeometry(.6),mat);isi.position.set(.5,0,0);bk.add(isi);
 const jatuh=[...Array(14)].map((_,i)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.18+(i%3)*.06),mat);g.add(m);return m});
 const q=new THREE.Vector3();let siklus=-1;
 return{grup:g,pile,step(t){const n=Math.floor(t/SIKLUS),k=(t%SIKLUS)/SIKLUS,urut=n%(BUCKET_PENUH+1),dumping=urut===BUCKET_PENUH;
  if(n!==siklus){siklus=n;if(n%15===0)pile.reset()}
  gerak(ex,GALI,dumping?0:t);vs.rotation.z=dumping?Math.sin(Math.PI*k)*.9:0;
  const muatan=dumping?BUCKET_PENUH*Math.max(0,1-Math.max(0,k-.3)*3):urut+(k>.65?1:0);
  mu.visible=muatan>0;mu.scale.y=.2+muatan*.55;mu.position.y=2+mu.scale.y*.25;
  ex.updateMatrixWorld(true);bk.getWorldPosition(q);
  if(!dumping&&k>.14&&k<.34)pile.gali(q.x-pile.mesh.position.x,q.z,2,.09);
  isi.visible=!dumping&&k>.28&&k<.65;
  jatuh.forEach((m,i)=>{const f=(k-.62-i*.008)/.1;m.visible=!dumping&&f>0&&f<1;m.position.set(q.x+Math.sin(i*5)*.6,q.y-f*f*3,q.z+Math.cos(i*3)*.5)})}}}
