// ===== cenário de BR: placas, defensas e marcos =====
let andou=0;
function placaBR(w,h,desenha){const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);desenha(c.getContext('2d'),256,c.height);const t=new W.CanvasTexture(c);t.encoding=W.sRGBEncoding;
const m=new W.MeshStandardMaterial({map:t,emissiveMap:t,emissive:lin('#777777'),transparent:true,alphaTest:.1});
return grupo(q=>{M(q,cil,'#8a8f94',0,.9,-.04,.05,1.8,.05);const o=new W.Mesh(gPlano,m);o.position.set(0,1.8+h/2,0);o.scale.set(w,h,1);q.add(o)})}
const escreve=(g2,s,x,y,z,c)=>{g2.fillStyle=c;g2.font=`700 ${z}px system-ui,sans-serif`;g2.textAlign='center';g2.fillText(s,x,y)};
const verde=(l1,l2)=>placaBR(2.4,1.2,(g2,w,h)=>{g2.fillStyle='#0b6b3a';g2.fillRect(0,0,w,h);g2.strokeStyle='#fff';g2.lineWidth=5;g2.strokeRect(6,6,w-12,h-12);escreve(g2,l1,w/2,52,36,'#fff');escreve(g2,l2,w/2,100,30,'#fff')});
const placas=[verde('BR-290','Porto Alegre ↑'),
placaBR(1.1,1.1,(g2,w)=>{g2.fillStyle='#fff';g2.beginPath();g2.arc(w/2,w/2,120,0,7);g2.fill();g2.strokeStyle='#c4161c';g2.lineWidth=24;g2.stroke();escreve(g2,'80',w/2,155,108,'#111');escreve(g2,'km/h',w/2,205,36,'#111')}),
verde('BR-101','Litoral →')];
function estrada(){const X=x=>(x-200)/40,Z=y=>(y-520)/18,roda=rua/18;chao(1);
M(din,cubo,'#f2c016',-3.55,-.05,-30,.14,.02,100);M(din,cubo,'#fff',3.55,-.05,-30,.14,.02,100);
// acostamento e defensas metálicas
M(din,cubo,'#6a665e',4.18,-.085,-30,1.05,.02,100);for(const x of[-3.8,4.8]){M(din,cubo,prata,x,.36,-30,.07,.17,100);for(let i=0;i<22;i++)M(din,cubo,ferro,x,.18,6-i*2.96+(andou%2.96),.08,.4,.08)}
placas.forEach((pl,i)=>poe(pl,5.4,-52+(andou+i*20)%60));
asfalto.normalMap.offset.y=(rua/80)%1;for(let i=0;i<14;i++){const z=6-i*4.44+roda;if(i%3==0)poe(poste,6.4,z);for(const x of[-1.75,0,1.75])M(din,cubo,'#ddd',x,-.05,z,.09,.02,2);poe(arvore,-6.4,z);poe(arvore,7.6,z-2)}
const h=performance.now()/1000;ladoP+=(Math.max(-1,Math.min(1,(px-pxa)/3))-ladoP)*.2;pxa=px;ladoT+=(Math.max(-1,Math.min(1,(tx-txa)/1.5))-ladoT)*.2;txa=tx;
for(const o of obj)mexe(poe(o.k=='carro'?modelo(o.c):{cone:cn,buraco,item:pneu,nitro:galao}[o.k],X(o.x),Z(o.y)),h);
const zt=Z(460-dist);mexe(poe(modelo('#222222'),X(tx),zt),h,ladoT);mexe(poe(trailer,X(tx),zt+2.65),h);
for(const s of tiros)poe(pneu,X(s.x),Z(s.y),.3);
const turbo=(keys.ArrowUp||keys.w)&&nitro>0&&batida<=0;
if(inv<=0||(inv*10|0)%2){mexe(poe(palio,X(px),0),h,ladoP);if(turbo){chama.visible=true;chama.position.set(X(px),.45,1.1)}}
if(faisca>0){faiscas.visible=true;faiscas.position.set((X(px)+X(tx))/2,.7,-1.2)}cam.fov=turbo?68:60;cam.updateProjectionMatrix();cam.position.set(X(px)*.6,4.6,6.5);cam.lookAt(X(px)*.4,0,-7);foto();
if(lento>0)T('Acertou!',200,110,22,'#ffd84d');
R(0,0,400,70,'#000a');T('Distância '+(dist|0)+' m',85,27,17);T('Carro '+'♥'.repeat(Math.max(0,vida)),215,27,17);T('Objetos '+itens,335,27,17);T('Nitro',45,55,14);R(80,44,300,13,'#444',6);R(80,44,3*nitro,13,'#22c3e6',6);T('Batidas no ladrão: '+ram+'/3',200,92,16,'#ffd84d')}
