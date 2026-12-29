// Bentuk DUMMY untuk aset yang belum punya model. Ganti dengan .glb asli.
(()=>{const G=()=>new THREE.Group(),cyl=(g,r,h,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),M(c));m.position.set(x,y,z);g.add(m);return m};
const truk=(tangki)=>()=>{const g=G();box(g,6,.7,2.4,D,0,1.6,0);box(g,1.7,1.7,2.5,Y,2.2,2.8,0);cyl(g,1.2,3.8,tangki,-1,3,0).rotation.z=Math.PI/2;[2.2,-1,-2.4].forEach((x,i)=>{wheel(g,'roda_l'+i,.9,x,1.3);wheel(g,'roda_r'+i,.9,x,-1.3)});return g};
const mesin=(c,w)=>()=>{const g=G();box(g,w,1.2,1.4,c,0,.8,0);cyl(g,.25,1.2,D,w/2,1.4,0).rotation.z=Math.PI/2;return g};
const alat=(c,h,kepala)=>()=>{const g=G();for(const a of[0,2.1,4.2]){const l=box(g,.08,h,.08,D,Math.cos(a)*.3,h/2,Math.sin(a)*.3);l.rotation.z=Math.cos(a)*.2;l.rotation.x=-Math.sin(a)*.2}box(g,kepala,.35,.35,c,0,h+.1,0);return g};
Object.assign(ASSETS,{
 grader(){const g=G();box(g,6,.6,.8,Y,.5,2,0);box(g,2,1.8,2,Y,-2,2.4,0);const b=node(g,'blade',.5,1,0);box(b,.4,.9,4.2,D,0,0,0).rotation.y=.5;[[3.4,'f'],[-1.5,'m'],[-3,'r']].forEach(([x,n])=>{wheel(g,'roda_l'+n,.9,x,1.3);wheel(g,'roda_r'+n,.9,x,-1.3)});return g},
 adt:truk(0x6b4a2f),water_truck:truk(0x3a7bd5),fuel_truck:truk(0xcc3333),
 pompa:mesin(0x2b7a5a,2.4),booster:mesin(0x2b5a9a,2),genset:mesin(0xd0d0d0,3),
 tower_lamp(){const g=G();box(g,2,.8,1.2,Y,0,.6,0);cyl(g,.12,6,D,0,4,0);box(g,.3,.6,1.8,0xffffcc,0,7,0);return g},
 total_station:alat(Y,1.4,.4),aps:alat(0xcc3333,1.4,.4),prisma:alat(0xdddddd,1.6,.2),gnss_rtk:alat(0xffffff,1.9,.6),
 gps_handheld(){const g=G();box(g,.2,.4,.1,0x333333,0,1,0);return g},
 drone_uav(){const g=G();box(g,.8,.25,.8,D,0,3,0);for(const x of[-.7,.7])for(const z of[-.7,.7])cyl(g,.4,.05,0xaaaaaa,x,3.15,z);return g}
});})();
