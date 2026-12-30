function chao(estr){luzRosto.intensity=0;
din.clear();for(const k of pool.values())k.n=0;M(din,cubo,'#3f7a3a',0,-.6,-30,60,1,100);if(estr)M(din,cubo,asfalto,0,-.09,-30,7.4,.02,100);agua.visible=estr;chama.visible=faiscas.visible=false}
function foto(){const h=performance.now()/1000;for(const o of[chama,faiscas,poeira])o.material.uniforms.t.value=h;poeira.position.set(0,3,-34);comp.render();g.drawImage(ren.domElement,0,0,400,640)}
function camping(carroX){chao(false);M(din,cubo,'#555',0,-.08,2.8,60,.02,2.4);for(let i=-4;i<5;i++)poe(arvore,i*2.3,-5-(i&1)*2);poe(poste,3.8,-1);
const h=performance.now()/1000,passou=carroX!==undefined;h0=st=='inicio'?h0||h:0;const falta=h0?Math.max(0,2-(h-h0)):0;
for(const[n,x,P]of povo){const eu=n=='Você',corre=passou&&eu&&t>1.9&&t<3.6;P.q.position.set(eu&&passou&&t>1.9?x+Math.min(.7,(t-1.9)*.45):x,0,0);P.q.rotation.y=eu&&passou&&t>1.9?1.3:0;din.add(P.q);const anda=!!P.foto&&falta>0;if(anda)P.q.position.x-=falta*.55;
anima(P,h,st=='conversa'&&falas[fala][0]==n,corre,passou&&!corre?Math.max(-1,Math.min(1,(carroX-x)/3)):0,anda)}
if(passou){const a=poe(modelo('#222222'),carroX,2.8);a.rotation.y=-1.5708;mexe(a,h);const b=poe(trailer,carroX-2.65,2.8);b.rotation.y=-1.5708;mexe(b,h)}
const quem=st=='conversa'?falas[fala][0]:'',perto=quem=='Márcio'||quem=='Vilma',fx=quem=='Vilma'?-.75:-2;cam.fov=60;cam.updateProjectionMatrix();
if(perto){cam.position.set(fx,2.2,1.5);cam.lookAt(fx,2.24,0);luzRosto.position.set(fx+.5,2.5,1.2);luzRosto.intensity=.5}else{cam.position.set(0,2.7,8);cam.lookAt(0,1.9,0)}foto();cam.updateMatrixWorld();
if(!perto)for(const[n,,P]of povo){const v=new W.Vector3(P.q.position.x,2.75,0).project(cam);T(n,200+v.x*200,320-v.y*320,16)}}
function texto(s,y){const p=s.split(' ');let l='';g.font='700 18px system-ui,sans-serif';for(const w of p){if(g.measureText(l+w).width>330){T(l,200,y,18,'#17251c');l='';y+=25}l+=w+' '}T(l,200,y,18,'#17251c')}
