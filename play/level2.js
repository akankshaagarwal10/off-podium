/* ================= Level 2: finding what you love =================
   Scene L2-1 (Nell's room) and the Level 3 knock at the door are the game bible's own words.
   Every other line here was written from the bible's plan, in the same style. Akanksha still has to check them. */
Object.assign(VOX,{Marco:{p:.9,r:.88,b:260},Tess:{p:1.5,r:1.02,b:560},Barnaby:{p:.6,r:.84,b:160},Kit:{p:.95,r:1,b:300},Cobble:{p:.45,r:.72,b:110},Earl:{p:.7,r:.86,b:190},Opal:{p:1.25,r:.9,b:430}});
Object.assign(NAMED,{Barnaby:'Mr. Barnaby',Kit:'Coach Kit',Hattie:'Farmer Hattie',Cobble:'Miller Cobble',Bao:'Baker Bao'});
/* a simple comparison: first the silly picture, then what it really means */
const like=async(who,line,pic,means)=>{const t=topPic(bigPic(pic));await say(who,line,'happy');await say('Pip',means,'curious');t.remove()};
const gap=()=>coach(teachOf('When you need time to think, just stop and breathe. You don’t need to say umm.','Close your mouth, breathe in, then speak','A quiet pause makes you sound sure.','breathe'));
/* ---------- Nell's house ---------- */
const NN={};
NN.room=async n=>{await spot('nell',.2,1.0,{Nell:[1.1,.1,-.5],Captain:[1.5,-5,0,2.24]},{w:4.6,h:4.4,y:1.5});
await play(`Nell happy| Welcome to my room! It’s a bit messy, sorry. So, what do you like to do?
? love | What do you like to do?
+ pencil | Art | I like drawing. | I like drawing and painting. | I really like drawing, especially animals.
+ dance | Dancing | I like dancing. | I like dancing to music. | I love dancing. I make up my own moves at home.
+ note | Singing | I like singing. | I like singing songs. | I love singing, even in the shower.
+ stage | Theatre | I like acting. | I like acting and pretending. | I like acting, because I can pretend to be anyone.
+ ball | Games | I like games. | I like playing games with friends. | I like playing games, especially running games outside.
^ Add because, and tell Nell why you like it. | Smile when you talk about something you love | When you look happy, people want to join in. | smile`);
const k=S.love=['art','dance','music','theatre','games'][n.pick];save();const W={art:['drawing','I can use lots of colours'],dance:['dancing','it makes me happy'],music:['singing','it makes me feel good'],theatre:['acting','I can be anyone'],games:['games','I can play with friends']}[k];
await sayIt(say3(`Because ${W[1].replace('I can ','I can ')}.`,`I like ${W[0]}, because ${W[1]}.`,`I like ${W[0]} the most, because ${W[1]}. What about you?`),{id:'because'});
await say('Nell','No way, me too! There’s a class for that at the Community Centre. Do you want to come with me?','excited');
await play(`Pip curious| When Nell talks, lean in a little. It shows her you’re listening.
* Buddy leanIn
? nell_class | Do you want to come with me?
+ happy | Yes, let’s go! | Yes, please! | Yes, please! Let’s go together. | Yes, I’d love to! I’ve never been to a class like that. | Let your voice go up, so you sound excited. | Smile and nod | A nod says yes before your words do. | nod
> Nell happy| Yay! I was hoping you would say that.
+ shy | I’m a bit shy | I’m shy. | I’m a little shy. | I’d like to come, but I feel a little shy in new places. | It’s fine to say how you feel. Say it slowly. | Put your hand on your heart | People are kinder when they know how you feel. | pat
> Nell calm| Me too. We can be shy together. It’s easier with two.
+ ask | Who is the teacher? | Who’s the teacher? | What is the teacher like? | Can you tell me what the teacher is like? | Start with the question word, nice and clear. | Tilt your head a little | It shows you’re curious. | listenPose
> Nell happy| Really kind, and a little bit funny. You’ll see.`);await card('Captain','@Nell','He’s a goldfish, and he’s a very good listener.')};
NN.class=async n=>{await say('Pip','This is the Community Centre. It has five rooms, and you can try every one of them.','excited');await CLASS[S.love||'art'](n)};
NN.r={rest:['You told a friend what you love, and why. That’s how people get to know you.','What do you love doing at home?','At home, I love…'],check:['Did I say why, with the word because?','Did I show Nell I was listening?','Did I try something new?'],mission:'Ask someone at home what they love doing, and why.',end:'The other rooms are open too. Come back any time you like.'};
/* ================= the five classes. Each one ends with a tiny show ================= */
const CLASS={},KID=()=>S.name||'friend',classDone=async(k,who,line)=>{S.classes=S.classes||{};S.classes[k]=(S.classes[k]||0)+1;S.helped=dayNo();spark(12);save();await card(NAMED[who]||who,'@'+who,line)};
/* ---------- art: tell Marco what to draw, then paint with your finger ---------- */
const HUES={red:'#F0503C',blue:'#2F8FEF',yellow:'#FFC21F',green:'#4DB65A',purple:'#8E66DB',pink:'#FF7FB0'};
const DRAW={sun:(c,x,y,r,k)=>{c.strokeStyle=k;c.lineWidth=r*.16;c.lineCap='round';for(let i=0;i<10;i++){const a=i*.628;c.beginPath();c.moveTo(x+Math.cos(a)*r*1.15,y+Math.sin(a)*r*1.15);c.lineTo(x+Math.cos(a)*r*1.5,y+Math.sin(a)*r*1.5);c.stroke()}c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill()},
house:(c,x,y,r,k)=>{c.fillStyle=k;c.fillRect(x-r,y-r*.4,r*2,r*1.5);c.fillStyle='#7A4A34';c.beginPath();c.moveTo(x-r*1.3,y-r*.35);c.lineTo(x,y-r*1.4);c.lineTo(x+r*1.3,y-r*.35);c.fill();c.fillStyle='#FFF3D6';c.fillRect(x-r*.7,y,r*.5,r*.45);c.fillStyle='#22304A';c.fillRect(x+r*.05,y+r*.2,r*.5,r*.9)},
fish:(c,x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,r*1.2,r*.75,0,0,7);c.fill();c.beginPath();c.moveTo(x-r*1,y);c.lineTo(x-r*1.8,y-r*.7);c.lineTo(x-r*1.8,y+r*.7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+r*.6,y-r*.15,r*.22,0,7);c.fill();c.fillStyle='#22304A';c.beginPath();c.arc(x+r*.66,y-r*.15,r*.11,0,7);c.fill()},
ball:(c,x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#FFF3D6';c.lineWidth=r*.18;c.beginPath();c.arc(x,y,r*.92,-.9,.9);c.stroke();c.beginPath();c.arc(x+r*1.1,y,r*.9,2.3,4);c.stroke()},
tree:(c,x,y,r,k)=>{c.fillStyle='#8A5A3C';c.fillRect(x-r*.18,y,r*.36,r*1.4);c.fillStyle=k;for(const [a,b,q] of [[-.5,-.1,.6],[.5,-.1,.6],[0,-.6,.75]]){c.beginPath();c.arc(x+a*r,y+b*r,q*r,0,7);c.fill()}}};
const artCanvas=()=>{const c=document.createElement('canvas');c.width=480;c.height=380;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,480,380);return c};
CLASS.art=async n=>{await spot('art',.3,1.0,{Marco:[1.6,-.5,-.6],Nell:[-2.3,.2,.5]},{b:[-.9,.3,.5],w:6,h:4.8,y:1.6});const cv=artCanvas(),g=cv.getContext('2d');town.easel(cv);
await play(`Marco happy| Hello, hello! I’m Marco. Do I have paint on my nose again?
? marco | What do you want to say?
+ yes3 | Yes, you do | Yes! Blue paint. | Yes, you have paint on your nose. | Yes, there’s a big blue spot right on your nose. | Say it with a smile, so it sounds friendly. | Tap your own nose | Showing it is faster than saying it. | point
> Marco surprised| Still? I washed it twice today.
+ hello | Hello, Marco | Hello, Marco! | Hello, Marco. Nice to meet you. | Hello, Marco. It’s nice to meet you. I’m [Name]. | Say his name. People love hearing their own name. | Wave with an open hand | An open hand is friendly. | wave
> Marco happy| Nice to meet you too! You have a very clear voice.
+ picture | I like your room | Nice room! | I like your art room. | I love your art room. It’s so full of colour. | Put a little more voice on the word you mean most. | Look around, then look at him | It shows you really looked. | openHands
> Marco proud| Thank you. Most of the colour is on the floor.
Marco excited| Today I’m your paintbrush. You tell me what to draw, and I draw it. I can’t choose. Only you can!`);
let first='';for(let k=0;k<(S.lv?3:2);k++){const s=(await pickOne('How big?',[{pic:'giant',short:'big',v:62},{pic:'mouse',short:'small',v:34}])),h=await pickOne('What colour?',shuffled(Object.keys(HUES)).slice(0,3).map(x=>({pic:x,short:x,x}))),t=await pickOne('What shall I draw?',[['sun','sun'],['house','home2'],['fish','fish2'],['ball','ball'],['tree','tree']].filter((_,i)=>(i+k)%5<3).map(x=>({pic:x[1],short:x[0],x:x[0]})));
await sayIt(say3(`${cap(h.x)} ${t.x}.`,`Draw a ${s.short} ${h.x} ${t.x}.`,`Can you draw a ${s.short} ${h.x} ${t.x}, please?`),{id:'draw'});DRAW[t.x](g,[120,350,235][k],[120,150,265][k],s.v,HUES[h.x]);town.easel(cv);ST.act('Marco',k===1?'proud':'nod');ST.fx.play(ST.cast.Marco,'spark');first=first||[s.short,h.x,t.x];jar(t.x);SND.good();await say('Marco',[`One ${s.short} ${h.x} ${t.x}. There!`,'Oh, I like that one.','You are a very good boss.'][k],'happy');
if(!k)await coach(teachOf('Size first, then colour, then the thing. A big red ball.','Show big or small with your hands','People can see it before they hear it.','openHands'))}
const y=await pickOne('Now it’s your turn. Do you want to paint?',[{pic:'brush',short:'Yes, please',y:1},{pic:'shakehead',short:'Not right now'}],{who:'Marco'});let col=pickOf(Object.keys(HUES));if(y.y)col=await paint(n,cv)||col;S.art=cv.toDataURL('image/jpeg',.6);save();town.easel(cv);
await say('Marco','Everybody, come to the gallery! Our artist is going to tell us about the picture.','excited');await spot('art',.1,-.8,{Nell:[1.7,1.3,-2.6],Marco:[2.9,.7,-2.2]},{b:[-1.6,-.3,.6],w:5.6,h:4.4,y:1.7});
await sayIt(say3(`My picture. I used ${col}.`,`This is my picture. I used ${col}.`,`This is my picture. I used ${col} because it’s my favourite colour.`),{id:'gallery'});await coach(teachOf('Say one thing about your picture. Stop for a breath. Then say the next thing.','Point to the part you are talking about, then look at the people','They look where you point.','point'));
await sayIt(say3(`Look, a ${first[2]}!`,`I like the ${first[1]} ${first[2]} best.`,`My favourite part is the ${first[0]} ${first[1]} ${first[2]}.`),{id:'gallery'});['Nell','Marco'].forEach(w=>ST.act(w,'clap'));SND.win();await say('Nell','I want that one on my wall!','amazed');await classDone('art','Marco','Do I have paint on my nose again?')};
/* finger painting. The colour changes when the kid says it (or taps it) */
async function paint(n,cv){const g=cv.getContext('2d'),a=el(`<div class="easel"><div class="pt"></div><div class="hues">${Object.entries(HUES).map(([k,v])=>`<button data-c="${k}" aria-label="${k}" style="--h:${v}"></button>`).join('')}</div><div class="btns"><button data-u="1">${PIC.left}Undo</button><button class="go" data-d="1">${PIC.thumb}Finished</button></div></div>`);a.querySelector('.pt').append(cv);cover(null);hud('scene');let c='blue',d=null,used={};const past=[];const set=k=>{c=k;a.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===k));utter('Pip',k)};set(c);utter('Marco','Paint with your finger. Tell me the name of each colour you use.');
const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*380/r.height]};on(cv,'pointerdown',e=>{past.push(g.getImageData(0,0,480,380));if(past.length>12)past.shift();d=at(e);used[c]=(used[c]||0)+1;g.fillStyle=HUES[c];g.beginPath();g.arc(d[0],d[1],8,0,7);g.fill();try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});on(cv,'pointermove',e=>{if(!d)return;const p=at(e);g.strokeStyle=HUES[c];g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(d[0],d[1]);g.lineTo(p[0],p[1]);g.stroke();d=p});['pointerup','pointercancel'].forEach(t=>on(cv,t,()=>d=null));
await new Promise(r=>on(a,'click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c)set(b.dataset.c);else if(b.dataset.u){const p=past.pop();if(p)g.putImageData(p,0,0)}else r()}));live(n);a.remove();SND.good();return Object.entries(used).sort((x,y)=>y[1]-x[1]).map(x=>x[0])[0]}
/* ---------- dancing: follow Tess, then teach your own dance ---------- */
const STEPS=[['clap twice','claph','clap'],['jump up','up','hop'],['wave your arms','hello','wave'],['shake your hips','dance','hips'],['flap like a bird','parrot','flap'],['bow down low','stage','bow']];
const beat=async k=>{for(let i=0;i<k;i++){SND.tone(i%2?220:150,.09,'sine',0,.2,90);await wait(300)}};
CLASS.dance=async n=>{await spot('dance',.2,1.0,{Tess:[1.5,-.1,-.4],Nell:[-2.4,-.1,.4]},{b:[-.7,.3,.2],w:6,h:4.6,y:1.5});ST.act('Tess','dance');
await play(`Tess excited| Hi hi hi! I’m Tess. I can’t stand still. I tried once, on a Tuesday.
Tess happy| Do what I say! Listen first, then move.`);for(const s of shuffled(STEPS).slice(0,3)){const t=topPic(bigPic(s[1],s[0]));await say('Tess',cap(s[0])+'!','excited');ST.act('Tess',s[2]);ST.act('Nell',s[2]);ST.act('Buddy',s[2]);await beat(5);await sayIt(cap(s[0])+'!',{id:'dance_do',silent:1});t.remove()}
await coach(teachOf('Put your voice on the doing word. CLAP twice. JUMP up.','Stand tall, then make one big, clear move','Big moves are easy to copy.','standTall'));
await play(`Tess curious| Now make your own dance. Choose four moves, and then teach them to us.`);const W=['First','Next','Then','Last'],D=[];let left=STEPS.slice();for(let k=0;k<4;k++){const t=topPic(strip(D.map(d=>d[1]).concat('question').slice(0,k),k));const c=await pickOne(W[k]+'…',shuffled(left).slice(0,3).map(s=>({pic:s[1],short:s[0],s})));t.remove();D.push(c.s);left=left.filter(x=>x!==c.s);ST.act('Buddy',c.s[2]);await sayIt(say3(`${W[k]}, ${c.s[0].split(' ')[0]}.`,`${W[k]}, ${c.s[0]}.`,`${W[k]}, ${c.s[0]}${k<3?', and keep smiling':', and hold it'}.`),{id:'steps'})}S.dance=D.map(d=>d[2]);save();
await say('Tess','Got it! Places, everybody. This is the first show of your dance!','excited');for(let r=0;r<2;r++)for(const d of D){const t=topPic(bigPic(d[1],d[0]));['Buddy','Tess','Nell'].forEach(w=>ST.act(w,d[2]));utter('Tess',cap(d[0]));await beat(5);t.remove();live(n)}ST.act('Tess','cheer');SND.win();
await play(`Nell excited| I remembered all four moves!
Tess proud| That’s because you said them so clearly. First, next, then, last. Easy to follow.`);await classDone('dance','Tess','I can’t stand still. I tried once, on a Tuesday.')};
/* ---------- singing: echo, rhyme, then sing it all together ---------- */
const SONG=[['I see the sun, it’s time for','fun',[523,587,659,587,523,587,659],['sun','fun','party'],['tree','tree'],['bus','bus']],['I see a tree, it waves at','me',[523,587,659,587,523,494,440],['tree','me','person'],['dog','dog'],['ball','ball']],['I hear the bell, I’m feeling','well',[440,494,523,587,523,494,523],['bell','well','brave'],['sad','sad'],['cat','cat']],['We sing our song the whole day','long',[523,587,659,784,659,587,523],['song','long','note'],['cake','cake'],['rain','rain']]];
const tune=async(f,ms)=>{for(const x of f){SND.tone(x,.32,'triangle',0,.16);await wait(ms||270)}};
CLASS.music=async n=>{await spot('music',.2,1.0,{Rosie:[1.3,0,-.5],Dex:[2.6,-.5,-.6],Benny:[-2.4,-.2,.5]},{b:[-.8,.3,.4],w:6.4,h:4.8,y:1.6});
await play(`Rosie happy| Welcome to the music room! We’re writing a new song, and we’re stuck.
Dex cheery| We have the starts of the lines. But the ends keep falling off.
Rosie calm| First, a good breath. A singer sings on the air.
@ balloon 1`);await loudPlay('Mmmmmm','slide',l=>`translateY(${-l*70}px)`);await say('Benny','Now listen, and sing it back to me. I play one note. It’s a very good note.','proud');
for(const l of SONG){const line=l[0]+'…';ST.act('Rosie','dance');utter('Rosie',line);await tune(l[2]);live(n);for(;;){const c=await pickOne(line,shuffled([{pic:l[3][2],short:l[3][1],ok:1},{pic:l[4][0],short:l[4][1]},{pic:l[5][0],short:l[5][1]}]),{who:'Rosie'});if(c.ok)break;await popUp(`Listen to the ends. ${cap(l[3][0])}, ${c.short}. ${cap(l[3][0])}, ${l[3][1]}.`,{slow:1})}
if(l===SONG[0])await say('Rosie',`${cap(l[3][0])} and ${l[3][1]}. They sound the same at the end. We call that a rhyme.`,'curious');await sayIt(say3(`${cap(l[3][0])}, ${l[3][1]}!`,`${l[0]} ${l[3][1]}!`,`${l[0]} ${l[3][1]}!`),{id:'sing'});if(l===SONG[0])await coach(teachOf('Say every word right to the end. Fun has an n at the end. Let us hear it.','Open your mouth wide when you sing','A big open mouth lets the sound out.','cheer'));jar(l[3][1])}
await say('Rosie','That’s it! That’s our song! Shall we sing it all together?','excited');for(const l of SONG){const t=topPic(bigPic(l[3][2],`${l[3][0]} · ${l[3][1]}`));['Rosie','Dex','Benny','Buddy'].forEach(w=>ST.act(w,'dance'));tune(l[2],240);await turn({en:`${l[0]} ${l[3][1]}!`,id:'sing',free:1,need:.8,silent:1});live(n);t.remove()}SND.win();
await play(`Dex excited| The ends don’t fall off any more!
Rosie proud| You sang with a group and you listened to the group. That’s the hard part.`);await classDone('music','Rosie','Wake up, town, it’s a brand new day!')};
/* ---------- theatre: The Lost Hat ---------- */
const HAT={part:[['Detective Dot','think','standTall'],['Rosa the hat seller','cap','openHands'],['Gary the goat','@Biscuit','hop']],
/* [who, words, feeling]. K is the kid */
s:[[['Barnaby','My hat! My best hat! It was here, and now it’s gone!','panic'],['K',['Don’t worry!','Don’t worry. I will find it.','Don’t worry, sir. I will find your hat before tea time.'],'brave','calm and brave'],['Barnaby','It’s tall and purple, and it has a feather on top.','sad'],['K',['A clue! Look!','Look, a feather on the floor!','Wait. There’s a purple feather on the floor!'],'surprised','surprised'],['Nell','Meh! I was hungry. It smelled like grass.','shy'],['K',['Oh no! You ate it?','Oh no! Did you eat the hat?','Oh no, did you really eat a whole hat?'],'happy','trying not to laugh']],
[['Barnaby','Good morning! I have lost my hat. My head is cold!','sad'],['K',['New hat, sir?','Would you like a new hat, sir?','Good morning, sir. Would you like to try a new hat?'],'happy','kind and friendly'],['Barnaby','This one is too big. I can’t see!','surprised'],['K',['Try this one!','Try this one. It’s smaller.','Try this one instead. It’s smaller, and it’s lighter.'],'brave','helpful'],['Nell','Meh! That hat looks yummy.','happy'],['K',['No! Don’t eat it!','Stop! Please don’t eat the hat!','Stop right there, goat! Please don’t eat my best hat!'],'surprised','loud and shocked']],
[['Barnaby','Who took my hat? It was tall and purple!','angry'],['K',['Not me!','It wasn’t me. Meh!','It wasn’t me. Goats never eat hats. Meh!'],'sneaky','a little bit sneaky'],['Nell','Then why is there a feather in your mouth?','curious'],['K',['Oh. Oops.','Oh. That is my lunch.','Oh, that? That’s just my lunch.'],'nervous','nervous'],['Barnaby','Please tell me the truth. I won’t be angry.','calm'],['K',['Sorry! I ate it.','I’m sorry. I ate your hat.','I’m sorry. I was hungry, so I ate your hat.'],'sad','really sorry']]]};
const FEELS={brave:['brave','standTall'],surprised:['scared','oops'],happy:['happy','smile'],sneaky:['sneaky','tiptoe'],nervous:['shy','tuck'],sad:['sad','comfort']};
CLASS.theatre=async n=>{await spot('theatre',.2,1.0,{Barnaby:[1.6,.1,-.5],Nell:[-2.3,0,.4]},{b:[-.8,.3,.4],w:6,h:5,y:1.6});
await play(`Barnaby excited| Welcome, welcome! I am Mr. Barnaby, and this is my Sunday hat.
Nell curious| But today isn’t Sunday.
Barnaby proud| In the theatre, it can be any day you like. That’s the best part.
Barnaby happy| Our play is called The Lost Hat. It’s very short and very sad, and then it’s very funny.`);const c=await pickOne('Who do you want to be?',HAT.part.map((p,i)=>({pic:p[1],short:p[0],i})),{who:'Barnaby'});const P=HAT.part[c.i],L=HAT.s[c.i],mine=L.filter(x=>x[0]==='K');await sayIt(say3(`${P[0]}, please!`,`I want to be ${P[0]}.`,`Can I be ${P[0]}, please?`),{id:'part'});
await say('Barnaby',`A perfect choice. How does ${P[0].split(' ')[0]} stand? Show me with your whole body.`,'excited');ST.act('Buddy',P[2]);await wait(1500);
await say('Pip','Actors don’t just say the words. They feel them first, and then they speak.','curious');for(const l of mine){const f=FEELS[l[2]],t=topPic(bigPic(f[0],l[3]));ST.act('Buddy',f[1]);await say('Barnaby',`Say this one ${l[3].startsWith('a ')||l[3].startsWith('trying')?'like you’re '+l[3]:'and sound '+l[3]}.`,'curious');await sayIt(say3(...l[1]),{id:'act'});t.remove();if(l===mine[0])await coach(teachOf('Make the feeling big in your voice, even bigger than real life.','Make the same feeling with your face','The person in the last row can see it too.',f[1]))}
await spot('theatre',0,-3.2,{Barnaby:[1.9,-.2,-.6,.35],Nell:[-2.0,-.1,.6,.35],Tess:[-1.6,5.2,3.1],Marco:[1.9,5.4,3.1],Finn:[.7,4.9,3.1]},{b:[0,.1,0,.35],w:6.4,h:4.6,y:1.7,dir:[0,.14,1]});ST.pair=false;
await play(`Barnaby calm| Now the real thing. Walk to the middle and stop. Look at the people, and only then speak.
@ balloon 1
Barnaby excited| Ladies and gentlemen! The Lost Hat!`);for(const l of L){if(l[0]==='K'){ST.act('Buddy',FEELS[l[2]][1]);await turn({en:say3(...l[1]),id:'act',silent:1});live(n)}else{ST.act(l[0],{panic:'panic',sad:'comfort',shy:'tuck',angry:'tantrum'}[l[2]]||'nod');await say(l[0],l[1],l[2]==='panic'?'surprised':l[2])}}
ST.act('Buddy','bow');['Barnaby','Nell'].forEach(w=>ST.act(w,'bow'));['Tess','Marco','Finn'].forEach(w=>ST.act(w,'clap'));SND.win();await wait(1500);await play(`Finn amazed| Did the goat really eat it?
Barnaby proud| Bravo! That means well done. I felt every single word.`);S.part=c.i;await classDone('theatre','Barnaby','In the theatre, it can be any day you like.')};
/* ---------- games: Simon Says, taking turns, and explaining the rules ---------- */
CLASS.games=async n=>{await spot('games',.2,1.0,{Kit:[1.5,0,-.5],Nell:[-2.3,0,.4]},{b:[-.8,.3,.4],w:6,h:4.6,y:1.5});
await play(`Kit excited| Ha! New players! I’m Coach Kit. In here we play hard, and we say well done to everybody.
Kit happy| Let’s start with Simon Says. If I say Simon says, you do it. If I don’t say it, stand still!`);for(const [t,m,s] of [['Simon says clap your hands!','clap',1],['Touch your toes!','bow',0],['Simon says flap your arms!','flap',1]]){for(;;){await say('Kit',t,'excited');const c=await pickOne('Do we do it?',[{pic:'happy',short:'Do it!',y:1},{pic:'stop',short:'Stand still',y:0}],{who:'Kit'});if(c.y===s){if(s){['Buddy','Nell'].forEach(w=>ST.act(w,m));await wait(1400)}else{await say('Kit','Ha! You didn’t move. Good listening!','proud')}SND.good();break}await popUp('Listen for the words Simon says.')}}
await say('Kit','Now you’re Simon. Tell us what to do!','happy');for(let k=0;k<2;k++){const c=await pickOne('What should they do?',shuffled(STEPS).slice(0,3).map(s=>({pic:s[1],short:s[0],s})));await sayIt(say3(`Simon says ${c.s[0].split(' ')[0]}!`,`Simon says ${c.s[0]}!`,`Simon says ${c.s[0]}, and don’t stop!`),{id:'simon'});['Kit','Nell'].forEach(w=>ST.act(w,c.s[2]));await wait(1700);if(!k)await coach(teachOf('Give orders in a big, happy voice, not an angry one.','Stand with your feet apart and point','People follow a clear voice.','point'))}
await say('Kit','Next, a board game. The most important rule is taking turns.','calm');await boardGame(n);
await spot('games',.2,1.0,{Kit:[2.8,-.4,-.6],Finn:[1.2,.3,-.5],Nell:[-2.3,0,.4]},{b:[-.8,.3,.4],w:6,h:4.6,y:1.4});await say('Finn','I just got here. How do you play Simon Says?','curious');
await orderGame([{w:'one person is Simon',pic:'crown',l:'one person is Simon'},{w:'listen for Simon says',pic:'loud'},{w:'do the move',pic:'dance'}],{id:'rules',say:(s,k,w)=>say3(`${w}, ${s.w.split(' ').slice(0,2).join(' ')}.`,`${w}, ${s.w}.`,`${w}, ${k===2?'you do the move as fast as you can':k?'you listen for the words Simon says':'one person is Simon and gives the orders'}.`)});
await play(`Finn happy| Oh! That’s easy. You explained it really well.
Kit proud| Good players win games. Great players help other people play.
* Kit cheer`);await classDone('games','Kit','We play hard, and we say well done to everybody.')};
/* a short path to the picnic. Both players get there. Nobody loses */
async function boardGame(n){const N=9,pos={me:0,Nell:0},T={2:['a ladder! Go up two.',2],5:['a puddle. Say excuse me!',0],7:['an apple. Yum!',0]};const b=el(`<div class="board"><div class="track">${Array.from({length:N+1},(_,i)=>`<i data-i="${i}" class="${T[i]?'sp':''}">${i===N?PIC.apple:i===2?PIC.up:i===5?PIC.rain:i===7?PIC.star:i||''}</i>`).join('')}</div></div>`);const draw=()=>{b.querySelectorAll('i').forEach(c=>{c.querySelectorAll('b').forEach(x=>x.remove());for(const k in pos)if(pos[k]===+c.dataset.i)c.insertAdjacentHTML('beforeend',`<b>${PIC[k==='me'?'@Buddy':'@Nell']||''}</b>`)})};draw();let who='me',k=0;
while(pos.me<N||pos.Nell<N){if(pos[who]>=N){who=who==='me'?'Nell':'me';continue}if(who==='me'){if(k<4)await sayIt(['My turn!','It’s my turn now.','Whose turn is it? It’s mine!','My turn!'][k%4],{id:'turns'});else await pickOne('My turn!',[{pic:'one6',short:'Roll'}])}else{ST.act('Nell','toss');if(k<4)await sayIt(['Your turn, Nell!','It’s your turn now.','Good roll, Nell!'][k%3],{id:'turns',silent:k>1})}
const d=1+Math.floor(Math.random()*3)+(k>4?1:0),t=topPic(bigPic('one'+d));SND.pop();await wait(700);for(let i=0;i<d&&pos[who]<N;i++){pos[who]++;draw();SND.tone(500+pos[who]*40,.08,'triangle',0,.12);await wait(230)}t.remove();const x=T[pos[who]];if(x){await popUp('Look, '+x[0]);if(x[1]){pos[who]=Math.min(N,pos[who]+x[1]);draw()}}k++;who=who==='me'?'Nell':'me';live(n)}
b.remove();await say('Nell','We both got to the picnic! Good game!','excited');await sayIt(say3('Good game!','Good game, Nell!','Good game, Nell! That was really fun.'),{id:'turns'});ST.act('Nell','clap');await coach(teachOf('Say good game to everyone, if you came first or last.','Hold up your hand for a high five','Being kind makes people want to play with you again.','clap'))}
/* ================= Otto and the missing wheat ================= */
const OO={},CLUES=['sack','seed','@Duck','@Domino'];const clue=async(k,line)=>{const t=topPic(strip(CLUES.map(x=>x),k+1),'clues');SND.good();await say('Pip',line,'excited');t.remove()};
OO.o1=async n=>{await spot('mart',-4.9,-7.5,{Otto:[-.7,.2,.4]},{b:[.85,.6,-.4],w:4.2,h:4.8,y:1.6,dir:[.06,.55,1]});
await play(`Otto sad| My friend, the shelf is still empty. I rang the mill. Nobody picked up.
Otto calm| Somebody has to go there and ask good questions. I’m too worried to do it well.
Pip curious| A detective needs question words. What, when, where, who and why.
? otto2 | What do you want to say to Otto?
+ think | We’ll find out | We’ll find out! | We’ll find out what happened. | Don’t worry, Otto. We’ll ask everyone and find out what happened. | Say it slowly. Slow sounds sure. | Stand tall | Otto feels better when you look sure. | standTall
> Otto happy| Thank you. I feel better already.
+ ask | When did it stop? | When? | When did the wheat stop? | When did you last get flour from the mill? | When is a question word. Put it first. | Hold up one finger, like you’re counting | It shows you are going to ask more than one thing. | holdUp
> Otto curious| Last Monday. No, wait. Yes. Last Monday.
+ hands | Are you okay? | Are you okay? | You look worried. Are you okay? | You look really worried, Otto. Do you want to talk about it? | Use a soft voice. | Lean in a little | It shows you care. | leanIn
> Otto calm| I’m okay. It’s just very quiet in a bakery with no bread.`);await like('Otto','I’m as hungry as a bear, and I have nothing to bake.','bear','As hungry as a bear means very, very hungry. Otto isn’t really a bear. Well, a little.');
await sayIt(say3('I’m as hungry as a bear!','I’m as hungry as a bear too!','Me too. I’m as hungry as a bear in winter.'),{id:'like_a'});await say('Otto','Ha! Take your boots. The mill is up at Windmill Farm.','happy')};
const ASK=async(who,Q,o)=>{const left=Q.slice();for(let k=0;k<Q.length;k++){const c=await pickOne('What do you want to ask?',shuffled(left).map(q=>({pic:q[0],short:q[1],q})),{id:'questions'});left.splice(left.indexOf(c.q),1);await sayIt(say3(...c.q[2]),{id:'questions'});await say(who,c.q[3],c.q[4]||'calm');if(o&&k===0)await o()}};
OO.o2=async n=>{await spot('farm',19.2,-7.2,{Cobble:[1.9,-.6,-.6]},{b:[-1.0,.4,.6],w:5.8,h:5,y:1.6});
await play(`Pip happy| This is Miller Cobble. He looks after the big stones that turn wheat into flour.
Cobble calm| Hello, little one. Speak up. My ears are full of flour.
= greet | Good morning! | Good morning, Miller Cobble! | Good morning, Miller Cobble! Can I ask you some questions?
Cobble happy| Ask away. I like questions. Not many people climb up here.`);await ASK('Cobble',[['question','What?',['What happened?','What happened at the mill?','Can you tell me what happened at the mill?'],'The big stones stopped. There was no wheat to turn into flour.','sad'],['clock2','When?',['When?','When did it stop?','When did the stones stop turning?'],'On Monday morning. I waited, and I waited, and I looked at the road.','calm'],['bag','Who?',['Who brings it?','Who brings the wheat?','Who usually brings the wheat to you?'],'Earl brings it in his truck. But his sacks were empty. All of them!','surprised']],()=>coach(teachOf('Ask one question, then stop and wait. Don’t fill the quiet.','Nod while he talks','People tell you more when you wait.','nod')));
await clue(0,'Our first clue. The sacks were empty.');await play(`Pip curious| Listen to the end of the word. Stopped. Waited. Looked. The -ed tells us it already happened.
= ed_words | Stopped. Waited. Looked. | The stones stopped, and he waited. | The stones stopped on Monday, and he waited and looked at the road.
^ Say the ending. Stop, stopped. Wait, waited. | Point over your shoulder for the past | It shows it already happened. | point`);await card('Miller Cobble','@Cobble','Ask away. I like questions.')};
OO.o3=async n=>{await spot('farm',2.0,3.7,{Earl:[1.6,-.3,-.6],Hattie:0,Pickett:0},{b:[-1.2,.3,.5],w:5.2,h:4.8,y:1.5});
await play(`Pip calm| That’s Earl. He drives the wheat truck.
Earl nervous| Oh dear. You’re here about the wheat. I knew somebody would come.`);await ASK('Earl',[['trailp','Where?',['Where did you go?','Where did you drive?','Where did you drive after you left the farm?'],'I drove from the barn, past the pond, and up to the mill.','calm'],['bag','What?',['What did you see?','What did you see on the way?','Did you see anything strange on the way?'],'I looked back once. There was a long yellow line on the road.','curious'],['shy','Why?',['Why did you stop?','Why did you stop coming?','Why didn’t you tell anyone?'],'I thought it was my fault. I was too embarrassed to say anything.','sad']],()=>gap());await clue(1,'A long yellow line on the road. Wheat seeds! They were falling out.');
await play(`? earl | What do you want to say to Earl?
+ hands | It’s okay | It’s okay, Earl. | It’s okay, Earl. We’re not angry. | It’s okay, Earl. Everybody makes mistakes sometimes. | Say it softly, and slowly. | Put your hand on your heart | It shows you mean it. | pat
> Earl happy| Thank you. That’s a very kind thing to say to an old driver.
+ speech | You can tell people | Tell us next time. | Next time, you can tell us. | Next time, tell somebody. People want to help you. | Say it kindly, like a friend. | Open your hands | Open hands look kind. | openHands
> Earl calm| You’re right. I should have told Otto on the first day.
+ think | Help us look | Help us? | Will you help us look for clues? | Could you come with us and show us the yellow line? | Your voice goes up at the end when you ask. | Point down the road | It shows what you want to do. | point
> Earl happy| Yes! It’s much better than hiding in my kitchen.`);await card('Earl','@Earl','I should have told Otto on the first day.')};
OO.o4=async n=>{await spot('farm',-18.6,4.4,{Earl:0,Duck:[1.6,-.2,-.6],Hen:[2.5,.3,-.7]},{b:[-.9,.2,.5],w:5,h:4.4,y:1.2});
await play(`Pip surprised| Look at these two. They are very, very round.
Duck happy| Quack! Best week ever.
? duck | What do you want to ask?
+ milk | What did you eat? | What did you eat? | What did you eat this week? | Can you tell me what you ate this week? | Ate is the past of eat. Today I eat. Yesterday I ate. | Pat your tummy | Your hands can ask a question too. | pat
> Hen happy| We ate the yellow seeds. They fell on the road like rain.
+ trailp | Did you follow the truck? | Follow the truck? | Did you follow the truck? | Did you follow the truck all the way to the mill? | Start with did when you ask about before. | Walk your fingers | It shows following. | point
> Duck proud| We followed it every single day. Quack.
+ hands | Who made the hole? | Who made the hole? | Who made the hole in the sack? | Do you know who made the hole in the sack? | Who asks about a person. Or a goat. | Lean in, like it’s a secret | People share secrets with good listeners. | leanIn
> Hen curious| Not us! We only have beaks. Ask somebody with teeth.`);await clue(2,'The birds ate the seeds, but they didn’t make the hole. Somebody with teeth did.');
await spot('farm',1.6,3.9,{Earl:0,Domino:[.9,.3,-.6,0],Hattie:[2.0,-.4,-.6]},{b:[-.9,.3,.5],w:5,h:4.6,y:1.2});await play(`Hattie calm| This goat won’t look at me today. That’s not like her.`);await like('Hattie','And she won’t move either. She’s as stubborn as a mule.','@Domino','As stubborn as a mule means she won’t change her mind. A mule is a kind of horse. It hates being told what to do.');
await play(`? domino | What do you want to say to Domino?
+ happy | Did you do it? | Was it you? | Did you chew the sack? | Domino, did you chew a hole in the sack? | Use a calm voice, not an angry one. | Get down low | A small, calm person is easy to tell the truth to. | crouch
> Domino shy| Meh. Maybe. A little bit.
+ hands | You can tell me | You can tell me. | You can tell me the truth. | You can tell me the truth. I promise I won’t be angry. | Slow down when you say the truth. | Hold out an open hand | It feels safe. | openHands
> Domino sad| Meh. It smelled like breakfast. So I chewed it.`);await clue(3,'We did it! Domino chewed the sack, the seeds dropped out, and the birds followed the truck.');await say('Hattie','A hole in the sack! And nobody told anybody. We only had to talk to each other.','surprised');jar('goat');jar('wheat')};
OO.o5=async n=>{await spot('square',2.6,6.4,{Otto:[.7,-.1,-.3],Earl:[2.5,.1,-.7]},{b:[-1.3,.2,.5],w:6.2,h:4.8,y:1.5});await say('Otto','You’re back! Well? What happened? Tell me from the beginning.','nervous');
const E=[['@Domino','chewed the sack',say3('The goat chewed the sack.','First, Domino chewed a hole in the sack.','First, a goat called Domino chewed a hole in the sack.')],['seed','seeds dropped',say3('The seeds dropped.','Then the seeds dropped on the road.','Then the seeds dropped out while Earl was driving.')],['@Duck','birds followed',say3('The birds followed.','Next, the birds followed the truck and ate them.','Next, the hen and the duck followed the truck and ate every single seed.')],['sack','empty sacks',say3('No wheat!','Finally, the sacks were empty at the mill.','Finally, the sacks arrived at the mill completely empty.')]];
await orderGame(E.map(e=>({w:e[1],pic:e[0]})),{words:['First','Then','Next','Finally'],id:'story',say:(s,k)=>E[k][2],done:async(s,k)=>{ST.act('Otto',['shrug','oops','oops','cheer'][k])}});await gap();
await play(`Otto surprised| A goat! All this time, it was a goat!
Earl sad| And I didn’t tell you, Otto. I’m sorry.
Otto happy| Thank you for telling me now. That was brave. Let’s sew up that sack!
Otto excited| Flour today. Bread tomorrow. And the first loaf is for you.`);await like('Otto','I will be as busy as a bee!','bee','As busy as a bee means working hard all day.');coins(10);const t=topPic(bigPic('bread','the first loaf'));await sayIt(say3('Thank you, Otto!','Thank you, Otto. It smells so good!','Thank you, Otto. I’m so glad the bakery is open again.'),{id:'thanks'});t.remove();S.solved=1;save()};
OO.r={rest:['You asked good questions, and you listened to the answers. That’s what a detective does.','What happened first today? And what happened next?','First, I…'],check:['Did I start with a question word?','Did I wait and listen to the answer?','Did I say the end of words like chewed and followed?'],mission:'Ask someone at home what happened in their day. Start with What, When or Who.',end:'Listen. Can you hear it? The mill is turning again.'};
/* ================= Lola's delivery job ================= */
const DD={},ORD=[{who:'Clara',name:'Ms. Clara',items:[['two','milk','bottles of milk'],['one','bread','loaf of bread']],addr:'number seven, Home Street',n:7,line:'Hello! This is Clara. Could you send me two bottles of milk and one loaf of bread, please?',at:['street',23.2,-2.4]},{who:'Grandpa',name:'Milo’s grandpa',items:[['three','banana','bananas'],['one','soup','bowl of soup']],addr:'number two, Home Street',n:2,line:'Hello? Is this thing on? I want three bananas and one hot soup.',at:['street',-7.8,.4]}];
DD.d1=async n=>{await spot('mart',7.2,7.3,{Lola:[1.7,-.9,-.9,.25],Max:0},{b:[-1.0,.3,1.1],w:4.6,h:4.4,y:1.3});
await play(`Lola sassy| You came. Good. The phone never stops, and I only have two paws.
Lola calm| Three rules. Say hello, and say the name of the shop. Then ask how you can help.
Pip curious| On the phone, nobody can see your face. So your voice has to smile for you.
? phone1 | The phone is ringing. What do you say?
+ phone | Hello, Moonberry Mart | Hello, Moonberry Mart. | Hello, Moonberry Mart. How can I help you? | Good morning, Moonberry Mart. This is [Name]. How can I help you? | Smile while you speak. People can hear a smile. | Stand tall, even on the phone | It makes your voice clear. | smile
> Lola surprised| Hm. That was better than mine.
+ ask | Who is speaking? | Who’s this, please? | Hello, who is speaking, please? | Hello, may I ask who is speaking, please? | Put please at the end, so it sounds polite. | Tilt your head, like you’re listening | You listen better when your body listens too. | listenPose
> Lola proud| Good. Always find out who it is.`);S.orders=[];for(const o of ORD){SND.tone(880,.12,'sine',0,.2);SND.tone(990,.12,'sine',.16,.2);await wait(500);const face_=topPic(bigPic('phone',o.name));await sayIt(o===ORD[0]?say3('Hello, Moonberry Mart.','Hello, Moonberry Mart. How can I help you?','Good morning, Moonberry Mart. How can I help you?'):say3('Hello! Who’s speaking?','Hello, who is speaking, please?','Hello, Moonberry Mart. Who is speaking, please?'),{id:'phone'});await say(o.who,o.line,'happy');face_.remove();
/* write it down with pictures */for(const it of o.items){for(;;){const c=await pickOne(`How many ${it[2].replace(/^(bottles|loaf|bowl) of /,'')}?`,[1,2,3].map(v=>({pic:'one'+v,short:['','one','two','three'][v],v:['','one','two','three'][v]})),{who:'Lola'});if(c.v===it[0])break;await utter(o.who,`I said ${it[0]}, please.`);live(n)}}
await say('Pip','Now say the order back. Then nobody makes a mistake.','calm');const L=o.items.map(i=>`${i[0]} ${i[2]}`);await sayIt(say3(`${cap(o.items[0][0])} ${o.items[0][1]}, ${o.items[1][0]} ${o.items[1][1]}.`,`${cap(L[0])} and ${L[1]}.`,`So that’s ${L[0]} and ${L[1]}. Is that right?`),{id:'order'});await say(o.who,'Yes, that’s right. Thank you!','happy');await sayIt(say3('Where do you live?','What is your address, please?','Could you tell me your address, please?'),{id:'phone'});await say(o.who,`I live at ${o.addr}.`,'happy');await sayIt(say3(`Number ${NUM[o.n]}.`,`${cap(o.addr)}.`,`${cap(o.addr)}. We’ll be there soon.`),{id:'address'});if(o===ORD[0])await coach(teachOf('Say the number slowly. Seven and eleven sound close on the phone.','Hold up your fingers for the number','It helps you remember it too.','holdUp'))}
await say('Lola','Two orders, no mistakes. I may even smile. Don’t look.','sassy>happy')};
DD.d2=async n=>{await spot('mart',7.2,7.3,{Lola:[1.7,-.9,-.9,.25],Hattie:[-2.5,.3,.7],Max:0},{b:[-1.0,.3,1.1],w:5.6,h:4.6,y:1.3});
await play(`Lola calm| One more thing. Hattie is selling apples to the shop. You do the talking. Get me a fair price.
Hattie happy| Lovely red apples! Twenty-five coins for the box.
Pip calm| Be kind to the person and clear about the price. Pause before your number.
? bargain | What do you want to say?
+ note20 | Could you do fifteen? | Fifteen, please? | That’s a bit too much. Could you do fifteen? | They look lovely, but that’s a bit too much. Could you do fifteen? | Say something nice first, then your number, then stop. | Stand tall and keep smiling | A smile keeps it friendly. | standTall
> Hattie curious| Fifteen is a bit low. How about eighteen?
+ basket | We buy every week | We buy every week. | We buy every week. Could you do eighteen? | We buy from you every week, so could you do eighteen? | Give a good reason. So is a strong little word. | Point to the shelves | It shows how much you buy. | point
> Hattie happy| That’s true, you do. Eighteen it is.
+ hands | What is a fair price? | What’s fair? | What do you think is a fair price? | What price would be fair for both of us? | Say the word both nice and clear. | Open both hands | It shows you want it to be good for both of you. | openHands
> Hattie proud| Now that’s a good question. Eighteen is fair.
= deal | Eighteen. Deal! | Okay, eighteen. It’s a deal! | Eighteen is fair for both of us. It’s a deal!
Hattie happy| Deal! You’re polite and you’re clear. That’s rare.`);
/* honesty: never punished, and always talked about kindly */await stroll('Hattie',2.2,8.0,3);await play(`Lola happy| Good work. Here is your pay for today. Ten coins.`);const t=topPic(`<div class="strip"><i class="in">${PIC.note10}</i><i class="in">${PIC.note10}</i></div>`);await play(`Pip surprised| Wait. Count it. Ten, twenty. She gave you two notes by mistake.
? honest | What do you want to do?
+ hands | Give one back | You gave me two. | Lola, you gave me too much. | Excuse me, Lola. I think you gave me ten coins too much. | Say it calmly. You did nothing wrong. | Hold it out to her with an open hand | She can see right away what you mean. | openHands
> Lola surprised| You counted it. And you told me. Most grown-ups don’t do that.
> Lola proud| You can work here any time. That’s the nicest thing I’ve said all year.
+ wallet | Keep it | I’ll keep it. | I’ll keep it for now. | I’m not sure what to do, so I’ll keep it for now. | You can always change your mind later. | Think for a moment | It’s good to stop and think. | shrug
> Lola curious| Hmm. My till is ten coins short. I must have dropped it somewhere.`);t.remove();if(n.pick===1){await say('Pip','How do you think Lola feels right now?','calm');const c=await pickOne('Do you want to tell her?',[{pic:'happy',short:'Yes, tell her',y:1},{pic:'shakehead',short:'Not right now'}]);if(c.y){await sayIt(say3('Sorry, Lola. Here.','Sorry, Lola. You gave me too much.','I’m sorry, Lola. You gave me too much, and I didn’t say so.'),{id:'honest'});await say('Lola','You told me in the end. That still counts. Thank you.','happy')}else await say('Pip','Okay. You can always tell her another day.','calm')}else S.honest=1;coins(10);save()};
DD.d3=async n=>{for(const [k,o] of ORD.entries()){await spot('mart',6.0,7.5,{Lola:[2.9,-1.1,-1.1,.25],Max:0},{b:[-1.0,.35,1.1],w:5,h:4.6,y:1.25});const all=shuffled([...o.items.map(i=>i[1]),...['cake','ball','juice','apple'].slice(k,k+2)]);const left=o.items.map(i=>i[1]);while(left.length){const t=topPic(strip(o.items.map(i=>i[1]),o.items.length-left.length));const c=await pickOne(`What does ${o.name} need?`,all.map(x=>({pic:x,short:x,x})),{who:'Lola'});t.remove();if(left.includes(c.x)){left.splice(left.indexOf(c.x),1);all.splice(all.indexOf(c.x),1);SND.good()}else await popUp('Not that one. Think about the phone call.')}
await spot(o.at[0],o.at[1]-6.5,1.5,{},{b:[0,0,.6],w:5,h:4.6});if(!k)await say('Pip',`${cap(o.addr)}. Follow the dots to the door!`,'excited');else await say('Pip',`Next, ${o.addr}. It’s that way!`,'excited');await ST.goTo(o.at[1]-1.0,o.at[2]+.6,1.1);await spot(o.at[0],o.at[1],o.at[2],{[o.who]:[1.0,-.5,-.5]},{b:[-.9,.4,.5],w:4.8,h:4.4,y:1.3});SND.tone(180,.1,'sine',0,.3);SND.tone(180,.1,'sine',.25,.3);await wait(600);
if(!k)await play(`Clara happy| Yes? Oh, it’s you! Come in, come in.
? door | What do you say at the door?
+ sun | Good morning | Good morning! Your milk! | Good morning! Here is your order. | Good morning, Ms. Clara! Here is your order from Moonberry Mart. | Say hello before anything else. | Hold the bag with both hands | It shows you’re being careful with it. | offer
> Clara happy| What a polite delivery! Thank you so much.
+ hello | How are you? | Hi! How are you? | Hello, Ms. Clara. How are you today? | Hello, Ms. Clara. How are you today? I have your shopping. | Wait for her answer. It’s a real question. | Look at her and smile | It shows you want to know. | smile
> Clara happy| I’m very well, thank you. And how are you?
= fine | I’m fine, thank you. | I’m fine, thank you. Have a nice day! | I’m very well, thank you. Have a lovely day, Ms. Clara!
^ I’m fine, thank you. Say it as one smooth line. | Nod and smile | It ends the talk nicely. | nod`);
else{await play(`Grandpa curious| Eh? Who is it? Speak up, young one!
Pip calm| He can’t hear very well. Don’t shout. Go slower, and open your mouth wide. Send your voice to the back of his garden.
= door | Your bananas! | Hello! Here is your shopping! | Hello, Grandpa! Here are your three bananas and your hot soup!
Grandpa happy| Ah! Now I hear you. Clear as a bell!`);await like('Grandpa','Your voice is as clear as a bell.','bell','As clear as a bell means easy to hear. There are no fuzzy bits.');await play(`^ Slow, clear and big. That is not the same as shouting. | Stand tall and lift your chin | Your voice goes further. | standTall
Grandpa proud| Here, two coins for you. Speak up like that and you’ll go far.`);coins(2)}}
await card('Delivery badge','phone','Hello, Moonberry Mart. How can I help you?')};
DD.r={rest:['You answered the phone, and you wrote things down. You knocked on two doors. That’s a real job.','Who did you talk to today, and what did you say?','I talked to…'],check:['Did my voice smile on the phone?','Did I say numbers slowly?','Was I honest today?'],mission:'Answer the phone at home with a grown-up. Say hello, and ask who is speaking.',end:'Lola told me you’re her best helper. She said I’m not allowed to tell you.'};
/* ================= the Level 2 stage show, then a knock at the door ================= */
const GG={};
GG.show=async n=>{const seats={Milo:[-3.0,5.6,3.1],Nell:[-1.7,5.4,3.1],Clara:[2.3,5.7,3.1],Finn:[1.4,5.3,3.1],Hattie:[3.5,5.6,3.1],Otto:[5.0,6.2,3.1],Lola:[-4.4,6.2,3.1],Rosie:[2.6,-.3,-.4,1.07],Dex:[3.6,-1.5,-.4,1.07],Benny:[-2.8,-.9,.4,1.07]};await spot('square',0,-14.7,seats,{b:[0,0,0,1.07],w:6.4,h:5.2,y:2.3,dir:[.08,.13,1]});ST.pair=false;
await play(`Rosie excited| Good evening, Marmalade Town! Tonight, our star shows you something they love.
Pip nervous| No word cards this time. Only pictures. You know the words already.
@ balloon 1
= twister | She sells sea shells. | She sells sea shells. | Which wristwatches are Swiss wristwatches?`);
const C=S.classes||{},O=[['art','picture','My picture'],['dance','dance','My dance'],['music','note','Our song'],['theatre','stage','The Lost Hat'],['games','ball','Simon Says']].filter(x=>C[x[0]]);const c=await pickOne('What do you want to show?',O.length?O.map(x=>({pic:x[1],short:x[2],k:x[0]})):[{pic:'dance',short:'A dance',k:'dance'}]);
await sayIt(say3(`Hi, I’m ${KID()}. This is ${c.short.toLowerCase()}.`,`Good evening. My name is ${KID()}, and this is ${c.short==='The Lost Hat'||c.short==='Simon Says'?c.short:c.short.toLowerCase()}.`,`Good evening, everyone. My name is ${KID()}, and tonight I want to show you something I love.`),{id:'intro'});await coach(teachOf('Look at three people. One on the left, one in the middle, one on the right.','Stand tall and move your eyes slowly','Everybody feels like you are talking to them.','standTall'));
if(c.k==='art'){const t=topPic(`<div class="big"><img class="art" src="${S.art||''}" alt=""></div>`);await sayIt(say3('This is my picture.','I painted this at the Community Centre.','I painted this with Marco, and I chose all the colours myself.'),{id:'show'});await sayIt(say3('I love it!','I love painting, because it makes me happy.','I love painting, because there are no wrong answers in art.'),{id:'show'});t.remove()}
else if(c.k==='dance'){for(const m of S.dance&&S.dance.length?S.dance:['clap','hop','wave','bow']){const s=STEPS.find(x=>x[2]===m)||STEPS[0],t=topPic(bigPic(s[1]));['Buddy','Rosie','Benny'].forEach(w=>ST.act(w,m));await beat(5);t.remove();live(n)}await sayIt(say3('I love dancing!','I made this dance by myself.','I made this dance by myself, and I taught it to Nell.'),{id:'show'})}
else if(c.k==='music'){for(const l of SONG){const t=topPic(bigPic(l[3][2]));['Rosie','Dex','Benny','Buddy'].forEach(w=>ST.act(w,'dance'));tune(l[2],240);await turn({en:`${l[0]} ${l[3][1]}!`,id:'sing',free:1,need:.8,silent:1});live(n);t.remove()}}
else if(c.k==='theatre'){const L=HAT.s[S.part||0].filter(x=>x[0]==='K');for(const l of L){const t=topPic(bigPic(FEELS[l[2]][0]));ST.act('Buddy',FEELS[l[2]][1]);await sayIt(say3(...l[1]),{id:'act',silent:1});t.remove()}}
else for(let k=0;k<2;k++){const s=STEPS[k*2];await sayIt(`Simon says ${s[0]}!`,{id:'simon'});['Milo','Nell','Clara','Finn','Hattie','Otto'].forEach(w=>ST.act(w,s[2]));await wait(1400)}
await sayIt(say3('Thank you!','Thank you for listening. Good night!','Thank you all for listening. Come and try a class with me!'),{id:'show'});ST.act('Buddy','bow');frameOn(0,-11.4,{w:9.5,h:7,y:1.7,dir:[.35,.42,1]});['Milo','Nell','Clara','Finn','Hattie','Otto','Lola','Rosie','Benny'].forEach(w=>ST.act(w,'clap'));SND.win();SND.good();await wait(1900);await say('Milo','That’s my neighbour! That’s my actual neighbour!','excited');await say('Pip','You didn’t say umm once. You just breathed, and then you spoke. I saw it.','proud');S.badges=Object.assign(S.badges||{},{'Finding what I love':'gold'});spark(30);save();
const g=await pickOne('What next?',[{pic:'family',short:'Show a grown-up',g:1},{pic:'next2',short:'Carry on'}]);if(g.g){await say('Pip','Call your grown-up over. Then do the show again, live. Nothing is recorded.','happy');return GG.show(n)}};
GG.knock=async n=>{await spot('room',.2,1.2,{Milo:0,Clara:[1.3,.1,-.5],Finn:[2.4,.4,-.6]},{b:[-1.0,.2,.5],w:5.4});SND.tone(180,.1,'sine',0,.3);SND.tone(180,.1,'sine',.25,.3);await wait(600);
await play(`Clara nervous| Hi! Do you remember me? I need your help again.
Finn happy| Hi, [Name]! I didn’t get lost this time.
Clara sad| The school roof is leaking again. Now it’s dripping onto the library books. The mayor still says there isn’t enough money to fix it.
Clara calm| There’s a town meeting at the Town Hall on Friday. I want to ask the mayor in front of everyone. Will you help me get ready? Maybe you could even speak too.
? level3 | What do you want to say?
+ handup | Yes, I’ll help you | Yes, I’ll help! | Yes, I’ll help you, Ms. Clara. | Of course I’ll help. Let’s make a plan together.
+ scared | I’m scared to speak | I’m scared. | I want to help, but I’m scared to speak. | I really want to help, but talking in front of the whole town feels scary.
> Pip calm| Feeling scared is normal. Even grown-ups feel it. We’ll practise together until it feels easier.
+ shakehead | Not right now | Not now. | Not right now, sorry. | I can’t today, but can I help you tomorrow?
> Clara happy| That’s okay. I’ll come back tomorrow and ask again.
Pip proud| That’s the end of Level 2. Ms. Clara’s meeting is still being built. Until then, every class in town is open. So is every friend, and every book.`)};
GG.r={rest:['You found something you love. You showed it to the whole town.','What do you want to show people next?','Next, I want to show…'],check:['Did I look at different people?','Did I pause instead of saying umm?','Am I proud of myself?'],mission:'Show your family your picture, dance, song or play. Say two sentences about it first.',end:'Good night, [Name]. I’m proud to be your friend.',last:1};
Object.assign(PATHS,{n:{who:'Nell',list:['room','class','r'],D:NN},o:{who:'Otto',list:['o1','o2','o3','o4','o5','r'],D:OO},d:{who:'Lola',list:['d1','d2','d3','r'],D:DD},g:{who:'Rosie',list:['show','knock','r'],D:GG}});
SCENES.class=async(n,k)=>{await CLASS[k](n);const c=await pickOne('What next?',[{pic:'dance',short:'Another class',a:1},{pic:'next2',short:'Back to town'}]);if(c.a)return open('centre');open('town','square')};
SCENES.centre=async n=>{await spot('square',18.0,-3.2,{Tess:[-2.6,.3,.5],Kit:[1.6,.1,-.5]},{b:[-.6,.6,.3],w:6.4,h:5.4,y:1.6});const c=await pickOne('Which class do you want to try?',[['art','pencil','Art'],['dance','dance','Dancing'],['music','note','Singing'],['theatre','stage','Theatre'],['games','ball','Games']].map(x=>({pic:x[1],short:x[2],k:x[0]})));await sayIt(say3(`${c.short}, please!`,`I want to try ${c.short.toLowerCase()}.`,`Can I join the ${c.short.toLowerCase()} class, please?`),{id:'class_pick'});open('class',c.k)};
