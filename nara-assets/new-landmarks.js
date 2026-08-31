// Appended AFTER the 24 route squares: all earlier saved IDs remain stable.
const NewLandmarks=[
 {name:'郡山城',x:565,y:196,town:'大和郡山市',art:'castle',kind:'史跡',text:'城跡と金魚のまちを楽しむ立ち寄り地点。城の絵は城門と石垣を表しています。',source:'https://www.visitnara.jp/destinations/area/yamato-koriyama/',links:[25,27],theme:'城跡と金魚のまちを歩く人向けの、架空の城下商店街。',names:['郡山城の石垣模型工房','城下の金魚もなか屋','金魚の水槽づくり教室','城門スケッチの額装店','城下町散歩の案内茶房']},
 {name:'ならまち',x:1060,y:300,town:'奈良市',art:'machiya',kind:'街並み',text:'町家や路地の風景を楽しむエリア。地図にはかき氷の絵も配置しています。',source:'https://narashikanko.or.jp/lsc/upfile/pamphlet/0000/0017/17_1_file.pdf',links:[26,0],theme:'町家と路地歩き、奈良のかき氷を題材にした架空のお店。',names:['ならまちの季節のかき氷店','路地裏の果実蜜工房','町家の格子雑貨店','ならまち氷菓の器工房','町家暮らしの体験宿']},
 {name:'大台ヶ原',x:1380,y:965,town:'上北山村',art:'mountain',kind:'自然',text:'山々と森林の景観を楽しむ大台ヶ原。ゲーム用のバス接続で巡れます。',source:'https://www.visitnara.jp/destinations/destination/odaigahara/',links:[70,71],theme:'山の自然観察と登山準備を支える架空の施設。',names:['大台ヶ原の森の観察室','山頂行きの保温スープ屋','雨の森の登山用品店','大台の山景写真教室','山歩きの早朝出発ロッジ']},
 {name:'興福寺',x:1040,y:188,town:'奈良市',art:'pagoda',kind:'世界遺産',text:'奈良公園に近い古寺。五重塔は景観を象徴する模式的なイラストです。修理中の現況再現ではありません。',source:'https://narashikanko.or.jp/spot/detail_10029.html',links:[0,1],theme:'古寺の建築や美術に親しむ、架空の門前のお店。',names:['興福寺の塔の木組み教室','古都の五層焼菓子店','仏像鑑賞ノートの工房','塔のある風景の版画店','門前の美術読書サロン']},
 {name:'キトラ古墳',x:890,y:755,town:'明日香村',art:'kofun',kind:'史跡',text:'四神などの壁画で知られる古墳。古墳の外観と壁画学習をテーマにしています。',source:'https://www.asuka-park.jp/area/kitora/tumulus/',links:[34,35],theme:'四神と古代の星を題材にした、架空の古墳学習のお店。',names:['キトラ四神の絵付け工房','四神の四色焼菓子店','古代星図の紙雑貨店','壁画もようの手帳工房','キトラの歴史体験教室']},
 {name:'高松塚古墳',x:1015,y:687,town:'明日香村',art:'kofun',kind:'史跡',text:'彩色壁画で知られる飛鳥の古墳。キトラ・石舞台と合わせて巡れます。',source:'https://www.asuka-park.jp/area/takamatsuzuka/tumulus/',links:[34,13],theme:'彩色壁画と飛鳥の散策を題材にした架空のお店。',names:['高松塚の壁画色パレット店','飛鳥散歩の古墳弁当屋','彩色壁画の模写教室','古代衣装の紙人形工房','壁画の里の学習茶房']},
 {name:'月ヶ瀬温泉',x:1410,y:132,town:'奈良市',art:'onsen',kind:'温泉',text:'奈良市東部の月ヶ瀬にある温泉の立ち寄り地点。梅の景色と合わせた旅をイメージしています。',source:'https://www.city.nara.lg.jp/uploaded/attachment/193756.pdf',links:[59,0],theme:'月ヶ瀬の温泉と梅の風景を題材にした架空のお店。',names:['月ヶ瀬の湯上がり茶房','梅色シロップの氷菓店','月ヶ瀬温泉の湯籠工房','梅景色の写真展示室','湯の里の休憩ラウンジ']},
 {name:'東大寺二月堂',x:1195,y:80,town:'奈良市',art:'temple',kind:'寺社',text:'東大寺の東側にあるお堂。奈良の眺めを楽しむ立ち寄り地点です。',source:'https://www.visitnara.jp/venues/A01059/',links:[1,3],theme:'お堂への散歩と奈良の眺めを題材にした架空のお店。',names:['二月堂の夕景スケッチ店','坂道散歩の小さなおやつ屋','古都の眺めの写真工房','お堂めぐりの旅日記店','夕暮れの読書茶亭']}
];
NewLandmarks.forEach((s,index)=>{s.id=places.length;places.push([s.name,s.x,s.y,s.kind,s.text]);placeMeta.push({municipality:s.town,kind:'sight',art:s.art,lines:[],source:s.source,propertyIndex:index});for(const target of s.links)buses.push([target,s.id]);});
places[14][4]+=' 登廊と花の景色を地図にも表現しています。';
places[4][4]+=' 地図には宮殿をイメージした朱色の門を表示しています。';
placeMeta[4].art='palace';


// v39: all real destinations have sourced coordinates. Independent monotone axes preserve N/S/E/W.
const GeoMap={points:{"0": [135.827636444722, 34.6841364794444], "1": [135.839858638889, 34.6882234166667], "2": [135.848678805556, 34.6814612222222], "3": [135.854361, 34.6911707680059], "4": [135.795340920833, 34.6931621291667], "5": [135.785879277778, 34.6753992222222], "6": [135.785071472222, 34.6683840833333], "7": [135.734080983889, 34.6162763575], "8": [135.703599583333, 34.5974851388889], "9": [135.668319, 34.6127347683123], "10": [135.82930514, 34.6027489205556], "11": [135.853191694444, 34.5288381666667], "12": [135.783448833333, 34.4885172222222], "13": [135.826435444444, 34.4668513611111], "14": [135.906756027778, 34.5375023611111], "15": [135.859392170888, 34.3595400455396], "16": [135.856286666667, 34.3683316666667], "17": [135.917709, 34.248337], "18": [135.8750743, 34.234824], "19": [135.762886899722, 34.1034188125], "20": [135.697920606111, 34.6930543808333], "21": [135.704539469444, 34.6293264183333], "22": [135.687881899722, 34.5907766130556], "23": [135.738931901111, 34.6014004308333], "24": [135.7829834825, 34.6935795391667], "25": [135.780776472222, 34.6462123333333], "26": [135.819066933333, 34.6807576258333], "27": [135.790315777778, 34.6480723333333], "28": [135.782972330556, 34.6070523525], "29": [135.784877305556, 34.5846192222222], "30": [135.785961874444, 34.5714691913889], "31": [135.788109841667, 34.5528265977778], "32": [135.792096360833, 34.5130298697222], "33": [135.793425967778, 34.4833896730556], "34": [135.7961816825, 34.4650052733333], "35": [135.794962068889, 34.4496324725], "36": [135.750777645278, 34.4207159738889], "37": [135.786749381111, 34.384343545], "38": [135.851452875, 34.3771750797222], "39": [135.704212188611, 34.5413029347222], "40": [135.742295349167, 34.5225622038889], "41": [135.845926293889, 34.5149695052778], "42": [135.954605583333, 34.5298250277778], "43": [135.720777511389, 34.5084660852778], "44": [135.742820444444, 34.5066489166667], "45": [135.729140781944, 34.4647110027778], "46": [135.705633759444, 34.5437377097222], "47": [135.744853019722, 34.5164376552778], "48": [135.732747371667, 34.4890233611111], "49": [135.733991154722, 34.4652154563889], "50": [135.698693931944, 34.3556456455556], "51": [135.737181033611, 34.5790446188889], "52": [135.751294346111, 34.5719371897222], "53": [135.786217957222, 34.5535518588889], "54": [135.704567141111, 34.5998136683333], "55": [135.752289810278, 34.7313794766667], "56": [135.791834, 34.7234839722222], "57": [135.727427790278, 34.4891774452778], "58": [135.848573151667, 34.5273464377778], "59": [136.0434719, 34.68087155], "60": [135.7567541, 34.60646697], "61": [135.7166667, 34.56277778], "62": [136.1246942, 34.51068567], "63": [136.16590257, 34.48802931], "64": [135.79183419, 34.36093828], "65": [135.8522222, 34.30916667], "66": [135.8552778, 34.24194444], "67": [135.6330542, 34.16617703], "68": [135.7925, 33.98861111], "69": [135.9552778, 34.005], "70": [136.00012808, 34.13430994], "71": [135.9544444, 34.33833333], "72": [135.9682996, 34.40347376], "73": [135.7996941, 34.6510685], "74": [135.7633996, 34.50551335], "75": [135.7841012, 34.6948435], "76": [135.7999112, 34.6850351], "77": [135.6804754, 34.6822059], "78": [135.738463, 34.56166488], "79": [135.7695106, 33.94407897], "80": [136.1642852, 34.5209042], "105": [135.777878401111, 34.6525050666667], "106": [135.8302904, 34.6755434], "107": [136.09801121, 34.1801033022222], "108": [135.831188890833, 34.6835106780556], "109": [135.805232638889, 34.4508175], "110": [135.806640111111, 34.4622782777778], "111": [136.0471948, 34.7141483], "112": [135.844567833333, 34.6893264166667]},railShapes:{"24:25": [[135.783600067222, 34.6810770963889], [135.783241651111, 34.6706487994444], [135.782946083333, 34.6595510833333]], "20:24": [[135.70977597, 34.6917355655556], [135.734642260278, 34.6959098352778], [135.749661736667, 34.6991617933333], [135.761549053611, 34.6977931880556]], "24:0": [[135.810686131389, 34.6853629458333]], "20:55": [[135.716898129167, 34.7209685063889], [135.723440461389, 34.7248267977778]], "56:24": [[135.784815, 34.7015465]], "25:28": [[135.780843883611, 34.6202909419444]], "28:10": [[135.796115038611, 34.6019816580556], [135.8162088075, 34.601115155]], "20:21": [[135.706892071389, 34.6857426577778], [135.708104429722, 34.6753584233333], [135.708904158889, 34.6655094544444], [135.709243000833, 34.657219495], [135.708798206944, 34.6487715955556], [135.701036504444, 34.6405230236111]], "21:8": [[135.704696825556, 34.6171939183333], [135.701311877778, 34.6061178041667], [135.695334372222, 34.6010598597222]], "54:51": [[135.720369904722, 34.5890347538889], [135.731069822778, 34.5850322086111]], "32:41": [[135.8152935475, 34.5123417341667], [135.829566898889, 34.5127844861111]], "41:42": [[135.86898433, 34.5159641605556], [135.906448945278, 34.5267517236111]], "32:33": [[135.7875134125, 34.5096453444444], [135.79444128, 34.4928646122222]], "33:34": [[135.796132898056, 34.4742621658333]], "35:36": [[135.776355450278, 34.4414457975], [135.759790258611, 34.4309547008333]], "36:37": [[135.743331196944, 34.4074805302778], [135.750377319444, 34.3951594563889], [135.766535698333, 34.388499705]], "37:38": [[135.802855273056, 34.3859207611111], [135.823102803333, 34.3899498291667], [135.845747785833, 34.3983820852778], [135.848116138889, 34.3902328611111]], "26:10": [[135.828648916667, 34.6699494166667], [135.826347840833, 34.6432911825], [135.826142388889, 34.6212061666667]], "10:58": [[135.835062916667, 34.5740514722222], [135.838636893056, 34.5590808202778], [135.840880527778, 34.5454226388889]], "41:47": [[135.825191086667, 34.5105593472222], [135.794520401944, 34.5080615036111], [135.764790670833, 34.5095309347222]], "8:46": [[135.703767879722, 34.5778998186111], [135.702013333333, 34.5620914444444]], "8:22": [], "43:44": [], "44:33": [[135.75446254, 34.4981249922222], [135.764934903889, 34.4933658441667], [135.780955290556, 34.4861839188889]]},
 xStops:[[135.60,80],[135.68,320],[135.72,550],[135.75,800],[135.77,1050],[135.78,1250],[135.79,1550],[135.80,1850],[135.81,2050],[135.83,2350],[135.85,2650],[135.90,2900],[136.0,3200],[136.18,3600]],
 yStops:[[33.92,3700],[34.1,3450],[34.25,3200],[34.35,2900],[34.40,2700],[34.45,2450],[34.48,2150],[34.51,1850],[34.55,1550],[34.60,1250],[34.65,950],[34.67,700],[34.68,500],[34.69,300],[34.70,180],[34.74,80]],
 axis(value,stops){let i=0;while(i<stops.length-2&&value>stops[i+1][0])i++;const a=stops[i],b=stops[i+1];return a[1]+(value-a[0])/(b[0]-a[0])*(b[1]-a[1]);},
 project(lon,lat){return [Math.round(this.axis(lon,this.xStops))*.82,Math.round(this.axis(lat,this.yStops))*.82];},
 save(a,b,path){EventRoutes.set(a+':'+b,path);EventRoutes.set(b+':'+a,[...path].reverse());}
};
WORLD.width=Math.ceil(3720*.82);WORLD.height=Math.ceil(3820*.82);
for(const [id,coords] of Object.entries(GeoMap.points)){const xy=GeoMap.project(...coords);places[id][1]=xy[0];places[id][2]=xy[1];}
EventRoutes.clear();
// Rail shape waypoints are not extra stops and do not alter square counts.
const geographicPath=(a,b)=>{
 const direct=GeoMap.railShapes[a+':'+b],reverse=GeoMap.railShapes[b+':'+a];
 return [places[a].slice(1,3),...(direct||reverse?.slice().reverse()||[]).map(xy=>GeoMap.project(...xy)),places[b].slice(1,3)];
};
for(const [a,b]of [...rails,...buses,...transfers])if(placeMeta[a].kind!=='event'&&placeMeta[b].kind!=='event')GeoMap.save(a,b,geographicPath(a,b));
for(let id=81;id<105;id++){
 const [a,b]=placeMeta[id].route,path=geographicPath(a,b),lens=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1])),total=lens.reduce((a,b)=>a+b,0);let best;
 for(let t=.18;t<.83;t+=.02){let d=t*total,k=0;while(k<lens.length-1&&d>lens[k])d-=lens[k++];const f=lens[k]?d/lens[k]:0,u=path[k],v=path[k+1],xy=[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f];
  const gap=Math.min(...places.filter((_,j)=>j!==id).map(p=>Math.hypot(xy[0]-p[1],xy[1]-p[2]))),score=gap-Math.abs(t-.5)*30;
  if(!best||score>best.score)best={xy,k,score};}
 const {xy,k}=best;places[id][1]=xy[0];places[id][2]=xy[1];GeoMap.save(a,id,[...path.slice(0,k+1),xy]);GeoMap.save(id,b,[xy,...path.slice(k+1)]);
}
// v41: schematic corridors. Geography anchors and graph topology stay unchanged.
const RouteLayout={segments:[],paths:new Map(),crossings:[],
 key(a,b){return Math.min(a,b)+':'+Math.max(a,b);},
 clean(path){return path.filter((p,i)=>!i||p[0]!==path[i-1][0]||p[1]!==path[i-1][1]);},
 intersection(a,b,c,d){const h=a[1]===b[1],h2=c[1]===d[1];if(h===h2)return null;const H=h?[a,b]:[c,d],V=h?[c,d]:[a,b],x=V[0][0],y=H[0][1];return x>Math.min(H[0][0],H[1][0])+1&&x<Math.max(H[0][0],H[1][0])-1&&y>Math.min(V[0][1],V[1][1])+1&&y<Math.max(V[0][1],V[1][1])-1?[x,y]:null;},
 route(a,b,mode){const p=places[a].slice(1,3),q=places[b].slice(1,3),candidates=[[p,[q[0],p[1]],q],[p,[p[0],q[1]],q]];
  const offsets=[0,-32,32,-64,64,-104,104,-160,160];
  for(const offset of offsets){const x=(p[0]+q[0])/2+offset,y=(p[1]+q[1])/2+offset;
   candidates.push([p,[x,p[1]],[x,q[1]],q],[p,[p[0],y],[q[0],y],q]);}
  let best;
  for(let path of candidates){path=this.clean(path);if(path.some(([x,y])=>x<8||y<8||x>WORLD.width-8||y>WORLD.height-8))continue;
   let score=(path.length-2)*18;
   for(let k=1;k<path.length;k++){const u=path[k-1],v=path[k],horizontal=u[1]===v[1],len=Math.hypot(v[0]-u[0],v[1]-u[1]);score+=len;
    for(const s of this.segments){const parallel=horizontal===(s.u[1]===s.v[1]);if(parallel){const axis=horizontal?0:1,perp=1-axis,gap=Math.abs(u[perp]-s.u[perp]),overlap=Math.min(Math.max(u[axis],v[axis]),Math.max(s.u[axis],s.v[axis]))-Math.max(Math.min(u[axis],v[axis]),Math.min(s.u[axis],s.v[axis]));if(gap<22&&overlap>0){const shared=a===s.a||a===s.b||b===s.a||b===s.b;score+=Math.max(0,overlap-(shared?26:0))*(22-gap)*3;}}
     else {const hit=this.intersection(u,v,s.u,s.v);if(hit&&!places.some((p,i)=>placeMeta[i].kind!=='event'&&Math.hypot(hit[0]-p[1],hit[1]-p[2])<25))score+=mode==='train'&&s.mode==='train'?170:65;}}
    places.forEach((p,i)=>{if(i===a||i===b||placeMeta[i].kind==='event')return;const x=p[1],y=p[2]-20;const dx=v[0]-u[0],dy=v[1]-u[1],t=Math.max(0,Math.min(1,((x-u[0])*dx+(y-u[1])*dy)/(len*len||1)));const d=Math.hypot(x-u[0]-dx*t,y-u[1]-dy*t);if(d<42)score+=(42-d)*30;});
   }
   if(!best||score<best.score)best={path,score};
  }
  const path=best.path;this.paths.set(this.key(a,b),a<b?path:path.slice().reverse());for(let k=1;k<path.length;k++)this.segments.push({u:path[k-1],v:path[k],a,b,mode});return path;
 }
};
(()=>{
 const parents=new Map();
 for(const [mode,edges]of [['train',rails],['bus',buses],['walk',transfers]])for(const [a,b]of edges){const event=placeMeta[a].kind==='event'?a:placeMeta[b].kind==='event'?b:null;const [lo,hi]=event===null?[Math.min(a,b),Math.max(a,b)]:placeMeta[event].route;const key=RouteLayout.key(lo,hi);if(!parents.has(key))parents.set(key,{a:lo,b:hi,mode,event});}
 EventRoutes.clear();
 for(const {a,b,mode,event}of parents.values()){
  const path=RouteLayout.route(a,b,mode);
  if(event===null){GeoMap.save(a,b,path);continue;}
  const lens=path.slice(1).map((v,k)=>Math.hypot(v[0]-path[k][0],v[1]-path[k][1])),total=lens.reduce((a,b)=>a+b,0);let best;
  for(let t=.18;t<=.82;t+=.02){let d=t*total,k=0;while(k<lens.length-1&&d>lens[k])d-=lens[k++];const f=lens[k]?d/lens[k]:0,u=path[k],v=path[k+1],xy=[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f];const gap=Math.min(...places.filter((_,i)=>i!==event).map(p=>Math.hypot(xy[0]-p[1],xy[1]-p[2]))),score=gap-Math.abs(t-.5)*30;if(!best||score>best.score)best={xy,k,score};}
  const {xy,k}=best;places[event][1]=xy[0];places[event][2]=xy[1];GeoMap.save(a,event,[...path.slice(0,k+1),xy]);GeoMap.save(event,b,[xy,...path.slice(k+1)]);
 }
 for(let i=0;i<RouteLayout.segments.length;i++){const s=RouteLayout.segments[i];if(s.mode!=='train')continue;for(let j=0;j<i;j++){const t=RouteLayout.segments[j];if(s.a===t.a&&s.b===t.b)continue;const p=RouteLayout.intersection(s.u,s.v,t.u,t.v);if(p&&!places.some(q=>Math.hypot(p[0]-q[1],p[1]-q[2])<28))RouteLayout.crossings.push({p,horizontal:s.u[1]===s.v[1]});}}
 // Bus corridors are drawn before railways, so include their crossings with existing train segments.
 for(const s of RouteLayout.segments.filter(s=>s.mode==='train'))for(const t of RouteLayout.segments.filter(s=>s.mode==='bus')){const p=RouteLayout.intersection(s.u,s.v,t.u,t.v);if(p&&!places.some(q=>Math.hypot(p[0]-q[1],p[1]-q[2])<28))RouteLayout.crossings.push({p,horizontal:s.u[1]===s.v[1]});}
})();

// Labels may use a leader line; buildings and movement anchors retain geographic positions.
const PlaceVisual=[],PlaceArtScale=[];
(()=>{
 const ids=places.map((_,i)=>i).filter(i=>placeMeta[i].kind!=='event'),occupied=[];
 const overlap=(a,b)=>a.x<b.x+b.w+5&&a.x+a.w+5>b.x&&a.y<b.y+b.h+5&&a.y+a.h+5>b.y;
 for(const id of ids){const p=places[id],distance=Math.min(...ids.filter(i=>i!==id).map(i=>Math.hypot(p[1]-places[i][1],p[2]-places[i][2])));PlaceArtScale[id]=distance<65?.55:distance<95?.75:1;}
 const artBoxes=ids.map(id=>{const p=places[id],z=PlaceArtScale[id];return{x:p[1]-36*z,y:p[2]-78*z,w:85*z,h:78*z};});
 for(const id of ids){const p=places[id],w=p[0].length*12+16;let best;const candidates=[[0,0]];
  for(let r=30;r<=270;r+=30)for(const [x,y]of [[-1,0],[1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]])candidates.push([x*r,y*r]);
  for(const [dx,dy]of candidates){const x=p[1]+dx,y=p[2]+dy,box={x:x-w/2,y:y+13,w,h:23};if(box.x<10||box.y<10||box.x+w>WORLD.width-10||box.y+23>WORLD.height-10)continue;
   const collisions=[...occupied,...artBoxes].filter(b=>overlap(box,b)).length;
   const score=collisions*10000+Math.hypot(dx,dy);if(!best||score<best.score)best={x,y,box,score};}
  PlaceVisual[id]=[best.x,best.y];occupied.push(best.box);
 }
})();
