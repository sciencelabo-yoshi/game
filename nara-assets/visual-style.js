// Rendering-only settings. These never change movement, scores or saved games.
const VisualStyle=Object.freeze({backgroundScale:2,spriteScale:4,ground:'#c4d4ae',ink:'#263b4c',glass:['#b9e3ed','#4c809a'],roof:['#eaf0ed','#8babb4'],shadow:'rgba(29,52,48,.25)'});
function shadeColor(hex,amount){return '#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(hex.slice(i,i+2),16)+amount)).toString(16).padStart(2,'0')).join('');}
