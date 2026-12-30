// Aset rig sederhana. Hadap +X, meter. Nama node = titik gerak (lihat docs/PENAMAAN.md)
const M=c=>new THREE.MeshLambertMaterial({color:c});
function box(g,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);g.add(m);return m}
function node(p,name,x,y,z){const g=new THREE.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g}
function wheel(p,name,r,x,z){const g=node(p,name,x,r,z),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,r*.7,12),M(0x222222));m.rotation.x=Math.PI/2;g.add(m);box(g,r*1.4,r*.25,r*.75,0x999999,0,0,0)}
function cone(c,r,h){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),M(c));m.position.y=h/2;g.add(m);return g}
const Y=0xf2b705,D=0x333333,B=0x335577;
const tracks=(g,l)=>{box(g,l,1,1,D,0,.5,1.4);box(g,l,1,1,D,0,.5,-1.4)};
const ASSETS={
 excavator(){const g=new THREE.Group();tracks(g,6);const s=node(g,'swing',0,1.2,0);box(s,4,1.6,3,Y,-.5,.8,0);box(s,1.6,1.4,1.2,B,.6,2.2,.8);
  const bm=node(s,'boom',1,1.2,-.5);box(bm,5,.6,.6,Y,2.5,0,0);const st=node(bm,'stick',5,0,0);box(st,3.5,.45,.45,Y,1.75,0,0);
  const bk=node(st,'bucket',3.5,0,0);box(bk,1.5,.9,1.6,D,.5,-.3,0);return g},
 dump_truck(){const g=new THREE.Group();box(g,7,.8,2.6,D,0,1.8,0);box(g,1.8,1.8,2.8,Y,2.6,3.1,0);
  const v=node(g,'vessel',-3.3,2.2,0);box(v,4.6,2,3.4,Y,2.3,1,0);box(v,4,.5,2.8,0x6b4a2f,2.3,2.2,0).name='muatan';
  [2.5,-1,-2.8].forEach((x,i)=>{wheel(g,'roda_l'+i,1.1,x,1.5);wheel(g,'roda_r'+i,1.1,x,-1.5)});return g},
 dozer(){const g=new THREE.Group();tracks(g,5);box(g,3.5,1.4,2.2,Y,0,1.8,0);box(g,1.6,1.4,1.6,B,-.6,3.2,0);const b=node(g,'blade',3.4,1.1,0);box(b,.4,1.8,4.6,D,0,0,0);box(b,1.4,.3,.3,D,-.8,0,1.6);box(b,1.4,.3,.3,D,-.8,0,-1.6);return g},
 compactor(){const g=new THREE.Group();box(g,3,1.2,2.2,Y,-.8,1.8,0);box(g,1.5,1.4,1.6,B,-1.2,3,0);wheel(g,'drum',1.2,1.8,0);g.getObjectByName('drum').scale.z=3;wheel(g,'roda_l',1,-1.6,1.3);wheel(g,'roda_r',1,-1.6,-1.3);return g},
 light_vehicle(){const g=new THREE.Group();box(g,4.6,.9,1.9,0xffffff,0,1.1,0);box(g,2,.9,1.8,B,.3,2,0);box(g,.3,.3,1,0xff7700,.3,2.6,0);for(const[n,x,z]of[['roda_fl',1.5,1],['roda_fr',1.5,-1],['roda_rl',-1.5,1],['roda_rr',-1.5,-1]])wheel(g,n,.5,x,z);return g},
 pekerja(s={}){const g=new THREE.Group(),c=k=>s[k]||'#888888';const t=node(g,'badan',0,.9,0);box(t,.3,.6,.45,c('baju'),0,.3,0);box(t,.32,.35,.47,c('rompi'),0,.35,0);
  const h=node(t,'kepala',0,.65,0);box(h,.24,.24,.24,0xc68e63,0,.12,0);box(h,.32,.12,.32,(s.helm&&s.helm.pengawas)||'#ffffff',0,.3,0);
  for(const[n,z]of[['L',.3],['R',-.3]]){const a=node(t,'lengan'+n,0,.58,z);box(a,.12,.6,.12,c('baju'),0,-.3,0);const l=node(g,'kaki'+n,0,.9,z*.45);box(l,.16,.9,.16,c('celana'),0,-.45,0)}return g},
 culvert(){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,10,12,1,true),M(0xbbbbbb));m.material.side=2;m.rotation.x=Math.PI/2;m.position.y=.9;g.add(m);return g},
 coal_pile(){return cone(0x151515,7,4.5)},
 soil_pile(){return cone(0x8a5a32,6,3.5)},
 tree(){return cone(0x2f6b2a,2,6)}
};
// kunci: "node.rx|ry|rz" (derajat) atau "node.py" (meter, relatif). "roda*" = semua node berawalan roda
function gerak(obj,m,detik){if(!m)return;const k=(detik%m.durasi)/m.durasi;
 for(const[key,kf]of Object.entries(m.tracks)){const[n,p]=key.split('.');let i=0;while(i<kf.length-2&&k>kf[i+1][0])i++;
  const[a,va]=kf[i],[b,vb]=kf[i+1],u=Math.min(1,Math.max(0,(k-a)/(b-a||1)));let v=va+(vb-va)*u;
  if(m.halus&&!n.startsWith('kelopak')){const L=kf.length-1,h=b-a,miring=j=>{const p0=j>0?kf[j-1]:[kf[L-1][0]-1,kf[L-1][1]],p1=j<L?kf[j+1]:[1+kf[1][0],kf[1][1]];return(p1[1]-p0[1])/(p1[0]-p0[0])},u2=u*u,u3=u2*u;
   v=(2*u3-3*u2+1)*va+(u3-2*u2+u)*h*miring(i)+(3*u2-2*u3)*vb+(u3-u2)*h*miring(i+1)}
  obj.traverse(o=>{if(n.endsWith('*')?!o.name.startsWith(n.slice(0,-1)):o.name!==n)return;
   if(p==='py'){o.userData.y??=o.position.y;o.position.y=o.userData.y+v}else{const a=p[1],q='r'+a;o.userData[q]??=o.rotation[a];o.rotation[a]=o.userData[q]+v*Math.PI/180}})}}
