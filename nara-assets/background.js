/* Cached high-resolution scenery; rebuilt only when map data changes. */
function makeBackground(){if(MapView.background)return MapView.background;const c=document.createElement('canvas');c.width=WORLD.width*VisualStyle.backgroundScale;c.height=WORLD.height*VisualStyle.backgroundScale;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.scale(VisualStyle.backgroundScale,VisualStyle.backgroundScale);const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
Terrain.paint(g);
// Street edges, bus lanes, and railway sleepers stay separate and readable.
function pathLine(path,color,width){g.beginPath();g.moveTo(...path[0]);path.slice(1).forEach(p=>g.lineTo(...p));g.lineWidth=width;g.strokeStyle=color;g.lineJoin='miter';g.lineCap='butt';g.stroke();}
for(const edge of buses){const p=routePoints(...edge,'bus');pathLine(p,'#655547',10);pathLine(p,'#eee7d6',7);pathLine(p,'#bda986',4);g.setLineDash([5,6]);pathLine(p,'#ffe9b7',1);g.setLineDash([]);}
for(const edge of rails){const p=routePoints(...edge);const op=railEdges.find(e=>e.a===edge[0]&&e.b===edge[1])?.operator;pathLine(p,op==='JR'?'#85daf0':'#f4a3aa',17);pathLine(p,'#41464f',14);pathLine(p,'#161f32',10);for(let j=0;j<p.length-1;j++){const a=p[j],b=p[j+1],len=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);for(let d=0;d<len;d+=13){const x=Math.round(a[0]+(b[0]-a[0])*d/len),y=Math.round(a[1]+(b[1]-a[1])*d/len);if(a[1]===b[1]){r(x,y-4,3,8,'#b9b4a2');}else{r(x-4,y,8,3,'#b9b4a2');}}}}
// Dashed links are walking transfers, not railway connections.
for(const edge of transfers){g.setLineDash([3,5]);pathLine(routePoints(...edge),'#e5d6fc',4);g.setLineDash([]);}
places.forEach((p,i)=>{const m=placeMeta[i],x=p[1],y=p[2];if(m.kind==='bus'){r(x-2,y-39,3,29,'#49516b');r(x-9,y-42,17,13,'#f2d787');r(x-7,y-40,13,8,'#bb713c');SceneArt.sprite(g,'house2',x+12,y-40);}else{const offsets={mall:[35,60],amusement:[32,85],onsen:[31,65],park:[31,55],temple:[32,65],pagoda:[18,75],torii:[20,44],rock:[19,39],tree0:[10,42],tree2:[10,42],house1:[14,44],station:[17,41]},o=offsets[m.art]||offsets.station;SceneArt.sprite(g,m.art,x-o[0],y-o[1]);if(i===1||i===3)SceneArt.sprite(g,'deer',x+28,y-25);}});
Terrain.badges(g);
MapView.background=c;MapView.builds++;return c;}
