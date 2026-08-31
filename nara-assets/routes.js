/* Shared route geometry for animation, arrows and scenery. */
function routePoints(a,b,mode='train'){
// A canonical elbow guarantees exactly the same path in both directions.
const lo=Math.min(a,b),hi=Math.max(a,b),p=places[lo],q=places[hi];
const path=[[p[1],p[2]],[q[1],p[2]],[q[1],q[2]]];
return a===lo?path:path.reverse();
}
function routePosition(a,b,t,mode){const path=routePoints(a,b,mode),lens=path.slice(1).map((p,i)=>Math.abs(p[0]-path[i][0])+Math.abs(p[1]-path[i][1]));let d=Math.min(1,Math.max(0,t))*lens.reduce((a,b)=>a+b,0);for(let i=0;i<lens.length;i++){if(d<=lens[i]&&lens[i]){const f=d/lens[i];return {x:path[i][0]+(path[i+1][0]-path[i][0])*f,y:path[i][1]+(path[i+1][1]-path[i][1])*f};}d-=lens[i];}return {x:path.at(-1)[0],y:path.at(-1)[1]};}
