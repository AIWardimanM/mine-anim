// Memuat .glb tertanam; jika tidak ada, pakai bentuk sederhana
const GLB={};
function klon(a){const b=a.clone(true),x=[],y=[];a.traverse(o=>x.push(o));b.traverse(o=>y.push(o));const peta=new Map(x.map((o,i)=>[o,y[i]]));
 x.forEach((o,i)=>{if(o.isSkinnedMesh)y[i].bind(new THREE.Skeleton(o.skeleton.bones.map(t=>peta.get(t)),o.skeleton.boneInverses),o.bindMatrix)});return b}
async function siapkan(models){for(const[k,b]of Object.entries(models||{})){const buf=Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;
 try{GLB[k]=await new Promise((ok,no)=>new THREE.GLTFLoader().parse(buf,'',g=>ok(g.scene),no))}catch(e){console.warn('GLB gagal: '+k,e)}}}
function buatAset(id,cat,seragam,pt){const v=cat[id]||{},dasar=v.dasar||id;
 const k=[pt&&id+'|'+pt,id,dasar].find(k=>k&&GLB[k]);
 let o=k?klon(GLB[k]):(ASSETS[id]||ASSETS[v.bentuk]||ASSETS[dasar]||ASSETS.light_vehicle)(dasar==='pekerja'?seragam:undefined);
 if(k&&GLB[k+'#hd']){const l=new THREE.LOD();l.addLevel(klon(GLB[k+'#hd']),0);l.addLevel(o,(typeof window!=='undefined'&&window.JARAK_LOD)||120);o=l}
 const w=new THREE.Group();w.add(o);if(!k||k!==id)w.scale.setScalar(v.skala||1);return w}
