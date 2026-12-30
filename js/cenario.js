const pool=new Map();
function poe(m,x,z,y=0){let k=pool.get(m);if(!k)pool.set(m,k={l:[],n:0});const q=k.l[k.n]||(k.l[k.n]=m.clone());k.n++;q.position.set(x,y,z);q.rotation.set(0,0,0);din.add(q);return q}
// suspensão, giro das rodas e esterço (apenas visual)
function mexe(q,h,lado=0){q.traverse(o=>{if(o.name=='roda')o.rotation.x=-h*16;else if(o.name=='dir')o.rotation.y=-lado*.35;else if(o.name=='corpo'){o.position.y=Math.sin(h*21+q.position.z)*.012;o.rotation.z=lado*.05}})}
let pxa=200,txa=200,ladoP=0,ladoT=0;
const pneu=grupo(q=>{M(q,cil,'#111',0,.5,0,.45,.3,.45);M(q,cil,'#ddd',0,.5,0,.2,.32,.2)}),
cn=grupo(q=>{M(q,cone,'#f47b20',0,.5,0,.4,1,.4);M(q,cil,'#fff',0,.5,0,.22,.14,.22)}),
buraco=grupo(q=>M(q,cil,'#0a0a0a',0,-.05,0,.6,.04,.6)),
galao=grupo(q=>{M(q,cubo,azul,0,.6,0,.6,.8,.4);M(q,cubo,'#fff',0,1.1,0,.2,.2,.2)}),
arvore=grupo(q=>{M(q,cil,'#6b4a2b',0,.5,0,.2,1,.2);M(q,cone,folha,0,2,0,1.1,2.4,1.1);M(q,cone,folha,0,2.7,0,.8,1.8,.8)}),
poste=grupo(q=>{M(q,cil,'#555',0,1.8,0,.07,3.6,.07);M(q,bola,farol,0,3.6,0,.18,.18,.18);M(q,cfeixe,feixe,0,1.8,0,1.3,3.6,1.3)});
// partículas na GPU: a posição é calculada no vertex shader
function particulas(n,cor,esp,vel,tam){const geo=new W.BufferGeometry(),a=new Float32Array(n*3).map(Math.random);geo.setAttribute('position',new W.BufferAttribute(a,3));
const m=new W.ShaderMaterial({transparent:true,depthWrite:false,blending:W.AdditiveBlending,uniforms:{t:{value:0},cor:{value:lin(cor).multiplyScalar(3)},e:{value:new W.Vector3(...esp)},v:{value:vel},s:{value:tam}},
vertexShader:'uniform float t,v,s;uniform vec3 e;varying float a;void main(){float l=fract(position.z+t*v);a=1.-l;vec3 p=vec3((position.x-.5)*e.x,(position.y-.5)*e.y,l*e.z);vec4 q=modelViewMatrix*vec4(p,1.);gl_PointSize=s*a*10./-q.z;gl_Position=projectionMatrix*q;}',
fragmentShader:'uniform vec3 cor;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(cor,a*(1.-d*2.));}'});
const o=new W.Points(geo,m);o.frustumCulled=false;cena.add(o);return o}
const chama=particulas(250,'#ff7a1a',[.8,.3,2],2.5,14),faiscas=particulas(150,'#ffd84d',[2.5,1.5,1.5],3,9),poeira=particulas(200,'#ffe9b0',[14,6,40],.12,4);
// reflexo planar: canal de água ao lado da pista
const agua=new W.Reflector(new W.PlaneGeometry(1.4,80),{textureWidth:256,textureHeight:512,color:0x6f8fa8});agua.rotation.x=-1.5708;agua.position.set(-4.6,-.07,-30);cena.add(agua);
// brilho HDR: buffer em ponto flutuante, bloom e tone mapping ACES
const comp=new W.EffectComposer(ren,new W.WebGLRenderTarget(400,640,{type:W.HalfFloatType}));comp.addPass(new W.RenderPass(cena,cam));
comp.addPass(new W.UnrealBloomPass(new W.Vector2(400,640),.8,.4,.9));
comp.addPass(new W.ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}'}));
