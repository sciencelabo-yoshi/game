// Original 81 locations and all property IDs stay stable. New nodes are route-only stops.
const EventRoutes=new Map();
const EventTypes={plus:{name:'プラスマス',symbol:'＋',color:'#428ed4',text:'止まるとルーレットで50〜500万円もらえます。'},minus:{name:'マイナスマス',symbol:'−',color:'#cf5968',text:'止まるとルーレットで50〜400万円減ります。所持金は0万円未満になりません。'},card:{name:'カードマス',symbol:'C',color:'#d8b449',text:'止まるとルーレットで急行・1マス・おこづかいカードのどれか1枚がもらえます。'}};
(()=>{
 const chosen=[];
 for(const [mode,edges] of [['train',rails],['bus',buses]]){
  const candidates=edges.filter(([a,b])=>![a,b].some(i=>[0,1,26].includes(i))).filter(([a,b])=>Math.abs(places[a][1]-places[b][1])+Math.abs(places[a][2]-places[b][2])>=150);
  candidates.forEach(e=>chosen.push({mode,edge:e}));
 }
 const counts={train:0,bus:0};
 function addTile({mode,edge:[a,b]},limit){
  if(counts[mode]>=limit)return;
  if(!(mode==='train'?rails:buses).some(e=>e[0]===a&&e[1]===b))return;
  const lo=Math.min(a,b),hi=Math.max(a,b),p=places[lo],q=places[hi];
  const path=[[p[1],p[2]],[q[1],p[2]],[q[1],q[2]]].filter((p,i,arr)=>!i||p[0]!==arr[i-1][0]||p[1]!==arr[i-1][1]);
  const lengths=path.slice(1).map((p,i)=>Math.abs(p[0]-path[i][0])+Math.abs(p[1]-path[i][1]));
  let distance=lengths.reduce((a,b)=>a+b,0)/2,segment=0;
  while(distance>lengths[segment])distance-=lengths[segment++];
  const t=distance/lengths[segment],start=path[segment],end=path[segment+1],mid=[Math.round(start[0]+(end[0]-start[0])*t),Math.round(start[1]+(end[1]-start[1])*t)];
  if(places.some(p=>Math.hypot(p[1]-mid[0],p[2]-mid[1])<38))return;
  const index=counts.train+counts.bus;counts[mode]++;
  const type=['plus','minus','card'][index%3],info=EventTypes[type],id=places.length;
  places.push([info.name,mid[0],mid[1],'イベント',info.text+' 通過時は効果なし。']);
  placeMeta.push({kind:'event',event:type,municipality:placeMeta[lo].municipality,art:null,lines:[],route:[lo,hi],mode});
  const savePath=(from,to,points)=>{EventRoutes.set(from+':'+to,points);EventRoutes.set(to+':'+from,[...points].reverse());};
  savePath(lo,id,[...path.slice(0,segment+1),mid]);savePath(id,hi,[mid,...path.slice(segment+1)]);
  const edges=mode==='train'?rails:buses,at=edges.findIndex(e=>e[0]===a&&e[1]===b);edges.splice(at,1,[lo,id],[id,hi]);
  if(mode==='train'){
   const matches=railEdges.filter(e=>e.a===a&&e.b===b||e.a===b&&e.b===a);
   for(const original of matches){railEdges.splice(railEdges.indexOf(original),1,{...original,a:lo,b:id},{...original,a:id,b:hi});}
  }
 }
 // Keep the original eighteen node IDs, then append six more.
 chosen.forEach(e=>addTile(e,9));
 chosen.forEach(e=>addTile(e,12));
 // Reposition along the SAME original route, preserving IDs, edges and square counts.
 for(let id=81;id<places.length;id++){
  const [a,b]=placeMeta[id].route,p=places[a],q=places[b];
  const path=[[p[1],p[2]],[q[1],p[2]],[q[1],q[2]]].filter((p,i,arr)=>!i||p[0]!==arr[i-1][0]||p[1]!==arr[i-1][1]);
  const lengths=path.slice(1).map((p,i)=>Math.abs(p[0]-path[i][0])+Math.abs(p[1]-path[i][1])),total=lengths.reduce((a,b)=>a+b,0);
  let best=null;
  for(let t=.25;t<=.751;t+=.025){
   let d=total*t,k=0;while(d>lengths[k])d-=lengths[k++];
   const f=d/lengths[k],u=path[k],v=path[k+1],point=[Math.round(u[0]+(v[0]-u[0])*f),Math.round(u[1]+(v[1]-u[1])*f)];
   let clearance=Infinity;
   places.forEach((other,j)=>{if(j===id)return;const [x,y]=point;
    if(j>=81){clearance=Math.min(clearance,Math.hypot(x-other[1],y-other[2])-26);return;}
    const half=other[0].length*6+8;
    const boxDistance=(left,top,right,bottom)=>Math.hypot(Math.max(left-x,0,x-right),Math.max(top-y,0,y-bottom));
    clearance=Math.min(clearance,Math.hypot(x-other[1],y-other[2])-38,boxDistance(other[1]-half,other[2]+10,other[1]+half,other[2]+36)-15,boxDistance(other[1]-34,other[2]-65,other[1]+34,other[2]-10)-15);
   });
   const score=clearance-Math.abs(t-.5)*15;
   if(!best||score>best.score)best={point,k,score};
  }
  const {point,k}=best;places[id][1]=point[0];places[id][2]=point[1];
  const save=(a,b,points)=>{EventRoutes.set(a+':'+b,points);EventRoutes.set(b+':'+a,[...points].reverse());};
  save(a,id,[...path.slice(0,k+1),point]);save(id,b,[point,...path.slice(k+1)]);
 }
})();
// Reference minimum over all four networks. Turn-boundary mode changes and one-turn transfers are excluded.
function goalDistance(from,to){
 const queue=[[from,0]],seen=new Set([from]);
 for(let head=0;head<queue.length;head++){
  const [at,d]=queue[head];if(at===to)return d;
  for(const [a,b] of allTravelEdges()){const next=a===at?b:b===at?a:null;if(next!==null&&!seen.has(next)){seen.add(next);queue.push([next,d+1]);}}
 }
 return null;
}
