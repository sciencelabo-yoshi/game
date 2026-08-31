/* Visual-only reward screen. Scoring and saving remain in game.js. */
const GoalCelebration={
 fanfare(){try{
  audioContext??=new(window.AudioContext||window.webkitAudioContext)();
  const now=audioContext.currentTime;
  [523.25,659.25,783.99,1046.5,783.99,1046.5].forEach((hz,i)=>{
   const o=audioContext.createOscillator(),g=audioContext.createGain(),t=now+i*.13;
   o.type='square';o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.22);
   o.connect(g);g.connect(audioContext.destination);o.start(t);o.stop(t+.24);
  });
 }catch{}},
 play({player,place,next,mode='train'}){
  const root=document.getElementById('goal-celebration');
  if(!root||typeof root.showModal!=='function')return Promise.resolve();
  return new Promise(resolve=>{
   const previous=document.activeElement;
   const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
   const decor=['walk','bike'].includes(mode)?make('p','local-arrival',mode==='walk'?'徒歩で、目的地に到着！':'自転車で、目的地に到着！'):StationArrival.element({place,mode});
   const card=make('div','goal-card'),title=make('h2','goal-title','ぴったりゴール！');title.id='goal-title';
   const destination=make('p','goal-place',place+' に到着！');
   const winner=make('p','goal-winner',player+'社長、'+travelName(mode)+'で一番乗り！');
   const reward=make('p','goal-reward','＋800万円');
   const caption=make('p','goal-caption','目的地ぴったり到着の援助金');
   const nextLabel=make('p','goal-next','次の目的地：'+next);
   const button=make('button','goal-continue','物件を見て旅を続ける');button.type='button';
   card.append(title,decor,destination,winner,reward,caption,nextLabel,button);root.replaceChildren(card);
   let timer=0,closed=false;
   const finish=()=>{if(closed)return;closed=true;clearTimeout(timer);root.oncancel=null;root.onclose=null;root.close();root.replaceChildren();previous?.focus?.();resolve();};
   button.onclick=finish;root.oncancel=e=>{e.preventDefault();finish();};root.onclose=finish;
   try{root.showModal();button.focus?.();this.fanfare();timer=setTimeout(finish,7000);}catch{finish();}
  });
 }
};
