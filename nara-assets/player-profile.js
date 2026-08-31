/* v46: optional profile fields. Appearance never changes abilities or route rules. */
const AvatarChoices=[{id:'traveler',name:'旅人',color:'#496e89'},{id:'explorer',name:'探検家',color:'#758450'},{id:'artist',name:'絵描き',color:'#ae6656'},{id:'deer',name:'しか',color:'#b28a55'}];
const GenderChoices=[['unspecified','指定しない'],['female','女性'],['male','男性'],['nonbinary','ノンバイナリー'],['other','その他']];
function normalizeProfile(p,index=0){if(!AvatarChoices.some(a=>a.id===p.avatar))p.avatar=AvatarChoices[index%AvatarChoices.length].id;if(!GenderChoices.some(([id])=>id===p.gender))p.gender='unspecified';return p;}
const AvatarCanvases=new Map();
function avatarCanvas(id){
 if(AvatarCanvases.has(id))return AvatarCanvases.get(id);
 const a=AvatarChoices.find(a=>a.id===id)||AvatarChoices[0],c=document.createElement('canvas');c.width=c.height=144;const g=c.getContext('2d');g.scale(2,2);
 const ellipse=(x,y,rx,ry,color)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();};
 const rect=(x,y,w,h,r,color)=>{g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();};
 ellipse(36,36,35,35,'#f3eddd');ellipse(36,68,27,22,a.color);
 if(a.id==='deer'){
  g.strokeStyle='#765737';g.lineWidth=3;g.lineCap='round';for(const d of [-1,1]){g.beginPath();g.moveTo(36+d*12,21);g.lineTo(36+d*15,8);g.lineTo(36+d*22,4);g.moveTo(36+d*15,12);g.lineTo(36+d*12,5);g.stroke();}
  ellipse(17,28,10,6,'#b28a55');ellipse(55,28,10,6,'#b28a55');ellipse(36,37,19,23,'#c5a16c');ellipse(36,49,12,10,'#f3e1be');ellipse(28,35,2,2.5,'#344137');ellipse(44,35,2,2.5,'#344137');ellipse(36,46,3,2.5,'#344137');ellipse(26,24,2,2,'#fff4d9');ellipse(46,24,2,2,'#fff4d9');
 }else{
  ellipse(36,31,20,22,'#4d4037');ellipse(19,38,4,6,'#dfb996');ellipse(53,38,4,6,'#dfb996');ellipse(36,39,17,20,'#edcaaa');rect(24,58,24,6,3,'#eedfc0');
  ellipse(29,38,1.7,2.2,'#39443c');ellipse(43,38,1.7,2.2,'#39443c');g.strokeStyle='#9c6f57';g.lineWidth=1.3;g.beginPath();g.arc(36,44,5,0.2,Math.PI-.2);g.stroke();ellipse(25,44,3,1.5,'#dca58b');ellipse(47,44,3,1.5,'#dca58b');
  if(a.id==='traveler'){rect(17,15,38,15,7,a.color);rect(30,27,30,5,2,'#34576f');rect(33,19,6,5,1,'#dce9dd');}
  if(a.id==='explorer'){rect(21,13,30,17,6,'#c6ac72');rect(11,26,50,5,2,'#b0955f');rect(21,23,30,4,1,'#788250');}
  if(a.id==='artist'){ellipse(34,20,23,10,a.color);rect(21,24,31,6,2,'#844e46');rect(34,8,4,7,2,'#844e46');rect(25,58,22,7,2,'#e1b858');}
 }
 AvatarCanvases.set(id,c);return c;
}
function makeAvatarPreview(id){const c=document.createElement('canvas');c.width=c.height=144;c.className='avatar-preview';c.setAttribute('aria-hidden','true');c.getContext('2d').drawImage(avatarCanvas(id),0,0);return c;}
function readProfile(row){return {avatar:row.dataset.avatar||'traveler',gender:row.querySelector('select').value||'unspecified'};}
function addProfileFields(row,index,saved={}){
 normalizeProfile(saved,index);row.dataset.avatar=saved.avatar;
 const heading=document.createElement('strong');heading.className='profile-heading';heading.textContent='旅人 '+(index+1);row.prepend(heading);
 const label=document.createElement('label');label.className='gender-field';label.textContent='性別（任意）';const select=document.createElement('select');select.setAttribute('aria-label',(index+1)+'人目の性別');
 GenderChoices.forEach(([id,name])=>{const o=document.createElement('option');o.value=id;o.textContent=name;select.append(o);});select.value=saved.gender;label.append(select);row.append(label);
 const group=document.createElement('div');group.className='avatar-choices';group.setAttribute('role','group');group.setAttribute('aria-label',(index+1)+'人目のアバター');
 for(const a of AvatarChoices){const b=document.createElement('button');b.type='button';b.dataset.avatar=a.id;b.className='avatar-choice';b.setAttribute('aria-label',a.name+'を選ぶ');b.setAttribute('aria-pressed',String(a.id===saved.avatar));const caption=document.createElement('span');caption.textContent=a.name;b.append(makeAvatarPreview(a.id),caption);b.onclick=()=>{row.dataset.avatar=a.id;for(const btn of group.children)btn.setAttribute('aria-pressed',String(btn===b));};group.append(b);}row.append(group);
}
function drawProfileBadge(g,p,x,y,color){const id=normalizeProfile(p).avatar;g.save();g.imageSmoothingEnabled=true;g.fillStyle=color;g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fill();g.drawImage(avatarCanvas(id),x-9,y-9,18,18);g.restore();}
function openJourneySetup(){const root=document.getElementById('setup');root.classList.add('is-intro');root.showModal();paintOpening();document.getElementById('intro-next').focus();}
function showProfileSetup(){document.getElementById('setup').classList.remove('is-intro');document.getElementById('count').focus();}
function paintOpening(){
 const c=document.getElementById('intro-landscape'),g=c.getContext('2d');c.width=1000;c.height=340;g.clearRect(0,0,1000,340);g.fillStyle='#dfe9db';g.fillRect(0,0,1000,340);
 g.fillStyle='#b0c497';g.beginPath();g.moveTo(0,240);g.bezierCurveTo(230,-20,320,210,510,90);g.bezierCurveTo(780,-100,820,210,1000,120);g.lineTo(1000,340);g.lineTo(0,340);g.fill();
 g.fillStyle='#8eaa7e';g.beginPath();g.moveTo(0,270);g.bezierCurveTo(190,140,380,300,550,190);g.bezierCurveTo(780,60,840,160,1000,220);g.lineTo(1000,340);g.lineTo(0,340);g.fill();
 g.save();g.translate(110,155);g.scale(2,2);PixelArt.sprite(g,'pagoda',0,0);PixelArt.sprite(g,'tree1',45,32);PixelArt.sprite(g,'deer',65,50);PixelArt.sprite(g,'machiya',200,25);PixelArt.sprite(g,'tree1',255,25);g.restore();
 g.fillStyle='#efe5cb';g.fillRect(0,301,1000,39);g.fillStyle='#6c7b6d';g.fillRect(0,314,1000,3);g.fillRect(0,330,1000,3);for(let x=0;x<1000;x+=24)g.fillRect(x,312,4,24);
 const train=document.getElementById('intro-train'),t=train.getContext('2d');train.width=240;train.height=130;t.clearRect(0,0,240,130);t.scale(4,4);PixelArt.vehicle(t,29,18,'#deaa55');
}
