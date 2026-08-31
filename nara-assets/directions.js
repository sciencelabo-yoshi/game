// Match arrows to the first nonzero segment of the visible route.
function stepDirection(from,to){
  const path=routePoints(from,to);
  const next=path.find(p=>p[0]!==path[0][0]||p[1]!==path[0][1]);
  const dx=next?next[0]-path[0][0]:0,dy=next?next[1]-path[0][1]:0;
  if(dx>0)return {key:'ArrowRight',symbol:'→',name:'右',side:'east'};
  if(dx<0)return {key:'ArrowLeft',symbol:'←',name:'左',side:'west'};
  if(dy>0)return {key:'ArrowDown',symbol:'↓',name:'下',side:'south'};
  return {key:'ArrowUp',symbol:'↑',name:'上',side:'north'};
}
function chooseDirectionKey(e){
  if(!state||state.phase!=='move'||busy)return false;
  if(!e.key.startsWith('Arrow'))return false;
  e.preventDefault();
  if(e.repeat)return true;
  chooseTouchDirection(e.key);
  document.getElementById('touch-branches')?.querySelector?.('button')?.focus();
  return true;
}
