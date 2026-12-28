/* ================= counting how many children OffPodium reaches =================
   1. A plain "one more child played" and "one child played this week". No name, no number for the child, nothing about them.
   2. Only if a grown-up says yes: the first day next to now (how long the child talked, how it felt, words, books) with an age group.
   There is no name, no voice, no place and no code that joins two messages to the same child.
   If there is no internet, the messages wait on the phone. */
const COUNT={KEY:'mybuddy-count',url(){const h=location.hostname;if(window.OFFPODIUM_COUNTER)return window.OFFPODIUM_COUNTER.replace(/\/+$/,'')+'/api/count';return /\.netlify\.app$/.test(h)||window.OFFPODIUM_TEST?'/api/count':''},
box(){try{return JSON.parse(localStorage.getItem(this.KEY)||'null')||{q:[]}}catch(e){return {q:[]}}},keep(b){try{localStorage.setItem(this.KEY,JSON.stringify(b))}catch(e){}},
/* i is a random number for this one message, so a message that is sent twice is counted once. It says nothing about the child. d is the day */
put(m){const x=new Uint8Array(16),t=new Date(),z=k=>String(k).padStart(2,'0');crypto.getRandomValues(x);m=Object.assign({},m,{i:[...x].map(k=>k.toString(16).padStart(2,'0')).join(''),d:`${t.getFullYear()}-${z(t.getMonth()+1)}-${z(t.getDate())}`});const b=this.box();b.q=b.q.concat(m).slice(-120);this.keep(b);this.send()},
busy:false,async send(){const u=this.url();if(!u||this.busy||navigator.onLine===false)return;this.busy=true;try{for(let k=0;k<40;k++){const b=this.box(),m=b.q[0];if(!m)break;const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(m),credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok&&r.status!==400)break;const c=this.box();c.q.shift();this.keep(c)}}catch(e){}this.busy=false},
age(){const a=S.age||0;return !a?'':a<7?'4 to 6':a<10?'7 to 9':'10 to 12'},
/* days since this child began */
since(){return dayNo()-S.cn.d0},due(){const d=this.since();return [90,30,7].find(m=>d>=m&&!S.cn.ck[m])||0},
tick(){if(EXS||!S.name)return;if(!S.cn){const L=Object.keys(S.log||{}).map(Number);S.cn={d0:L.length?Math.min(...L):dayNo(),wk:0,ck:{},sent:{}};this.put({e:'new'})}if(S.cn.ld!==dayNo()){S.cn.ld=dayNo();S.cn.dn=(S.cn.dn||0)+1}const w=Math.floor((dayNo()+3)/7);if(S.cn.wk!==w){S.cn.wk=w;this.put({e:'week'})}save();this.beforeAfter();this.send()},
/* what one before-and-after message holds. A grown-up can read it first */
pack(m){const B=(S.talks||[]).filter(t=>!t.goal),a=B[0],z=B[B.length-1],c=S.conf||[];if(!a||B.length<2)return null;return {e:'ba',m,age:this.age(),talk:[a.sec,z.sec],run:[Math.round(a.run),Math.round(z.run)],feel:c.length>1?[c[0].v,c[c.length-1].v]:null,mins:Math.round((S.spoke||0)/60),days:S.cn.dn||0,words:Object.values(S.words).filter(w=>w.ok>=3).length,books:Object.keys(S.read||{}).length}},
beforeAfter(){if(S.share!==1||!S.cn)return;for(const m of [7,30,90])if(S.cn.ck[m]===2&&!S.cn.sent[m]){const p=S.cn.pk&&S.cn.pk[m];if(p){S.cn.sent[m]=1;this.put(p)}}save()}};
addEventListener('online',()=>COUNT.send());
/* the same question on the first day and later on, with pictures. There is no wrong answer */
const askFeel=async()=>{const c=await pickOne('How do you feel when you speak English?',[{pic:'=sad',short:'I feel shy',v:0},{pic:'=calm',short:'I feel okay',v:1},{pic:'=excited',short:'I feel happy',v:2}],{id:'feel_eng'});S.conf=(S.conf||[]).concat({d:dayNo(),v:c.v}).slice(-6);save();return c.v};
/* after 7, 30 and 90 days: the first day's talk, once more */
async function checkIn(n){const m=COUNT.due();if(!m||S.cn.no===dayNo())return false;const c=await pickOne('Do you want to talk with me for a while, like on our first day?',[{pic:'mic2',short:'Yes, let’s talk',v:1},{pic:'home2',short:'Not right now',v:0}],{id:'talk_two'});live(n);if(!c.v){S.cn.no=dayNo();save();return false}
const t0=Date.now();await bigTalk(n);live(n);await askFeel();live(n);for(const x of [7,30,90])if(x<m&&!S.cn.ck[x])S.cn.ck[x]=1;if(S.talks.length&&S.talks[S.talks.length-1].at>t0){S.cn.ck[m]=2;(S.cn.pk=S.cn.pk||{})[m]=COUNT.pack(m)}save();COUNT.beforeAfter();return true}
