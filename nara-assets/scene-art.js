/* High-resolution miniature scenery. Geometry, lighting and cache live here. */
const SceneArt=(()=>{
const cache=new Map();
const sizes={temple:[64,57],pagoda:[37,72],torii:[40,35],deer:[23,23],rock:[38,27],station:[34,32],mall:[70,50],amusement:[64,76],onsen:[62,56],park:[62,48]};
function gradient(g,x,y,w,h,a,b){const v=g.createLinearGradient(x,y,x+w,y+h);v.addColorStop(0,a);v.addColorStop(1,b);return v;}
function box(g,x,y,w,h,color,r=1){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
function poly(g,p,color){g.fillStyle=color;g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(q=>g.lineTo(...q));g.closePath();g.fill();}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function shadow(g,x,y,rx,ry){const v=g.createRadialGradient(x,y,1,x,y,rx);v.addColorStop(0,'rgba(28,47,44,.30)');v.addColorStop(1,'rgba(28,47,44,0)');ellipse(g,x,y,rx,ry,v);}
function glass(g,x,y,w,h){box(g,x,y,w,h,gradient(g,x,y,w,h,...VisualStyle.glass),.7);box(g,x+.5,y+.5,w-1,.7,'#e4f7f5',.2);}
function volume(g,x,y,w,h,d,color='#ede4d1'){
box(g,x,y,w,h,gradient(g,x,y,w,h,'#fff6df',color),1);
poly(g,[[x+w,y],[x+w+d,y-d*.65],[x+w+d,y+h-d*.65],[x+w,y+h]],gradient(g,x+w,y,d,h,'#8da2a8','#607782'));
poly(g,[[x,y],[x+d,y-d*.65],[x+w+d,y-d*.65],[x+w,y]],gradient(g,x,y-d,w,d,...VisualStyle.roof));
box(g,x,y,w,1,'#ffffff',.3);
}
function foliage(g,x,y,rx,ry,pink=false){const v=g.createRadialGradient(x-rx*.3,y-ry*.4,1,x,y,ry);v.addColorStop(0,pink?'#ffd8e6':'#b7d394');v.addColorStop(.45,pink?'#de91b3':'#77a26c');v.addColorStop(1,pink?'#95557b':'#315b4c');ellipse(g,x,y,rx,ry,v);}
function roof(g,x,y,w,h){poly(g,[[x-2,y+h],[x+w*.22,y],[x+w*.76,y],[x+w+3,y+h]],gradient(g,x,y,w,h,'#9eb3b8','#40596b'));box(g,x-2,y+h-1,w+5,2,'#344c5e',.5);for(let n=1;n<7;n++){g.strokeStyle='rgba(225,240,232,.3)';g.lineWidth=.4;g.beginPath();g.moveTo(x+w*.22+n*w*.075,y+1);g.lineTo(x+n*w*.14,y+h-1);g.stroke();}}
function paint(g,name,w,h){
shadow(g,w*.55,h-4,w*.49,5);
if(name.startsWith('building')){const t=Number(name.at(-1)),height=30+t*6,y=57-height;volume(g,3,y,23,height,8,'#c0ccd1');for(let yy=y+5;yy<52;yy+=7)for(let x=6;x<23;x+=6)glass(g,x,yy,4,5);for(let yy=y+2;yy<49;yy+=7)glass(g,28,yy,3,4);box(g,10,y-4,12,3,'#c4d4d4');glass(g,12,50,7,7);return;}
if(name.startsWith('tree')){box(g,9,15,3,13,gradient(g,9,15,3,12,'#b69a6f','#725d46'));const pink=name==='tree2';foliage(g,10,11,9,11,pink);foliage(g,6,15,5,7,pink);foliage(g,14,15,5,7,pink);return;}
if(name.startsWith('house')||name==='station'){volume(g,4,12,w-12,h-16,5,'#d3c9aa');roof(g,1,3,w-6,11);glass(g,7,18,6,7);glass(g,w-15,18,6,7);box(g,w/2-2,h-11,5,8,'#745d4e');return;}
if(name==='mall'){volume(g,3,17,54,25,9,'#d9cbd6');box(g,3,18,54,5,gradient(g,3,18,54,5,'#bc849f','#885e84'));for(let x=8;x<54;x+=9)glass(g,x,28,6,11);box(g,13,10,27,4,'#eff3ed');return;}
if(name==='temple'){volume(g,9,29,43,19,6,'#d9ba87');for(let x=13;x<54;x+=9){box(g,x,27,2.5,23,'#a56a47');glass(g,x+3,35,4,10);}roof(g,3,7,54,21);box(g,7,48,50,5,'#c6b896');return;}
if(name==='pagoda'){box(g,17,1,2,15,'#b5a66f');for(let k=0;k<4;k++){const y=14+k*12,v=16+k*5;volume(g,18-v/2,y+5,v,10,2,'#caa87d');roof(g,16-v/2,y,v+4,6);}return;}
if(name==='torii'){for(const x of [7,29])box(g,x,5,4,27,gradient(g,x,5,4,27,'#ed9d75','#9f5346'));box(g,3,3,34,4,gradient(g,3,3,34,4,'#6b8993','#354954'));box(g,4,13,33,3,'#c47756');box(g,18,7,5,10,'#b97c5a');return;}
if(name==='rock'){poly(g,[[4,23],[5,12],[13,6],[30,8],[35,20],[28,25]],gradient(g,4,6,28,20,'#d2d7c8','#667d79'));poly(g,[[13,6],[19,13],[5,17],[5,12]],'#e0e2d3');poly(g,[[19,13],[30,8],[35,20],[28,25]],'#82978e');return;}
if(name==='deer'){ellipse(g,10,13,7,4,gradient(g,3,9,14,8,'#e2be88','#a4774e'));ellipse(g,17,8,3,5,'#c39962');for(const x of [5,13])box(g,x,15,1.5,7,'#765e47');ellipse(g,18,7,.7,.7,'#263c42');return;}
if(name==='onsen'){volume(g,5,29,46,19,7,'#d4bfa0');roof(g,2,17,53,12);for(const x of [10,23,36])glass(g,x,34,8,9);for(const x of [20,30,40]){g.beginPath();g.moveTo(x,14);g.bezierCurveTo(x-4,10,x+4,7,x,3);g.strokeStyle='rgba(255,255,246,.9)';g.lineWidth=2;g.stroke();}return;}
if(name==='amusement'){volume(g,27,24,10,42,4,'#ddcf9f');ellipse(g,32,23,20,4,'#92b2ba');box(g,30,7,4,18,'#d8e0d5');ellipse(g,32,7,7,3,'#d5a867');for(const x of [9,47]){box(g,x,23,10,4,'#cf8d6b');box(g,x+4,19,3,12,'#f1ead4');}return;}
if(name==='park'){ellipse(g,31,28,29,16,gradient(g,2,12,58,30,'#c4d89f','#779c70'));box(g,29,22,6,20,'#e5d6b3');box(g,8,31,46,5,'#e5d6b3');foliage(g,15,14,8,11);for(let x=25;x<57;x+=6)ellipse(g,x,25,2,2,x%2?'#e2adbb':'#ecdc9c');}
}
function sprite(g,name,x,y){
if(!cache.has(name)){const size=sizes[name]||(name.startsWith('building')?[40,66]:name.startsWith('tree')?[20,30]:[28,30]);const [w,h]=size,c=document.createElement('canvas');c.width=w*VisualStyle.spriteScale;c.height=h*VisualStyle.spriteScale;const ctx=c.getContext('2d');ctx.scale(VisualStyle.spriteScale,VisualStyle.spriteScale);paint(ctx,name,w,h);cache.set(name,{c,w,h});}
const {c,w,h}=cache.get(name);g.drawImage(c,0,0,c.width,c.height,x,y,w,h);
}
function vehicle(g,x,y,color,bus=false){g.save();g.translate(x,y);shadow(g,2,15,27,5);ellipse(g,-11,12,4,4,'#263b47');ellipse(g,12,12,4,4,'#263b47');box(g,-21,-8,42,21,gradient(g,-21,-8,42,21,'#f2f1e6',color),4);box(g,-19,-11,36,6,gradient(g,-19,-11,36,6,'#fffdf0','#a8c5cb'),3);for(const a of [-17,-4,9])glass(g,a,-5,9,9);box(g,-19,6,38,3,color,1);box(g,18,4,3,5,'#fff0b0',1);if(!bus){box(g,-6,-15,12,2,'#5c7480',1);box(g,-4,-14,2,3,'#617783');}g.restore();}
return {sprite,vehicle,init(){},cache};
})();
