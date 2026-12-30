// node tools/buat_karakter.js  (perlu three@0.128.0) -> 6 karakter MIP versi HD dan LD
const fs=require('fs'),path=require('path'),r=path.join(__dirname,'..');
global.THREE=require('three');global.window=global;global.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(a=>{this.result=a;this.onloadend()})}};
require('three/examples/js/exporters/GLTFExporter.js');
const{K,buat}=new Function('ASSETS',fs.readFileSync(path.join(r,'engine/karakter.js'),'utf8')+';return{K:KARAKTER,buat:karakter}')({});
for(const[id,o]of Object.entries(K))for(const[q,s]of[['hd',32],['ld',10]]){const g=buat(o,s);let t=0;g.traverse(m=>{if(m.isMesh)t+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3});
 const nama=`H_pekerja_mip_${id.replace('pekerja_mip_','').replace(/_/g,'-')}_v01_${q}.glb`;
 new THREE.GLTFExporter().parse(g,b=>{fs.writeFileSync(path.join(r,'assets/models/H_pengawas/mip',nama),Buffer.from(b));console.log(nama,t,'segitiga')},{binary:true})}
