// Original pixel scenery inspired by a station welcome, not copied game artwork.
const StationArrival={
 background(g,place,mode='train'){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  r(0,0,480,240,'#f2edbf');r(0,0,480,18,'#667e68');r(0,18,480,6,'#253e46');
  for(let x=12;x<480;x+=84){r(x,0,7,190,'#273d42');r(x+2,0,3,187,'#a5ba97');}
  r(84,30,286,104,'#233b50');r(88,34,278,96,'#82cbd1');r(88,106,278,24,'#739568');
  for(let i=0;i<10;i++){r(94+i*26,90-(i%3)*8,18,18+(i%3)*8,'#4c795b');r(96+i*26,87-(i%3)*8,14,4,'#a4c681');}
  PixelArt.sprite(g,'temple',154,54);PixelArt.sprite(g,'pagoda',243,43);PixelArt.sprite(g,'deer',290,100);
  r(10,39,115,39,'#20374e');r(12,41,111,35,'#fff4d6');g.textAlign='center';g.fillStyle='#26394c';g.font='bold 15px "Hiragino Sans","Yu Gothic",sans-serif';g.fillText(place.length>9?place.slice(0,9)+'…':place,67,63);
  r(390,35,70,101,'#314758');r(393,38,64,95,'#fff2ba');g.fillStyle='#c25565';g.font='bold 14px "Hiragino Sans","Yu Gothic",sans-serif';g.fillText('歓 迎',425,61);g.fillStyle='#243c50';g.font='bold 12px "Hiragino Sans","Yu Gothic",sans-serif';g.fillText('なら旅',425,84);g.fillText('一番乗り！',425,108);
  // The roadway/track is behind the foreground platform, not in front of it.
  r(0,170,480,70,mode==='bus'?'#58616a':'#314552');
  if(mode==='train'){
   for(let x=0;x<480;x+=22)r(x,178,5,55,'#7b8177');r(0,185,480,3,'#d0d5b8');r(0,211,480,3,'#d0d5b8');
  }else{for(let x=8;x<480;x+=44)r(x,203,24,2,'#ebe6c7');}
  // Fine masonry, canopy seams and foliage flecks at a half-unit pixel grid.
  for(let x=0;x<480;x+=16){r(x,18,1,6,'#aec0a0');r(x,24,12,.5,'#e4dfb9');}
  for(let x=94;x<360;x+=13){r(x,119+(x%3),3,.5,'#c2cc8a');r(x+4,121,.5,2,'#4d7458');}
 },
 foreground(g,mode='train'){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);},edge=mode==='bus'?218:202;
  r(0,edge,480,240-edge,'#b4ad8b');r(0,edge,480,3,'#eee4bf');r(0,edge+3,480,2,'#6f766d');
  r(0,edge+7,480,5,'#ecd16e');for(let x=2;x<480;x+=7)r(x,edge+8,2,2,'#9b884f');
  for(let y=edge+15;y<240;y+=8)for(let x=0;x<480;x+=24){r(x,y,23,.5,'#d4cbaa');r(x,y,1,7,'#96957d');}
  if(mode==='bus'){
   // Near-side bus stop and a low step below the front doorway.
   r(328,214,22,4,'#a9b8af');r(328,214,22,1,'#e6dbc1');
   r(294,150,3,81,'#42515d');r(284,143,23,26,'#263c4e');r(286,145,19,22,'#faf0c9');g.font='bold 8px sans-serif';g.textAlign='center';g.fillStyle='#243d50';g.fillText('BUS',295,157);r(288,160,14,3,'#ca7955');
  }
 },
 crowd(g,frame){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  g.save();g.translate(0,48);
  const colors=['#3d6ca0','#cf6a6d','#ccaa46','#688c61','#9176a0'];
  for(let i=0;i<7;i++){
   const x=27+i*38,y=(frame===2&&i%2)?135:136,c=colors[i%5];
   r(x+4,y,14,15,'#533e37');r(x+6,y+3,10,10,'#f0c190');r(x+7,y+6,2,2,'#2c3542');r(x+13,y+6,2,2,'#2c3542');
   r(x+3,y+15,18,22,c);r(x+10,y+15,3,19,'#f8e7b4');r(x+4,y+37,6,7,'#283b4c');r(x+15,y+37,6,7,'#283b4c');
   r(x-2,y+[18,12,7,12][frame],5,15,c);r(x-2,y+[14,8,3,8][frame],5,5,'#f0c190');r(x+21,y+17,5,12,c);
   r(x+6,y+1,10,.5,'#9c7b58');r(x+8,y+9,1,.5,'#b67e68');r(x+12,y+9,2,.5,'#b67e68');r(x+10,y+11,3,.5,'#874c4b');r(x+5,y+18,1,16,'#ffffff44');r(x+17,y+18,1,15,'#26394c55');for(let k=20;k<33;k+=4)r(x+12,y+k,.5,.5,'#4b505b');r(x+4,y+42,7,1,'#9babb0');r(x+15,y+42,7,1,'#9babb0');
   r(x-1,y-8,1,14,'#4b5146');r(x,y-11,12,8,'#fff0c1');r(x+3,y-9,6,4,'#d3666e');
  }
  g.restore();
 },
 train(g){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  r(322,149,136,61,'#24394d');r(327,145,117,7,'#adc9bd');r(328,152,127,51,'#35869c');r(334,155,119,5,'#7cd0d0');
  for(let x=335;x<445;x+=29){r(x,166,22,22,'#23465f');r(x+2,168,18,17,'#9ad9d7');r(x+3,169,4,14,'#e0f0ce');}
  r(328,191,128,5,'#f5d98f');r(340,205,17,12,'#182e3c');r(425,205,17,12,'#182e3c');r(344,208,9,5,'#879da0');r(429,208,9,5,'#879da0');
  r(452,177,10,25,'#25667f');r(454,188,5,5,'#fff1b1');
 },
 bus(g,reverse=false){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  r(322,149,138,57,'#283c50');r(326,145,126,7,'#b9c4ad');r(325,151,132,50,'#e6d9af');r(328,153,125,2,'#fff1cf');
  r(326,183,131,12,'#b85548');r(327,184,129,2,'#e88a68');r(328,196,127,3,'#9b9e90');
  for(let x=333;x<425;x+=27){r(x,161,23,22,'#304c61');r(x+2,163,19,17,'#91c2cb');r(x+3,164,2,14,'#d1e6d7');r(x+4,177,17,1,'#577d92');}
  r(437,158,18,25,'#314d64');r(439,160,13,19,'#99c9d0');r(453,162,2,18,'#dce7ce');r(455,159,8,3,'#263c4f');r(461,161,2,9,'#4e6b79');
  for(const x of [342,420]){r(x-3,200,18,13,'#243442');r(x,197,12,19,'#243442');r(x,201,12,11,'#657982');r(x+3,204,6,5,'#b6c8c0');r(x+5,205,2,3,'#3e535e');}
  r(446,188,9,4,'#fff1a9');r(326,187,3,5,'#e39270');r(409,148,24,9,'#253d4a');g.font='6px sans-serif';g.textAlign='center';g.fillStyle='#ffe6a5';g.save();if(reverse){g.translate(842,0);g.scale(-1,1);}g.fillText('NARA',421,155);g.restore();
  this.detail(g,'bus');
 },
 detail(g,mode='train'){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  for(let x=330;x<455;x+=8){r(x,199,5,.5,'#a8bab6');r(x,153,4,.5,'#e1ece0');}
  for(let x=335;x<415;x+=27){r(x+3,170,17,.5,'#d7e8df');r(x+14,164,.5,14,'#7499aa');}
  const doorX=mode==='bus'?434:410;r(doorX,158,22,43,'#223b4b');r(doorX+1,198,20,2,'#c9bc8b');
  if(mode==='bus'){r(455,160,4,22,'#29495b');r(456,164,2,5,'#e4b994');r(456,170,2,8,'#64839b');r(454,177,4,1,'#d0c6a3');}
 },
 door(g,side,mode){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);},x=(mode==='bus'?434:410)+side*11;
  r(x,158,11,41,mode==='bus'?'#d7c6a2':'#3e859a');r(x+1,159,9,1,'#c9ded4');r(x+2,162,7,24,'#293f54');r(x+3,163,5,21,'#9dcbd0');r(x+3,164,1,17,'#e0eee0');r(x+1,190,9,2,'#ead595');r(x+(side?1:8),187,1,3,'#233b4c');
 },
 element({place,mode='train'}){
  const scene=document.createElement('div');scene.className='arrival-scene scene-mode-'+mode;scene.setAttribute('aria-hidden','true');
  const add=(parent,cls,paint)=>{const c=document.createElement('canvas');c.width=960;c.height=480;c.className=cls;const g=c.getContext('2d');g.scale(2,2);g.imageSmoothingEnabled=false;paint(g);parent.append(c);};
  add(scene,'arrival-background',g=>this.background(g,place,mode));
  const vehicle=document.createElement('div');vehicle.className='arrival-vehicle';scene.append(vehicle);
  const facing=document.createElement('div');facing.className='arrival-facing';vehicle.append(facing);
  add(facing,'arrival-body',g=>{if(mode==='bus')this.bus(g,true);else{this.train(g);this.detail(g);}});
  if(mode==='bus'){add(facing,'arrival-door bus-fold-door',g=>{this.door(g,0,mode);this.door(g,1,mode);});}
  else{add(facing,'arrival-door door-left',g=>this.door(g,0,mode));add(facing,'arrival-door door-right',g=>this.door(g,1,mode));}
  add(scene,'arrival-platform',g=>this.foreground(g,mode));
  for(let frame=0;frame<4;frame++)add(scene,'arrival-crowd crowd-frame-'+frame,g=>this.crowd(g,frame));return scene;
 }
};
