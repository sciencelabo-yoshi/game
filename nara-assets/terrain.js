/* Schematic geography, not surveyed terrain or an administrative boundary map. */
const RegionalProducts={
  '奈良市':{name:'奈良漬',icon:'pickle',shop:'奈良漬の老舗',text:'奈良の食文化を伝える、酒粕で漬け込む奈良漬。',source:'https://www.pref.nara.lg.jp/site/foodculture/index.html'},
  '生駒市':{name:'高山茶筌',icon:'bamboo',shop:'高山茶筌の工房',text:'生駒市高山町で受け継がれている竹の茶道具づくり。',source:'https://www.city.ikoma.lg.jp/html/dm/bun/shosai/chasen/chasen.html'},
  '大和郡山市':{name:'金魚',icon:'fish',shop:'郡山の金魚店',text:'金魚の養殖で知られるまち。いちごやいちじくも特産です。',source:'https://www.city.yamatokoriyama.lg.jp/shiseijoho/shinoshokai/shinogaiyo/9/6051.html'},
  '山添村':{name:'大和茶',icon:'tea',shop:'大和茶の製茶所',text:'大和高原に広がる茶産地。山あいの茶畑を風景に反映しています。',source:'https://michi-no-eki-crosswaynakamachi.pref.nara.jp/archives/2056'},
  '宇陀市':{name:'大和茶',icon:'tea',shop:'宇陀の大和茶店',text:'宇陀でも大和茶が栽培されています。',source:'https://michi-no-eki-crosswaynakamachi.pref.nara.jp/archives/2056'},
  '桜井市':{name:'三輪そうめん',icon:'noodle',shop:'三輪そうめんの製麺所',text:'三輪そうめんの産地。冬の天日干しも地域の風景です。',source:'https://www.pref.nara.lg.jp/n094/42459.html'},
  '明日香村':{name:'あすかルビー',icon:'berry',shop:'飛鳥のいちご農園',text:'明日香村特産のいちご「あすかルビー」。',source:'https://asukamura.com/sightseeing/ichigogari/'},
  '広陵町':{name:'靴下',icon:'sock',shop:'広陵の靴下工房',text:'靴下づくりが盛んな地域。地場産業をゲームの物件にしました。',source:'https://www.town.koryo.nara.jp/0000003148.html'},
  '五條市':{name:'柿',icon:'persimmon',shop:'五條の柿直売所',text:'柿の産地として知られる五條。山麓に柿畑を描いています。',source:'https://www.city.gojo.lg.jp/soshiki/kankoshinko/3_2/2576.html'},
  '吉野町':{name:'吉野本葛',icon:'kuzu',shop:'吉野本葛の甘味処',text:'吉野ゆかりの葛粉。葛餅や葛切りなどに使われます。',source:'https://www.pref.nara.lg.jp/n128/item319203.html'},
  '大淀町':{name:'大和茶',icon:'tea',shop:'大淀の大和茶店',text:'吉野川流域の大淀町も大和茶の産地のひとつです。',source:'https://michi-no-eki-crosswaynakamachi.pref.nara.jp/archives/2056'},
  '川上村':{name:'吉野杉・吉野桧',icon:'timber',shop:'川上の吉野材工房',text:'吉野林業を伝える地域。杉・桧の森と木工を反映しています。',source:'https://www.pref.nara.lg.jp/site/naranoki/mokuiku/tokucho/'},
  '黒滝村':{name:'吉野杉・吉野桧',icon:'timber',shop:'黒滝の吉野材工房',text:'杉・桧を育てる吉野林業の地域です。',source:'https://www.pref.nara.lg.jp/site/naranoki/mokuiku/tokucho/'},
  '東吉野村':{name:'吉野杉・吉野桧',icon:'timber',shop:'東吉野の吉野材工房',text:'吉野林業の地域。木材に加え、大和茶の栽培も行われています。',source:'https://www.pref.nara.lg.jp/site/naranoki/mokuiku/tokucho/'}
};
const Terrain={
  // Approximate river corridors, projected with the same geographic axes as destinations.
  rivers:[
    {name:'大和川',width:7,path:[[135.845,34.565],[135.815,34.598],[135.765,34.609],[135.705,34.602],[135.65,34.58]].map(p=>GeoMap.project(...p))},
    {name:'佐保川',width:4,path:[[135.835,34.700],[135.813,34.691],[135.796,34.676],[135.798,34.649],[135.78,34.614]].map(p=>GeoMap.project(...p))},
    {name:'吉野川',width:9,path:[[135.975,34.33],[135.957,34.346],[135.895,34.386],[135.837,34.385],[135.79,34.377],[135.745,34.37],[135.695,34.35],[135.62,34.32]].map(p=>GeoMap.project(...p))},
    {name:'十津川',width:8,path:[[135.855,34.241],[135.82,34.19],[135.755,34.115],[135.77,34.065],[135.79,33.99],[135.775,33.94]].map(p=>GeoMap.project(...p))},
    {name:'北山川',width:8,path:[[136.025,34.19],[136.003,34.133],[135.985,34.085],[135.956,34.02],[135.91,33.93]].map(p=>GeoMap.project(...p))}
  ],
  region(x,y){if(y>GeoMap.project(135.8,34.4)[1])return '吉野山地';if(x<GeoMap.project(135.70,34.5)[0])return '生駒・金剛・葛城山地';if(x>GeoMap.project(135.86,34.5)[0])return '大和高原・宇陀';return '奈良盆地・周辺丘陵';},
  distance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);},
  nearWater(x,y,pad=12){return this.rivers.some(r=>r.path.slice(1).some((b,i)=>this.distance(x,y,r.path[i],b)<pad+r.width/2));},
  icon(g,kind,x,y){const r=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h);};
    if(kind==='tea'){for(let k=0;k<3;k++){r(0,k*7,32,6,'#386947');r(1,k*7,29,2,'#a1c867');}}
    else if(kind==='fish'){r(0,0,32,23,'#497e91');r(2,2,28,19,'#9cd8d0');r(10,8,11,6,'#e85d3f');r(6,7,4,8,'#ee8146');r(19,9,2,2,'#243c44');}
    else if(kind==='noodle'){r(0,0,3,27,'#826747');r(30,0,3,27,'#826747');r(-1,3,36,3,'#ad8b55');for(let k=5;k<29;k+=3)r(k,6,1,18,'#fff7d6');}
    else if(kind==='timber'){for(let k=0;k<3;k++){r(k*7,5+k*3,20,8,'#986a43');r(k*7,5+k*3,6,8,'#e2c18b');r(k*7+2,7+k*3,2,4,'#b18655');}}
    else if(kind==='bamboo'){for(let k=0;k<5;k++){r(k*6,0,3,26,'#ccbb77');r(k*6,8,3,2,'#fff2b9');r(k*6,18,3,2,'#fff2b9');}}
    else if(kind==='sock'){r(4,0,9,19,'#e9d79e');r(4,16,18,8,'#e9d79e');r(4,1,9,3,'#cb6d58');r(20,0,8,13,'#739caf');r(20,12,15,7,'#739caf');}
    else if(kind==='berry'||kind==='persimmon'){const berry=kind==='berry';r(4,5,22,15,berry?'#d94e51':'#e99639');r(8,20,14,3,berry?'#b63647':'#cd762b');r(10,1,11,6,'#4e8749');r(9,9,3,3,'#ffe3a6');if(berry){r(19,13,2,2,'#ffe3a6');r(13,17,2,2,'#ffe3a6');}}
    else if(kind==='pickle'){r(3,4,26,22,'#966c43');r(0,3,32,4,'#caab70');r(3,12,26,3,'#4d463a');r(3,22,26,3,'#4d463a');}
    else{r(1,10,31,14,'#688a9b');r(5,5,9,11,'#fff8da');r(17,6,10,10,'#e9edd5');r(1,23,31,3,'#385a70');}
  },
  paint(g){
    const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
    const poly=(points,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);points.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fill();};
    const line=(points,c,w)=>{g.beginPath();g.moveTo(...points[0]);points.slice(1).forEach(p=>g.lineTo(...p));g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke();};
    let seed=8362;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    const roads=[...allTravelEdges(),...transfers].flatMap(e=>{const p=routePoints(...e);return p.slice(1).map((b,i)=>[p[i],b]);});
    // Protect actual art, displaced labels and event tiles, not a large empty square.
    const protection=places.flatMap((p,i)=>{if(placeMeta[i].kind==='event')return [{x:p[1]-14,y:p[2]-14,w:28,h:28}];const z=PlaceArtScale[i]||1,v=PlaceVisual[i]||p.slice(1,3),w=p[0].length*12+18;return [{x:p[1]-38*z,y:p[2]-84*z,w:92*z,h:90*z},{x:v[0]-w/2,y:v[1]+10,w,h:27}];});
    const overlaps=(x,y,w,h,pad=3)=>protection.some(b=>x<b.x+b.w+pad&&x+w>b.x-pad&&y<b.y+b.h+pad&&y+h>b.y-pad);
    const reserved=(x,y,pad=22)=>overlaps(x-pad,y-pad,pad*2,pad*2)||roads.some(([a,b])=>this.distance(x,y,a,b)<pad+8)||this.nearWater(x,y,pad);
    rect(0,0,WORLD.width,WORLD.height,'#d4dbb2');
    // Schematic relief is keyed to longitude/latitude bands, never to old screen coordinates.
    const [west]=GeoMap.project(135.70,34.5),[east]=GeoMap.project(135.86,34.5),south=GeoMap.project(135.8,34.4)[1];
    poly([[0,0],[west-40,0],[west+15,south],[0,south+160]],'#a5bb8d');
    poly([[east,0],[WORLD.width,0],[WORLD.width,WORLD.height],[east-80,south]],'#aec197');
    poly([[0,south],[west,south+80],[east,south-30],[WORLD.width,south+100],[WORLD.width,WORLD.height],[0,WORLD.height]],'#8faa87');
    // Broad, layered wooded ridges replace repetitive isolated triangle peaks.
    for(let y=15;y<WORLD.height;y+=110)for(let x=10;x<WORLD.width;x+=155){
      if(this.region(x,y)==='奈良盆地・周辺丘陵')continue;
      const dx=x+rand()*45,dy=y+rand()*38;
      poly([[dx-40,dy+76],[dx-5,dy+24],[dx+32,dy+14],[dx+66,dy-8],[dx+98,dy+13],[dx+146,dy+75]],'#86a47e');
      poly([[dx-30,dy+73],[dx+4,dy+34],[dx+34,dy+26],[dx+67,dy+4],[dx+91,dy+24],[dx+117,dy+73]],'#99b58b');
      line([[dx+2,dy+48],[dx+36,dy+37],[dx+65,dy+18]],'#b2c49a',1);
    }
    // Low-contrast ground mosaic: the map reads as cultivated land, not a flat fill.
    for(let y=8;y<WORLD.height;y+=35)for(let x=8;x<WORLD.width;x+=43){
      const mountain=this.region(x,y)!=='奈良盆地・周辺丘陵',n=rand();
      if(n<.38){g.globalAlpha=.18;rect(x+2,y+2,35,27,mountain?'#507c5c':n<.18?'#9bae79':'#f0e5b4');g.globalAlpha=1;}
      if(n<.7){rect(x+9,y+13,2,1,mountain?'#a9be94':'#b8c895');rect(x+19,y+19,3,1,mountain?'#809f76':'#baca96');}
    }
    for(const river of this.rivers){line(river.path.map(([x,y])=>[x+2,y+6]),'#5c523d',river.width+14);line(river.path.map(([x,y])=>[x+1,y+3]),'#ab9761',river.width+14);line(river.path,'#d7d598',river.width+12);line(river.path,'#4d7987',river.width+4);line(river.path,'#8bc8ca',river.width);line(river.path,'#d0e7d4',2);}
    // Shared plan view with shallow south/east extrusion: coherent lots, not scattered towers.
    const clearLot=(x,y,w,h)=>!overlaps(x,y,w,h)&&!roads.some(([a,b])=>this.distance(x+w/2,y+h/2,a,b)<Math.hypot(w,h)/2+9)&&[[x,y],[x+w,y],[x,y+h],[x+w,y+h],[x+w/2,y+h/2]].every(([a,b])=>!this.nearWater(a,b,6));
    const lots=[];
    for(let y=28;y<WORLD.height-70;y+=64)for(let x=20;x<WORLD.width-80;x+=76){
      if(!clearLot(x,y,64,52))continue;
      const nearest=Math.min(...places.filter((p,i)=>placeMeta[i].kind==='station').map(p=>Math.hypot(x+32-p[1],y+26-p[2])));
      if(nearest<220){
        lots.push([x,y,64,52]);
        rect(x,y,64,52,'#a4aa92');rect(x+1,y+1,62,49,'#d4ccb0');
        rect(x+3,y+3,58,2,'#eee3c4');rect(x+3,y+44,58,5,'#e7dcc0');
        rect(x+4,y+9,26,32,'#b9c48e');rect(x+34,y+9,26,32,'#c4c89b');
        const urban=nearest<100&&rand()<.24;
        for(let k=0;k<2;k++){
          g.save();g.translate(x+5+k*30,y+10);g.scale(.8,.8);
          PixelArt.sprite(g,urban&&k===0?'building0':'house'+Math.floor(rand()*4),0,urban&&k===0?-12:2);g.restore();
          rect(x+15+k*30,y+33,4,11,'#e6d8b4');
        }
        for(let k=0;k<3;k++){rect(x+5+k*3,y+39,2,2,'#739154');rect(x+45+k*3,y+6,2,2,'#739154');}
      }else if(nearest<420&&rand()<.78){
        lots.push([x,y,64,52]);
        const rice=rand()<.5;rect(x,y,64,52,'#b9bd8d');rect(x+2,y+2,60,48,rice?'#afc19a':'#c7c590');
        for(let k=7;k<60;k+=6){rect(x+k,y+4,1,43,rice?'#d8ddb0':'#e0d6a1');rect(x+k+1,y+4,.5,43,rice?'#8eaa7b':'#adad77');}
        rect(x+30,y+2,3,48,'#ded2ae');rect(x+62,y+1,2,51,'#91b8ad');
      }
    }
    // Small infill lots connect the larger blocks without covering the transport network.
    for(let y=14;y<WORLD.height-40;y+=34)for(let x=14;x<WORLD.width-35;x+=30){
      if(!clearLot(x,y,28,32)||lots.some(([a,b,w,h])=>x<a+w+3&&x+28>a-3&&y<b+h+3&&y+32>b-3))continue;
      const near=places.some((p,i)=>placeMeta[i].kind==='station'&&Math.hypot(x-p[1],y-p[2])<230);
      if(!near)continue;
      rect(x,y,28,32,'#b1bc94');rect(x,y+28,28,3,'#ddd3b4');
      g.save();g.translate(x+2,y+1);g.scale(.8,.8);PixelArt.sprite(g,'house'+Math.floor(rand()*4),0,0);g.restore();
      rect(x+12,y+23,3,6,'#ded1ad');rect(x+23,y+23,3,3,'#789857');
    }
    // Small pocket gardens enrich station approaches without crowding labels.
    for(let y=20;y<WORLD.height-24;y+=27)for(let x=20;x<WORLD.width-24;x+=29){
      if(rand()>.28||!clearLot(x,y,16,19)||lots.some(([a,b,w,h])=>x<a+w+2&&x+16>a-2&&y<b+h+2&&y+19>b-2))continue;
      const near=places.some((p,i)=>placeMeta[i].kind!=='event'&&Math.hypot(x-p[1],y-p[2])<160);
      if(!near)continue;
      g.save();g.translate(x,y);g.scale(.55,.55);PixelArt.sprite(g,'tree1',0,0);g.restore();
      rect(x+12,y+15,3,1,'#e7d9ac');rect(x+15,y+12,2,2,'#c8997c');
    }
    // Forests form staggered clusters; lower density toward the basin.
    for(let y=24;y<WORLD.height-30;y+=23)for(let x=14;x<WORLD.width-30;x+=26){
      const region=this.region(x,y),mountain=region!=='奈良盆地・周辺丘陵';
      if(!mountain||rand()>.62||!clearLot(x,y-12,22,35)||lots.some(([a,b,w,h])=>x<a+w&&x+22>a&&y-12<b+h&&y+23>b))continue;
      PixelArt.sprite(g,'tree'+(rand()<.62?0:1),x+Math.floor(rand()*3),y-12);
    }
    // Local production landscapes, located near their representative game stops.
    const patches=[[59,'tea'],[42,'tea'],[25,'fish'],[50,'persimmon'],[34,'berry'],[58,'noodle'],[71,'timber'],[65,'timber'],[72,'timber']].map(([id,type])=>({x:places[id][1]+80,y:places[id][2]+60,type}));
    for(const patch of patches)for(let row=0;row<2;row++)for(let col=0;col<3;col++){const x=patch.x+col*39,y=patch.y+row*33;if(!reserved(x+15,y+10,5)&&!lots.some(([a,b,w,h])=>x<a+w&&x+32>a&&y<b+h&&y+28>b))this.icon(g,patch.type,x,y);}
    g.fillStyle='#365542';g.textAlign='left';g.font='bold 16px Meiryo, sans-serif';g.fillText('↑ 北',30,40);
    return {reserved};
  },
  badges(g){
    // One badge per selected municipality; never cover stop labels or route segments.
    const chosen=new Set(),boxes=[];this.badgePositions=[];const roads=[...allTravelEdges(),...transfers].flatMap(e=>{const p=routePoints(...e);return p.slice(1).map((b,i)=>[p[i],b]);});
    places.forEach((p,i)=>{const town=placeMeta[i].municipality,product=RegionalProducts[town];if(!product||chosen.has(town))return;chosen.add(town);
      const w=Math.max(105,product.name.length*10+42),h=40;let spot;
      const offsets=[[85,-90],[-135,-90],[90,55],[-140,60],[0,-145],[140,0],[-195,0],[0,100]];
      for(let radius=150;radius<=230;radius+=40)for(let angle=0;angle<Math.PI*2;angle+=Math.PI/6)offsets.push([Math.round(Math.cos(angle)*radius-w/2),Math.round(Math.sin(angle)*radius-h/2)]);
      for(const [dx,dy]of offsets){const x=p[1]+dx,y=p[2]+dy;if(x<10||x+w>WORLD.width-10||y<20||y+h>WORLD.height-20)continue;if(places.some(q=>x<q[1]+70&&x+w>q[1]-70&&y<q[2]+57&&y+h>q[2]-80)||boxes.some(b=>x<b.x+b.w&&x+w>b.x&&y<b.y+h&&y+h>b.y)||roads.some(([a,b])=>this.distance(x+w/2,y+h/2,a,b)<Math.hypot(w,h)/2+7))continue;spot={x,y,w,h};break;}
      if(!spot)return;boxes.push(spot);this.badgePositions.push({...spot,town,name:product.name});g.fillStyle='#f7eed3';g.fillRect(spot.x,spot.y,w,h);g.strokeStyle='#b6a56d';g.lineWidth=1;g.strokeRect(spot.x,spot.y,w,h);g.save();g.translate(spot.x+4,spot.y+8);g.scale(.7,.7);this.icon(g,product.icon,0,0);g.restore();g.fillStyle='#395740';g.font='bold 10px Meiryo,sans-serif';g.textAlign='left';g.fillText(product.name,spot.x+31,spot.y+16);g.font='9px Meiryo,sans-serif';g.fillStyle='#65735b';g.fillText(town,spot.x+31,spot.y+30);
    });
  }
};
