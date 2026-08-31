/* v45: append-only destinations and schematic local routes; not cycling directions. */
const TravelModes=Object.freeze({train:{name:'電車',max:6},bus:{name:'バス',max:4},walk:{name:'徒歩',max:2},bike:{name:'自転車',max:3}});
const LocalStops=[
 {name:'猿沢池',lon:135.831,lat:34.680,art:'park',kind:'自然',text:'興福寺の南にある池。池畔の散策を楽しむ立ち寄り地点です。',source:'https://narashikanko.or.jp/spot/detail_10110.html',theme:'池畔散策',products:['水辺の絵葉書店','池畔のおやつ茶房','散策ノート工房','柳の風景ギャラリー','水辺の休憩所']},
 {name:'浮見堂',lon:135.839,lat:34.679,art:'temple',kind:'景観',text:'鷺池に浮かぶお堂。池に映る風景を楽しめます。ゲームでは池畔への到着を表します。',source:'https://narashikanko.or.jp/spot/detail_10105.html',theme:'鷺池の景色',products:['鷺池スケッチ店','水鏡の絵葉書工房','池畔のお弁当屋','夕景写真の額装店','水辺の読書茶房']},
 {name:'奈良国立博物館',lon:135.838,lat:34.684,art:'palace',kind:'文化施設',text:'登大路町にある国立博物館。ゲームでは入口への到着を表します。',source:'https://www.naracity-guide.com/spots/43',theme:'美術を楽しむ旅',products:['鑑賞ノート工房','美術散歩の書店','古都の色鉛筆店','模様の紙雑貨店','文化散歩の喫茶店']},
 {name:'依水園',lon:135.838,lat:34.687,art:'park',kind:'庭園',text:'東大寺と興福寺の間にある日本庭園。ゲームでは入口への到着を表します。',source:'https://isuien.or.jp/',theme:'日本庭園の四季',products:['庭園スケッチ工房','四季の絵葉書店','庭の色の染物店','山水の写真茶房','庭園散歩の案内所']},
 {name:'元興寺',lon:135.832,lat:34.678,art:'temple',kind:'世界遺産',text:'ならまちに位置する古寺。ゲームでは入口への到着を表します。',source:'https://narashikanko.or.jp/spot/detail_10027.html',theme:'ならまちの古寺散歩',products:['古瓦もようの工房','門前のおやつ茶房','古寺散歩ノート店','ならまち版画工房','歴史読書の喫茶店']},
 {name:'ならまち格子の家',lon:135.831,lat:34.674,art:'machiya',kind:'文化施設',text:'奈良町の伝統的な町家を再現した施設。ゲームでは入口への到着を表します。',source:'https://narashikanko.or.jp/spot/detail_10101.html',theme:'町家の暮らし',products:['格子もようの雑貨店','町家の木組み教室','暮らしの紙道具店','路地の写真工房','町家散歩の茶房']}
];
LocalStops.forEach(s=>{const [x,y]=GeoMap.project(s.lon,s.lat),id=places.length,index=NewLandmarks.length;s.id=id;places.push([s.name,x,y,s.kind,s.text]);placeMeta.push({municipality:'奈良市',kind:'sight',art:s.art,lines:[],source:s.source,propertyIndex:index,localStop:true});NewLandmarks.push({...s,id,x,y,town:'奈良市',names:s.products,theme:s.theme+'を題材にした架空のお店。',links:[]});PlaceArtScale[id]=.65;});
const [pond,pavilion,museum,garden,temple,house]=LocalStops.map(s=>s.id);
const walkRoutes=[[26,0],[0,pond],[pond,108],[108,museum],[museum,garden],[garden,1],[1,112],[museum,pavilion],[pavilion,2],[pavilion,temple],[temple,house],[house,106],[106,pond],[106,26]];
const bikeRoutes=walkRoutes.filter(([a,b])=>![garden,1,112].includes(a)&&![garden,1,112].includes(b));
// Reuse any existing route geometry so map arrows and animation stay consistent across modes.
for(const [a,b]of walkRoutes){if(!EventRoutes.has(a+':'+b))GeoMap.save(a,b,[places[a].slice(1,3),places[b].slice(1,3)]);}
// Append labels without moving existing labels, IDs or geographic anchors.
(()=>{const boxes=places.flatMap((p,i)=>{const v=PlaceVisual[i],z=PlaceArtScale[i]||1;return [...(v?[{x:v[0]-p[0].length*6-8,y:v[1]+10,w:p[0].length*12+16,h:27}]:[]),{x:p[1]-38*z,y:p[2]-80*z,w:90*z,h:80*z}];});
 for(const s of LocalStops){const p=places[s.id],w=p[0].length*12+16;let best;
  for(let r=0;r<=300;r+=25)for(const [dx,dy]of [[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=p[1]+dx*r,y=p[2]+dy*r,b={x:x-w/2,y:y+13,w,h:25};if(b.x<8||b.x+w>WORLD.width-8||b.y<8||b.y+25>WORLD.height-8)continue;const hits=boxes.filter(q=>b.x<q.x+q.w+4&&b.x+b.w+4>q.x&&b.y<q.y+q.h+4&&b.y+b.h+4>q.y).length,score=hits*10000+r;if(!best||score<best.score)best={x,y,b,score};}
  PlaceVisual[s.id]=[best.x,best.y];boxes.push(best.b);
 }
})();
function travelEdges(mode){return mode==='train'?rails:mode==='bus'?buses:mode==='walk'?walkRoutes:mode==='bike'?bikeRoutes:[];}
function travelName(mode){return TravelModes[mode]?.name||'移動';}
function allTravelEdges(){return [...rails,...buses,...walkRoutes,...bikeRoutes];}
function preferredMode(pos,mode){if(travelEdges(mode).some(e=>e.includes(pos)))return mode;return Object.keys(TravelModes).find(m=>travelEdges(m).some(e=>e.includes(pos)))||'walk';}
// Foot and bicycle tokens use the existing pixel-art scale, not a new display mode.
function drawLocalTraveler(g,x,y,color,mode){const r=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h);};
 if(mode==='bike'){g.strokeStyle='#263e43';g.lineWidth=2;for(const dx of [-12,12]){g.beginPath();g.arc(x+dx,y+10,7,0,Math.PI*2);g.stroke();}g.beginPath();g.moveTo(x-12,y+10);g.lineTo(x-3,y);g.lineTo(x+4,y+10);g.lineTo(x-12,y+10);g.moveTo(x-3,y);g.lineTo(x+8,y);g.lineTo(x+12,y+10);g.stroke();r(-4,-11,9,13,color);r(0,1,4,9,'#435361');r(4,-7,10,3,'#e4ba87');}
 else{r(-5,-9,10,15,color);r(-5,6,4,12,'#435361');r(2,6,4,12,'#435361');r(-8,-5,3,10,'#e4ba87');r(6,-5,3,10,'#e4ba87');}
 r(-4,-20,9,10,'#e4ba87');r(-5,-23,11,5,mode==='bike'?color:'#5b4638');
}
