const W=THREE,ren=new W.WebGLRenderer();ren.setSize(400,640,false);
ren.shadowMap.enabled=true;ren.shadowMap.type=W.PCFSoftShadowMap;
const lin=c=>new W.Color(c).convertSRGBToLinear();
const cena=new W.Scene(),cam=new W.PerspectiveCamera(60,400/640,.1,200),din=new W.Group();
cena.background=lin('#46598f');cena.fog=new W.Fog(lin('#46598f'),26,60);
// luz baseada em imagens: céu convertido em mapa de ambiente
const ceu=new W.Scene();ceu.background=lin('#5570b0');
for(const[c,f,x,y,z]of[['#ffb066',5,8,3,-6],['#ffffff',3,0,10,0],['#4f8a45',1,0,-10,0]]){const m=new W.Mesh(new W.SphereGeometry(3),new W.MeshBasicMaterial({color:lin(c).multiplyScalar(f)}));m.position.set(x,y,z);ceu.add(m)}
cena.environment=new W.PMREMGenerator(ren).fromScene(ceu).texture;
const sol=new W.DirectionalLight(lin('#ffc58a'),2);sol.position.set(8,12,-4);sol.target.position.set(0,0,-12);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.001;
Object.assign(sol.shadow.camera,{left:-18,right:18,top:24,bottom:-24});
cena.add(new W.HemisphereLight(lin('#b9c8ff'),lin('#4a3a28'),.6),sol,sol.target,new W.AmbientLight('#8090c0',.35),din);
function tex(f,rx=1,ry=1){const n=64,d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++)d.set(f(i%n,i/n|0),i*4);const q=new W.DataTexture(d,n,n,W.RGBAFormat);q.wrapS=q.wrapT=W.RepeatWrapping;q.repeat.set(rx,ry);q.magFilter=W.LinearFilter;q.needsUpdate=true;return q}
const ruido=()=>[128+Math.random()*90-45,128+Math.random()*90-45,255,255];
const asfalto=new W.MeshStandardMaterial({color:lin('#4a4d52'),roughness:.6,metalness:.1,normalMap:tex(ruido,8,100)});
const folha=new W.MeshStandardMaterial({color:lin('#2f7a4a'),roughness:.9,side:W.DoubleSide,alphaTest:.5,alphaMap:tex((x,y)=>{const v=Math.sin(x*.8)*Math.sin(y*.9)+Math.random()>.1?255:0;return[v,v,v,255]},3,2)});
const mats={},mat=c=>c.isMaterial?c:mats[c]||(mats[c]=new W.MeshStandardMaterial({color:lin(c),roughness:.55,metalness:.15}));
const verniz={},pintura=c=>verniz[c]||(verniz[c]=new W.MeshPhysicalMaterial({color:lin(c),metalness:.5,roughness:.4,clearcoat:1,clearcoatRoughness:.05,normalMap:tex(ruido,2,2),normalScale:new W.Vector2(.08,.08)}));
const brilho=(c,f)=>new W.MeshStandardMaterial({color:'#000',emissive:lin(c),emissiveIntensity:f});
const farol=brilho('#fff2c0',5),lanterna=brilho('#ff2a1f',4),azul=brilho('#22c3e6',2.5);
// luz volumétrica simulada com cones aditivos
const feixe=new W.ShaderMaterial({transparent:true,depthWrite:false,blending:W.AdditiveBlending,side:W.DoubleSide,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){gl_FragColor=vec4(1.,.85,.5,u.y*u.y*.22);}'});
const cubo=new W.BoxGeometry(1,1,1),bola=new W.SphereGeometry(1,16,12),cil=new W.CylinderGeometry(1,1,1,16),cone=new W.ConeGeometry(1,1,12),cfeixe=new W.ConeGeometry(1,1,16,1,true);
function M(p,geo,c,x,y,z,a,b,d){const m=new W.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(a,b,d);if(c!==feixe)m.castShadow=m.receiveShadow=true;p.add(m);return m}
function grupo(f){const q=new W.Group();f(q);return q}
