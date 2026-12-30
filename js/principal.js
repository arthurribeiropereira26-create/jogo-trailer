let antes=0;
function laco(agora){const dt=Math.min(.04,(agora-antes)/1000);antes=agora;
if(st=='corrida')atualiza(dt);
if(st=='corrida')estrada();
else if(st=='fim'){estrada();R(0,0,400,640,'#000b');const m={pegou:['Você parou o ladrão!','Márcio e Vilma têm o trailer de volta.'],fugiu:['O ladrão fugiu!','Use o nitro e os objetos.'],bateu:['Seu carro quebrou!','Desvie dos carros, cones e buracos.']}[msg];T(m[0],200,290,30,'#ffd84d');T(m[1],200,335,17)}
else{if(st!='passa')camping();if(st=='inicio'){T('Pega o trailer!',200,90,40,'#17251c')}
else if(st=='conversa'){R(20,40,360,150,'#fff',16);T(falas[fala][0],200,75,22,'#c9402f');texto(falas[fala][1],112)}
else{t+=dt;camping(-7+Math.max(0,t-.4)*8);R(20,40,360,90,'#fff',16);texto(t<1.8?'VRUUUUM!':'Márcio: É o nosso trailer! Vai atrás dele!',80);if(t>3.6)corrida()}}
requestAnimationFrame(laco)}
inicio();requestAnimationFrame(laco);
