// Jalan tambang dan rambu. Ukuran acuan MIP-STD-ENG-001 (unit HD785). Rambu hanya ilustrasi, bukan desain SNI.
const STD={dua_arah:24.15,satu_arah:13.8,berm:2.02,crossfall:.03,grade:.08};
const acak=(a,b)=>{const v=Math.sin(a*12.9+b*78.2)*43758.5;return v-Math.floor(v)};
const JALAN={ // nama: opsi
 jalan_dua_arah:{},jalan_satu_arah:{w:STD.satu_arah},
 jalan_undulasi:{y:s=>.7*Math.sin(s*.22)},
 jalan_bergelombang:{y:s=>.15*Math.sin(s*2.2)},
 jalan_berlubang:{y:(s,u)=>-Math.max(0,acak(Math.floor(s/3),Math.floor(u/3))-.8)*3},
 jalan_rutting:{y:(s,u)=>-.4*Math.exp(-((Math.abs(u)-5)**2))},
 jalan_berlumpur:{y:(s,u)=>.12*acak(Math.floor(s),Math.floor(u)),warna:0x4a3624},
 jalan_tanjakan:{y:s=>s*STD.grade},
 jalan_tikungan:{R:60,super:.05}};
function ruas(o={}){const w=o.w||STD.dua_arah,h=w/2,b=STD.berm,L=80,ns=160;
 const U=[[-h-b*3-2,0],[-h-b*3-1,-.8],[-h-b*3,0],[-h-b*1.5,b],[-h,0]];for(let i=1;i<30;i++)U.push([-h+w*i/30,null]);U.push([h,0],[h+b*1.5,b],[h+b*3,0],[h+b*3+1,-.8],[h+b*3+2,0]);
 const pos=[],col=[],idx=[],c=new THREE.Color();
 for(let i=0;i<=ns;i++){const s=L*i/ns;for(const[u,t]of U){const badan=Math.abs(u)<=h+.01;
   const cross=o.super?o.super*u:-STD.crossfall*Math.abs(u),dasar=(o.y&&!(o.y.length>1)?o.y(s):0);
   const y=badan?1+cross+dasar+(o.y&&o.y.length>1?o.y(s,u):0):1+(o.super?o.super*Math.sign(u)*h:-STD.crossfall*h)+dasar+t;
   let x=s-L/2,z=u;if(o.R){const a=(s-L/2)/o.R;x=(o.R-u)*Math.sin(a);z=o.R-(o.R-u)*Math.cos(a)}
   pos.push(x,y,z);c.set(badan?(o.warna||0x9b8b76):0x8a5a32).toArray(col,col.length)}}
 const n=U.length;for(let i=0;i<ns;i++)for(let j=0;j<n-1;j++){const a=i*n+j,d=a+n;idx.push(a,a+1,d,a+1,d+1,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const gr=new THREE.Group();gr.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:2})));return gr}
const RAMBU={ // [bentuk, latar, teks]
 rambu_berhenti:['segi8','#c00','STOP'],rambu_beri_jalan:['segitiga_balik','#fff','BERI JALAN'],
 rambu_batas_kecepatan:['bulat','#fff','30'],rambu_dilarang_mendahului:['bulat','#fff','NO OVERTAKE'],
 rambu_klakson:['bulat','#05a','KLAKSON'],rambu_wajib_apd:['bulat','#05a','APD'],
 rambu_hati_hati:['belah','#fc0','!'],rambu_tikungan:['belah','#fc0','↱'],rambu_tanjakan:['belah','#fc0','↗ 8%'],
 rambu_turunan:['belah','#fc0','↘ 8%'],rambu_persimpangan:['belah','#fc0','✚'],rambu_perbaikan_jalan:['belah','#f80','PERBAIKAN'],
 rambu_gorong_gorong:['kotak','#fc0','GORONG-GORONG'],rambu_batas_banjir:['kotak','#fc0','BATAS BANJIR'],rambu_area_blasting:['kotak','#c00','AREA BLASTING']};
function rambu(id){const[bentuk,latar,teks]=RAMBU[id],g=new THREE.Group();box(g,.12,2.2,.12,0x777777,0,1.1,0);
 let tex=null;if(typeof document!=='undefined'){const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle=latar;x.fillRect(0,0,256,256);
  x.fillStyle=x.strokeStyle=/#fc0|#fff|#f80/.test(latar)?'#000':'#fff';if(id.includes('batas_k')||id.includes('dilarang')){x.lineWidth=22;x.strokeStyle='#c00';x.beginPath();x.arc(128,128,112,0,7);x.stroke()}
  x.font=`bold ${teks.length<5?80:30}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(teks,128,128,210);tex=new THREE.CanvasTexture(k)}
 const[n,r]={segi8:[8,Math.PI/8],segitiga_balik:[3,0],bulat:[32,0],belah:[4,0],kotak:[4,Math.PI/4]}[bentuk];
 const m=new THREE.Mesh(new THREE.CircleGeometry(bentuk==='segitiga_balik'?1:.8,n,bentuk==='segitiga_balik'?-Math.PI/2:r),new THREE.MeshBasicMaterial(tex?{map:tex,side:2}:{color:latar,side:2}));m.position.y=2.6;g.add(m);return g}
for(const j in JALAN)ASSETS[j]=()=>ruas(JALAN[j]);
for(const k in RAMBU)ASSETS[k]=()=>rambu(k);
ASSETS.jalan_hauling=ASSETS.jalan_dua_arah;
ASSETS.jalan_persimpangan=()=>{const g=ruas(),b=ruas({w:STD.satu_arah});b.rotation.y=Math.PI/2;b.position.y=.03;g.add(b);
 [['rambu_berhenti',9,16],['rambu_beri_jalan',-9,-16]].forEach(([id,x,z])=>{const r=rambu(id);r.scale.setScalar(2);r.position.set(x,1,z);g.add(r)});return g};
