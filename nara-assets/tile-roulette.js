const TileRoulette={
 options(type){return type==='card'?[
  {card:'express',label:'急行カード',description:'電車でサイコロを2個振れます。'},
  {card:'step',label:'1マスカード',description:'サイコロを振らずに1マス進めます。'},
  {card:'allowance',label:'おこづかいカード',description:'出発前に使うと200万円もらえます。'}
 ]:(type==='plus'?[50,100,150,200,300,500]:[50,100,150,200,250,400]).map(amount=>({amount,label:amount+'万円'}));},
 play(type,index){
  const root=document.getElementById('tile-roulette');if(!root?.showModal)return Promise.resolve();
  const options=this.options(type),prize=options[index];
  return new Promise(resolve=>{
   const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
   const title=make('h2','roulette-title',type==='plus'?'青マス・賞金ルーレット':type==='minus'?'赤マス・支払いルーレット':'黄マス・カードルーレット');title.id='roulette-title';
   const stage=make('div','roulette-stage'),pointer=make('div','roulette-pointer','▼'),wheel=make('canvas','roulette-wheel');wheel.width=480;wheel.height=480;wheel.setAttribute('aria-hidden','true');pointer.setAttribute('aria-hidden','true');
   const g=wheel.getContext('2d');g.scale(2,2);const n=options.length,step=2*Math.PI/n;
   for(let i=0;i<n;i++){g.beginPath();g.moveTo(120,120);g.arc(120,120,112,-Math.PI/2+i*step,-Math.PI/2+(i+1)*step);g.closePath();g.fillStyle=(type==='plus'?['#3976af','#65a1ce']:type==='minus'?['#b24c63','#dc7f86']:['#d6ab4f','#f0d181'])[i%2];g.fill();g.strokeStyle='#fff0c2';g.lineWidth=2;g.stroke();g.save();g.translate(120,120);g.rotate(-Math.PI/2+(i+.5)*step);g.fillStyle=type==='card'?'#243b50':'#fffbe6';g.font='bold 11px "Hiragino Sans",sans-serif';g.textAlign='center';g.translate(68,0);g.rotate(Math.PI/2);g.fillText(options[i].label,0,0);g.restore();}
   const rotation=1800-(index+.5)*360/n;wheel.style.transform=`rotate(${rotation}deg)`;stage.append(wheel,pointer);
   const result=make('p','roulette-result','何が出るかな…'),detail=make('p','roulette-detail',''),button=make('button','goal-continue','結果を見て続ける');result.setAttribute('aria-live','polite');
   root.replaceChildren(title,stage,result,detail,button);
   let timer=0,closed=false,animation=null;const previous=document.activeElement;
   const reveal=()=>{result.textContent=type==='card'?prize.label+'を獲得！':(type==='plus'?'＋':'−')+prize.label;detail.textContent=prize.description||(type==='minus'?'所持金が足りない場合は0万円まで減ります。':'持ち金に加算されます。');};
   const finish=()=>{if(closed)return;closed=true;clearTimeout(timer);animation?.cancel();root.oncancel=null;root.onclose=null;root.close();root.replaceChildren();previous?.focus?.();resolve();};
   button.onclick=()=>{if(button.dataset.revealed==='yes')finish();else{animation?.finish();reveal();button.dataset.revealed='yes';button.textContent='続ける';}};
   root.oncancel=e=>{e.preventDefault();reveal();finish();};root.onclose=finish;
   try{
    root.showModal();button.focus?.();
    const reduced=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const done=()=>{if(closed)return;reveal();button.dataset.revealed='yes';button.textContent='続ける';timer=setTimeout(finish,1700);};
    if(!reduced&&typeof wheel.animate==='function'){
     animation=wheel.animate([{transform:'rotate(0deg)'},{transform:`rotate(${rotation}deg)`}],{duration:2400,easing:'cubic-bezier(.12,.65,.16,1)'});animation.finished.then(done,done);
    }else done();
   }catch{finish();}
  });
 }
};
async function resolveTile(){
 if(busy||!state||state.phase!=='move'||state.remaining!==0)return;
 const p=state.players[state.turn],type=placeMeta[p.pos].event;if(!type)return;
 economy();
 const saved=state.pendingTile;if(saved&&!(saved.player===state.turn&&saved.pos===p.pos&&saved.type===type&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<TileRoulette.options(type).length))delete state.pendingTile;
 const pending=state.pendingTile??{player:state.turn,pos:p.pos,type,index:Math.floor(Math.random()*TileRoulette.options(type).length)};
 state.pendingTile=pending;busy=true;save();render();
 try{await TileRoulette.play(pending.type,pending.index);}catch(error){console.warn('ルーレット演出を省略します',error);}
 const prize=TileRoulette.options(pending.type)[pending.index];
 if(pending.type==='plus'){p.score+=prize.amount;state.message=prize.amount+'万円もらいました！';}
 if(pending.type==='minus'){const paid=Math.min(p.score,prize.amount);p.score-=paid;state.message=prize.amount+'万円の支払い。'+paid+'万円減りました。';}
 if(pending.type==='card'){if(prize.card==='express')p.cards++;else p.specialCards[prize.card]++;state.message=prize.label+'を獲得！ '+prize.description;}
 delete state.pendingTile;state.phase='end';state.remaining=0;busy=false;log(p.name+'社長：'+state.message);inspect(p.pos);save();render();
}
function useSpecialCard(kind){
 if(busy||state?.phase!=='ready'||!['step','allowance'].includes(kind))return;
 economy();const p=state.players[state.turn];if(p.specialCards[kind]<=0)return;
 if(kind==='step'&&!neighbors(p.pos,state.mode).length)return;
 p.specialCards[kind]--;
 if(kind==='step'){state.remaining=1;state.diceValues=[1];state.die=1;state.previous=null;state.phase='move';state.message='1マスカード！ 進む方向を選ぼう。';}
 else{p.score+=200;state.message='おこづかいカード！ 200万円もらいました。続けて出発できます。';}
 log(p.name+'社長：'+state.message);save();render();
}
function renderSpecialCards(){
 const root=document.getElementById('special-cards');root.replaceChildren();if(!state)return;
 const p=state.players[state.turn];
 for(const [kind,name,text] of [['step','1マスカード','1マスだけ進む'],['allowance','おこづかいカード','200万円もらう']]){
  const count=p.specialCards?.[kind]||0;if(!count)continue;
  const b=button(name+' ×'+count+'（'+text+'）',()=>useSpecialCard(kind));b.disabled=busy||state.phase!=='ready';root.append(b);
 }
}
