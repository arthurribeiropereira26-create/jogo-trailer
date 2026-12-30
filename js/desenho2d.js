const R=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const T=(s,x,y,z=18,c='#fff')=>{g.fillStyle=c;g.font=`700 ${z}px system-ui,sans-serif`;g.textAlign='center';g.fillText(s,x,y)};
