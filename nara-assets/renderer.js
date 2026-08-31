/* Cache the world background; redraw tokens and the player-centered camera. */
const MapView={background:null,zoom:2,detail:false,x:places[0][1],y:places[0][2],follow:true,builds:0};
function routePoints(a,b,mode='train'){
if(typeof EventRoutes!=='undefined'&&EventRoutes.has(a+':'+b))return EventRoutes.get(a+':'+b).map(p=>[...p]);
// A canonical elbow guarantees exactly the same path in both directions.
const lo=Math.min(a,b),hi=Math.max(a,b),p=places[lo],q=places[hi];
const path=[[p[1],p[2]],[q[1],p[2]],[q[1],q[2]]];
return a===lo?path:path.reverse();
}
function routePosition(a,b,t,mode){if(t<=0)return {x:places[a][1],y:places[a][2]};if(t>=1)return {x:places[b][1],y:places[b][2]};const path=routePoints(a,b,mode),lens=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1]));let d=Math.min(1,Math.max(0,t))*lens.reduce((a,b)=>a+b,0);for(let i=0;i<lens.length;i++){if(d<=lens[i]&&lens[i]){const f=d/lens[i];return {x:path[i][0]+(path[i+1][0]-path[i][0])*f,y:path[i][1]+(path[i+1][1]-path[i][1])*f};}d-=lens[i];}return {x:path.at(-1)[0],y:path.at(-1)[1]};}
function makeBackground(){if(MapView.background)return MapView.background;const c=document.createElement('canvas');c.width=WORLD.width;c.height=WORLD.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
Terrain.paint(g);
for(const [a,b]of walkRoutes){const path=routePoints(a,b);g.beginPath();g.moveTo(...path[0]);path.slice(1).forEach(p=>g.lineTo(...p));g.strokeStyle='#f8efd7';g.lineWidth=7;g.stroke();g.setLineDash([3,5]);g.strokeStyle=bikeRoutes.some(e=>e.includes(a)&&e.includes(b))?'#327c74':'#9b6e37';g.lineWidth=3;g.stroke();g.setLineDash([]);}
// Street edges, bus lanes, and railway sleepers stay separate and readable.
function pathLine(path,color,width){g.beginPath();g.moveTo(...path[0]);path.slice(1).forEach(p=>g.lineTo(...p));g.lineWidth=width;g.strokeStyle=color;g.lineJoin='miter';g.lineCap='butt';g.stroke();}
for(const edge of buses){const p=routePoints(...edge,'bus');pathLine(p,'#8c775a',8);pathLine(p,'#edcf98',6);pathLine(p,'#bd965f',3);g.setLineDash([5,6]);pathLine(p,'#ffe9b7',1);g.setLineDash([]);}
for(const edge of rails){const p=routePoints(...edge);const op=railEdges.find(e=>e.a===edge[0]&&e.b===edge[1])?.operator;pathLine(p,op==='JR'?'#85b8be':'#c89b9d',14);pathLine(p,'#41464f',11);pathLine(p,'#161f32',8);for(let j=0;j<p.length-1;j++){const a=p[j],b=p[j+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!len)continue;const ux=(b[0]-a[0])/len,uy=(b[1]-a[1])/len;for(let d=0;d<len;d+=13){const x=a[0]+ux*d,y=a[1]+uy*d;pathLine([[x-uy*5,y+ux*5],[x+uy*5,y-ux*5]],'#abb2aa',2);}pathLine([[a[0]-uy*3,a[1]+ux*3],[b[0]-uy*3,b[1]+ux*3]],'#e3e7d9',1);pathLine([[a[0]+uy*3,a[1]-ux*3],[b[0]+uy*3,b[1]-ux*3]],'#e3e7d9',1);}}
// Short bridge rails identify crossings that are NOT stations or junctions.
for(const bridge of RouteLayout.crossings){const [x,y]=bridge.p;g.save();g.translate(x,y);if(!bridge.horizontal)g.rotate(Math.PI/2);pathLine([[-13,-8],[13,-8]],'#f5efd5',3);pathLine([[-13,8],[13,8]],'#f5efd5',3);pathLine([[-13,-10],[-13,10]],'#697b7b',2);pathLine([[13,-10],[13,10]],'#697b7b',2);g.restore();}
// Dashed links are walking transfers, not railway connections.
for(const edge of transfers){g.setLineDash([3,5]);pathLine(routePoints(...edge),'#e5d6fc',4);g.setLineDash([]);}
places.forEach((p,i)=>{const m=placeMeta[i];if(m.kind==='event')return;const x=p[1],y=p[2];const v=PlaceVisual[i];if(x!==v[0]||y!==v[1]){pathLine([[x,y],[v[0],v[1]+23]],'#f4edcf',3);pathLine([[x,y],[v[0],v[1]+23]],'#718170',1);}if(m.kind==='station'){r(p[1]-24,p[2]-12,48,5,'#293c4e');r(p[1]-23,p[2]-12,46,2,'#ead591');for(let k=-21;k<22;k+=7)r(p[1]+k,p[2]-11,3,1,'#7c806c');}if(m.kind==='bus'){r(x-2,y-39,3,29,'#49516b');r(x-9,y-42,17,13,'#f2d787');r(x-7,y-40,13,8,'#bb713c');PixelArt.sprite(g,'house2',x+12,y-40);}else{const offsets={castle:[32,65],palace:[32,65],machiya:[32,65],kofun:[32,60],mountain:[32,65],mall:[35,60],amusement:[32,85],onsen:[31,65],park:[31,55],temple:[32,65],pagoda:[18,75],torii:[20,44],rock:[19,39],tree0:[10,42],tree2:[10,42],house1:[14,44],station:[17,41]},o=offsets[m.art]||offsets.station;g.save();g.translate(x,y);g.scale(PlaceArtScale[i],PlaceArtScale[i]);g.translate(-x,-y);if(m.kind==='station'){r(x+8,y-23,29,27,'#c5be97');r(x+9,y-22,27,2,'#eee2b5');PixelArt.sprite(g,m.art,x+14,y-41);}else{PixelArt.sprite(g,m.art,x-o[0],y-o[1]);}g.restore();if(i===1||i===3)PixelArt.sprite(g,'deer',x+28,y-25);}});
PixelArt.sprite(g,'goldfish',places[105][1]-55,places[105][2]-12);PixelArt.sprite(g,'shavedice',places[106][1]+42,places[106][2]-35);for(let k=0;k<3;k++){PixelArt.sprite(g,'cedar',places[15][1]+45+k*23,places[15][2]+45);PixelArt.sprite(g,'susuki',places[80][1]+45+k*30,places[80][2]+45);}for(let k=0;k<3;k++)PixelArt.sprite(g,'tree2',places[14][1]+45+k*23,places[14][2]+45);
Terrain.badges(g);
MapView.background=c;MapView.builds++;return c;}
function focusPlayer(){MapView.detail=false;MapView.zoom=2;MapView.follow=true;}
function mapViewport(){
const c=document.getElementById('map');
const rect=typeof c.getBoundingClientRect==='function'?c.getBoundingClientRect():{width:760,height:620};
return {w:760,h:rect.width>0&&rect.height>0?760*rect.height/rect.width:620};
}
function effectiveMapZoom(){const v=mapViewport();return MapView.zoom===0.5?Math.min(v.w/WORLD.width,v.h/WORLD.height):(MapView.zoom===2&&!MapView.detail?1.45:MapView.zoom);}
function mapFrame(){const v=mapViewport(),zoom=effectiveMapZoom(),w=v.w/zoom,h=v.h/zoom;
if(!MapView.follow||MapView.zoom===0.5){MapView.x=w>=WORLD.width?WORLD.width/2:Math.max(w/2,Math.min(WORLD.width-w/2,MapView.x));MapView.y=h>=WORLD.height?WORLD.height/2:Math.max(h/2,Math.min(WORLD.height-h/2,MapView.y));}
return {x:MapView.x-w/2,y:MapView.y-h/2,w,h};}
function prepareMapCanvas(c){
const rect=typeof c.getBoundingClientRect==='function'?c.getBoundingClientRect():{width:760,height:620};
const ratio=typeof window==='undefined'?1:(window.devicePixelRatio||1);
const width=Math.max(1,Math.round((rect.width||760)*ratio));
const height=Math.max(1,Math.round((rect.height||620)*ratio));
if(c.width!==width)c.width=width;if(c.height!==height)c.height=height;
return {x:width/760,y:height/mapViewport().h};
}
// Full-prefecture callouts use CSS pixels, independent of world zoom and display density.
function overviewMarkerLayout(markers,width,height){
 const boxes=[],pad=8,bottom=Math.max(pad,height-92);
 const overlap=(a,b)=>a.x<b.x+b.w+8&&a.x+a.w+8>b.x&&a.y<b.y+b.h+8&&a.y+a.h+8>b.y;
 for(const marker of markers){
  const w=Math.min(marker.w,Math.max(1,width-pad*2)),h=Math.min(48,Math.max(1,bottom-pad));
  const candidates=[[marker.x-w/2,marker.y-h-25],[marker.x-w/2,marker.y+25],[marker.x+26,marker.y-h/2],[marker.x-w-26,marker.y-h/2],[pad,pad],[width-w-pad,pad],[pad,bottom-h],[width-w-pad,bottom-h]];
  let chosen;
  for(const [x,y]of candidates){const box={x:Math.max(pad,Math.min(width-pad-w,x)),y:Math.max(pad,Math.min(bottom-h,y)),w,h};if(!boxes.some(b=>overlap(box,b))){chosen=box;break;}}
  chosen ||= {x:pad,y:pad,w,h};boxes.push({...chosen,...marker,anchorX:marker.x,anchorY:marker.y,x:chosen.x,y:chosen.y,w,h});
 }
 return boxes;
}
function drawOverviewMarkers(g){
 if(MapView.zoom!==.5)return;
 const c=document.getElementById('map'),rect=c.getBoundingClientRect(),width=rect.width||760,height=rect.height||620,v=mapViewport(),frame=mapFrame(),zoom=effectiveMapZoom();
 const player=state?.players[state.turn],position=places[player?.pos??0],goal=places[state?.goal??1];
 const at=(x,y)=>({x:(x-frame.x)*zoom*width/v.w,y:(y-frame.y)*zoom*height/v.h});
 const markers=[{...at(moving?.x??position[1],moving?.y??position[2]),title:player?'現在地 · '+player.name+'社長':'出発地',name:position[0],color:'#166e9b',kind:'current'}, {...at(goal[1],goal[2]),title:'目的地',name:goal[0],color:'#a84d28',kind:'goal'}];
 g.save();g.setTransform(c.width/width,0,0,c.height/height,0,0);g.imageSmoothingEnabled=true;g.font='bold 13px "Hiragino Sans",Meiryo,sans-serif';
 markers.forEach(m=>m.w=Math.min(210,Math.max(126,g.measureText(m.name).width+26)));
 const boxes=overviewMarkerLayout(markers,width,height);
 // Leaders connect labels to exact geographic positions, even when the two places coincide.
 boxes.forEach(b=>{const x=Math.max(b.x+8,Math.min(b.x+b.w-8,b.anchorX)),y=b.anchorY<b.y?b.y:b.anchorY>b.y+b.h?b.y+b.h:b.y+b.h/2;g.beginPath();g.moveTo(b.anchorX,b.anchorY);g.lineTo(x,y);g.strokeStyle='#fffdf1';g.lineWidth=5;g.stroke();g.strokeStyle=b.color;g.lineWidth=2;g.stroke();});
 boxes.forEach(b=>{const x=b.anchorX,y=b.anchorY;g.lineWidth=2;g.strokeStyle='#fff';g.fillStyle=b.color;
  if(b.kind==='current'){g.beginPath();g.arc(x,y,10,0,Math.PI*2);g.fill();g.stroke();g.beginPath();g.arc(x,y,3,0,Math.PI*2);g.fillStyle='#fff';g.fill();}
  else {g.beginPath();g.moveTo(x,y);g.lineTo(x,y-29);g.lineTo(x+20,y-29);g.lineTo(x+15,y-21);g.lineTo(x,y-21);g.closePath();g.fill();g.stroke();}
 });
 function fit(text,max){let s=text;while(s.length>1&&g.measureText(s).width>max)s=s.slice(0,-1);return s===text?s:s.slice(0,-1)+'…';}
 boxes.forEach(b=>{g.save();g.shadowColor='#18332440';g.shadowBlur=8;g.shadowOffsetY=3;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,7);g.fillStyle='#fffdf6';g.fill();g.restore();g.strokeStyle=b.color;g.lineWidth=2;g.stroke();g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=b.color;g.font='bold 10px "Hiragino Sans",Meiryo,sans-serif';g.fillText(fit(b.title,b.w-20),b.x+10,b.y+16);g.fillStyle='#253d34';g.font='bold 13px "Hiragino Sans",Meiryo,sans-serif';g.fillText(fit(b.name,b.w-20),b.x+10,b.y+35);});
 g.restore();
}
function draw(){const c=document.getElementById('map'),resolution=prepareMapCanvas(c),g=c.getContext('2d');g.imageSmoothingEnabled=false;if(MapView.follow){const p=places[state?state.players[state.turn].pos:0];MapView.x=moving?.x??p[1];MapView.y=moving?.y??p[2];}const frame=mapFrame();g.setTransform(resolution.x,0,0,resolution.y,0,0);g.clearRect(0,0,760,mapViewport().h);g.fillStyle='#cbd5a0';g.fillRect(0,0,760,mapViewport().h);g.save();g.scale(effectiveMapZoom(),effectiveMapZoom());g.translate(-frame.x,-frame.y);g.drawImage(makeBackground(),0,0,WORLD.width,WORLD.height);
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);};const opts=state?.phase==='move'?available():[];
places.forEach((p,i)=>{const [x,y]=PlaceVisual[i]||p.slice(1,3),goal=i===(state?.goal??1);if(placeMeta[i].kind==='event'){const e=EventTypes[placeMeta[i].event];r(x-10,y-10,21,21,'#15293c');r(x-9,y-9,18,18,'#f1f4d6');r(x-7,y-7,14,14,e.color);r(x-6,y-6,11,2,'#fff0bf');r(x+5,y-5,2,10,'#24426b');if(opts.includes(i)){g.strokeStyle='#fff069';g.lineWidth=2;g.strokeRect(x-13,y-13,26,26);}return;}g.beginPath();g.arc(p[1],p[2],3,0,Math.PI*2);g.fillStyle='#fff6d6';g.fill();const label=p[0],width=label.length*12+10;r(x-width/2+2,y+15,width,19,'#23324b');r(x-width/2,y+13,width,19,'#2b4160');r(x-width/2+1,y+14,width-2,16,placeMeta[i].kind==='bus'?'#f5d08f':placeMeta[i].kind==='sight'?'#d6e6b1':'#acd9e9');r(x-width/2+2,y+15,width-4,1,'#e3f3e0');g.font='bold 12px "Hiragino Sans","Yu Gothic",Meiryo,monospace';g.fillStyle='#152e46';g.textAlign='center';g.fillText(label,x,y+27);if(p[3]==='世界遺産'){r(x-width/2-6,y+17,5,8,'#eacc68');}const propertyId=placeMeta[i].propertyIndex===undefined?i:405+placeMeta[i].propertyIndex*5;if(state?.owners?.[propertyId]!=null)r(x-width/2,y+31,width,3,colors[state.owners[propertyId]]);if(goal){r(x+11,y-35,2,29,'#26344c');r(x+13,y-35,37,17,'#983557');r(x+14,y-34,34,14,'#e35070');g.fillStyle='#fff5ce';g.font='bold 10px Meiryo, sans-serif';g.fillText('目的地',x+31,y-23);}if(opts.includes(i)){r(x-width/2,y+33,width,2,'#fff069');}});
const start=places[0];r(start[1]-34,start[2]+39,68,19,'#23324b');g.font='bold 12px Meiryo, sans-serif';g.fillStyle='#fff19a';g.textAlign='center';g.fillText('スタート',start[1],start[2]+53);
if(state)state.players.forEach((p,i)=>{let x=places[p.pos][1],y=places[p.pos][2]-6;if(moving?.player===i){x=moving.x;y=moving.y-6;}else if(i!==state.turn){const count=1+state.players.slice(0,i).filter(q=>q.pos===p.pos).length;x+=count*13;y-=count*12;}if(i===state.turn&&['walk','bike'].includes(state.mode))drawLocalTraveler(g,x,y,colors[i],state.mode);else PixelArt.vehicle(g,x,y,colors[i],i===state.turn&&state.mode==='bus');drawProfileBadge(g,p,x+28,y-14,colors[i]);if(i===state.turn){g.font='bold 14px Meiryo, sans-serif';g.fillStyle='#fff19a';g.textAlign='center';g.fillText('▼',x,y-22);}});if(state){const p=places[state.players[state.turn].pos],x=moving?.x??p[1],y=moving?.y??p[2];r(x-29,y-65,58,20,'#23324b');g.font='bold 12px Meiryo, sans-serif';g.fillStyle='#fff19a';g.textAlign='center';g.fillText('現在地',x,y-51);}g.restore();drawOverviewMarkers(g);if(typeof renderTouchControls==='function')renderTouchControls();document.getElementById('map-full').setAttribute('aria-pressed',String(MapView.zoom===0.5));document.getElementById('map-zoom').setAttribute('aria-pressed',String(MapView.zoom>0.5&&!MapView.detail));document.getElementById('map-detail').setAttribute('aria-pressed',String(MapView.zoom>0.5&&MapView.detail));document.getElementById('map-follow').setAttribute('aria-pressed',String(MapView.follow&&MapView.zoom>0.5));}
function mapClick(e){if(MapPan.suppressClick)return;const r=document.getElementById('map').getBoundingClientRect(),v=mapViewport(),frame=mapFrame(),zoom=effectiveMapZoom(),x=(e.clientX-r.left)/r.width*v.w/zoom+frame.x,y=(e.clientY-r.top)/r.height*v.h/zoom+frame.y;let closest=-1,dist=24;places.forEach((p,i)=>{const v=PlaceVisual[i]||p.slice(1,3);const d=placeMeta[i].kind==='event'?Math.hypot(x-p[1],y-p[2]):Math.min(Math.hypot(x-p[1],y-p[2]),Math.hypot(x-p[1]-(placeMeta[i].kind==='station'?31*PlaceArtScale[i]:0),y-(p[2]-25*PlaceArtScale[i])),Math.hypot(x-v[0],y-v[1]-22));if(d<dist){closest=i;dist=d;}});if(closest>=0){inspect(closest);if(state?.phase==='move'&&available().includes(closest))move(closest);}}
function initMapControls(){initMapPan();const $=id=>document.getElementById(id);
municipalities.forEach(town=>{const group=document.createElement('optgroup');group.label=town;places.forEach((p,i)=>{if(placeMeta[i].municipality!==town||placeMeta[i].kind==='event')return;const option=document.createElement('option');option.value=String(i);option.textContent=p[0]+'（'+(placeMeta[i].kind==='bus'?'ゲーム用バス停':placeMeta[i].kind==='sight'?p[3]:'鉄道駅')+'）';group.append(option);});$('municipality-picker').append(group);});
$('municipality-picker').onchange=e=>{const i=Number(e.target.value);MapView.detail=false;MapView.zoom=2;MapView.follow=false;MapView.x=places[i][1];MapView.y=places[i][2];$('map-full').setAttribute('aria-pressed','false');$('map-zoom').setAttribute('aria-pressed','true');inspect(i);draw();};
for(const [id,dx,dy]of [['map-left',-120,0],['map-right',120,0],['map-up',0,-120],['map-down',0,120]])$(id).onclick=()=>{MapView.follow=false;MapView.x+=dx;MapView.y+=dy;draw();};$('map-full').onclick=()=>{MapView.zoom=0.5;$('map-full').setAttribute('aria-pressed','true');$('map-zoom').setAttribute('aria-pressed','false');draw();};$('map-detail').onclick=()=>{MapView.detail=true;MapView.zoom=2;draw();};$('map-zoom').onclick=()=>{MapView.detail=false;MapView.zoom=2;MapView.follow=true;$('map-full').setAttribute('aria-pressed','false');$('map-zoom').setAttribute('aria-pressed','true');draw();};$('map-follow').onclick=()=>{focusPlayer();draw();};$('map').addEventListener('keydown',e=>{if(chooseDirectionKey(e))return;const delta={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[e.key];if(delta&&MapView.zoom>0.5){e.preventDefault();MapView.follow=false;MapView.x+=delta[0];MapView.y+=delta[1];draw();}});}

if(typeof window!=="undefined")window.addEventListener("resize",()=>draw());

// Camera gestures are separate from moving a player to a stop.
const MapPan={
 pointer:null,suppressClick:false,
 start(e){
  if(e.isPrimary===false||e.button!==0||this.pointer)return;
  this.suppressClick=false;
  if(MapView.zoom<=.5||busy)return;
  const canvas=document.getElementById('map'),rect=canvas.getBoundingClientRect();
  this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY,cameraX:MapView.x,cameraY:MapView.y,scale:760/rect.width/effectiveMapZoom(),dragged:false};
  try{canvas.setPointerCapture(e.pointerId);}catch{}
 },
 move(e){
  const p=this.pointer;if(!p||p.id!==e.pointerId)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(!p.dragged&&Math.hypot(dx,dy)<6)return;
  if(MapView.zoom<=.5||busy){this.end(e,true);return;}
  p.dragged=true;this.suppressClick=true;e.preventDefault();MapView.follow=false;
  MapView.x=p.cameraX-dx*p.scale;MapView.y=p.cameraY-dy*p.scale;
  document.getElementById('map').classList.add('dragging');draw();
 },
 end(e,cancelled=false){
  const p=this.pointer;if(!p||p.id!==e.pointerId)return;
  this.suppressClick=p.dragged||cancelled;this.pointer=null;
  const canvas=document.getElementById('map');canvas.classList.remove('dragging');
  try{if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);}catch{}
 }
};
function initMapPan(){
 const canvas=document.getElementById('map');
 canvas.addEventListener('pointerdown',e=>MapPan.start(e));
 canvas.addEventListener('pointermove',e=>MapPan.move(e));
 canvas.addEventListener('pointerup',e=>MapPan.end(e));
 canvas.addEventListener('pointercancel',e=>MapPan.end(e,true));
 canvas.addEventListener('lostpointercapture',e=>MapPan.end(e,true));
}

// A wrapped destination name can resize the HUD without resizing the window.
if(typeof ResizeObserver!=='undefined'){
 const mapSizeObserver=new ResizeObserver(()=>draw());mapSizeObserver.observe(document.getElementById('map'));
}
