/* Original pixel-art tiles. Every sprite is rasterized once, then reused. */
const PixelArt=(()=>{
const cache=new Map();
function make(name,w,h,paint){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.scale(2,2);const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h);};paint(r,g);
// Half-unit accents become single pixels in the detailed sprite sheet.
if(name.startsWith('building')){const type=Number(name.slice(-1)),top=27-type*6;
 for(let row=top+6;row<52;row+=7)for(let x=7;x<23;x+=6){r(x+2,row+1,.5,3,'#7398b5');r(x,row+4,4,.5,'#f4efd8');}
 r(5,top+2,.5,50-top,'#f7f4df');r(24,top+2,.5,50-top,'#80909e');
}else if(name.startsWith('house')){for(let x=8;x<21;x+=3)r(x,5,.5,4,'#879aa7');r(7,18,4,.5,'#b5c7c6');r(15,18,4,.5,'#b5c7c6');
}else if(name==='mall'){for(let x=7;x<53;x+=10){r(x+3,30,.5,7,'#bad7dc');r(x,34,7,.5,'#90b4c3');}for(let x=15;x<53;x+=5)r(x,7,3,.5,'#eaf2ef');
}else if(name==='temple'){for(let x=14;x<52;x+=3)r(x,19,.5,3,'#9ba9a4');
}else if(name==='onsen'){for(const x of [10,23,36])r(x+4,34,.5,5,'#846348');}
// Fine clusters and masonry stay inside silhouettes, away from route labels.
if(name.startsWith('tree')){const type=Number(name.slice(-1)),hi=['#a3cb72','#b4cb89','#ffbed4','#f7d982'][type],lo=['#38734a','#466c48','#ad5184','#a68e40'][type];for(const [x,y] of [[6,6],[10,5],[5,11],[9,10],[12,14],[7,17]]){r(x,y,1,.5,hi);r(x+.5,y+.5,.5,.5,hi);r(x+1,y+2,1,.5,lo);}r(9.5,23,.5,4,'#d5b276');}
if(name.startsWith('house')){for(let y=13;y<24;y+=3)r(22,y,3,.5,'#a5ac92');r(12.5,22,.5,3,'#ae9570');}
if(name.startsWith('building')){const top=27-Number(name.slice(-1))*6;for(let y=top+12;y<49;y+=7)r(5,y,19,.5,'#b6c2ca');for(let x=13;x<19;x+=2)r(x,top-6,.5,2,'#7a8995');}
if(name==='temple'||name==='onsen'){for(let x=14;x<49;x+=4)r(x,21,.5,2,'#bcc1ae');}
if(name==='pagoda'){for(let level=0;level<4;level++){let y=12+level*13,w=15+level*5,x=18-Math.floor(w/2);for(let a=x+4;a<x+w-3;a+=3)r(a,y+2,.5,3,'#8daba8');}}
if(name==='rock'){for(const [x,y] of [[8,14],[10,18],[22,13],[25,18],[12,9]]){r(x,y,2,.5,'#bec5ac');r(x+1,y+1,.5,2,'#697b75');}}
if(name==='mall'){for(let x=6;x<54;x+=4)r(x,25,2,.5,'#b3b5a5');}
// Fine, limited-palette accents; no blur or smooth shading.
if(name.startsWith('house')){for(let row=0;row<3;row++)for(let col=0;col<3;col++){r(6+col*5+(row%2),13+row*4,2,.5,'#e1d5ad');}r(12.5,21,.5,4,'#c4af82');r(14.5,23,.5,.5,'#e6d195');}
if(name.startsWith('building')){const top=27-Number(name.slice(-1))*6;for(let y=top+6;y<52;y+=7)for(let x=7;x<23;x+=6){r(x+.5,y+1,.5,2,'#c1deea');r(x+.5,y+3.5,2,.5,'#6988a4');}r(6,56,16,.5,'#b0aa91');}
if(name.startsWith('tree')){const hi=name==='tree2'?'#f4b3cc':'#a1be79';for(const [x,y] of [[6,9],[10,7],[7,13],[11,17]]){r(x,y,.5,.5,hi);r(x+1,y+1,1,.5,hi);}}
cache.set(name,{canvas:c,w,h});}
function init(){if(cache.size)return;
for(let type=0;type<4;type++)make('tree'+type,20,30,r=>{const palettes=[['#163f34','#226548','#3c984d','#85c856'],['#193e39','#266347','#529251','#a3c65b'],['#754077','#ba5595','#ee86b2','#ffd0d2'],['#4a4c25','#988430','#d9ae41','#f7d565']],p=palettes[type];r(4,25,14,3,'#577d3b');r(9,20,3,8,'#694634');r(10,22,1,5,'#b59051');r(7,1,6,2,p[0]);r(4,3,12,4,p[0]);r(2,7,16,13,p[0]);r(4,20,13,3,p[0]);r(5,5,9,4,p[1]);r(3,10,13,9,p[1]);r(5,7,9,8,p[2]);r(8,3,3,3,p[3]);r(5,8,3,5,p[3]);r(4,15,3,2,p[2]);r(9,17,5,3,p[2]);r(13,10,2,4,p[0]);r(7,20,5,2,p[1]);});
for(let type=0;type<4;type++)make('house'+type,28,30,r=>{const roofs=['#4d668c','#965a56','#536e69','#847997'];r(6,27,22,3,'#506749');r(3,25,25,3,'#6f8554');r(3,11,21,15,'#353b53');r(5,12,16,12,'#eee3b6');r(21,12,6,14,'#8b927e');r(24,13,2,11,'#6d7a73');r(1,9,25,5,'#28364c');r(4,5,19,4,roofs[type]);r(7,2,13,3,roofs[type]);r(6,5,15,1,'#e0e1c5');r(21,5,4,6,'#33455b');r(3,10,22,1,'#a2b1b7');for(let x=6;x<22;x+=5)r(x,6,1,5,'#354355');r(7,16,4,4,'#48678a');r(8,16,2,1,'#a7d8dd');r(15,16,4,4,'#48678a');r(12,21,4,5,'#625349');r(5,25,19,2,'#f0dfbd');});
for(let type=0;type<4;type++)make('building'+type,40,66,(r,g)=>{
  const h=30+type*6,top=57-h,poly=(points,color)=>{g.fillStyle=color;g.beginPath();g.moveTo(...points[0]);points.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fill();};
  // One consistent upper-left light source: visible roof, bright facade, shaded right wall.
  poly([[5,55],[30,52],[39,59],[33,64],[10,63]],'#526a4c');
  r(3,top,23,h,'#263350');r(5,top+2,19,h-3,'#d4dbe0');
  poly([[26,top],[34,top-7],[34,50],[26,57]],'#6a7c9b');
  poly([[3,top],[11,top-8],[34,top-8],[26,top]],'#f1f1de');
  poly([[7,top-1],[12,top-6],[29,top-6],[24,top-1]],'#9da9ad');
  r(12,top-7,8,3,'#c6cdd2');r(13,top-8,6,1,'#ffffe3');
  for(let row=top+6;row<52;row+=7)for(let x=7;x<23;x+=6){r(x,row,4,5,'#344c75');r(x,row,3,1,'#99d4ee');}
  for(let row=top+3;row<49;row+=7){r(28,row,2,5,'#293b61');r(31,row-2,2,5,'#344b70');}
  r(3,55,23,3,'#e6d8ab');r(12,50,7,7,'#354663');r(13,51,2,4,'#7fafc0');
});
make('temple',64,57,r=>{r(6,47,56,7,'#65833f');r(8,46,47,6,'#3c3c44');r(5,49,53,3,'#e5d6a6');r(10,27,44,21,'#563d38');r(13,28,38,15,'#d6bc83');for(let x=13;x<54;x+=9){r(x,26,3,21,'#a95435');r(x,27,1,18,'#e38a55');}for(let x=18;x<50;x+=9){r(x,33,4,11,'#443f39');r(x+1,34,1,8,'#a09265');}r(8,43,48,3,'#d4b879');r(3,22,58,5,'#273447');r(7,17,50,5,'#3e5366');r(12,13,40,4,'#516b7a');r(19,9,26,4,'#506775');r(26,6,12,3,'#28394d');r(2,20,5,3,'#26354b');r(57,20,5,3,'#26354b');for(let y=14;y<25;y+=4)r(12-(y-14),y,40+2*(y-14),1,'#80958d');for(let x=12;x<55;x+=6)r(x,19,1,5,'#243d52');r(21,48,23,1,'#a18d68');r(19,51,27,2,'#c3ba9f');});
make('pagoda',37,72,r=>{r(5,66,31,5,'#698440');r(8,62,23,5,'#d2bd8b');r(17,0,2,13,'#b6a04e');for(let y=3;y<11;y+=3)r(14,y,8,1,'#eddb86');for(let level=0;level<4;level++){let y=12+level*13,w=15+level*5,x=18-Math.floor(w/2);r(x+3,y+6,w-6,9,'#cead76');r(x+5,y+7,2,8,'#854337');r(x+w-7,y+7,2,8,'#854337');r(17,y+8,3,7,'#4c3c3a');r(x,y+4,w,4,'#29394d');r(x+3,y+1,w-6,3,'#527080');r(x+1,y+4,w-2,1,'#a1b2a1');}r(5,65,27,2,'#f0deb1');});
make('torii',40,35,r=>{r(5,30,33,4,'#5a7b42');r(7,5,5,27,'#803a32');r(29,5,5,27,'#803a32');r(8,6,2,25,'#ef754d');r(30,6,2,25,'#ef754d');r(3,1,35,5,'#293647');r(6,6,28,3,'#ef6d46');r(3,12,35,4,'#9b3a2b');r(4,12,33,2,'#ee7451');r(18,6,5,10,'#a24832');r(19,7,3,5,'#e2ba72');r(6,31,7,2,'#c2b998');r(28,31,7,2,'#c2b998');});
make('deer',23,23,r=>{r(4,15,16,3,'#6b8b3b');r(4,10,12,7,'#83462c');r(5,10,9,5,'#c78c4f');r(15,5,5,8,'#a86c3b');r(17,7,5,3,'#dbaa6c');r(18,6,1,2,'#293431');r(4,16,2,5,'#734530');r(12,16,2,5,'#734530');r(15,2,1,5,'#e6cf94');r(19,1,1,5,'#e6cf94');r(13,1,3,1,'#e6cf94');r(19,2,3,1,'#e6cf94');r(6,11,2,1,'#ffe5a1');r(10,12,2,1,'#ffe5a1');r(3,9,2,3,'#edd39f');});
make('rock',38,27,r=>{r(2,22,34,4,'#597b42');r(4,12,28,12,'#566463');r(8,7,22,7,'#939f91');r(5,13,12,8,'#a9b29b');r(19,11,11,10,'#747f79');r(9,6,19,3,'#c8c8a6');r(15,17,6,7,'#354a4b');r(6,22,8,2,'#cad0aa');});
make('mall',70,50,(r,g)=>{r(5,39,63,8,'#4f6653');r(2,17,55,25,'#e6dfc7');r(57,14,9,28,'#8b96a2');r(6,8,54,9,'#e4edf0');r(12,4,50,7,'#a8b8c2');r(2,18,55,6,'#b15b83');r(6,20,45,2,'#f5bfd2');for(let x=7;x<53;x+=10){r(x,28,7,9,'#356180');r(x,28,7,2,'#add9e3');}r(23,31,15,12,'#36516d');r(2,41,64,3,'#c8bf9c');});
make('amusement',64,76,(r,g)=>{r(4,66,56,7,'#5a7851');r(12,65,40,3,'#c8ca96');r(27,24,10,42,'#ebd39a');r(31,23,3,43,'#b28c59');r(17,20,30,4,'#3d6575');r(29,8,6,13,'#d9e8d7');r(25,5,14,4,'#eeaf52');r(31,1,2,5,'#da6b51');for(const x of [7,45]){r(x,23,12,5,'#eaa44b');r(x+4,18,3,14,'#e9e5c5');r(x-2,25,16,2,'#d14f51');}r(24,64,17,5,'#a18a67');r(3,56,14,10,'#81aa9b');r(47,55,14,11,'#b98698');});
make('onsen',62,56,r=>{r(4,48,56,5,'#4d6b55');r(4,27,48,21,'#d9be87');r(52,26,6,23,'#977b66');r(0,23,56,6,'#3d5164');r(7,18,45,6,'#607a85');r(13,15,33,4,'#9aa7a4');for(const x of [10,23,36]){r(x,33,8,8,'#715540');r(x+1,34,6,5,'#eed497');}r(28,40,9,9,'#85517a');for(const x of [19,29,39]){r(x,5,2,8,'#f0f2db');r(x+2,2,2,5,'#c9e3da');}r(4,48,55,2,'#bfb395');});
make('park',62,48,r=>{r(2,17,58,27,'#8daf61');r(8,13,46,5,'#aac778');r(30,22,7,22,'#e1cb8b');r(8,31,46,5,'#e1cb8b');for(let x=8;x<58;x+=10){r(x,20,3,7,'#537d43');r(x-2,17,7,4,x%3?'#edce79':'#e6a0ab');}r(2,43,58,3,'#587850');r(10,4,14,11,'#507c4d');r(14,1,8,6,'#79a35b');r(15,15,3,10,'#8b714c');});

make('castle',64,57,r=>{r(3,44,58,10,'#566665');for(let y=45;y<54;y+=4)for(let x=5;x<59;x+=9)r(x+(y%2),y,7,2,'#a2aaa0');r(10,23,45,23,'#eee6c7');r(29,33,10,14,'#493f3b');r(6,20,53,5,'#273e50');r(12,15,41,5,'#52697b');r(19,11,27,4,'#87978d');for(let x=14;x<53;x+=7)r(x,28,3,7,'#455666');});
make('palace',64,57,r=>{r(4,48,57,6,'#a8a58c');r(8,27,48,22,'#c9573b');r(12,28,40,18,'#f0d9a0');for(let x=12;x<54;x+=10)r(x,27,3,22,'#9d4437');r(4,21,56,6,'#3e5267');r(12,15,41,6,'#5b7281');r(22,10,22,5,'#758d91');r(29,34,9,15,'#66493b');});
make('machiya',64,57,r=>{r(3,46,57,6,'#a3a78a');for(let x=3;x<60;x+=28){r(x,23,27,25,'#ddc59c');r(x,18,27,6,'#344b5a');r(x+4,13,20,5,'#687a85');for(let k=3;k<24;k+=4)r(x+k,30,1,16,'#695345');r(x+2,24,23,2,'#a18562');}});
make('kofun',64,57,r=>{r(3,45,58,7,'#547447');r(7,33,49,13,'#789452');r(13,25,37,9,'#93af62');r(22,20,20,6,'#b8c880');r(6,44,51,2,'#c8c797');r(28,39,11,9,'#33483c');r(26,38,15,2,'#a9b397');});
make('mountain',64,57,r=>{for(let y=8;y<50;y+=3){const w=Math.min(58,(y-4)*1.5);r(32-w/2,y,w,3,y<23?'#97ac88':'#5c8066');}for(let x=6;x<59;x+=10){r(x,34,7,13,'#365e4b');r(x+2,29,3,7,'#567e5b');}r(3,48,58,4,'#456653');});
make('goldfish',34,28,r=>{r(0,2,34,23,'#486f82');r(2,4,30,19,'#99d1ce');r(10,10,15,8,'#e56742');r(6,8,5,12,'#d7543e');r(14,8,8,2,'#f3a15d');r(23,11,2,2,'#263c4d');});
make('shavedice',30,34,r=>{r(4,20,22,8,'#508298');r(8,28,14,3,'#c1c3a2');r(3,16,24,4,'#eef0d5');r(6,10,19,6,'#e7efdb');r(10,5,11,5,'#f8f4de');r(7,14,17,3,'#d76d82');r(11,9,9,3,'#eea1a7');});
make('cedar',24,42,r=>{r(11,27,3,14,'#856346');for(let y=3;y<32;y+=5){let w=6+y/2;r(12-w/2,y,w,5,'#315d49');r(12-w/2+1,y,w/2,1,'#83a26c');}});
make('susuki',32,34,r=>{for(let x=4;x<30;x+=6){r(x,10,1,22,'#9b8b52');r(x-2,6,4,10,'#e8d59c');r(x-3,9,1,6,'#c9b576');r(x+1,23,3,1,'#b8ab69');}});
make('station',34,32,r=>{r(1,26,32,5,'#c9bea0');r(3,12,28,14,'#ece7bc');r(1,8,32,5,'#263b58');r(5,4,24,4,'#51718d');r(8,2,18,2,'#8daab0');r(3,9,28,2,'#9aaeb8');r(5,17,7,6,'#437a99');r(14,17,7,9,'#38485b');r(24,17,5,6,'#437a99');r(13,13,9,3,'#db6951');r(1,27,32,1,'#6e7180');});
}
function sprite(g,name,x,y){init();const s=cache.get(name);if(s)g.drawImage(s.canvas,Math.round(x),Math.round(y),s.w,s.h);}
function vehicle(g,x,y,color,bus=false,vertical=false){const r=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h);};r(-16,13,39,5,'#244c40');r(-20,11,40,4,'#385947');r(-19,-9,37,21,'#172f48');r(-17,-7,33,17,color);r(16,-7,5,17,'#344d69');r(-14,-12,25,5,'#e9e5bc');r(-11,-15,26,3,'#fbf9d9');r(11,-12,5,5,'#aabdb5');r(-12,-11,21,2,'#fff9db');r(-15,-5,8,8,'#193d60');r(-4,-5,8,8,'#193d60');r(7,-5,7,8,'#193d60');for(const a of [-14,-3,8]){r(a,-4,5,2,'#c3faff');r(a,-2,2,3,'#72bfe2');}r(-17,6,33,2,'#f8edb6');r(-15,12,7,4,'#172a41');r(7,12,7,4,'#172a41');r(-13,12,3,2,'#93a2ad');r(9,12,3,2,'#93a2ad');r(15,5,2,4,'#fffba9');r(-20,8,3,3,'#7b8b92');if(!bus){r(-6,-17,12,2,'#23394c');r(-4,-15,2,3,'#738c93');r(3,-15,2,3,'#738c93');}else r(-15,-10,30,2,color);if(vertical){r(6,-9,9,1,'#fff6cf');}}
return {sprite,vehicle,init};
})();
