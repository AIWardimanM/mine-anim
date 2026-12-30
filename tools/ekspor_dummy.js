// node tools/ekspor_dummy.js  (perlu: npm i three@0.128.0) -> .glb dummy di folder kategori
const fs=require('fs'),path=require('path'),r=path.join(__dirname,'..');
global.THREE=require('three');global.window=global;
global.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(a=>{this.result=a;this.onloadend()})}};
require('three/examples/js/exporters/GLTFExporter.js');
const src=['assets.js','vegetasi.js','dummy.js','dummy_area.js','material.js','jalan.js','alat.js','karakter.js'].map(f=>fs.readFileSync(path.join(r,'engine',f),'utf8')).join('\n');
const cat=JSON.parse(fs.readFileSync(path.join(r,'assets/catalog.json')));
const{A}=new Function(src+';lengkapi('+JSON.stringify(cat)+');return{A:ASSETS}')();
const F={A:'A_alat_gali_dorong',B:'B_angkut_kendaraan',C:'C_alat_pendukung',D:'D_alat_survei',E:'E_material',F:'F_area_infrastruktur',H:'H_pengawas',vegetasi:'vegetasi'};
for(const[id,v]of Object.entries(cat)){if(v.perusahaan)continue;const o=(A[id]||A[v.bentuk]||A[v.dasar])();o.scale.setScalar(v.skala||1);
 const nama=v.file?path.basename(v.file).replace(/_v\d+\.glb$/,'_dummy_v00.glb'):`${v.grup==='vegetasi'?'V':v.grup}_${id}_dummy_v00.glb`;
 new THREE.GLTFExporter().parse(o,b=>fs.writeFileSync(path.join(r,'assets/models',F[v.grup],nama),Buffer.from(b)),{binary:true})}
