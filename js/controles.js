const g=document.getElementById('c').getContext('2d'),bar=document.getElementById('btns');
const falas=[['Márcio','Ei! Você aí! Por favor, ajuda a gente!'],['Você','Calma, o que aconteceu?'],['Márcio','Meu nome é Márcio. Roubaram o nosso trailer!'],['Vilma','Eu sou a Vilma, esposa dele. A gente só foi buscar lenha…'],['Márcio','Quando voltamos, o trailer tinha sumido!'],['Vilma','Tinha tudo lá dentro. Até o meu bolo de fubá!'],['Você','Vocês viram quem levou?'],['Márcio','Só ouvi um motor… Espera, que barulho é esse?']];
let ram=0,faisca=0,st,fala,t,px,dist,nitro,vida,inv,lento,batida,itens,obj,tiros,prox,tx,talvo,ttroca,rua,keys={},msg;
function botoes(l){bar.innerHTML='';for(const[n,d,u]of l){const b=document.createElement('button');b.textContent=n;b.onpointerdown=e=>{e.preventDefault();d()};b.onpointerup=b.onpointerleave=b.onpointercancel=u||null;b.onclick=e=>{if(!e.detail)d()};bar.append(b)}}
function inicio(){st='inicio';keys={};botoes([['Começar',conversa],['Pular conversa',passa]])}
function conversa(){st='conversa';fala=0;botoes([['Próximo',avanca],['Pular conversa',passa]])}
function avanca(){if(++fala>=falas.length)passa()}
function passa(){st='passa';t=0;botoes([])}
function corrida(){st='corrida';t=0;px=200;tx=200;talvo=200;ttroca=1;dist=350;nitro=100;vida=4;inv=lento=batida=rua=0;itens=2;obj=[];tiros=[];prox=1;msg='';ram=0;faisca=0;
const h=k=>[()=>keys[k]=1,()=>keys[k]=0];
botoes([['Nitro',...h('ArrowUp')],['Jogar pneu',joga]])}
function joga(){if(st=='corrida'&&itens>0){itens--;tiros.push({x:px,y:480})}}
function fim(ok){st='fim';msg=ok;botoes([['Jogar de novo',corrida],['Voltar ao início',inicio]])}
onkeydown=e=>{const k=e.key;if(k.startsWith('Arrow')||k==' ')e.preventDefault();keys[k]=1;if(k==' ')joga();if(k=='Enter'&&document.activeElement.tagName!='BUTTON'){if(st=='inicio')conversa();else if(st=='conversa')avanca();else if(st=='fim')corrida()}};
onkeyup=e=>keys[e.key]=0;
onblur=()=>keys={};
// arrastar o dedo (ou o mouse) para os lados dirige o carro
const tela=document.getElementById('c');let dedo=null,ux=0;
tela.style.touchAction='none';tela.oncontextmenu=bar.oncontextmenu=e=>e.preventDefault();
tela.onpointerdown=e=>{dedo=e.pointerId;ux=e.clientX;tela.setPointerCapture(dedo)};
tela.onpointermove=e=>{if(e.pointerId!==dedo||st!='corrida')return;px=Math.max(80,Math.min(320,px+(e.clientX-ux)*400/tela.clientWidth*1.3));ux=e.clientX};
tela.onpointerup=tela.onpointercancel=e=>{if(e.pointerId===dedo)dedo=null};
