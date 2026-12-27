/* ================= how scenes are told, and all the mini games ================= */
/* A scene is plain text, so the script is easy to read and change:
   Milo calm| words          someone speaks, with that face
   ? id | question           three cards. Each card:  + picture | short | Sprout | Leaf | Tree | voice tip | body tip | why | move, funny move, prop
   > Lola happy| words       the reply to the card above
   = id | Sprout | Leaf | Tree   the kid speaks
   ^ voice tip | body tip | why | move
   * Milo wave               a move      ~ 800   wait      @ name args   a mini game or something special */
/* put a scene together. x,z is the middle. cast: {name:[dx,dz,face,y]}. Buddy stands on the left */
const spot=async(place,x,z,cast,o)=>{const n=NOW;o=o||{};ST.lock=true;ST.free=false;ST.pair=true;hud('scene');ST.goal=null;await ST.go(place,o.again);live(n);const b=o.b||[-1.05,.2,.5],m=town.me;m.stop();town.st.busy=false;town.st.to=null;town.st.v.set(0,0,0);m.group.position.set(x+b[0],b[3]||0,z+b[1]);town.st.face=b[2];m.group.rotation.y=b[2];for(const k in cast||{}){const c=cast[k];if(c===0){ST.remove(k);continue}await town.bring(k,x+c[0],z+c[1],c[2]===undefined?-.45:c[2],c[3]);live(n)}frameOn(x,z,o);ST.snap=true};
const frameOn=(x,z,o)=>{o=o||{};ST.shot={look:[x,o.y||1.18,z],w:o.w||4.7,h:o.h||4.1,dir:o.dir||[.03,.17,1]}};
/* a character walks somewhere */
const stroll=(who,x,z,sp)=>new Promise(res=>{const c=ST.cast[who],n=NOW;if(!c)return res();sp=sp||2.4;c.staged=true;let t0=0;const t=dt=>{const p=c.group.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);t0+=dt;if(n.dead||d<.12||t0>9){ST.ticks.delete(t);c.walk(0);if(!n.dead){p.x=x;p.z=z}return res()}const s=Math.min(d,sp*dt);p.x+=dx/d*s;p.z+=dz/d*s;c.ry=Math.atan2(dx,dz);c.walk(sp/c.k)};ST.ticks.add(t)});
const FX={};const cut=s=>s.split('|').map(x=>x.trim());const tidy=b=>{b=b.trim();return b?b.charAt(0).toUpperCase()+b.slice(1)+(/[.!?]$/.test(b)?'':'.'):''};
const teachOf=(v,b,w,m)=>{if(!v)return null;const [move,a,c]=(m||'nod').split(',').map(x=>x.trim());return {voice:v,body:tidy(b||''),why:w||'',move,wrong:a&&!a.startsWith('prop=')?a:undefined,prop:(m||'').includes('prop=')?m.split('prop=')[1].trim():undefined}};
async function play(src){const n=NOW,L=src.split('\n').map(x=>x.trim()).filter(Boolean);let last=null;for(let i=0;i<L.length;i++){live(n);await held(n);const s=L[i],c=s[0],rest=s.slice(1).trim();
if(c==='?'){const [id,q]=cut(rest),opts=[];while(i+1<L.length&&/^[+>]/.test(L[i+1])){const o=L[++i],f=cut(o.slice(1));if(o[0]==='+')opts.push({pic:f[0],short:f[1],say:say3(f[2],f[3],f[4]),id,teach:teachOf(f[5],f[6],f[7],f[8]),reply:[]});else{const [w,...t]=o.slice(1).split('|'),[who,mood]=w.trim().split(' ');opts[opts.length-1].reply.push([who,t.join('|').trim(),mood])}}last=await yourWay({q:q||'',id,key:id,opts});n.pick=opts.indexOf(last.c);continue}
if(c==='='){const [id,a,b,d]=cut(rest);last={r:await turn({en:say3(a,b,d),id})};live(n);await praise(last.r);continue}
if(c==='^'){const f=cut(rest);await coach(teachOf(f[0],f[1],f[2],f[3]));continue}
if(c==='*'){const [w,a]=rest.split(' ');ST.act(w,a);continue}if(c==='~'){await wait(+rest);continue}
if(c==='@'){const [f,...a]=rest.split(' ');await FX[f](...a);continue}
const k=s.indexOf('|'),[who,mood]=s.slice(0,k).trim().split(' ');await say(who,s.slice(k+1).trim(),mood)}return last}
/* ---------- small pieces the games share ---------- */
const topPic=(html,cls)=>el(`<div class="show ${cls||''}">${html}</div>`);
const bigPic=(p,w)=>`<div class="big">${PIC[p]||''}${w?`<b>${esc(w)}</b>`:''}</div>`;
const strip=(pics,done)=>`<div class="strip">${pics.map((p,i)=>`<i class="${i<done?'in':''}">${PIC[p]}</i>`).join('')}</div>`;
const pickOne=async(q,opts,o)=>{const n=NOW,c=await choose(Object.assign({q,id:'any',opts},o||{}));live(n);return c};
/* the kid says one short line, and we move on without a fuss */
const sayIt=async(en,o)=>{const n=NOW,r=await turn(Object.assign({en,id:'any'},o||{}));live(n);SND.good();return r};
const cheer=async(who)=>{ST.act(who||'Buddy','cheer');SND.win();await wait(700)};
/* pictures that turn into words, one after another */
async function collect(items,o){const n=NOW;for(let i=0;i<items.length;i++){const it=items[i],top=topPic(strip(items.map(x=>x.pic),i)+bigPic(it.pic));if(o.each)await o.each(it,i);await sayIt(o.say(it,i),{id:o.id});jar(it.w.replace(/^(the|some|a|an) /,''));top.querySelector('.big').classList.add('fly');await wait(420);top.remove()}live(n)}
/* put things in the right basket */
async function sortGame(items,bins,o){const n=NOW;let k=0;for(const it of items){const top=topPic(strip(items.map(x=>x.pic),k++)+bigPic(it.pic,it.w));for(let g=0;g<4;g++){const c=await pickOne(o.q,bins.map(b=>({pic:b[1],short:b[0],b})));if(c.b[0]===bins[it.bin][0])break;SND.soft();await popUp(o.no?o.no(it):'Hmm, have another think.')}await sayIt(o.say(it),{id:o.id,silent:S.lv>1});jar(it.w);top.remove();if(o.after)await o.after(it,k)}live(n)}
/* put steps in order: first, then, finally */
async function orderGame(steps,o){const n=NOW,W=['First','Then','Finally'],left=steps.map((s,i)=>Object.assign({i},s));for(let k=0;k<steps.length;k++){const word=o.words?o.words[k]:W[Math.min(k,2)];for(let g=0;g<6;g++){const c=await pickOne(word+'…',shuffled(left).map(s=>({pic:s.pic,short:s.w,s})));if(c.s.i===k)break;SND.soft();if(o.wrong)await o.wrong(c.s,k);else await popUp('Not yet. Something else comes before that.')}await sayIt(o.say(steps[k],k,word),{id:o.id});if(o.done)await o.done(steps[k],k);left.splice(left.findIndex(s=>s.i===k),1)}live(n)}
/* balloon breath: in for four, hold for two, out for four */
FX.balloon=async(times='1')=>{const n=NOW,b=el('<div class="balloon"><i></i><b></b></div>'),i=b.querySelector('i'),w=b.querySelector('b');ST.mood('Buddy','calm');for(let k=0;k<+times;k++){for(const [t,z,ms] of [['Breathe in',1,4000],['Hold',1,2000],['Breathe out',.35,4000]]){i.style.transition=`transform ${ms}ms ease-in-out`;i.style.transform=`scale(${z})`;w.textContent=t;utter('Pip',t);await wait(ms);live(n)}}b.remove();SND.good()};
/* a free answer. No right or wrong. Counts time only */
async function chat(q,start,o){const n=NOW;o=o||{};let sec=0;await say(o.who||'Pip',q,'curious');for(let k=0;k<(o.rounds||2);k++){const r=await turn({en:start,free:1,need:1.2,id:'talk_two',silent:k>0});live(n);sec+=r.r.sec||0;SND.good();if(k+1<(o.rounds||2))await say('Pip',['Tell me a little bit more about that.','And then what happened?'][k%2],'curious')}
if(/\b(sad|hurt|scared|nobody|alone|hit)\b/i.test(o.text||''))await say('Pip','That sounds really hard. I’m glad you told me about it.','calm');S.chats=(S.chats||0)+1;spark(4);if(sec>1)await say('Pip',`That was a really good chat. You talked for ${sec>=60?'more than a minute':Math.round(sec)+' seconds'}!`,'happy')}
/* three smiley questions, answered by tapping. No score is ever shown */
async function selfCheck(qs){const n=NOW;for(const q of qs){utter('Pip',q);const c=await pickOne(q,[{pic:'happy',short:'Yes',v:2},{pic:'think',short:'A little',v:1},{pic:'shy',short:'Not yet',v:0}],{});S.self=(S.self||[]).concat(c.v).slice(-60)}save();live(n)}
/* rewards */
const spark=k=>{S.spark=(S.spark||0)+k;save()};
const coins=k=>{S.coins=Math.max(0,S.coins+k);save();if(k>0)SND.win()};
async function card(id,pic,phrase){if(S.cards[id])return;S.cards[id]={pic,phrase,d:Date.now()};save();const c=el(`<div class="newcard"><div>${PIC[pic]||PIC.star}<b>${esc(id)}</b><small>New card</small></div></div>`);SND.win();await wait(1900);c.remove()}
const LOOT=[['hat','flowers','a flower crown'],['hat','straw','a straw hat'],['hat','phones','headphones'],['scarf','yellow','a yellow scarf'],['scarf','green','a green scarf'],['body','teal','a sea green coat']];
async function chest(){const n=NOW,left=LOOT.filter(l=>!(S.own||[]).includes(l[1]));if(!left.length)return;const top=topPic(bigPic('chest'),'chest');await say('Pip','A treasure chest! Say the magic words, and it will open.','excited');await sayIt('Open, please!');top.remove();const l=left[0];S.own=(S.own||[]).concat(l[1]);save();SND.win();const t2=topPic(bigPic(l[0]==='hat'?'gift':l[0]==='scarf'?'gift':'teal',l[2]));await say('Pip',`It’s ${l[2]}! Do you want to wear it?`,'excited');const c=await pickOne('Do you want to wear it?',[{pic:'happy',short:'Yes, please',y:1},{pic:'shakehead',short:'Not right now'}]);t2.remove();if(c.y){await sayIt(say3(`${cap(l[2].replace(/^an? /,''))}, please.`,`I want to wear ${l[2]}.`,`Can I wear ${l[2]}, please?`));S.look[l[0]]=l[1];save();ST.redress();await cheer()}live(n)}
/* ---------- money ---------- */
const NUMW={5:'five',10:'ten',20:'twenty',22:'twenty-two',25:'twenty-five',30:'thirty',50:'fifty',70:'seventy',75:'seventy-five',77:'seventy-seven',80:'eighty',85:'eighty-five',90:'ninety',100:'one hundred',3:'three',2:'two',15:'fifteen',18:'eighteen',12:'twelve'};
FX.count=async()=>{const n=NOW,notes=[50,20,20,10];let sum=0,k=0;const a=el(`<div class="ask pick"><p class="ex">Tap and count</p><div class="notes">${notes.map((v,i)=>`<button data-i="${i}">${PIC['note'+v]}</button>`).join('')}</div><p class="sum">&nbsp;</p></div>`);cover(a);await new Promise(r=>on(a,'click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;b.disabled=true;b.classList.add('yes');sum+=notes[+b.dataset.i];a.querySelector('.sum').textContent=cap(NUMW[sum]||(sum===30?'thirty':sum===40?'forty':sum===60?'sixty':String(sum)));SND.pop();utter('Pip',a.querySelector('.sum').textContent);if(++k===4)later(r,1200)}));live(n);a.remove();cover(null);await turn({en:say3('One hundred.','I have one hundred coins.','I have one hundred coins.'),id:'money'})};
/* hand over the right notes. Any set that is enough and makes sense is fine */
async function payWith(total,want){const n=NOW,notes=[50,20,20,10];let on_=new Set();const a=el(`<div class="ask pick"><p class="ex">Which notes make ${NUMW[want]}?</p><div class="notes">${notes.map((v,i)=>`<button data-i="${i}">${PIC['note'+v]}</button>`).join('')}</div><p class="sum">0</p></div>`);cover(a);await new Promise(r=>on(a,'click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;on_.has(i)?on_.delete(i):on_.add(i);b.classList.toggle('yes',on_.has(i));const s=[...on_].reduce((t,j)=>t+notes[j],0);a.querySelector('.sum').textContent=s;SND.pop();if(s===want)later(r,700);else if(s>want)utter('Pip','That is a bit too much. Take one back.')}));live(n);a.remove();cover(null);SND.good()}
const budget=(spent,all)=>topPic(`<div class="budget"><b>${spent}</b><i><u style="width:${Math.min(100,spent)}%"></u></i><b>${all||100}</b></div>`);
/* after a scene: go home to bed, or keep playing */

