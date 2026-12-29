// Dummy material (gundukan), area/infrastruktur (pelat + tonggak), vegetasi. Otomatis dari catalog.
function lengkapi(cat){const warna=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);
 for(const[id,v]of Object.entries(cat)){if(ASSETS[id]||v.dasar)continue;const c=new THREE.Color().setHSL(warna(id)/360,.45,.45).getHex();
  ASSETS[id]=v.grup==='E'?()=>cone(c,5,3):v.grup==='vegetasi'?()=>cone(0x3f8a35,id.startsWith('rumput')?1.5:1,id.startsWith('rumput')?.4:id==='pohon_hutan'?7:2):
   ()=>{const g=new THREE.Group();box(g,10,.4,7,c,0,.2,0);box(g,.3,3,.3,0xffffff,0,1.5,0);return g}}}
