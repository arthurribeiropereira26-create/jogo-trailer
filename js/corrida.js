function atualiza(dt){t+=dt;inv-=dt;lento-=dt;batida-=dt;
const dir=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);px=Math.max(80,Math.min(320,px+dir*250*dt));
const turbo=(keys.ArrowUp||keys.w)&&nitro>0&&batida<=0;nitro=Math.max(0,Math.min(100,nitro+(turbo?-35:6)*dt));
const v=batida>0?45:turbo?160:100,vt=lento>0?50:103;dist=Math.max(0,dist+(vt-v)*.6*dt);rua=(rua+v*4*dt)%80;andou+=v*4*dt/18;
// o ladrão e o trailer desviam de carros, cones e buracos
{const faixas=[95,165,235,305],ty=460-dist,solidos=obj.filter(o=>o.k=='carro'||o.k=='cone'||o.k=='buraco');
// folga: quanto falta para o obstáculo mais próximo daquela faixa
const folga=x=>solidos.reduce((m,o)=>Math.abs(o.x-x)<46&&o.y>ty-300&&o.y<ty+125?Math.min(m,Math.max(0,ty-35-o.y)):m,999);
if((ttroca-=dt)<0){ttroca=1.5+Math.random();const f=faixas[Math.random()*4|0];if(folga(f)==999)talvo=f}
if(folga(talvo)<999)talvo=[...faixas].sort((a,b)=>folga(b)-folga(a)||Math.abs(a-tx)-Math.abs(b-tx))[0];
const nx=tx+Math.max(-230*dt,Math.min(230*dt,talvo-tx));
// não entra de lado em cima de um obstáculo
if(!solidos.some(o=>o.y>ty-75&&o.y<ty+125&&Math.abs(o.x-nx)<46&&Math.abs(o.x-nx)<Math.abs(o.x-tx)))tx=nx;
// último recurso: se não houve saída, o obstáculo é empurrado para o lado
for(const o of solidos)if(o.y>ty-75&&o.y<ty+125&&Math.abs(o.x-tx)<46)o.x+=(o.x<tx?-1:1)*300*dt}
if((prox-=dt)<0){prox=.55+Math.random()*.4;const r=Math.random();obj.push({x:[95,165,235,305][Math.random()*4|0],y:-60,k:r<.4?'carro':r<.55?'cone':r<.68?'buraco':r<.88?'item':'nitro',c:['#3f7fd0','#8a8f98','#2e9e6b','#8b4fa8'][Math.random()*4|0]})}
for(const o of obj){o.y+=(o.k=='carro'?v*2:v*3)*dt;if(Math.abs(o.x-px)<(o.k=='carro'?36:34)&&Math.abs(o.y-520)<(o.k=='carro'?68:45)){if(o.k=='item'){itens=Math.min(5,itens+1);o.fora=1}else if(o.k=='nitro'){nitro=Math.min(100,nitro+50);o.fora=1}else if(inv<=0){vida--;inv=2;batida=1.2;o.fora=1}}}
obj=obj.filter(o=>!o.fora&&o.y<700);
const ty=460-dist;
for(const s of tiros){s.y-=520*dt;if(Math.abs(s.x-tx)<45&&Math.abs(s.y-ty-40)<45){s.fora=1;lento=2.5}}
tiros=tiros.filter(s=>!s.fora&&s.y>-30);
faisca-=dt;if(faisca<=0&&dist<=26&&Math.abs(px-tx)<54){ram++;dist=70;lento=1.2;faisca=.6}
if(vida<=0)fim('bateu');else if(ram>=3)fim('pegou');else if(dist>800)fim('fugiu')}
