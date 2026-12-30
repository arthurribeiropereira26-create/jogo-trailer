// carroceria: perfil lateral curvo extrudado com bordas arredondadas
function perfil(f,larg,m,chanfro=.06){const sh=new W.Shape();f(sh);const geo=new W.ExtrudeGeometry(sh,{depth:larg,bevelThickness:chanfro,bevelSize:chanfro*.7,bevelSegments:4,curveSegments:16});geo.translate(0,0,-larg/2);geo.rotateY(-Math.PI/2);const o=new W.Mesh(geo,mat(m));o.castShadow=o.receiveShadow=true;return o}
const vidro=new W.MeshPhysicalMaterial({color:lin('#15232e'),metalness:.4,roughness:.04,clearcoat:1,transparent:true,opacity:.82,envMapIntensity:1.6}),
cromo=new W.MeshStandardMaterial({color:lin('#d8dde2'),metalness:1,roughness:.18}),
plastico=new W.MeshStandardMaterial({color:lin('#14161a'),roughness:.75}),
borracha=new W.MeshStandardMaterial({color:lin('#111111'),roughness:.92,normalMap:tex((x,y)=>[(x+(y>>3)*3)%8<2?40:128,128,255,255],10,3)});
const gPneu=new W.LatheGeometry([[.17,-.1],[.26,-.12],[.3,-.09],[.31,0],[.3,.09],[.26,.12],[.17,.1]].map(a=>new W.Vector2(...a)),24),gAro=new W.TorusGeometry(.19,.022,8,24);
function roda(q,x,z,frente,aro=cromo){const d=new W.Group(),r=new W.Group();d.name=frente?'dir':'';r.name='roda';d.position.set(x,.3,z);d.add(r);q.add(d);const l=Math.sign(x);
M(r,gPneu,borracha,0,0,0,1,1,1).rotation.z=1.5708;M(r,cil,plastico,l*.04,0,0,.18,.1,.18).rotation.z=1.5708;M(r,gAro,aro,l*.11,0,0,1,1,1).rotation.y=1.5708;
for(let i=0;i<5;i++)M(r,cubo,aro,l*.1,0,0,.03,.37,.045).rotation.x=i*.628;M(r,cil,cromo,l*.12,0,0,.055,.04,.055).rotation.z=1.5708}
const sombraMat=new W.MeshBasicMaterial({color:0,transparent:true,depthWrite:false,alphaMap:tex((x,y)=>{const v=Math.max(0,1-Math.hypot(x-31.5,y-31.5)/31)*330;return[v,v,v,255]})}),gPlano=new W.PlaneGeometry(1,1);
function sombra(q,c){const o=new W.Mesh(gPlano,sombraMat);o.rotation.x=-1.5708;o.position.y=-.02;o.scale.set(1.9,c,1);q.add(o)}
const carro=c=>grupo(q=>{const v=pintura(c),b=new W.Group();b.name='corpo';q.add(b);sombra(q,2.8);
b.add(perfil(h=>{h.moveTo(-1,.3);h.absarc(-.65,.28,.36,Math.PI,0,true);h.lineTo(.29,.28);h.absarc(.65,.28,.36,Math.PI,0,true);h.lineTo(1,.34);h.quadraticCurveTo(1.07,.7,.88,.76);h.lineTo(-.42,.76);h.quadraticCurveTo(-.98,.7,-1.02,.5)},1.02,v,.08));
b.add(perfil(h=>{h.moveTo(-.5,.78);h.quadraticCurveTo(-.3,1.12,-.08,1.2);h.quadraticCurveTo(.25,1.26,.52,1.19);h.quadraticCurveTo(.72,1.02,.84,.78)},.86,vidro,.04));
b.add(perfil(h=>{h.moveTo(-.1,1.19);h.quadraticCurveTo(.22,1.3,.54,1.19);h.quadraticCurveTo(.22,1.23,-.1,1.19)},.86,v,.035));
for(const l of[-1,1]){M(b,cubo,v,l*.48,.99,.18,.04,.42,.07);M(b,cubo,plastico,l*.63,.87,-.4,.14,.04,.05);M(b,bola,v,l*.72,.9,-.39,.09,.065,.06);M(b,cubo,cromo,l*.72,.9,-.33,.13,.08,.01);
for(const z of[0,.38]){M(b,cubo,cromo,l*.595,.66,z,.02,.025,.12)}M(b,cubo,plastico,l*.595,.52,.19,.008,.42,.012);M(b,cubo,plastico,l*.56,.29,0,.08,.09,.56);
M(b,bola,cromo,l*.37,.57,-1.04,.18,.09,.05);M(b,bola,farol,l*.37,.57,-1.07,.12,.06,.04);M(b,cubo,plastico,l*.38,.63,1.07,.32,.15,.04);M(b,cubo,lanterna,l*.38,.63,1.09,.27,.09,.02);M(b,cil,cromo,l*.3,.3,1.08,.045,.12,.045).rotation.x=1.5708;
M(b,cfeixe,feixe,l*.37,.55,-3.6,.5,5,.3).rotation.x=1.5708}
for(const z of[-1.05,1.05])M(b,cubo,plastico,0,.37,z,1.1,.16,.1);for(let i=0;i<3;i++)M(b,cubo,cromo,0,.48+i*.055,-1.085,.38,.018,.02);M(b,cubo,'#e8e8e8',0,.49,1.09,.34,.13,.015);
for(const x of[-.53,.53]){roda(q,x,-.65,true);roda(q,x,.65)}});
// trailer de camping: pintura envelhecida, faixa azul, porta, engate e estepe
const suja=tex((x,y)=>{const v=238+Math.sin(x*.2)*Math.sin(y*.29)*9-Math.random()*14-(Math.random()<.008?60:0);return[v,v-2,v-8,255]});
const branco=new W.MeshPhysicalMaterial({color:lin('#eceae3'),map:suja,roughness:.42,metalness:.1,clearcoat:.6,clearcoatRoughness:.25}),
azClaro=mat('#6fb4dc'),vermelho=mat('#b3171c'),aroEsc=new W.MeshStandardMaterial({color:lin('#2a2d31'),metalness:.9,roughness:.35}),ambar=brilho('#ffa021',1.6);
const carrega=new W.TextureLoader(),adesivos={};
function cola(p,n,w,a,x,y,z,rx=0){let m=adesivos[n];if(!m){const q=carrega.load(IMG[n]);q.encoding=W.sRGBEncoding;m=adesivos[n]=new W.MeshStandardMaterial({map:q,emissiveMap:q,emissive:lin('#555555'),transparent:true,alphaTest:.05,roughness:.5})}const o=new W.Mesh(gPlano,m);o.position.set(x,y,z);o.scale.set(w,a,1);o.rotation.x=rx;p.add(o)}
function ret(h,w,a,r){h.moveTo(-w/2+r,-a/2);h.lineTo(w/2-r,-a/2);h.quadraticCurveTo(w/2,-a/2,w/2,-a/2+r);h.lineTo(w/2,a/2-r);h.quadraticCurveTo(w/2,a/2,w/2-r,a/2);h.lineTo(-w/2+r,a/2);h.quadraticCurveTo(-w/2,a/2,-w/2,a/2-r);h.lineTo(-w/2,-a/2+r);h.quadraticCurveTo(-w/2,-a/2,-w/2+r,-a/2)}
function placa(p,w,a,r,esp,m,x,y,z,borda){const sh=new W.Shape();ret(sh,w,a,r);if(borda){const f=new W.Path();ret(f,w-borda*2,a-borda*2,r*.7);sh.holes.push(f)}
const geo=new W.ExtrudeGeometry(sh,{depth:esp,bevelEnabled:false,curveSegments:8});geo.translate(0,0,-esp/2);const o=new W.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const trailer=grupo(q=>{sombra(q,3.1);const b=new W.Group();b.name='corpo';q.add(b);
b.add(perfil(h=>{h.moveTo(-.85,.48);h.lineTo(.85,.48);h.quadraticCurveTo(.93,.5,.93,.65);h.lineTo(.93,1.6);h.quadraticCurveTo(.92,1.8,.7,1.82);h.quadraticCurveTo(0,1.96,-.7,1.82);h.quadraticCurveTo(-.92,1.8,-.93,1.6);h.lineTo(-.93,.65);h.quadraticCurveTo(-.93,.5,-.85,.48)},1.14,branco,.09));
placa(b,1.34,2.008,.1,.17,azClaro,0,.74,0).rotation.x=1.5708;placa(b,1.342,2.01,.1,.022,vermelho,0,.845,0).rotation.x=1.5708;
// janela traseira grande e janela dianteira menor
placa(b,.94,.48,.1,.03,cromo,0,1.43,1,.04);placa(b,.87,.41,.07,.02,vidro,0,1.43,1);
placa(b,.6,.4,.08,.03,cromo,0,1.42,-1,.04);placa(b,.53,.33,.06,.02,vidro,0,1.42,-1);
// porta lateral
placa(b,.56,1.2,.05,.03,azClaro,.668,1.14,-.45,.035).rotation.y=1.5708;placa(b,.49,1.13,.03,.008,cromo,.668,1.14,-.45,.006).rotation.y=1.5708;
M(b,cubo,cromo,.69,1.12,-.27,.025,.035,.1);for(const y of[.75,1.5])M(b,cubo,cromo,.68,y,-.69,.02,.09,.03);
// para-choque, refletores e lanternas
M(b,cil,branco,0,.43,1.09,.05,1.34,.05).rotation.z=1.5708;for(const l of[-1,1]){M(b,cubo,branco,l*.4,.45,1.01,.06,.07,.16);M(b,cil,branco,l*.66,.4,1.1,.035,.42,.035);M(b,cubo,ambar,l*.66,.53,1.14,.08,.07,.04);M(b,cubo,lanterna,l*.66,.45,1.14,.08,.08,.04);
cola(b,'diag',.3,.11,l*.44,.74,1.016);cola(b,'ret',.2,.045,l*.4,1.71,.99,-.4);cola(b,'ret',.22,.045,l*.4,.43,1.148);
const f=perfil(h=>{h.absarc(.25,.3,.43,0,Math.PI,false);h.absarc(.25,.3,.355,Math.PI,0,true)},.18,azClaro,.015);f.position.x=l*.73;b.add(f);roda(q,l*.73,.25,false,aroEsc);
// lança do engate em A
M(b,cubo,aroEsc,l*.18,.45,-1.22,.055,.07,.66).rotation.y=l*.58}
M(b,cubo,plastico,0,.43,0,1.1,.08,1.8);M(b,cubo,aroEsc,0,.3,.25,1.3,.05,.05);M(b,cubo,aroEsc,0,.45,-1.5,.09,.09,.18);M(b,bola,cromo,0,.48,-1.61,.065,.065,.065);
M(b,cil,cromo,0,.3,-1.38,.028,.42,.028);M(b,cil,plastico,0,.09,-1.38,.07,.03,.07);
// placas e adesivos
M(b,cubo,branco,0,1.93,.8,.42,.3,.22);cola(b,'santa',.19,.21,0,1.93,.915);
cola(b,'placa',.42,.135,0,.47,1.155);cola(b,'vel',.3,.3,.2,1.02,1.012);cola(b,'flag',.26,.165,-.42,1.02,1.012);
cola(b,'fam',.22,.17,.14,1.42,1.016);cola(b,'a',.1,.09,-.12,1.34,1.017);cola(b,'r1',.085,.085,-.36,1.45,1.018);cola(b,'r2',.05,.065,.4,1.45,1.019);
cola(b,'ret',.3,.06,.04,.74,1.018);M(b,bola,lanterna,-.54,1.69,.97,.035,.035,.025);
// estepe na frente
M(b,gPneu,borracha,0,.74,-1.13,1,1,1).rotation.x=1.5708;M(b,cil,aroEsc,0,.74,-1.17,.18,.14,.18).rotation.x=1.5708;M(b,cil,cromo,0,.74,-1.25,.05,.03,.05).rotation.x=1.5708});
const carros={},modelo=c=>carros[c]||(carros[c]=carro(c));
// Fiat Palio Weekend (carro do jogador)
const grafite=new W.MeshPhysicalMaterial({color:lin('#202428'),metalness:.55,roughness:.55,roughnessMap:tex(()=>{const v=140+Math.random()*110;return[v,v,v,255]},3,3),clearcoat:.7,clearcoatRoughness:.25}),
prata=new W.MeshStandardMaterial({color:lin('#b9bdc0'),metalness:.85,roughness:.38}),ferro=new W.MeshStandardMaterial({color:lin('#55524c'),metalness:.8,roughness:.6}),
amarelado=brilho('#ffe39a',2.2),luzRe=mat('#e8e8e4');
// verniz descascado do capô: manchas orgânicas
const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d');
for(let i=0;i<38;i++){let x=i<22?128+(Math.random()-.5)*130:(i%2?35:220)+(Math.random()-.5)*50,y=40+Math.random()*180;cx.fillStyle=`rgba(175,178,176,${.12+Math.random()*.3})`;for(let j=0;j<14;j++){cx.beginPath();cx.arc(x+=(Math.random()-.5)*14,y+=(Math.random()-.5)*14,2+Math.random()*9,0,7);cx.fill()}}
const desgaste=new W.MeshStandardMaterial({map:new W.CanvasTexture(cv),transparent:true,depthWrite:false,roughness:.85});desgaste.map.encoding=W.sRGBEncoding;
function rodaLiga(q,x,z,frente){const d=new W.Group(),r=new W.Group(),l=Math.sign(x);d.name=frente?'dir':'';r.name='roda';d.position.set(x,.3,z);d.add(r);q.add(d);
M(r,gPneu,borracha,0,0,0,1,1,1).rotation.z=1.5708;M(r,cil,plastico,l*.05,0,0,.19,.1,.19).rotation.z=1.5708;M(r,gAro,prata,l*.11,0,0,1,1,1).rotation.y=1.5708;
for(let i=0;i<5;i++){const g5=new W.Group();g5.rotation.x=i*1.2566;r.add(g5);M(g5,cubo,prata,l*.11,.1,0,.035,.18,.085)}M(r,cil,prata,l*.12,0,0,.065,.04,.065).rotation.z=1.5708}
const palio=grupo(q=>{const b=new W.Group();b.name='corpo';q.add(b);sombra(q,2.9);
b.add(perfil(h=>{h.moveTo(-1,.32);h.absarc(-.65,.28,.36,Math.PI,0,true);h.lineTo(.29,.28);h.absarc(.65,.28,.36,Math.PI,0,true);h.lineTo(1,.36);h.lineTo(1,.8);h.lineTo(-.48,.8);h.lineTo(-.95,.66);h.quadraticCurveTo(-1.04,.6,-1.02,.46)},1.02,grafite,.08));
b.add(perfil(h=>{h.moveTo(-.46,.82);h.lineTo(-.12,1.25);h.lineTo(.9,1.25);h.lineTo(1,.82)},.9,vidro,.04));
b.add(perfil(h=>{h.moveTo(-.15,1.25);h.quadraticCurveTo(.35,1.36,.9,1.26);h.lineTo(-.15,1.25)},.9,grafite,.045));
for(const l of[-1,1]){const x=l*.5;for(const z of[.16,.66,.9])M(b,cubo,z==.16?plastico:grafite,x,1.03,z,.03,.44,.055);
M(b,cubo,grafite,x,1.03,-.29,.045,.56,.05).rotation.x=.67;M(b,cubo,plastico,l*.515,1.22,.3,.03,.045,1);
M(b,cubo,plastico,l*.59,.56,.02,.025,.075,.95);M(b,cubo,plastico,l*.56,.3,0,.08,.08,.58);
for(const z of[-.32,.13,.6])M(b,cubo,plastico,l*.593,.62,z,.006,.34,.012);
for(const z of[-.02,.45])M(b,cubo,plastico,l*.598,.7,z,.025,.04,.12);M(b,bola,plastico,l*.68,.9,-.36,.1,.07,.055);
[['#111111',.045,1.14],['#c22',.035,1.06],['#1a8a45',.04,.98],['#eeeeee',.025,.92],['#c22',.03,.87]].forEach(([c,r,y],i)=>{const a=new W.Mesh(new W.CircleGeometry(r,16),mat(c));a.position.set(l*.497,y,.76+(i%2)*.05);a.rotation.y=l*1.5708;b.add(a)});
M(b,bola,amarelado,l*.36,.57,-1.08,.17,.07,.05);
M(b,cubo,lanterna,l*.54,.73,1.075,.1,.14,.03);M(b,cubo,ambar,l*.54,.63,1.075,.1,.06,.03);M(b,cubo,luzRe,l*.54,.57,1.075,.1,.055,.03);
M(b,cfeixe,feixe,l*.36,.55,-3.6,.5,5,.3).rotation.x=1.5708;
// rack antigo
M(b,cil,ferro,l*.38,1.45,.36,.024,1.1,.024).rotation.x=1.5708;for(const z of[-.08,.4,.84]){M(b,cubo,ferro,l*.42,1.37,z,.035,.16,.05);M(b,cubo,cromo,l*.45,1.3,z,.06,.03,.08)}}
for(const z of[-.17,.09,.36,.62,.89])M(b,cil,plastico,0,1.46,z,.018,.82,.018).rotation.z=1.5708;
// frente
for(const z of[-1.07,1.08]){M(b,cubo,plastico,0,.4,z,1.12,.19,.11);M(b,cil,plastico,0,.49,z,.055,1.12,.055).rotation.z=1.5708}
M(b,cubo,plastico,0,.57,-1.08,.36,.09,.03);M(b,cil,'#1b4fa8',0,.58,-1.1,.05,.015,.05).rotation.x=1.5708;
const capo=new W.Mesh(gPlano,desgaste);capo.position.set(0,.8,-.71);capo.rotation.x=-1.86;capo.scale.set(1.08,.49,1);b.add(capo);
for(const x of[-.2,.22])M(b,cubo,plastico,x,.855,-.47,.34,.012,.012).rotation.z=.12;
// vidro traseiro: arte da MR, moldura e limpador
cola(b,'mr',.96,.45,0,1.035,.985,-.229);for(const[y,z]of[[.815,1.035],[1.255,.935]])M(b,cubo,plastico,0,y,z,.98,.022,.025);
for(const x of[-.49,.49])M(b,cubo,plastico,x,1.035,.985,.022,.46,.025).rotation.x=-.229;
M(b,cubo,plastico,.1,.875,1.04,.38,.014,.014).rotation.z=.14;M(b,bola,plastico,-.08,.85,1.04,.03,.03,.025);
M(b,cil,'#1b4fa8',0,.73,1.075,.038,.012,.038).rotation.x=1.5708;
// engate
M(b,cubo,ferro,0,.27,1.12,.3,.05,.06);M(b,cubo,ferro,0,.27,1.2,.05,.05,.16);M(b,bola,cromo,0,.33,1.27,.045,.045,.045);
rodaLiga(q,-.53,-.65,true);rodaLiga(q,.53,-.65,true);rodaLiga(q,-.53,.65);rodaLiga(q,.53,.65)});
