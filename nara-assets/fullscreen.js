/* Viewport layout works without Fullscreen API. Browser chrome remains browser-controlled. */
(()=>{
 const compact=matchMedia('(any-pointer: coarse), (max-width: 1024px)');
 const button=document.getElementById('screen-mode'),recordsButton=document.getElementById('mobile-records'),dialog=document.getElementById('records-dialog'),content=document.getElementById('records-content'),message=document.getElementById('screen-message');
 const sections=['.game-main>.legend','.game-main>.travel-details','.game-main>.footer'].map(selector=>{const node=document.querySelector(selector),anchor=document.createComment('original location');node.before(anchor);return {node,anchor};});
 let messageTimer;
 const active=()=>!!document.fullscreenElement;
 const supported=()=>!!document.documentElement.requestFullscreen&&document.fullscreenEnabled!==false;
 function notice(text){message.textContent=text;message.hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>message.hidden=true,6500);}
 function height(){const vv=window.visualViewport;const h=vv&&vv.scale===1?vv.height:window.innerHeight;document.documentElement.style.setProperty('--app-height',Math.round(h)+'px');}
 function sync(){height();button.textContent=active()?'解除':'全画面';button.setAttribute('aria-pressed',String(active()));button.setAttribute('aria-label',active()?'全画面表示を解除':'全画面表示にする');
  if(compact.matches){for(const {node}of sections)content.append(node);}
  else {if(dialog.open)dialog.close();for(const {node,anchor}of sections)anchor.after(node);}
 }
 async function enter(automatic=false){if(active())return;if(!supported()){if(!automatic)notice('このブラウザは完全な全画面表示に対応していません。ゲームは表示領域いっぱいに表示しています。');return;}
  try{await document.documentElement.requestFullscreen();}catch{if(!automatic)notice('全画面に切り替えられませんでした。ブラウザの許可や対応状況をご確認ください。');}sync();
 }
 button.onclick=async()=>{if(active()){try{await document.exitFullscreen();}catch{notice('全画面を解除できませんでした。ブラウザの戻る操作でも解除できます。');}sync();}else await enter();};
 // One user gesture can request fullscreen; never force re-entry after Escape or a browser exit.
 document.getElementById('start').addEventListener('click',()=>{if(compact.matches)enter(true);});
 recordsButton.onclick=()=>{dialog.showModal();const details=content.querySelector('.travel-details');if(details)details.open=true;document.getElementById('records-close').focus();};
 document.getElementById('records-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>recordsButton.focus());
 compact.addEventListener('change',sync);window.addEventListener('resize',height);window.visualViewport?.addEventListener('resize',height);document.addEventListener('fullscreenchange',sync);
 sync();
})();
