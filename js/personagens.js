const tecido=tex((x,y)=>[128+((x&2)?14:-14)+Math.sin(y*.3+Math.sin(x*.2)*2)*35,128+((y&2)?14:-14),255,255],2,2);
const pano=c=>new W.MeshStandardMaterial({color:lin(c),roughness:.95,normalMap:tecido});
const pele=new W.MeshStandardMaterial({color:lin('#d99f7c'),roughness:.55}),labio=new W.MeshStandardMaterial({color:lin('#a8545a'),roughness:.4});
const no=(p,x,y,z)=>{const n=new W.Group();n.position.set(x,y,z);p.add(n);return n};
function osso(p,len,r1,r2,m){M(p,bola,m,0,0,0,r1,r1,r1);M(p,new W.CylinderGeometry(r1,r2,len,14),m,0,-len/2,0,1,1,1);return no(p,0,-len,0)}
function gente(c,ela){const q=new W.Group(),camisa=pano(c),calca=pano('#2b3a55'),cabelo=new W.MeshStandardMaterial({color:lin(ela?'#5a2a14':'#241a14'),roughness:.45}),P={q,pernas:[],bracos:[]};sombra(q,1);
const quadril=P.quadril=no(q,0,1.12,0);M(quadril,bola,calca,0,.02,0,.22,.15,.15);
for(const l of[-1,1]){const c1=no(quadril,l*.11,0,0),j=osso(c1,.52,.105,.075,calca),pe=osso(j,.5,.077,.052,calca);M(pe,bola,'#3a2418',0,-.04,.06,.085,.07,.16);M(pe,cubo,plastico,0,-.09,.06,.15,.035,.29);P.pernas.push([c1,j])}
const tronco=P.tronco=no(quadril,0,.02,0);M(tronco,new W.LatheGeometry([[.19,0],[.18,.2],[.23,.42],[.27,.62],[.22,.74],[.08,.8]].map(a=>new W.Vector2(...a)),24),camisa,0,0,0,ela?.93:1,1,.66);
M(tronco,cil,plastico,0,.02,0,.197,.05,.135);M(tronco,cubo,cromo,0,.02,.137,.06,.045,.01);for(let i=1;i<6;i++)M(tronco,bola,'#eeeeee',0,i*.12,.12+(i>2?.045:.01),.015,.015,.01);
for(const l of[-1,1]){const o=no(tronco,l*(ela?.27:.3),.66,0),cot=osso(o,.36,.085,.06,camisa),mao=osso(cot,.33,.055,.035,pele);M(mao,bola,pele,0,-.055,0,.04,.07,.025);for(let i=0;i<4;i++)M(mao,cil,pele,-.027+i*.018,-.135,.004,.008,.085,.008);M(mao,cil,pele,-l*.045,-.07,.012,.01,.07,.01).rotation.z=-l*.6;o.rotation.z=l*.09;P.bracos.push([o,cot,l])}
M(tronco,cil,pele,0,.84,0,.065,.12,.065);const cab=P.cab=no(tronco,0,1.02,0);M(cab,bola,pele,0,0,0,.165,.205,.175);M(cab,bola,pele,0,-.09,.03,.12,.1,.13);
P.olhos=[];for(const l of[-1,1]){const e=no(cab,l*.062,.025,.155);M(e,bola,'#f4f0ea',0,0,0,.031,.019,.018);M(e,bola,ela?'#4a7a45':'#4a2c18',0,0,.015,.014,.014,.006);M(e,bola,'#050505',0,0,.02,.007,.007,.003);P.olhos.push(e);
M(cab,cubo,cabelo,l*.064,.07,.165,.065,.013,.02).rotation.z=-l*.1;M(cab,bola,pele,l*.165,0,0,.025,.05,.033)}
M(cab,cone,pele,0,-.012,.18,.026,.08,.028);M(cab,bola,pele,0,-.045,.18,.033,.022,.026);P.boca=no(cab,0,-.095,.158);M(P.boca,bola,labio,0,0,0,.045,.013,.014);
M(cab,new W.SphereGeometry(1,24,16,0,6.29,0,1.75),cabelo,0,.025,-.012,.183,.212,.192).rotation.x=-.55;
if(ela){M(cab,bola,cabelo,0,-.12,-.1,.19,.27,.11);for(const l of[-1,1])M(cab,bola,cabelo,l*.155,-.07,-.02,.055,.19,.09)}else if(c=='#c9402f')M(cab,bola,cabelo,0,-.066,.165,.062,.014,.022);
return P}
function anima(P,h,falando,corre,olhar,anda){const r=Math.sin(h*11),f=P.q.position.x;P.quadril.position.y=1.12+(corre?Math.abs(Math.cos(h*11))*.07:0);P.quadril.position.x=corre?0:Math.sin(h*.9+f)*.02;
P.tronco.scale.z=1+Math.sin(h*2.2+f)*.025;P.tronco.rotation.x=corre?.22:0;
P.pernas.forEach(([c,j],i)=>{const w=i?-r:r,cs=Math.cos(h*11+i*3.14159);c.rotation.x=corre?-w*.8:anda?-Math.sin(h*5+i*3.14159)*.4:0;j.rotation.x=corre?.3+Math.max(0,cs)*1.2:anda?.05+Math.max(0,Math.cos(h*5+i*3.14159))*.6:.02});
P.bracos.forEach(([o,cot,l])=>{const gesto=falando&&l>0;o.rotation.x=corre?l*r*.8:gesto?-.55+Math.sin(h*3.3)*.18:Math.sin(h*1.4+l+f)*.04;cot.rotation.x=corre?-1.35:gesto?-1.15+Math.sin(h*5)*.25:-.15});
P.cab.rotation.set(falando?Math.sin(h*4)*.05:0,olhar||Math.sin(h*.7+f*2)*.14,0);
const pisca=(h+f)%3.4<.12?.1:1;for(const e of P.olhos)e.scale.y=pisca;P.boca.scale.y=falando?1+Math.abs(Math.sin(h*13)*Math.sin(h*7))*(P.foto?4:2.4):1;if(P.foto){P.boca.visible=!!falando;for(const e of P.palpebras)e.visible=pisca<1}}
const povo=[['Márcio',-2,gente('#23262b')],['Vilma',-.75,gente('#b3121f',1)],['Você',1.7,gente('#2767b0')]];
// Márcio: rosto da foto projetado em uma cabeça 3D
const luzRosto=new W.PointLight('#ffe8d5',0,5);cena.add(luzRosto);let h0=0;
(function(){const P=povo[0][2],mapa=carrega.load(IMG.marcio);mapa.encoding=W.sRGBEncoding;
const rosto=new W.MeshStandardMaterial({map:mapa,emissiveMap:mapa,emissive:lin('#444444'),roughness:.6}),peleM=mat('#b37b5e'),escuro=mat('#1d1a19');
P.q.traverse(o=>{if(o.material===pele)o.material=peleM});
const uvs=geo=>{const p=geo.attributes.position,u=geo.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);u.setXY(i,Math.max(0,Math.min(1,.5+Math.atan2(x,z)*.255)),Math.max(0,Math.min(1,.106+(y+.2)/.41*.894)))}return geo};
const cab=P.cab;cab.clear();
const g1=new W.SphereGeometry(1,64,48),p=g1.attributes.position,G=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
for(let i=0;i<p.count;i++){let x=p.getX(i)*.168,y=p.getY(i)*.21,z=p.getZ(i)*.178;
if(y<-.08&&y>-.19)x*=1.07;
if(z>0)z+=.026*G(x,y,0,-.018,.022,.022)+.012*G(x,y,0,.02,.014,.04)+.007*(G(x,y,-.06,.06,.045,.015)+G(x,y,.06,.06,.045,.015))-.008*(G(x,y,-.065,.033,.028,.018)+G(x,y,.065,.033,.028,.018))+.006*G(x,y,0,-.074,.042,.016)+.009*G(x,y,0,-.15,.045,.03);
p.setXYZ(i,x,y,z)}
g1.computeVertexNormals();M(cab,uvs(g1),rosto,0,0,0,1,1,1);
for(const l of[-1,1]){const o=new W.SphereGeometry(1,16,12);o.scale(.022,.05,.033);o.translate(l*.17,.005,-.004);M(cab,uvs(o),rosto,0,0,0,1,1,1)}
// cabelo: milhares de fios, grisalhos nas laterais
M(cab,new W.SphereGeometry(1,32,20,Math.PI,Math.PI,0,1.95),mat('#211d1b'),0,.006,-.004,.173,.212,.182);
const n=3200,fios=new W.InstancedMesh(new W.ConeGeometry(.0028,.026,3),new W.MeshStandardMaterial({roughness:.55}),n),d=new W.Object3D(),up=new W.Vector3(0,1,0),v=new W.Vector3();
for(let i=0;i<n;){v.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);const L=v.length();if(L>1||L<.1)continue;v.divideScalar(L);
if(!(v.y>.76||(v.z<.3&&v.y>.4)||(v.z<-.35&&v.y>-.45)))continue;
d.position.set(v.x*.172,v.y*.215,v.z*.182);d.quaternion.setFromUnitVectors(up,v.clone().multiplyScalar(.55).add(new W.Vector3(0,-.15,.6)).normalize());d.updateMatrix();fios.setMatrixAt(i,d.matrix);
fios.setColorAt(i,lin(Math.random()<(Math.abs(v.x)>.55?.45:.08)?'#99928c':'#26211e'));i++}
cab.add(fios);
// pálpebras (piscar) e boca (fala)
P.palpebras=[-.064,.064].map(x=>M(cab,bola,peleM,x,.035,.163,.022,.01,.01));
P.boca=no(cab,0,-.078,.183);M(P.boca,bola,escuro,0,0,0,.033,.0035,.004);P.olhos=[];P.foto=1})();
// ===== VILMA: rosto, cabelo, brincos e blusa =====
(function(){const P=povo[1][2],mapa=carrega.load(IMG.vilma);mapa.encoding=W.sRGBEncoding;
const rosto=new W.MeshStandardMaterial({map:mapa,emissiveMap:mapa,emissive:lin('#444444'),roughness:.55}),peleV=mat('#c4896d'),gola=pano('#b3121f'),ouro=new W.MeshStandardMaterial({color:lin('#d9a520'),metalness:1,roughness:.25});
P.q.traverse(o=>{if(o.material===pele)o.material=peleV});
for(const o of[...P.tronco.children])if(o.material===mats['#eeeeee'])P.tronco.remove(o);
M(P.tronco,cil,gola,0,.835,0,.077,.095,.077);
const cab=P.cab;cab.clear();
const g=new W.SphereGeometry(1,64,48),p=g.attributes.position,u=g.attributes.uv,G=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
for(let i=0;i<p.count;i++){let x=p.getX(i)*.168,y=p.getY(i)*.21,z=p.getZ(i)*.178;
if(y<0&&y>-.19)x*=1.08;
if(z>0)z+=.024*G(x,y,0,-.036,.022,.022)+.01*G(x,y,0,0,.013,.045)+.008*(G(x,y,-.055,-.05,.035,.03)+G(x,y,.055,-.05,.035,.03))-.007*(G(x,y,-.064,.035,.028,.018)+G(x,y,.064,.035,.028,.018))+.007*G(x,y,0,-.11,.04,.016)+.007*G(x,y,0,-.165,.045,.028);
p.setXYZ(i,x,y,z);u.setXY(i,Math.max(0,Math.min(1,.5+Math.atan2(x,z)*.32)),Math.max(0,Math.min(1,.595+(y-.035)*2.36)))}
g.computeVertexNormals();M(cab,g,rosto,0,0,0,1,1,1);
// cabelo ondulado até os ombros, repartido no meio
const base=mat('#4a3423');
M(cab,new W.SphereGeometry(1,32,20,Math.PI,Math.PI,0,2),base,0,.006,-.006,.176,.214,.184);
M(cab,new W.CylinderGeometry(.172,.215,.36,28,1,true,Math.PI/2,Math.PI),new W.MeshStandardMaterial({color:lin('#4a3423'),side:W.DoubleSide,roughness:.7}),0,-.17,-.015,1,1,.85);
const fio=new W.MeshStandardMaterial({roughness:.42}),d=new W.Object3D(),cores=['#5a3d27','#6e4c30','#8a6440','#b08b5a','#cfae7c','#9a8a76'];
for(let k=0;k<3;k++){const pts=[[0,.224,.01],[0,.205,.11],[0,.12,.178],[0,.01,.19],[0,-.11,.205],[0,-.23,.21],[0,-.34,.19]].map((a,i)=>new W.Vector3(a[0]+(i>2?Math.sin(i*2.2+k*2)*.022:0),a[1],a[2]+(i>2?Math.cos(i*2+k)*.016:0)));
const n=420,m=new W.InstancedMesh(new W.TubeGeometry(new W.CatmullRomCurve3(pts),18,.0032,3),fio,n);
for(let i=0;i<n;i++){const l=i%2?1:-1,a=1.22+Math.random()*1.95;d.rotation.set(0,l*a,0);d.position.set((Math.random()-.5)*.012,(Math.random()-.5)*.014,0);const e=.93+Math.random()*.14;d.scale.set(e,.85+Math.random()*.2,a<1.5?e*1.04:e);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,lin(cores[Math.random()*cores.length|0]))}
m.castShadow=true;cab.add(m)}
for(const l of[-1,1]){M(cab,cone,ouro,l*.162,-.07,.075,.013,.032,.013);M(cab,bola,ouro,l*.162,-.086,.075,.013,.006,.013)}
P.palpebras=[-.064,.064].map(x=>M(cab,bola,peleV,x,.035,.162,.022,.01,.01));
const batom=mat('#8e1218');P.boca=no(cab,0,-.11,.166);M(P.boca,bola,batom,0,0,0,.034,.0035,.004);P.olhos=[];P.foto=1})();
