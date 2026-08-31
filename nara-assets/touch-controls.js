let touchDirection=null,touchContext='',touchBranchSignature='';
const touchKeys={up:'ArrowUp',right:'ArrowRight',down:'ArrowDown',left:'ArrowLeft'};
function touchTargets(key){
if(!state||state.phase!=='move'||busy)return [];
return available().filter(to=>stepDirection(state.players[state.turn].pos,to).key===key);
}
function chooseTouchDirection(key){
const targets=touchTargets(key);if(!targets.length)return;
focusPlayer();
if(targets.length===1){touchDirection=null;move(targets[0]);}
else{touchDirection=key;renderTouchControls();draw();}
}
function renderTouchControls(){
renderSpecialCards();
const el=id=>document.getElementById(id);
const context=state?[state.turn,state.players[state.turn].pos,state.phase,state.remaining,state.mode].join(':'):'setup';
if(context!==touchContext){touchContext=context;touchDirection=null;}
const movingPhase=state?.phase==='move';
const remaining=movingPhase?state.remaining:0;
const total=movingPhase?Math.max(remaining,(state.diceValues||[state.die||remaining]).reduce((sum,n)=>sum+n,0)):0;
el('touch-remaining').textContent=movingPhase?'あと '+remaining+' マス':state?.phase==='end'?'移動おわり':state?.phase==='finished'?'旅の終了':busy?'サイコロを振っています…':'サイコロを振ろう';
el('touch-progress').textContent=movingPhase?'今回 '+total+'マス ／ '+(total-remaining)+'マス移動済み':state?.phase==='end'?'物件を確認して、次へ進もう。':'1回タップすると1マス進みます。';
el('hud-moves').hidden=!movingPhase;el('hud-moves').textContent='あと '+remaining+' マス';el('hud-cards').hidden=!!movingPhase;
for(const [side,key]of Object.entries(touchKeys)){
const targets=touchTargets(key),button=el('pad-'+side);
button.disabled=!targets.length;button.setAttribute('aria-pressed',String(touchDirection===key));
}
el('touch-action').disabled=!state||busy||!['ready','end'].includes(state.phase);
el('touch-action').textContent=state?.phase==='end'?nextTurnLabel():busy?'サイコロ…':'サイコロを振る';
el('touch-card').disabled=!state||busy||state.phase!=='ready'||state.mode!=='train'||state.players[state.turn].cards<=0;
el('touch-card').textContent='急行カード ×'+(state?.players[state.turn].cards??0);
el('touch-hint').textContent=busy?'移動・演出が終わるまでお待ちください。':movingPhase?'光っている方向をタップ':state?.phase==='end'?'右のボタンで次へ進みます':'まず右のサイコロをタップ';
const choices=touchDirection?touchTargets(touchDirection):[];
const signature=context+':'+touchDirection+':'+busy;
if(signature!==touchBranchSignature){
touchBranchSignature=signature;el('touch-branches').replaceChildren();
if(choices.length>1){const title=document.createElement('p');title.textContent='同じ方向に分岐があります。行き先を選んでください。';el('touch-branches').append(title);
choices.forEach(to=>{const b=document.createElement('button');b.textContent=stepDirection(state.players[state.turn].pos,to).symbol+' '+places[to][0]+'へ';b.onclick=()=>{if(!busy&&touchTargets(touchDirection).includes(to)){touchDirection=null;move(to);}};el('touch-branches').append(b);});
}
}
}
function initTouchControls(){
for(const [side,key]of Object.entries(touchKeys))document.getElementById('pad-'+side).onclick=()=>chooseTouchDirection(key);
document.getElementById('pad-center').onclick=()=>{focusPlayer();draw();};
document.getElementById('touch-action').onclick=()=>roll(false);
document.getElementById('touch-card').onclick=()=>roll(true);
}
