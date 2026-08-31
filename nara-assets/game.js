
'use strict';
const colors=['#e6684c','#508eb5','#dab443','#ac75b4'];const $=id=>document.getElementById(id);let state=null,busy=false,audioContext;
function neighbors(id,mode){return [...new Set(travelEdges(mode).filter(e=>e.includes(id)).map(e=>e[0]===id?e[1]:e[0]))];}
function isInterchange(id){return placeMeta[id]?.kind==='station'&&neighbors(id,'train').length>0&&neighbors(id,'bus').length>0;}
function canChooseTransport(mode){
 if(!state||busy||!Object.hasOwn(TravelModes,mode))return false;
 const pos=state.players[state.turn].pos;
 return neighbors(pos,mode).length>0&&(state.phase==='ready'||(state.phase==='move'&&state.remaining>0&&['train','bus'].includes(state.mode)&&['train','bus'].includes(mode)&&isInterchange(pos)));
}
function chooseTransport(mode){
 if(!canChooseTransport(mode)||state.mode===mode)return;
 state.mode=mode;state.previous=null;
 state.message=travelName(mode)+'を選びました。'+(state.phase==='move'?'あと'+state.remaining+'マス進めます。':'サイコロで1〜'+TravelModes[mode].max+'マス進みます。');
 save();render();
}
function available(){let n=neighbors(state.players[state.turn].pos,state.mode);return n.length>1?n.filter(i=>i!==state.previous):n;}
function sound(freq=440){try{audioContext??=new(window.AudioContext||window.webkitAudioContext)();const o=audioContext.createOscillator(),g=audioContext.createGain();o.type='square';o.frequency.value=freq;g.gain.setValueAtTime(.025,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.13);o.connect(g);g.connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+.14);}catch{}}
function save(){try{localStorage.setItem('nara-tabi-v46',JSON.stringify(state));$('toast').textContent=' · 自動保存済み';}catch{$('toast').textContent=' · 保存できません。この画面を閉じると旅が失われます。';}}
function log(t){state.log.unshift(t);state.log=state.log.slice(0,30);}
function inspect(i){
const p=places[i],meta=placeMeta[i],product=RegionalProducts[meta.municipality];
$('spot-name').textContent=p[0];$('spot-type').textContent=meta.municipality+' ／ '+Terrain.region(p[1],p[2]);
$('spot-text').textContent=p[4]+(meta.lines.length?' 路線：'+meta.lines.join('・'):'')+(meta.source?' 地図の接続・距離はゲーム用に簡略化しています。':'');if(meta.source){const link=document.createElement('a');link.href=meta.source;link.target='_blank';link.rel='noopener';link.textContent=' 施設・地域の公式案内';$('spot-text').append(link);}
$('local-product').replaceChildren();
if(product){const title=document.createElement('strong');title.textContent='土地の特産：'+product.name;const description=document.createElement('p');description.textContent=product.text;const source=document.createElement('a');source.href=product.source;source.target='_blank';source.rel='noopener';source.textContent='特産の紹介・出典';$('local-product').append(title,description,source);}
else{$('local-product').textContent='駅・名所を選ぶと、その地域の地形や紹介を読めます。';}
}

function newGoal(){const options=places.map((_,i)=>i).filter(i=>placeMeta[i].kind!=='event'&&i!==state.goal&&i!==state.players[state.turn].pos);state.goal=options[Math.floor(Math.random()*options.length)];}
function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b;}
function baseRender(){draw();if(!state)return;const p=state.players[state.turn];$('round').textContent=`${['春','夏','秋','冬'][Math.floor((Math.min(state.round,state.rounds)-1)/3)%4]}の大和路 · ${Math.min(state.round,state.rounds)} / ${state.rounds} ラウンド`;$('goal').textContent=places[state.goal][0];$('turn').textContent=p.name;$('turn').style.color=colors[state.turn];$('location').textContent=`現在地：${places[p.pos][0]} · スタンプ ${p.visited.length}個`;$('status').textContent=state.phase==='finished'?'旅が終わりました。新しい旅を始められます。':state.phase==='end'?endTurnMessage():state.message;for(const mode of Object.keys(TravelModes)){$(mode).classList.toggle('active',state.mode===mode);$(mode).disabled=!canChooseTransport(mode);$(mode).setAttribute('aria-pressed',String(state.mode===mode));} $('roll').disabled=busy||!['ready','end'].includes(state.phase);$('roll-label').textContent=state.phase==='end'?nextTurnLabel():busy?'ころころ…':'サイコロ';$('die').textContent=(state.diceValues||[state.die||5]).map(value=>['⚀','⚁','⚂','⚃','⚄','⚅'][value-1]).join(' ');$('choices').replaceChildren();if(state.phase==='move'){available().forEach(i=>$('choices').append(button(`→ ${places[i][0]}`,()=>move(i))));$('choices').append(button('ここで観光する',visit));}$('players').replaceChildren();state.players.forEach((q,i)=>{const row=document.createElement('div');row.className='player';const token=document.createElement('span');token.className='token';token.style.background=colors[i];token.append(makeAvatarPreview(normalizeProfile(q,i).avatar));const info=document.createElement('div');info.className='player-info';info.textContent=(i===state.turn?'▶ ':'')+q.name;const small=document.createElement('small');small.textContent=`${places[q.pos][0]} · ${q.visited.length}スタンプ`;info.append(small);const score=document.createElement('span');score.className='points';score.textContent=q.score.toLocaleString()+'万円';row.append(token,info,score);$('players').append(row);});$('journal').replaceChildren();state.log.slice(0,10).forEach(t=>{const d=document.createElement('div');d.textContent=t;$('journal').append(d);});}
function names(){const old=Array.from($('names').querySelectorAll('input')).map(x=>({name:x.value,...readProfile(x.parentNode)}));$('names').replaceChildren();for(let i=0;i<Number($('count').value);i++){const row=document.createElement('div');row.className='name-row';const dot=document.createElement('span');dot.className='token';dot.style.background=colors[i];const input=document.createElement('input');input.maxLength=12;input.placeholder='名前を入力';input.value=old[i]?.name||['あおい','はる','さくら','やまと'][i];input.setAttribute('aria-label',`${i+1}人目の名前`);row.append(dot,input);addProfileFields(row,i,old[i]||{});$('names').append(row);}}
function start(){state={players:Array.from($('names').querySelectorAll('input')).map((e,i)=>({name:e.value.trim()||`旅人${i+1}`,...readProfile(e.parentNode),pos:0,score:1000,visited:[]})),turn:0,round:1,rounds:Number($('length').value),goal:1,mode:'bus',phase:'ready',remaining:0,previous:null,die:5,log:['近鉄奈良から、旅のはじまり！'],message:'まずは交通機関を選んで、サイコロをふろう。'};$('setup').close();focusPlayer();inspect(0);save();render();sound();}
function showResults(){const sorted=[...state.players].sort((a,b)=>assets(b)-assets(a));$('ranking').replaceChildren();sorted.forEach((p,i)=>{const row=document.createElement('div');row.className='result-row';const rank=sorted.findIndex(x=>assets(x)===assets(p))+1;row.textContent=`${rank}位　${p.name}　${assets(p).toLocaleString()}万円 ／ ${p.visited.length}訪問`;$('ranking').append(row);});$('results').showModal();}
$('map').onclick=mapClick;
$('count').onchange=names;$('start').onclick=start;$('roll').onclick=roll;for(const mode of Object.keys(TravelModes))$(mode).onclick=()=>{chooseTransport(mode);};$('help').onclick=()=>$('rules').showModal();$('close-help').onclick=()=>$('rules').close();function setup(){if(busy)return;$('cancel').style.display=state?'block':'none';openJourneySetup();}$('new').onclick=setup;$('cancel').onclick=()=>$('setup').close();$('again').onclick=()=>{$('results').close();setup();};$('setup').addEventListener('cancel',e=>{if(!state)e.preventDefault();});
const originalShops=['大和茶のお店','奈良漬のお店','参道の和菓子店','山麓のお弁当屋','古都のカフェ','墨と筆のお店','西ノ京の茶屋','斑鳩の土産店','駅前のパン屋','山里のまんじゅう店','三輪そうめん食堂','参道のそうめん店','大和野菜の直売所','飛鳥のいちご農園','草もちのお店','吉野葛の甘味処','門前の柿の葉寿司店','温泉街の旅館','渓谷のキャンプ場','十津川の木工房'];
const shops=places.map((p,i)=>placeMeta[i].shop||RegionalProducts[placeMeta[i].municipality]?.shop||originalShops[i]||(placeMeta[i].municipality+'の'+(i%2?'おみやげ店':'食堂')));
let moving=null,effectTimer=null;
// Stable IDs: the first 81 properties retain their original save slots.
const propertyCount=405+NewLandmarks.length*5;
function propertyIds(place){if(placeMeta[place]?.propertyIndex!==undefined)return Array.from({length:5},(_,slot)=>405+placeMeta[place].propertyIndex*5+slot);return [place,81+place,162+place,243+place,324+place];}
function propertyInfo(id){
 const extra=id>=405?NewLandmarks[Math.floor((id-405)/5)]:null;
 const place=extra?extra.id:id%81,slot=extra?(id-405)%5:Math.floor(id/81),local=extra||LocalProperties[place];
 return {name:local.names[slot],description:local.theme,
 price:[1200,350,2400,4500,8000][slot]+(place%4)*[100,50,200,300,500][slot],
 rate:[.10,.16,.09,.075,.06][slot]};
}

function price(i){return propertyInfo(i).price;}
function legacyTerms(i){if(i>=405)return {cost:price(i),annual:Math.floor(price(i)*propertyInfo(i).rate)};const place=i%81,slot=Math.floor(i/81),cost=slot===0?300+(place%5)*200:[0,120,400,800,1600][slot]+(place%4)*40;return {cost,annual:Math.floor(cost*(slot===0?.15+(place%3)*.05:[0,.30,.25,.20,.15][slot]))};}
function income(i){return state?.propertyTerms?.[i]?.annual??Math.floor(price(i)*propertyInfo(i).rate);}
function purchaseUsed(){return state?.purchaseTurn===state?.round+':'+state?.turn;}
function economy(){if(!state)return;
 state.owners=Array.from({length:propertyCount},(_,i)=>Number.isInteger(state.owners?.[i])&&state.players[state.owners[i]]?state.owners[i]:null);
 const legacy=state.economyVersion!==2;
 state.propertyTerms=Array.from({length:propertyCount},(_,i)=>{
  if(state.owners[i]===null)return null;
  const t=state.propertyTerms?.[i];
  return t&&Number.isFinite(t.cost)&&t.cost>=0&&Number.isFinite(t.annual)&&t.annual>=0?t:legacy?legacyTerms(i):{cost:price(i),annual:Math.floor(price(i)*propertyInfo(i).rate)};
 });state.economyVersion=2;state.players.forEach((p,index)=>{normalizeProfile(p,index);p.cards??=2;p.specialCards??={step:0,allowance:0};for(const k of ['step','allowance'])if(!Number.isInteger(p.specialCards[k])||p.specialCards[k]<0)p.specialCards[k]=0;});
}
function assets(p){return p.score+(state.owners||[]).reduce((sum,owner,i)=>sum+(owner===state.players.indexOf(p)?state.propertyTerms?.[i]?.cost??price(i):0),0);}
function celebrate(title,body){clearTimeout(effectTimer);const titleEl=document.createElement('strong'),bodyEl=document.createElement('span');titleEl.textContent=title;bodyEl.textContent=body;$('effect').replaceChildren(titleEl,bodyEl);$('effect').classList.add('show');sound(880);effectTimer=setTimeout(()=>$('effect').classList.remove('show'),2200);}
function buy(id){if(busy||state?.phase!=='end'||purchaseUsed())return;economy();const p=state.players[state.turn],i=id===undefined?propertyIds(p.pos)[0]:id;if(!Number.isInteger(i)||placeMeta[p.pos].kind==='event'||!propertyIds(p.pos).includes(i)||state.owners[i]!==null||p.score<price(i))return;p.score-=price(i);state.owners[i]=state.turn;state.propertyTerms[i]={cost:price(i),annual:Math.floor(price(i)*propertyInfo(i).rate)};state.purchaseTurn=state.round+':'+state.turn;log(`${p.name}社長：${propertyInfo(i).name}を${price(i)}万円で購入！`);sound(720);save();render();}
function visit(){if(busy||state?.phase!=='move')return;economy();const p=state.players[state.turn],i=p.pos;if(placeMeta[i].kind==='event')return resolveTile();const fresh=!p.visited.includes(i),reward=fresh?(places[i][3]==='世界遺産'?100:50):20;p.score+=reward;if(fresh)p.visited.push(i);log(`${p.name}社長：${places[i][0]}を観光。+${reward}万円`);const events=[['観光キャンペーンが大成功！',200],['地元のお祭りで売上アップ！',100],['車両の修理費がかかりました。',-100],['おみやげが大人気！',150],['天気もよく、順調な旅です。',0]];const ev=events[Math.floor(Math.random()*events.length)];p.score=Math.max(0,p.score+ev[1]);log(`${ev[0]} ${ev[1]>=0?'+':''}${ev[1]}万円`);state.phase='end';state.remaining=0;state.message=`${places[i][0]}に到着！ ${ev[0]} 物件を買うか確認しよう。`;inspect(i);save();render();}
function advance(){if(busy||state?.phase!=='end')return;economy();state.turn++;if(state.turn>=state.players.length){state.turn=0;if(state.round%12===0){const reports=[];state.players.forEach((p,owner)=>{const gain=state.owners.reduce((sum,o,i)=>sum+(o===owner?income(i):0),0);p.score+=gain;reports.push(`${p.name} +${gain}万円`);log(`決算：${p.name}社長に物件収益${gain}万円！`);});celebrate('３月・決算です！',reports.join(' ／ '));}state.round++;}if(state.round>state.rounds){state.phase='finished';save();render();showResults();return;}state.phase='ready';state.previous=null;const p=state.players[state.turn];state.mode=preferredMode(p.pos,state.mode);state.message=`${p.name}社長！ サイコロをふって目的地を目指しましょう。`;save();render();}
async function move(i){if(!state||state.phase!=='move'||!available().includes(i)||busy)return;const p=state.players[state.turn],from=p.pos;busy=true;render();for(let frame=1;frame<=8;frame++){moving={player:state.turn,...routePosition(from,i,frame/8,state.mode)};draw();await new Promise(r=>setTimeout(r,35));}moving=null;state.previous=from;p.pos=i;state.remaining--;busy=false;sound(520);const reachedGoal=i===state.goal&&state.remaining===0;if(reachedGoal){p.score+=800;log(`${p.name}社長：${places[i][0]}へ一番乗り！ +800万円`);newGoal();}inspect(i);if(state.remaining<=0){await visit();if(reachedGoal){busy=true;render();try{await GoalCelebration.play({player:p.name,place:places[i][0],next:places[state.goal][0],mode:state.mode});}finally{busy=false;render();}}}else{state.message=`${i===state.goal?"目的地を通過。ぴったり止まるとゴール！ ":""}あと${state.remaining}マス。矢印で進む方向を選ぼう。`;save();render();}}
async function roll(express=false){
if(!state||busy)return;
if(state.phase==='end'){advance();return;}
if(state.phase!=='ready'||!neighbors(state.players[state.turn].pos,state.mode).length)return;
economy();const p=state.players[state.turn];
if(express&&(state.mode!=='train'||p.cards<=0))return;
if(express)p.cards--;
busy=true;render();
// Decide each die once; animation and movement use these same results.
const values=[1+Math.floor(Math.random()*TravelModes[state.mode].max)];
if(express)values.push(1+Math.floor(Math.random()*6));
try{await DiceRoll.play(values);}catch(error){console.warn('サイコロ演出をスキップしました。',error);}
state.diceValues=values;state.die=values[0];state.remaining=values.reduce((sum,value)=>sum+value,0);
state.phase='move';state.previous=null;
state.message=`${express?'急行出発！ ':''}${state.remaining}マス進めます。矢印で進む方向を選ぼう。`;
busy=false;save();render();
}
function render(){economy();baseRender();updateHud();if(state){const count=new Set(state.players[state.turn].visited.map(i=>placeMeta[i].municipality)).size;$('municipality-progress').textContent='訪問 '+count+' / 39 市町村';}if(!state)return;const p=state.players[state.turn];$('round').textContent=`${Math.floor((Math.min(state.round,state.rounds)-1)/12)+1}年目 ${((Math.min(state.round,state.rounds)+2)%12)+1}月 ／ ${state.rounds/12}年勝負`;$('location').textContent=`現在地：${places[p.pos][0]}`;$('express').disabled=busy||state.phase!=='ready'||state.mode!=='train'||p.cards<=0;$('express').textContent=`カード ×${p.cards}（急行）`;$('transfer-choices').replaceChildren();if(['ready','move'].includes(state.phase)&&isInterchange(p.pos)){const other=state.mode==='train'?'bus':'train';const b=button((other==='train'?'電車':'駅前のバス')+'に乗り換える'+(state.phase==='move'?'（あと'+state.remaining+'マス）':''),()=>chooseTransport(other));b.disabled=!canChooseTransport(other);$('transfer-choices').append(b);}if(state.phase==='ready'){transfers.filter(e=>e.includes(p.pos)).forEach(e=>{const target=e[0]===p.pos?e[1]:e[0];const b=button('徒歩乗換 → '+places[target][0]+'（今回は徒歩乗換のみ）',()=>walkTransfer(target));b.disabled=busy;$('transfer-choices').append(b);});}$('property').replaceChildren();if(state.phase==='move'){$('choices').replaceChildren();available().forEach(i=>{const b=button(`${stepDirection(p.pos,i).symbol} ${places[i][0]}へ ［${state.mode!=='train'?travelName(state.mode):railEdges.filter(e=>(e.a===p.pos&&e.b===i)||(e.b===p.pos&&e.a===i)).map(e=>e.line).join('・')}］`,()=>move(i));b.disabled=busy;$('choices').append(b);});}if(state.phase==='end'&&placeMeta[p.pos].kind==='event'){const note=document.createElement('p');note.textContent=state.message+' このマスに物件はありません。';$('property').append(note);}
if(state.phase==='end'&&placeMeta[p.pos].kind!=='event'){
 const heading=document.createElement('p');heading.textContent=places[p.pos][0]+'の物件 5軒（1回の停車で1軒まで）';$('property').append(heading);const theme=document.createElement('p');theme.className='property-theme';theme.textContent=propertyInfo(propertyIds(p.pos)[0]).description+'（物件はすべて架空のお店・体験施設です）';$('property').append(theme);
 for(const i of propertyIds(p.pos)){const box=document.createElement('div');box.className='property-card';const title=document.createElement('strong');title.textContent=propertyInfo(i).name;const details=document.createElement('div');details.textContent=`${state.owners[i]===null?'価格':'取得額'} ${state.propertyTerms[i]?.cost??price(i)}万円 ／ 年間収益 ${income(i)}万円`;box.append(title,details);
 if(state.owners[i]===null){const b=button(purchaseUsed()?'今回は購入済み':p.score>=price(i)?'この物件を買う':'所持金が足りません',()=>buy(i));b.disabled=busy||purchaseUsed()||p.score<price(i);box.append(b);}else{const owner=document.createElement('div');owner.textContent=`オーナー：${state.players[state.owners[i]].name}社長`;box.append(owner);}$('property').append(box);}
}}

$('roll').onclick=()=>roll(false);$('express').onclick=()=>roll(true);

$('intro-next').onclick=showProfileSetup;$('intro-skip').onclick=showProfileSetup;
initMapControls();
initTouchControls();
names();try{const s=JSON.parse(localStorage.getItem('nara-tabi-v46')||localStorage.getItem('nara-tabi-v45')||localStorage.getItem('nara-tabi-v4'));if(s&&Array.isArray(s.players)&&s.players.length>=1&&s.players.length<=4&&s.players.every(p=>Number.isInteger(p.pos)&&places[p.pos]&&Array.isArray(p.visited)&&typeof p.name==='string'&&Number.isFinite(p.score))&&Number.isInteger(s.turn)&&s.players[s.turn]&&Number.isInteger(s.goal)&&places[s.goal]&&['ready','move','end','finished'].includes(s.phase)&&Object.hasOwn(TravelModes,s.mode)&&[12,24,36].includes(s.rounds)&&Number.isInteger(s.round)&&s.round>=1&&s.round<=s.rounds+1&&Array.isArray(s.log)&&Number.isInteger(s.remaining)&&s.remaining>=0&&s.remaining<=12)state=s;}catch{}render();inspect(state?state.players[state.turn].pos:0);if(!state)setup();else if(state.phase==='finished')showResults();

function walkTransfer(target){if(busy||state?.phase!=='ready'||!transfers.some(e=>e.includes(state.players[state.turn].pos)&&e.includes(target)))return;state.players[state.turn].pos=target;state.phase='end';state.remaining=0;state.message='徒歩で'+places[target][0]+'へ乗り換えました。次の自分の番でサイコロを振れます。';log(state.message);inspect(target);save();render();}

function updateHud(){
if(!state)return;
const p=state.players[state.turn];
const distance=goalDistance(p.pos,state.goal);$('hud-distance').textContent=distance===null?'経路なし':'最短あと '+distance+' マス';
$('hud-cash').textContent=p.score.toLocaleString()+'万円';
$('hud-cards').textContent='カード '+(p.cards+(p.specialCards?.step||0)+(p.specialCards?.allowance||0))+'枚';
$('hud-token').style.background=colors[state.turn];$('hud-token').replaceChildren(makeAvatarPreview(normalizeProfile(p,state.turn).avatar));
$('roll').setAttribute('aria-label',state.phase==='end'?nextTurnLabel():'サイコロを振る');
}

function nextTurnLabel(){
if(state.round>=state.rounds&&state.turn===state.players.length-1)return '結果を見る';
if(state.players.length===1)return '次の月へ';
return state.players[(state.turn+1)%state.players.length].name+'さんの番へ';
}
function endTurnMessage(){
return '物件を買うか確認したら「'+nextTurnLabel()+'」を押してください。購入せずに進んでもかまいません。';
}

if(state?.phase==='move'&&state.remaining===0&&placeMeta[state.players[state.turn].pos].kind==='event')resolveTile();
