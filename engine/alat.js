// Bentuk default LV dan truk (stilasi, bukan replika pabrikan)
(()=>{const roda=(g,xs,r,z)=>xs.forEach((x,i)=>{wheel(g,'roda_l'+i,r,x,z);wheel(g,'roda_r'+i,r,x,-z)});
const pickup=(warna,bemper)=>()=>{const g=new THREE.Group();box(g,5.2,.55,1.85,warna,0,.95,0);box(g,2.1,.85,1.8,warna,.35,1.65,0);box(g,1.9,.5,1.83,B,.4,1.8,0);box(g,1.3,.4,1.85,warna,2,1.35,0);
 for(const z of[.88,-.88])box(g,1.8,.4,.08,warna,-1.7,1.4,z);box(g,.08,.4,1.8,warna,-2.56,1.4,0);box(g,.2,.35,1.9,bemper,2.65,.9,0);box(g,.25,.2,.9,0xff7700,.35,2.2,0);box(g,.04,2.4,.04,D,-2.3,2.4,.8);box(g,.4,.25,.02,0xdd2222,-2.1,3.5,.8);roda(g,[1.7,-1.6],.45,.95);return g};
ASSETS.lv_hilux=pickup(0xf2f2f2,0x333333);ASSETS.lv_triton=pickup(0xd9dde2,0x999999);
ASSETS.minibus_elf=()=>{const g=new THREE.Group();box(g,6,1.9,2.1,0xf2f2f2,0,1.75,0);box(g,4.8,.7,2.14,B,-.2,2.2,0);roda(g,[2,-1.9],.5,1.05);return g};
ASSETS.truk_batubara=()=>{const g=new THREE.Group();box(g,2.4,2.4,2.5,0xcc3333,5,2.4,0);box(g,12,.4,1.6,D,0,1.2,0);
 const v=node(g,'vessel',-5.8,1.5,0);box(v,9,1.6,2.6,0x777777,4.5,.8,0);box(v,8.6,.4,2.2,0x151515,4.5,1.75,0).name='muatan';roda(g,[5.3,2.6,1.3,-3.4,-4.7],.6,1.2);return g};
})();
