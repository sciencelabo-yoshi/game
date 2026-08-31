/* CSS 3D dice: six actual faces, with the selected result on the upward-facing surface. */
const DiceRoll={
  pips:[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]],
  // Orient the selected face normal toward world up (0, -1, 0).
  angles:[[0,0],[90,0],[0,0],[90,-90],[90,90],[180,0],[90,180]],
  wait(ms){return new Promise(resolve=>setTimeout(resolve,ms));},
  impact(strength=1){try{
    audioContext??=new(window.AudioContext||window.webkitAudioContext)();
    const count=Math.floor(audioContext.sampleRate*.07),buffer=audioContext.createBuffer(1,count,audioContext.sampleRate),data=buffer.getChannelData(0);
    for(let i=0;i<count;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(count*.14));
    const source=audioContext.createBufferSource(),filter=audioContext.createBiquadFilter(),gain=audioContext.createGain();
    source.buffer=buffer;filter.type='lowpass';filter.frequency.value=1800;gain.gain.value=.15*strength;
    source.connect(filter);filter.connect(gain);gain.connect(audioContext.destination);source.start();
  }catch{}},
  cube(){
    const cube=document.createElement('div');cube.className='dice-cube';
    for(let value=1;value<=6;value++){
      const face=document.createElement('div');face.className='dice-face face-'+value;
      for(let cell=1;cell<=9;cell++){const pip=document.createElement('span');pip.className='dice-pip'+(this.pips[value].includes(cell)?' filled':'');face.append(pip);}
      cube.append(face);
    }
    return cube;
  },
  async play(values){
    const overlay=document.getElementById('big-dice');
    const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const title=document.createElement('div');title.className='dice-title';title.textContent=values.length===2?'急行カード · サイコロ２個':'サイコロをふっています…';
    const tray=document.createElement('div');tray.className='dice-tray';
    const result=document.createElement('div');result.className='dice-result';result.textContent='';
    overlay.replaceChildren(title,tray,result);overlay.classList.add('show');overlay.setAttribute('aria-hidden','false');
    try{
      await Promise.all(values.map(async(value,index)=>{
        const slot=document.createElement('div');slot.className='dice-slot';
        const shadow=document.createElement('div');shadow.className='dice-shadow';
        const toss=document.createElement('div');toss.className='dice-toss';
        const pose=document.createElement('div');pose.className='dice-pose';
        const cube=this.cube();pose.append(cube);toss.append(pose);slot.append(shadow,toss);tray.append(slot);
        const [x,y]=this.angles[value],end=`rotateX(${x}deg) rotateY(${y}deg)`;
        cube.style.transform=end;
        if(reduced||typeof cube.animate!=='function')return;
        const duration=1550+index*170,options={duration,fill:'none',easing:'linear'};
        const animations=[
          cube.animate([
            {transform:`rotateX(${x+720}deg) rotateY(${y+1080}deg)`,offset:0},
            {transform:`rotateX(${x+310}deg) rotateY(${y+430}deg)`,offset:.40},
            {transform:`rotateX(${x+100}deg) rotateY(${y+135}deg)`,offset:.68},
            {transform:`rotateX(${x-9}deg) rotateY(${y-7}deg)`,offset:.88},
            {transform:end,offset:1}
          ],options),
          toss.animate([
            {transform:'translate(-48px,-110px) scale(.85)',offset:0},
            {transform:'translate(-14px,0) scale(1.04,.96)',offset:.40},
            {transform:'translate(5px,-43px)',offset:.54},
            {transform:'translate(12px,0) scale(1.02,.98)',offset:.68},
            {transform:'translate(5px,-13px)',offset:.78},
            {transform:'translate(0,0)',offset:.88},
            {transform:'translate(0,0)',offset:1}
          ],options),
          shadow.animate([
            {transform:'translateX(-48px) scale(.6)',opacity:.12,offset:0},
            {transform:'translateX(-14px) scale(1.12)',opacity:.4,offset:.40},
            {transform:'translateX(5px) scale(.8)',opacity:.2,offset:.54},
            {transform:'translateX(12px) scale(1.06)',opacity:.38,offset:.68},
            {transform:'translateX(5px) scale(.92)',opacity:.26,offset:.78},
            {transform:'translateX(0) scale(1)',opacity:.35,offset:1}
          ],options)
        ];
        const timers=[.40,.68,.88].map((at,i)=>setTimeout(()=>this.impact(.85-i*.25),duration*at));
        try{await Promise.all(animations.map(a=>a.finished));}finally{timers.forEach(clearTimeout);animations.forEach(a=>a.cancel());}
      }));
      title.textContent='上の面が出た目';
      result.textContent=values.length===2?`${values[0]} ＋ ${values[1]} ＝ ${values[0]+values[1]}マス`:`${values[0]}マス進めます`;
      overlay.classList.add('settled');
      await this.wait(1300);
    }finally{overlay.classList.remove('show','settled');overlay.setAttribute('aria-hidden','true');}
  }
};
