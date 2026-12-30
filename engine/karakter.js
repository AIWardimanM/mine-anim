// Karakter PT MIP bersendi. Hadap +X, meter. R = sisi +Z.
const KARAKTER={ // wanita, rambut, lengan digulung, baju dimasukkan
 pekerja_mip_pria_standar:{},
 pekerja_mip_wanita:{w:1,rambut:'panjang'},
 pekerja_mip_wanita_jilbab:{w:1,rambut:'jilbab'},
 pekerja_mip_pria_lengan_gulung:{gulung:1},
 pekerja_mip_pria_baju_dimasukkan:{},
 pekerja_mip_wanita_baju_keluar:{w:1,rambut:'panjang',luar:1}};
const HELM={putih:0xf4f4f4,kuning:0xf5c518,merah:0xc8102e,hijau:0x168a45,biru:0x1565c0};
function karakter(o={},seg=32){const S=seg,root=new THREE.Group(),W=o.w?.9:1;
 const mat={};const M2=(n,c,r=.8,m=0)=>mat[n]??=Object.assign(new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}),{name:n});
 const merah=M2('baju',0xc8141e),jeans=M2('celana',0x1c2a44),kulit=M2('kulit',0xc58c66,.6),refl=M2('reflektor',0xc9ced2,.25,.6),hitam=M2('hitam',0x141414),sepatu=M2('sepatu',0x4a2c1a,.55),rambut=M2('rambut',0x17100c,.5),helm=M2('helm',HELM[o.helm||'putih'],.3),putih=M2('putih',0xffffff);
 const add=(p,g,m,x=0,y=0,z=0,s)=>{const k=new THREE.Mesh(g,m);k.position.set(x,y,z);if(s)k.scale.set(...s);p.add(k);return k};
 const nd=(p,n,x,y,z)=>{const g=new THREE.Bone();g.name=n;g.position.set(x,y,z);p.add(g);return g};
 const bola=(p,r,m,x,y,z,s)=>add(p,new THREE.SphereGeometry(r,S,S/2),m,x,y,z,s);
 const tab=(p,ra,rb,h,m,x=0,y=0,z=0,s)=>add(p,new THREE.CylinderGeometry(ra,rb,h,S,1),m,x,y,z,s);
 const pita=(p,r,y,h=.04,s)=>add(p,new THREE.CylinderGeometry(r,r,h,S,1,true),refl,0,y,0,s);
 const bx=(p,a,b,c,m,x,y,z)=>add(p,new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const lathe=(p,pts,m,s)=>add(p,new THREE.LatheGeometry(pts.map(a=>new THREE.Vector2(...a)),S),m,0,0,0,s);
 const logo=(p,n,w,h,x,y,z,ry)=>{const m=mat[n]??=Object.assign(new THREE.MeshStandardMaterial({transparent:true,opacity:0,roughness:.7}),{name:n});const k=add(p,new THREE.PlaneGeometry(w,h),m,x,y,z);k.rotation.y=ry};
 const badan=nd(root,'badan',0,.96,0),kulitan=[];
 // tabung menyatu: bobot sendi dibaurkan di sekitar titik tekuk
 const tabung=(prof,tulang,sendi,mats,batas,x=0,z=0,sx=1)=>kulitan.push(()=>{const n=S*2,m=Math.max(8,S/2*1.5|0),pos=[],bi=[],bw=[],ix=[];
  for(let i=0;i<=n;i++){const y=prof[0][0]+(prof[prof.length-1][0]-prof[0][0])*i/n;let j=0;while(j<prof.length-2&&y<prof[j+1][0])j++;const[a,ra]=prof[j],[b,rb]=prof[j+1],r=ra+(rb-ra)*(y-a)/(b-a);
   let u=0,v=0,w=0;for(let q=0;q<sendi.length;q++){const t=Math.max(0,Math.min(1,(sendi[q]+.07-y)/.14));if(t>0){u=q;v=q+1;w=t*t*(3-2*t)}}
   for(let c=0;c<=m;c++){const h=c/m*Math.PI*2;pos.push(x+Math.cos(h)*r*sx,y,z+Math.sin(h)*r);bi.push(u,v||u,0,0);bw.push(1-w,w,0,0)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(bi,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(bw,4));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));
  for(let i=0;i<n;i++)for(let c=0;c<m;c++){const a=i*(m+1)+c,b=a+m+1;ix.push(a,a+1,b,a+1,b+1,b)}
  g.setIndex(ix);g.computeVertexNormals();
  const cut=batas===undefined?n:Math.round((prof[0][0]-batas)/(prof[0][0]-prof[prof.length-1][0])*n);
  const buat=(dari,ke,mt)=>{if(ke<=dari)return;const gg=g.clone();gg.setIndex(ix.slice(dari*m*6,ke*m*6));const s=new THREE.SkinnedMesh(gg,mt);mt.skinning=true;s.frustumCulled=false;root.add(s);s.updateMatrixWorld(true);s.bind(new THREE.Skeleton(tulang))};
  buat(0,cut,mats[0]);buat(cut,n,mats[1]||mats[0])});
 tab(badan,.15*(o.w?1.02:1),.135,.14,jeans,0,0,0,[.75,1,1]);
 if(!o.luar){tab(badan,.148,.15,.045,hitam,0,.075,0,[.76,1,1]);bx(badan,.012,.04,.05,refl,.116,.075,0)}
 const pinggang=nd(badan,'pinggang',0,.08,0),tdada=nd(pinggang,'dada',0,.12,0),dada=new THREE.Group();dada.position.y=-.12;tdada.add(dada);const P=o.w?[[.138,0],[.125,.1],[.158,.27],[.165,.38],[.15,.45],[.055,.5]]:[[.142,0],[.14,.1],[.17,.27],[.185,.38],[.168,.45],[.06,.5]];
 tabung([...P.slice().reverse().map(([r,y])=>[1.04+y,r]),...(o.luar?[[.91,.158]]:[])],[badan,pinggang,tdada],[1.08,1.2],[merah],undefined,0,0,.68);
 const rd=y=>{let i=0;while(i<P.length-2&&y>P[i+1][1])i++;const[a,ya]=P[i],[b,yb]=P[i+1];return a+(b-a)*(y-ya)/(yb-ya)};
 pita(dada,rd(.26)+.004,.26,.045,[.69,1,1]);
 for(let i=0;i<5;i++)bola(dada,.008,putih,rd(.05+i*.08)*.68+.004,.05+i*.08,0);
 for(const z of[-.08,.08]){bx(dada,.012,.085,.085,merah,rd(.32)*.68,.315,z);bx(dada,.016,.022,.09,merah,rd(.355)*.68,.355,z)}
 for(const[z,r]of[[.04,.5],[-.04,-.5]]){const k=bx(dada,.012,.035,.075,merah,.055,.475,z);k.rotation.x=r}
 logo(dada,'logo_dada_kanan',.08,.04,rd(.38)*.68+.012,.385,.082,Math.PI/2);logo(dada,'logo_dada_kiri',.1,.04,rd(.38)*.68+.012,.385,-.082,Math.PI/2);
 logo(dada,'logo_punggung',.24,.09,-rd(.35)*.68-.012,.35,0,-Math.PI/2);
 for(const z of[.045,-.045]){const t=bx(dada,.006,.2,.012,hitam,rd(.37)*.68+.008,.375,z*.7);t.rotation.x=z>0?.2:-.2}
 bx(dada,.012,.1,.07,putih,rd(.24)*.68+.016,.215,0);bx(dada,.014,.035,.035,kulit,rd(.24)*.68+.018,.22,0);
 const leher=nd(dada,'leher',0,.49,0);tab(leher,o.w?.04:.049,o.w?.05:.064,.1,kulit,0,.035,0);if(!o.w)bola(leher,.009,kulit,.047,.04,0);
 const kp=nd(leher,'kepala',0,.07,0),C=[.004,.085,0],RX=.098,RY=.122,RZ=.084;
 const gs=(x,y,z,p,l)=>Math.exp(-((x-p[0])**2+(y-p[1])**2+(Math.abs(z)-p[2])**2)/(l*l));
 // arah satuan -> titik permukaan kepala
 const pahat=(x,y,z)=>{const t=y<0?y*y:0;let px=x*RX*(1-.08*t),pz=z*RZ*(1-(o.w?.4:.28)*t);
  px+=-.013*gs(x,y,z,[.9,.1,.37],.19)+.005*gs(x,y,z,[.9,.3,.3],.25)+.006*gs(x,y,z,[.72,-.15,.62],.3)+(o.w?.008:.012)*gs(x,y,z,[.62,-.78,0],.3)+.004*gs(x,y,z,[.86,-.46,0],.22);
  return[C[0]+px,C[1]+y*RY,pz]};
 const kulitKepala=(skala,pakai,m)=>{const g=new THREE.SphereGeometry(1,S*2,Math.round(S*1.5)).toNonIndexed(),p=g.attributes.position,v=[];
  for(let i=0;i<p.count;i+=3){const t=[0,1,2].map(j=>[p.getX(i+j),p.getY(i+j),p.getZ(i+j)]),c=[0,1,2].map(a=>(t[0][a]+t[1][a]+t[2][a])/3);if(!pakai(...c))continue;
   for(const d of t){const q=pahat(...d);v.push(...q.map((n,a)=>C[a]+(n-C[a])*skala))}}
  const n=new THREE.BufferGeometry();n.setAttribute('position',new THREE.Float32BufferAttribute(v,3));n.computeVertexNormals();m.side=2;return add(kp,n,m)};
 kulitKepala(1,()=>true,kulit);
 const muka=(y,z)=>{const ny=(y-C[1])/RY;let nz=z/RZ;for(let i=0;i<3;i++){const nx=Math.sqrt(Math.max(.02,1-ny*ny-nz*nz)),q=pahat(nx,ny,nz);nz*=Math.abs(q[2])>1e-4?z/q[2]:1;if(i===2)return q[0]}};
 const garis=(pts,r,m)=>add(kp,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([y,z,d=0])=>new THREE.Vector3(muka(y,z)+d,y,z))),16,r,6),m);
 const bibir=M2('bibir',o.w?0xa8504e:0x96584c,.45),iris=M2('iris',0x2e1b0e,.2);
 for(const q of[-1,1]){const z=q*.033,x=muka(.098,z)-.006;
  bola(kp,.0125,putih,x,.098,z);bola(kp,.0062,iris,x+.0098,.098,z,[.6,1,1]);bola(kp,.0028,hitam,x+.0132,.098,z,[.6,1,1]);
  const kl=nd(kp,'kelopak'+(q<0?'L':'R'),x,.098,z);add(kl,new THREE.SphereGeometry(.0138,S,8,0,7,0,Math.PI*.34),kulit).rotation.z=-.12;
  garis([[.105,z-.014,.003],[.11,z,.006],[.105,z+.014,.003]],.0015,rambut);garis([[.088,z-.013,.002],[.085,z,.004],[.088,z+.013,.002]],.0017,kulit);
  garis([[.117,q*.013,.002],[.126,q*.034,.004],[.119,q*.055,.002]],o.w?.0022:.0034,rambut);
  const tl=add(kp,new THREE.TorusGeometry(.019,.0055,8,S,Math.PI*1.6),kulit,-.002,.082,q*RZ*.98);tl.rotation.z=-2;tl.scale.set(.75,1.2,1);bola(kp,.012,kulit,.002,.078,q*RZ*.94,[.8,1.3,.4])}
 garis([[.108,0,0],[.086,0,.009],[.068,0,.016]],.0065,kulit);bola(kp,.0095,kulit,muka(.066,0)+.013,.066,0);
 for(const z of[-.011,.011]){bola(kp,.0068,kulit,muka(.063,z)+.006,.063,z);bola(kp,.0028,hitam,muka(.058,z)+.008,.0585,z*.8,[1,.5,1])}
 garis([[.037,-.023,0],[.042,-.008,.005],[.04,0,.004],[.042,.008,.005],[.037,.023,0]],.0032,bibir);
 garis([[.037,-.022,0],[.029,0,.005],[.037,.022,0]],o.w?.0052:.0044,bibir);garis([[.037,-.022,.001],[.036,0,.005],[.037,.022,.001]],.0009,hitam);
 if(o.rambut==='jilbab'){const j=M2('jilbab',0x111114,.9);kulitKepala(1.11,(x,y,z)=>!(x>.4&&Math.abs(z)<.72&&y<.56&&y>-.86),j);
  add(kp,new THREE.TorusGeometry(.088,.012,8,S*2),j,.074,.068,0,[1,1.22,.9]).rotation.y=Math.PI/2;lathe(kp,[[.19,-.17],[.165,-.12],[.105,-.06],[.062,0],[.07,.03]],j,[.8,1,1])}
 else{kulitKepala(1.065,(x,y,z)=>y>(x>.55?.6:x>.1?.42-.3*Math.abs(z):x>-.3?.05:-.45),rambut);
  const helai=(a,pj,r)=>{const z=Math.sin(a)*RZ*1.02,x=C[0]-Math.cos(a)*RX*.98;add(kp,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x*.6,.17,z*.85],[x,.09,z*1.04],[x-.004,0,z*1.08],[x+.012,-pj,z*1.12]].map(v=>new THREE.Vector3(...v))),12,r,5),rambut)};
  if(o.rambut==='panjang')for(let i=0;i<19;i++)helai((i-9)*.175,.17+(i%3)*.018,.011);
  else for(let i=0;i<14;i++){const z=(i-6.5)*.0095;garis([[.182,z,-.012],[.168,z+.006,.004],[.152+(i%3)*.004,z+.014,.003]],.0035,rambut)}}
 const h=nd(kp,'helm',0,.145,0);add(h,new THREE.SphereGeometry(.13,S,S/2,0,7,0,Math.PI/2),helm,0,0,0,[1.08,.85,1]);tab(h,.142,.142,.014,helm,.012,.002,0,[1.12,1,1]);bx(h,.19,.02,.025,helm,0,.11,0);logo(h,'logo_helm',.09,.04,.142,.045,0,Math.PI/2);
 if(o.kacamata)for(const z of[-.036,.036]){add(kp,new THREE.TorusGeometry(.027,.004,6,S),hitam,.108,.1,z).rotation.y=Math.PI/2}
 for(const[n,s]of[['L',-1],['R',1]]){const zb=s*.19*W,zk=s*.085;
  const bahu=nd(dada,'lengan'+n,0,.42,zb),siku=nd(bahu,'siku'+n,0,-.28,0),tg=nd(siku,'tangan'+n,0,-.26,0);
  bola(bahu,.058*W,merah,0,0,0);pita(bahu,.053*W,-.16);bola(dada,.07*W,merah,0,.415,s*.135*W,[.75,.6,1.15]);
  if(n==='R')logo(bahu,'logo_lengan_kanan',.07,.07,0,-.08,.064,0);else for(const x of[-.012,.012])bx(bahu,.008,.07,.008,M2('pulpen',0x1565c0),x,-.07,-.058);
  const g=o.gulung;tabung(g?[[1.46,.054*W],[1.4,.058*W],[1.3,.047*W],[1.19,.044*W],[1.13,.05*W],[1.11,.039*W],[1.05,.041*W],[.92,.024*W]]:[[1.46,.054*W],[1.4,.058*W],[1.3,.048*W],[1.18,.043*W],[1.1,.043*W],[.92,.03*W]],[bahu,siku],[1.18],g?[merah,kulit]:[merah],g?1.12:undefined,0,zb);
  if(!g)pita(siku,.036*W,-.18,.03);
  const mt=o.sarung?hitam:kulit;bola(tg,.034*W,mt,0,-.035,0,[.6,1.2,.95]);
  const jari=(akar,nama,p1,p2,r)=>{const a=nd(akar,'jari'+n+nama,...p1);tab(a,r,r,p2,mt,0,-p2/2,0);const b=nd(a,'jari'+n+nama+'b',0,-p2,0);bola(b,r,mt,0,0,0);tab(b,r,r*.8,p2*.85,mt,0,-p2*.42,0);bola(b,r*.8,mt,0,-p2*.85,0);return a};
  for(let i=0;i<4;i++)jari(tg,i,[0,-.07,(i-1.5)*.015],.032,.0078);
  const jp=nd(tg,'jempol'+n,.018,-.03,-s*.02);jp.rotation.z=.6;tab(jp,.01,.009,.045,mt,0,-.022,0);bola(jp,.009,mt,0,-.045,0);
  if(o.ht&&n==='R'){bx(tg,.035,.13,.055,hitam,.03,-.07,0);tab(tg,.006,.006,.08,hitam,.03,.03,.015)}
  const paha=nd(badan,'kaki'+n,0,-.02,zk),lutut=nd(paha,'lutut'+n,0,-.43,0),tp=nd(lutut,'tapak'+n,0,-.38,0);
  bola(paha,.07,jeans,0,0,0);tabung([[.96,.074*(o.w?1.05:1)],[.82,.07*W],[.64,.055*W],[.51,.053*W],[.4,.058*W],[.27,.046],[.13,.041]],[paha,lutut],[.51],[jeans],undefined,0,zk);
  tab(tp,.052,.055,.12,sepatu,0,-.03,0);bola(tp,.06,sepatu,.02,-.09,0,[1.35,.75,.95]);bx(tp,.13,.025,.11,hitam,0,-.13,0);
  const ujung=nd(tp,'jarikaki'+n,.085,-.09,0);bola(ujung,.052,sepatu,.01,0,0,[1.1,.75,1.05]);bx(ujung,.09,.025,.11,hitam,.015,-.04,0)}
 for(const z of[-.068,.068]){bola(badan,.074,jeans,-.045,-.055,z,[.8,1,.95]);bx(badan,.008,.085,.07,M2('jahitan',0x2b3f66),-.112,-.035,z)}
 if(!o.luar)for(const a of[-2.4,-.9,.9,2.4]){const l=bx(badan,.012,.06,.016,jeans,Math.cos(a)*.115,.075,Math.sin(a)*.152);l.rotation.y=-a}
 bx(dada,.008,.36,.022,merah,.118,.2,0);
 for(const z of[-.085,.085])bola(dada,.07,merah,.045,.3,z*(o.w?.85:1),[o.w?.95:.72,o.w?.8:.65,1.05]);
 root.updateMatrixWorld(true);kulitan.forEach(f=>f());
 root.scale.setScalar(o.w?.95:1);const g=new THREE.Group();g.add(root);return g}
for(const id in KARAKTER)ASSETS[id]=()=>karakter(KARAKTER[id]);
