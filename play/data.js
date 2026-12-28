/* ================= words, settings and saving ================= */
const APP='OffPodium';
/* the three speaking levels. The kid never sees these names. */
const LV=['s','l','t'],LVNAME=['Sprout','Leaf','Tree'];
/* everything the game remembers. It stays on this device. Numbers and choices only, never sound. */
let WHO={now:'mybuddy-2',list:[{k:'mybuddy-2',name:'',body:'blue'}]};try{const w=JSON.parse(localStorage.getItem('mybuddy-who')||'null');if(w&&w.list&&w.list.length)WHO=w}catch(e){}
const SAVE_KEY=WHO.now,saveWho=()=>{try{localStorage.setItem('mybuddy-who',JSON.stringify(WHO))}catch(e){}};
const NEWSAVE={v:1,name:'',look:{body:'blue',scarf:'red',boots:'red',eyes:'brown',hat:'none',glasses:'none'},age:0,likes:[],dislikes:[],lv:0,up:0,down:0,help:'mix',words:{},coins:0,cards:{},choices:{},done:{},talks:[],spoke:0,path:{a:0,b:0,c:0,f:0,n:0,o:0,d:0,g:0},log:{},can:{},secrets:{},read:{},classes:{},order:[],no:{},food:'',treat:'',spark:0,own:[],stickers:[],wheat:0,day:0,start:0,self:[],missions:[],lang:'en',set:{sound:true},ready:false};
const fresh=()=>JSON.parse(JSON.stringify(NEWSAVE));
let S=fresh();try{const o=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(o)S=Object.assign(fresh(),o,{look:Object.assign(fresh().look,o.look),path:Object.assign(fresh().path,o.path),set:Object.assign(fresh().set,o.set)})}catch(e){}
let save=function(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));const w=WHO.list.find(x=>x.k===SAVE_KEY);if(w&&(w.name!==S.name||w.body!==S.look.body)){w.name=S.name;w.body=S.look.body;saveWho()}}catch(e){}}
/* one small line a day: seconds spoken, turns, clear turns, new words. The last 60 days */
function logTurn(r,id){const d=dayNo(),L=S.log||(S.log={}),g=L[d]||(L[d]={s:0,t:0,c:0,w:0});g.t++;if(r.r&&r.r.sec)g.s=Math.round((g.s+r.r.sec)*10)/10;if(r.sure)g.c++;if(id&&r.how!=='tap'){S.can=S.can||{};S.can[id]=(S.can[id]||0)+(r.sure?1:.5)}for(const k in L)if(d-k>60)delete L[k]}
/* a line can be one sentence, or {s,l,t} with one for each level. [Name] becomes the kid's name for Buddy. */
const say3=(s,l,t)=>({s,l:l||s,t:t||l||s});
const T=x=>{if(typeof x==='function')x=x();if(x&&typeof x==='object')x=x[LV[S.lv]];return String(x).replace(/\[Name\]/g,S.name||'friend').replace(/\[food\]/g,S.food||'pizza').replace(/\[Food\]/g,cap1(S.food||'pizza'))};
/* moving between levels, quietly: up after 4 sure answers in a row, down after 3 hard ones in a row */
function track(sure,hard){if(sure){S.up++;S.down=0;if(S.up>=4&&S.lv<2){S.lv++;S.up=0}}else if(hard){S.down++;S.up=0;if(S.down>=3&&S.lv>0){S.lv--;S.down=0}}else S.up=Math.max(0,S.up-1);save()}
/* a new word goes into the Word Jar */
const jar=w=>{const k=w.toLowerCase().replace(/[.,!?]+$/,'').trim();if(k&&!S.words[k]){S.words[k]={d:Date.now(),ok:0};const g=S.log&&S.log[dayNo()];if(g)g.w++;save()}};

function cap1(w){return w.charAt(0).toUpperCase()+w.slice(1)}
const dayNo=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),wheatStage=()=>S.wheat?Math.max(0,Math.min(4,dayNo()-S.wheat)):-1;
