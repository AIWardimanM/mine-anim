// Memuat .glb tertanam; jika tidak ada, pakai bentuk sederhana
const GLB={};
async function siapkan(models){for(const[k,b]of Object.entries(models||{})){const buf=Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;
 try{GLB[k]=await new Promise((ok,no)=>new THREE.GLTFLoader().parse(buf,'',g=>ok(g.scene),no))}catch(e){console.warn('GLB gagal: '+k,e)}}}
function buatAset(id,cat,seragam,pt){const v=cat[id]||{},dasar=v.dasar||id;
 const k=[pt&&id+'|'+pt,id,dasar].find(k=>k&&GLB[k]);
 let o=k?GLB[k].clone(true):(ASSETS[dasar]||ASSETS.light_vehicle)(dasar==='pekerja'?seragam:undefined);
 if(k&&GLB[k+'#hd']){const l=new THREE.LOD();l.addLevel(GLB[k+'#hd'].clone(true),0);l.addLevel(o,(typeof window!=='undefined'&&window.JARAK_LOD)||120);o=l}
 const w=new THREE.Group();w.add(o);if(!k||k!==id)w.scale.setScalar(v.skala||1);return w}
