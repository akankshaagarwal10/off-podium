/* ================= Level 1: every scene from the game bible. The words are the script's own ================= */
/* six dinners. Shelf items cost 15, 20 and 10. e: the steps for cooking. t: toppings */
const FOOD={
pizza:{sh:[['flour','flour'],['cheese','cheese'],['olives','olives']],fresh:['tomatoes','tomato'],bread:['bread','bread'],st:[['mix the flour and water','bowl'],['spread the tomatoes and cheese','tomato'],['bake it in the oven','oven']],top:[['olives','olives'],['mushrooms','mushroom'],['extra cheese','cheese']],because:'I love the cheese'},
noodles:{sh:[['noodles','noodles'],['eggs','eggs'],['soy sauce','soy']],fresh:['carrots and beans','carrot'],bread:['bread rolls','bun'],st:[['boil the noodles','pot'],['fry the eggs and vegetables','pan'],['mix it all together','bowl']],top:[['carrots','carrot'],['an egg','eggs'],['herbs','herbs']],because:'they’re long and funny'},
pancakes:{sh:[['flour','flour'],['eggs','eggs'],['milk','milk']],fresh:['berries','berries'],bread:['butter buns','bun'],st:[['mix the flour, eggs and milk','bowl'],['pour it into the pan','pan'],['flip it over','flip']],top:[['berries','berries'],['honey','honey'],['banana','banana']],because:'they’re soft and sweet'},
burger:{sh:[['cheese','cheese'],['potatoes','potato'],['pickles','pickles']],fresh:['tomatoes and lettuce','lettuce'],bread:['burger buns','bun'],st:[['cook the potatoes','pot'],['put cheese and tomato on the bun','cheese'],['add the pickles on top','pickles']],top:[['pickles','pickles'],['lettuce','lettuce'],['extra cheese','cheese']],because:'it’s big and yummy'},
'fruit salad':{sh:[['yogurt','yogurt'],['honey','honey'],['nuts','nuts']],fresh:['a fruit box','mango'],bread:['sweet buns','bun'],st:[['wash the fruit','water'],['cut the fruit','knife'],['add yogurt and honey','honey']],top:[['nuts','nuts'],['berries','berries'],['honey','honey']],because:'it’s so colourful'},
soup:{sh:[['milk','milk'],['onions','onion'],['herbs','herbs']],fresh:['a pumpkin','pumpkin'],bread:['bread','bread'],st:[['cut the pumpkin and onions','knife'],['boil them with milk','pot'],['stir it and serve it with bread','bread']],top:[['herbs','herbs'],['cheese','cheese'],['bread','bread']],because:'it keeps me warm'}};
const F=()=>FOOD[S.food]||FOOD.pizza,PAID=()=>({20:75,22:77,25:80,30:85})[S.vars&&S.vars.p||20],the=w=>w.replace(/^(a|an|some) /,''),is=w=>/s$/.test(w)&&!/(olives|noodles)$/.test(w)?'are':/(s)$/.test(w)?'are':'is';
/* ---------- Scene 1 ---------- */
SCENES.opening=async n=>{hud('scene');await spot('room',.2,1.2,{Milo:0},{b:[0,0,.1],w:4.2,h:4});
n.quiet=true;await wakeUp(n);
await play(`Pip curious| Oh, hello there! You must be new here. I’ve never seen you before.
Pip happy| My name is Pip, and I’m going to help you. If you ever get stuck, just tap me.`);
await magicWords(n);await getToKnow(n);live(n);
await spot('room',-.6,-1.6,{Milo:0},{b:[0,.6,2.6],w:5,h:4.4,y:1.9});
await play(`Pip happy| Come and look out of the window. That’s Marmalade Town. It’s your new home.
Pip curious| There are so many people to meet out there. There are so many places to explore, too. Shall we go and see?`);
await starRace(n);await aboutYou(n);live(n);n.quiet=false;
await spot('street',-15.4,.8,{Milo:[5,.3,-1.3]});await stroll('Milo',-14.25,.9,3.6);live(n);ST.cast.Milo.ry=-.5;
await play(`Milo nervous| Hi! Sorry, I’m Milo, I live next door. I’m starving, and I have a really good plan.
Pip calm| ‘I’m starving’ means ‘I’m very, very hungry’. People say it all the time.
Milo excited| Let’s cook a real dinner tonight, just you and me. A welcome-to-the-street dinner!
Milo curious| But first I need to know something important. What’s your favourite food?`);
const c=await pickOne('What’s your favourite food?',[['pizza','pizza'],['noodles','noodles'],['pancakes','pancakes'],['burger','burger'],['fruit salad','salad'],['soup','soup']].map(([k,p])=>({pic:p,short:k,k})),{who:'Milo',id:'milo_food'});S.food=c.k;save();jar(c.k);
let r=await turn({en:say3(cap(c.k)+'.',`I like ${c.k}.`,`My favourite food is ${c.k}, because ${F().because}.`),id:'i_like'});live(n);await praise(r);live(n);
await coach(teachOf(`Make the food word strong and happy: I like ${c.k.toUpperCase()}.`,'Smile while you say it','When you smile, your voice sounds happy too.','smile'));
if(S.lv===0){await say('Milo',`Just ‘${c.k}’? Can you say the whole thing? Try ‘I like ${c.k}’.`,'curious');await sayIt(`I like ${c.k}.`,{id:'i_like'})}
ST.act('Milo','dance');await say('Milo','[Food]! Yes! My stomach just did a little happy dance.','excited');
await say('Buddy','Let me check what we have in the fridge.','proud');
/* Fridge Check */await spot('kitchen',-2.2,-.4,{Milo:[1.9,.5,-.6]},{b:[-.7,.7,2.7],w:5.2,h:4.6,y:1.5});await say('Pip','Look at that empty shelf. What’s missing?','curious');const miss=[...F().sh,['bread','bread']];await collect(miss.map(m=>({w:m[0],pic:m[1]})),{say:m=>say3(cap(m.w)+'.',`There ${is(m.w)} no ${m.w}.`,`We don’t have any ${m.w} left.`),id:'missing'});
const lem=topPic(bigPic('lemon','one lemon'));await say('Buddy','Good news, everyone! We have one whole lemon.','happy');lem.remove();
await spot('kitchen',.4,1.2,{Milo:[1.15,.1,-.5]});
await play(`Milo sad| Hmm. I don’t think I’m hungry enough to eat just a lemon.
Milo curious| Do you want to come to the shopping mart with me?
? go_mart | Do you want to come to the shopping mart with me?
+ basket | Yes, let’s go! | Mart! | Let’s go to the mart. | Let’s go to the mart and buy everything we need. | Let your voice go up at the end, so you sound excited. | Point at the door | When you point the way, people want to follow you. | point
> Milo excited| Yes, that’s a great plan. Grab your boots and let’s go!
+ shakehead | Not right now | Not now. | Not right now, thank you. | Maybe later. I want to look around the town first. | Saying no nicely is a skill too. Say thank you, and give a little reason. | Smile and shake your head gently | You can say no and still smile. It shows you still like the person. | shakeHead
> Milo happy| No problem. My tummy is fine for now anyway. Come on, I’ll show you around the town.
+ lemon | Eat the lemon! | Lemon! | Let’s eat the lemon. | Fine, let’s just share the lemon for dinner. | Say it with a straight face. That’s what makes a joke funny. | Hold up the lemon proudly | Jokes work best when you really go for it. | holdUp,prop=lemon`);
if(n.pick===2){ST.act('Buddy','eat',{prop:'lemon'});await wait(2600);ST.mood('Buddy','hurt');await say('Milo','Okay, I think that’s a no. Let’s go to the mart.','happy')}
if(n.pick===1)S.no.a=1;S.ready=true;S.start=dayNo();save();await card('Milo','@Milo','I’m starving!');
await spot('street',-15.4,.8,{},{b:[0,0,.1],w:5.4,h:5,y:1.5});await say('Pip','This is your town now. You can go anywhere you like. If someone needs help, they’ll ask you. You can say yes or no.','happy');open('town')};
/* ---------- Path A: the mart ---------- */
const A={};
A.s2=async n=>{await spot('kitchen',.4,1.2,{Milo:[1.15,.1,-.5]});const f=F(),all=[...f.sh,f.fresh,f.bread];
await play(`Milo calm| You tell me what we need, and I’ll write it down. My handwriting is terrible, but it’s okay.
Pip curious| Say each thing out loud, nice and clear. Then Milo can write it down.`);
if(S.lv===0)await collect(all.map(m=>({w:m[0],pic:m[1]})),{say:m=>cap(the(m.w))+'.',id:'list'});
else{const top=topPic(strip(all.map(m=>m[1]),all.length)),w=all.map(m=>m[0]);const r=await turn({en:say3('',S.lv===1?`${cap(w[0])}, ${w[1]} and ${w[3]}.`:'',`We need ${w[0]}, ${w[1]}, ${w[2]}, ${w[3]} and some ${w[4]}.`),id:'list'});live(n);await praise(r);w.forEach(x=>jar(the(x)));top.remove()}
await coach(teachOf('When you list things, put ‘and’ before the last one.','Count on your fingers','Your fingers help you remember, and they help people follow along.','nod'));
await play(`Milo proud| Got it. Look at that, a real shopping list. We’re so organised.
Milo curious| Do you want to add a treat to the list? Just one?
? treat | Do you want to add a treat?
+ chocolate | Chocolate | Chocolate, please. | Can we get some chocolate? | Can we get a small bar of chocolate for after dinner? | Say ‘please’ clearly. Don’t mumble it. | Put your hands together | Being polite and clear gets you more yeses. | clap
> Milo excited| Chocolate! You can read my mind.
+ juice | Juice | Juice, please. | Can we get some juice? | Let’s get some juice to drink with dinner. | Say ‘juice’ slowly and clearly. | Nod once | A nod shows you’ve made up your mind. | nod
> Milo happy| Juice with dinner. That’s very fancy. I like it.
+ shakehead | No, thanks | No, thanks. | No thanks, I’m okay. | No thanks, let’s save the money for food. | ‘No thanks’ is a friendly way to say no. Smile when you say it. | A small smile and a little shake of the head | It’s a no that doesn’t sound rude. | shakeHead
> Milo proud| Good thinking. More money for the real food.`);S.treat=['chocolate','juice',''][n.pick];save();
const w=topPic(bigPic('wallet'));await play(`Milo nervous| Here’s your moving-day money. I found it in the box by the door. Please don’t lose it, okay?
Pip calm| This is your wallet. Tap it to open it and see what’s inside.`);w.remove();await pickOne('Tap the wallet',[{pic:'wallet',short:'Open'}]);
await say('Pip','Let’s count the money together. Say the numbers out loud with me.','curious');await FX.count();live(n);
await coach(teachOf('Say the numbers slowly, so nobody gets mixed up.','Tap each note as you count it','Touching each one as you count stops you making mistakes.','nod'));
const b=budget(80);await play(`Pip calm| The shopping list costs about eighty coins. So you’ll have about twenty left over. Keep that in mind.
Pip happy| ‘Keep that in mind’ means ‘remember it for later’.`);b.remove();await say('Pip','Now tap your wallet again to close it. Always close your wallet when you’re done.','calm');await pickOne('Tap the wallet',[{pic:'wallet',short:'Close'}])};
A.s3=async n=>{await spot('street',23.2,-2.7,{Clara:[.75,-.5,-.35],Milo:[-2.3,.5,.6],Finn:[1.9,-.95,-.2]},{b:[-1.0,.5,.5],w:5.6,h:5.2,y:1.45});
await play(`Milo calm| That’s Ms. Clara. She’s the nicest teacher at the school. That’s her son Finn.
Clara surprised| Oh, hello! You must be the new kid on Home Street. Welcome to Marmalade Town.
Clara sad| Sorry about the mess. The roof is leaking again. That’s the third time this month.
? help_you | What do you want to say?
+ handup | Can I help? | Help you? | Can I help you? | Do you want me to help you carry that bucket? | Let your voice go up at the end. It’s a kind question. | Step closer and hold out your hands | Open hands show you really mean it. | openHands
> Clara happy| That’s so kind of you. I need to move the books. Can you hold this bucket for a minute?
+ ask | What happened? | What happened? | What happened to the roof? | Why does the roof keep leaking like this? | Slow down when you say ‘what happened’. It shows you care. | Look at her face while she answers | People tell you more when they can see you’re listening. | listenPose
> Clara sad| The roof is very old. We asked the mayor to fix it. But he says there’s no money for it.
+ basket | After the mart | After the mart? | I’ll help you after the mart, okay? | Can I come back and help you after we finish shopping? | Make the word ‘after’ clear, because it’s the important word. | Point to the mart, then back to her | Your hands explain your plan before your words even finish. | point
> Clara happy| It’s a deal. But go now, because Milo looks like he’s about to faint.
Clara calm| The mayor keeps saying he’ll fix it next year. He’s been saying that for three years now.`);
const po=topPic(bigPic('@Pickett','A Better Town!'));await say('Buddy','A better town, huh? It doesn’t look better from in here.','curious');po.remove();await dripDrop(n);
await play(`Finn amazed| Whoa. You caught every single one!
Clara calm| Thank you. Finn and I are going to the mart later too. Say hi to Lola for me. She can be grumpy, but she’s really kind.
Clara happy| If you’re ever near the school, come and say hello. Finn would love to meet you.
* Clara wave`);S.flags=(S.flags||[]).concat('roof');await card('Ms. Clara','@Clara','Welcome to Marmalade Town.')};
/* Drip Drop: say left, right or stop. The drip waits for you */
async function dripDrop(n){const T=THREE,g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.42,.32,.55,20,1,true),new T.MeshStandardMaterial({color:BuddyWorld.tools.lin('#3BA7F5'),side:T.DoubleSide,roughness:.6})),d=new T.Mesh(new T.SphereGeometry(.17,16,12),new T.MeshStandardMaterial({color:BuddyWorld.tools.lin('#6CC8F2'),roughness:.15,emissive:BuddyWorld.tools.lin('#3BA7F5'),emissiveIntensity:.25}));d.scale.y=1.35;g.add(b,d);b.position.y=.3;const X=23.4,Z=-1.1;g.position.set(X,0,Z);town.scene.add(g);n.end.push(()=>town.scene.remove(g));
await say('Pip','Quick, say left, right or stop to move the buckets!','excited');frameOn(X,-1.9,{w:5.4,h:4.8,y:1.5});let at=0;const go=(o,k,to,ms,f)=>new Promise(r=>{const a=o.position[k],t0=performance.now();const t=()=>{const u=Math.min(1,(performance.now()-t0)/ms);o.position[k]=a+(to-a)*(f?u*u:u);if(u>=1||n.dead){ST.ticks.delete(t);r()}};ST.ticks.add(t)});
const plan=S.lv?[-1,1,0,1,-1]:[-1,1,0];for(let i=0;i<plan.length;i++){const x=plan[i]===0?at:Math.max(-1,Math.min(1,at+plan[i]||plan[i])),need=x<at?'Left':x>at?'Right':'Stop';d.position.set(x*1.25,2.9,0);d.visible=true;for(;;){const c=await pickOne('Where should the bucket go?',[{pic:'left',short:'Left'},{pic:'stop',short:'Stop'},{pic:'right',short:'Right'}],{id:'dirs'});await sayIt(c.short+'!',{id:'dirs',silent:i>0});if(c.short===need)break;await popUp('Oops, not that way. Look at the drip.')}
if(i===0)await coach(teachOf('Short words need a strong, sharp sound. STOP!','Point the way','Pointing makes your words even faster to follow.','point'));await go(b,'x',x*1.25,420);at=x;await go(d,'y',.45,420,true);d.visible=false;SND.tone(900,.12,'sine',0,.2,500);SND.good();ST.act('Finn','cheer');await wait(500);live(n)}town.scene.remove(g)}
A.s4=async n=>{await spot('mart',0,7.9,{Milo:[1.2,-.2,-.5],Berry:0,Clem:0},{b:[-.9,.1,.4]});
await play(`Pip calm| Here’s a tip from the Stage Coach. Look at her, smile first, and then speak.
Pip happy| Let’s warm up your body first. Copy [Name] like a mirror. Slowly!`);
for(const m of ['openHands','standTall','smile']){ST.act('Buddy',m);await wait(2500);live(n)}const cp=el(`<div class="ask copy"><p class="ex">Now you move, and ${esc(S.name)} copies you!</p><div class="btns"><button class="go">${PIC.thumb}I did it</button></div></div>`);cover(cp);utter('Pip',`Now you move, and ${S.name} copies you.`);await new Promise(r=>on(cp.querySelector('button'),'click',r));cp.remove();cover(null);ST.act('Buddy','standTall');
await say('Pip','See how tall you’re standing now? Stay just like that when you talk to Lola.','proud');
await spot('mart',7.2,7.3,{Lola:[1.7,-.9,-.9,.25],Milo:[-2.6,.5,.7],Max:0},{b:[-1.0,.3,1.1],w:5.2,h:4.4,y:1.3});
await play(`Lola sassy| Mm-hm.
? hello_lola | How do you want to say hello?
+ hello | Hi! | Hi! | Hi! | Hi there! | Even one word can be loud and clear. | Wave, and look at her eyes, not at the floor | That way she knows you’re talking to her. | wave
+ sun | Good morning | Morning, Lola. | Good morning, Lola. | Good morning, Lola. How are you today? | Say her name. People love hearing their own name. | Stand tall, with your shoulders back | Standing tall makes you look sure of yourself. | standTall,wrongShoes
> Lola surprised| Good morning. Polite, aren’t you? That’s rare around here.
+ @Clara | Ms. Clara says hi | Hi! Ms. Clara says hi. | Hi Lola! Ms. Clara from the school says hi. | Hi Lola! Ms. Clara from the school says hi. | Take a little pause after ‘Hi Lola’, then say the rest. | Smile first | A pause makes the second part easier to hear. | smile
> Lola happy| Clara, the teacher? She’s the only one who ever brings the trolleys back. Tell her I said hi.`);
if(n.pick===0){await play(`Lola sassy| Hm.
Pip curious| Let’s try that once more, a little louder this time. Look right at her.
= hello_lola | Hi! | Hi! | Hi there!
Lola surprised| Oh! Hello. I didn’t see you down there.`)}
const f=F().sh[0][0];await say('Lola','So, what can I get for you today?','sassy');const r=await turn({en:say3(`${cap(f)}, please.`,`I need some ${f}, please.`,`We’re making ${S.food} tonight. Where can I find the ${f}, please?`),id:'can_i'});live(n);await praise(r);
await coach(teachOf('Say ‘please’ at the end, nice and clear.','Keep looking at her while you ask','Looking at someone makes asking feel normal, not scary.','listenPose'));
await say('Lola',`The ${f} ${is(f)} in aisle ${aisle(F().sh[0][1])}. All the signs have pictures. And please don’t touch the pyramid of cans.`,'sassy');
await spot('mart',3.7,7.7,{Milo:[-1.7,.6,.7],Max:[1.2,-.2,-.8]},{b:[-.8,.8,.7],w:5});await say('Milo','Why would anybody ever touch the...','nervous');ST.act('Max','tiptoe');await wait(1300);await card('Lola','@Lola','What can I get for you today?')};
A.r1={rest:['That’s enough for tonight. You talked to three different people today. That’s brave.','Before you go, tell me one thing. Who was your favourite person you met today, and why?','My favourite person was…'],check:['Did my voice reach the person I was talking to?','Did I look at the person I was talking to?','Did I say a whole sentence at least once?'],mission:'Tell someone at home what your favourite food is, in English.',end:'Sleep well. Tomorrow we’re going back into the mart.'};
/* where things live in the shop */
const AISLE={milk:['one',-8.55],juice:['one',-8.55],cheese:['one',-8.55],yogurt:['one',-8.55],eggs:['one',-8.55],flour:['two',-4.2],noodles:['two',-4.2],honey:['two',-4.2],nuts:['two',-4.2],potato:['two',-4.2],onion:['two',-4.2],chocolate:['two',-4.2],olives:['three',0],pickles:['three',0],soy:['three',0],herbs:['five',8.4]},aisle=k=>(AISLE[k]||['two'])[0];
A.s5=async n=>{const f=F().sh[0];await spot('mart',0,7.9,{Berry:0,Clem:0,Milo:[1.2,-.2,-.5]},{b:[-.9,.1,.4]});
await play(`Pip curious| We have four things on our list. Let’s go and find them.
Pip calm| Sometimes you can’t find a thing in a shop. You can always ask someone who works here.`);
await spot('mart',-4.2,1.6,{Gus:[.7,-.5,-.35]},{b:[-.65,.2,.7],w:3.6,h:4.4,y:1.3});const N1=cap(f[0]),A1=aisle(f[1]);
await play(`? where_is | Who do you want to ask?
+ @Gus | Ask Gus | Excuse me. ${N1}? | Excuse me, where ${is(f[0])} the ${f[0]}? | Excuse me, could you please tell me where the ${f[0]} ${is(f[0])}? | Say ‘excuse me’ first, then wait until he looks at you. | Stand where he can see you, not behind him | People answer better when they’re ready to listen. | standTall
> Gus calm| The ${f[0]} ${is(f[0])} in aisle ${A1}... And please be careful near the cans.
+ @Lola | Ask Lola again | Lola? ${N1}? | Sorry Lola, where ${is(f[0])} the ${f[0]} again? | Sorry to ask again, Lola, but which aisle ${is(f[0])==='are'?'were':'was'} the ${f[0]} in? | Starting with ‘sorry’ makes it easy to ask again. | A small smile | It shows you know she’s busy. | smile
+ eyes2 | Look on my own | I’ll look. | I’ll find it myself. | It’s okay, I’ll follow the picture signs and find it myself. | Say it like you’re sure you can do it. | Hands on your hips, then look around | When you stand like a hero, you start to feel like one. | hips
> Pip happy| Okay, explorer. Follow the pictures on the signs.`);
if(n.pick===1){await say('Lola',`Aisle ${A1}. Like I said. About five seconds ago.`,'sassy')}
/* Aisle Hunt: real shelves, real things */let k=0;const list=[...F().sh,...(S.treat?[[S.treat,S.treat]]:[])];for(const [w,p] of list){const ax=(AISLE[p]||['',0])[1];const q=town.goods.filter(g=>!g.gone&&g.k===p&&g.z<4.6&&g.z>-4).sort((a,b)=>Math.abs(a.x-ax)-Math.abs(b.x-ax)||Math.abs(a.y-1)-Math.abs(b.y-1))[0];const top=topPic(strip(list.map(x=>x[1]),k++)+bigPic(p,w));
if(q){const gx=q.x+(q.out||0)*1.0;await ST.goTo(gx,q.z,.8);town.st.face=Math.atan2(q.x-town.me.group.position.x,q.z-town.me.group.position.z);frameOn(town.me.group.position.x,town.me.group.position.z,{w:3.4,h:3.8,y:1.3,dir:[-(q.out||0)*.0,.35,1]});await town.take(q);live(n)}
if(k===1)await say('Pip',`What${w.endsWith('s')?' are those':'’s that one'} called?`,'curious');await sayIt(say3(cap(w)+'.',w.endsWith('s')?`These are the ${w}.`:`This is the ${w}.`,`I found the ${w}. ${w.endsWith('s')?'They were':'It was'} on the shelf.`),{id:'found'});jar(w);top.remove();if(town.me.held){await town.intoBasket();await wait(700)}live(n)}
/* the crash */await spot('mart',3.9,7.6,{Max:[1.2,-.2,-.6],Milo:[-1.9,.6,.7]},{b:[-1.0,.8,.7],w:5.2});town.here.topple();SND.tone(160,.5,'sawtooth',0,.25,60);SND.tone(700,.2,'square',.1,.1,200);await wait(1500);
await play(`Max smug| Don’t worry, everyone. I meant to do that.
? max_ok | What do you want to say?
+ hands | Are you okay? | Okay? | Are you okay? | Whoa, that was loud. Are you okay? | Use a soft voice, because you’re checking on him. | Lean in a little | Leaning in shows you care. | leanIn
> Max shy| ...Yes. Obviously I’m okay.
> Max smug| I’m great, actually.
+ handup | Let me help | I’ll help. | Let me help you. | Here, let me help you pick them all up. | Say it while you’re already moving to help. | Crouch down and start picking up cans | Doing it while you say it shows you really mean it. | crouch
> Max surprised| Oh. Um. Thanks, I guess. Please don’t tell Lola about this.
+ happy | Laugh | Ha! Nice one. | Ha! Nice one. | That was the funniest thing I’ve seen all day. | Laugh with him, not at him. Smile, but don’t point. | A friendly face, no pointing | Pointing while you laugh feels mean. Smiling feels friendly. | smile
> Max proud| Right? I’m basically famous now.
Lola sassy| WHO touched my pyramid of cans?
Pip excited| Let’s say Lola’s line three ways. First, say it like a tiny mouse. Then say it like a person. Then say it like a giant.`);
for(const [p,w,a] of [['mouse','like a mouse','tuck'],['person','like a person','shrug'],['giant','like a giant','giant']]){const t=topPic(bigPic(p,w));ST.act('Buddy',a);await sayIt('Who touched my pyramid of cans?',{id:'any',silent:p!=='mouse'});t.remove()}
town.me.stop();await say('Pip','The giant voice comes from your tummy, not your throat. That’s how you get loud without hurting your voice.','happy');await say('Pip','A big, low voice reaches the back of the room.','calm');await card('Max','@Max','I meant to do that.')};
A.s6=async n=>{await spot('mart',0,-.9,{Ruby:[.75,-.3,-.4]},{b:[-.7,.3,.6],w:3.8,h:4.3});
await play(`Ruby cheery| Oh no, I’m so sorry! I’m in such a rush today.
Pip calm| ‘In a rush’ means you’re hurrying and you don’t have much time.
Ruby cheery| I need milk, and I’ve lost my keys. And I can’t find my glasses either. Can you help me, please?
Ruby cheery| And the van with the vegetables is waiting outside. Very, very waiting.
? ruby_help | What do you want to help with?
+ milk | Milk | Milk? Aisle one. | The milk is in aisle one. | Go straight, then turn left. The milk is on the bottom shelf. | Speak slowly and clearly. She’s rushing, so you don’t need to. | Point the way with a straight arm | A clear point is faster than a long explanation. | point
> Ruby happy| Aisle one! Thank you, you’re a lifesaver.
+ key | Keys | Keys? In your bag! | Your keys are in your bag. | I think your keys are in the little pocket on the side of your bag. | Say ‘in your bag’ clearly, because that’s the answer. | Point at the bag | Pointing at the thing saves a hundred words. | point
> Ruby surprised| In my bag! Who put them in there? Oh, wait. It was me.
+ glasses | Glasses | Glasses! On your head! | Your glasses are on your head. | Um, I think your glasses are on top of your head. | Use a kind voice. Smile with her, don’t laugh at her. | Gently tap your own head | Showing it on yourself is kind and funny at the same time. | nod
> Ruby surprised| I KNEW that. I totally knew that was there.`);
/* Point the Way */await pointTheWay(n);
await play(`Ruby cheery| All done! You give the best directions. You’re better than the map on my phone.
Ruby happy| Here, take this. I’m a painter, and I always have spare paint. Maybe you can use it for something.`);await card('Ruby','@Ruby','I’m in such a rush!');S.own=(S.own||[]);save()};
async function pointTheWay(n){await spot('mart',0,6.9,{Ruby:[0,.2,3.1],Berry:0,Clem:0,Perry:0},{b:[-1.7,1.1,1.2],w:6.4,h:5.2,y:1.3,dir:[0,.45,1]});const steps=[['Turn left.','left',-3.2,7.6,'eggs'],['Go straight.','straightgo',-4.2,5.6,'flour'],['Turn right.','right',-.2,7.4,'milk'],['Stop.','stop',-.2,7.4,'']];let i=0;for(const [w,p,x,z,it] of steps){const t=topPic(it?bigPic(it,'Ruby needs this'):bigPic('stop','She has everything'));for(;;){const c=await pickOne('Which way?',shuffled([['Go straight.','straightgo'],['Turn left.','left'],['Turn right.','right'],['Stop.','stop']]).map(q=>({pic:q[1],short:q[0].replace('.','')})),{id:'dirs'});await sayIt(c.short+'.',{id:'dirs',silent:i>1});if(c.short+'.'===w)break;const a=ST.cast.Ruby.group.position.clone();await stroll('Ruby',a.x+(c.pic==='left'?-1.2:c.pic==='right'?1.2:0),a.z+(c.pic==='straightgo'?-.8:0),3);ST.act('Ruby','oops');await say('Ruby','Oops!','surprised');await stroll('Ruby',a.x,a.z,3)}
if(!i)await coach(teachOf('Give one direction at a time. Then wait for her to do it.','Point every time','Small steps are easy to follow.','point'));t.remove();ST.act('Buddy','point');if(p!=='stop'){await stroll('Ruby',x,z,3);const c=ST.cast.Ruby;c.ry=0;c.play('cheer');SND.good();await wait(700)}live(n);i++}
await sayIt(say3('Next to the eggs.','It’s next to the eggs.','The milk is next to the eggs.'),{id:'dirs'})}
A.s7=async n=>{await spot('mart',-6.7,8.0,{Ivy:[-1.2,-.1,.45]},{b:[.95,.2,-.6],w:4.6,h:4.2});
await play(`Ivy calm| Hi there. Would you like a free sample? And I have a little game, if you want to play.
Ivy calm| It’s called Fuel Check. Some food is every day food, and some food is sometimes food.
Ivy happy| There’s no bad food, though. It’s just every day food and sometimes food.`);
const FACT=['Did you know bananas are actually berries, but strawberries aren’t?','Carrots used to be purple, a long time ago.','Honey never goes bad. People have found honey in pyramids that’s thousands of years old.'],IT=[['apples','apple',0,'they help my body grow strong'],['cake','cake',1,'it has a lot of sugar'],['carrots','carrot',0,'they’re good for my eyes'],['chocolate','chocolate',1,'it’s very sweet'],['milk','milk',0,'it makes my bones strong'],['ice cream','icecream',1,'it’s a treat']];let g=0;
await sortGame(IT.map(x=>({w:x[0],pic:x[1],bin:x[2],b:x[3]})),[['Every day','sun'],['Sometimes','star']],{q:'Every day, or sometimes?',id:'because',no:()=>'Hmm. Think about how much of it we eat.',say:x=>say3(x.bin?'Sometimes.':'Every day.',`${cap(x.w)} ${/s$/.test(x.w)?'are':'is'} ${x.bin?'a sometimes':'an every day'} food.`,`${cap(x.w)} ${/s$/.test(x.w)?'are':'is'} ${x.bin?'a sometimes':'an every day'} food, because ${x.b}.`),after:async(x,k)=>{if(k===1)await coach(teachOf('Use the word ‘because’ to give your reason.','Nod when you say ‘because’','Giving a reason makes people believe you.','nod'));if(k%2===0)await say('Ivy',FACT[g++],'calm')}});
if(S.treat){await play(`Ivy curious| Ooh, you have a treat in there. What are you going to do with it?
? keep_treat | What are you going to do with it?
+ bag | Keep it | Keep it. | I’ll keep it for later. | I’m going to save it for after dinner. | Say ‘later’ like it’s your plan. | Pat the bag | It shows you’ve made up your mind. | nod
> Ivy happy| A sometimes food, at a sometimes time. That’s perfect.
+ apple | Swap it | Swap for apple? | Can I swap it for an apple? | Could I swap this for some fruit instead, please? | ‘Could I’ is an extra polite way to ask. | Hold it out to her | Handing it over matches what you’re saying. | openHands
> Ivy surprised| Wow, that’s a really good choice. Here, pick any fruit you like.
+ @Milo | Share it | For Milo too. | I’ll share it with Milo. | Milo can have half, because he’s been starving all day. | Say his name clearly. | Look at Milo when you say it | Looking at someone makes it feel real to them. | listenPose`);if(n.pick===2)await say('Milo','You’re officially the best friend I’ve ever had.','excited')}
await say('Ivy','You’re good at this. Take this little apple tree with you. It grows really fast if you plant it somewhere sunny.','happy');await card('Ivy','@Ivy','Would you like a free sample?')};
A.s8=async n=>{await spot('mart',-4.9,-7.5,{Otto:[-.6,-1.6,.25,.22]},{b:[1.5,1.1,-.9],w:4.4,h:4.8,y:1.6,dir:[.06,.55,1]});
await play(`Otto sad| Good morning, my friends. I’m sorry, but this is my very last loaf.
Otto sad| No wheat came this week. No wheat means no flour, and no flour means no bread. I think I only have three thick loaves left. There are no more in the whole town.
? otto | What do you want to say?
+ ask | What happened? | What happened? | What happened to the wheat? | Why didn’t the wheat come this week? | Ask your question, then stop and really listen. | Nod while he talks | Nodding shows you’re listening to every word. | nod
> Otto sad| The trucks from the mill just stopped coming. And nobody will tell me why.
+ bread | Buy the last loaf | Last one, please? | Can I buy the last loaf, please? | If nobody else needs it, could I please buy the last loaf? | Asking nicely matters even more when there’s only one left. | Point gently at the loaf and smile | Gentle asking is hard to say no to. | point
> Otto happy| For someone with manners like yours? Yes. That’s ten coins, please.
+ handup | Maybe we can help | We can help? | Maybe we can help you find more. | What if we help you find out what happened to the wheat? | Good ideas often start with ‘maybe’ or ‘what if’. | Open your hands, palms up | Open hands say ‘here’s an idea’, not ‘do what I say’. | openHands
> Otto proud| Help me? A kid with a plan! I like you already.`);
/* Fair Share */const t=topPic(`<div class="big"><div style="display:grid;grid-template-columns:repeat(6,34px);gap:4px;justify-content:center">${Array(12).fill(`<i style="width:34px;height:34px;display:grid">${PIC.bun.replace('<img','<img style="width:34px;height:34px"')}</i>`).join('')}</div><b>12 rolls, 6 people</b></div>`);await say('Otto','Look, twelve rolls in the back! And six customers. How many does each person get?','curious');for(;;){const c=await pickOne('How many each?',[1,2,3].map(v=>({pic:'one'+v,short:['','one','two','three'][v],v})),{id:'numbers'});if(c.v===2)break;await popUp(c.v===1?'There are some rolls left over. Try again.':'Oh no, not enough rolls. Try again.')}
await sayIt(say3('Two each.','Everyone gets two rolls.','There are twelve rolls and six people, so everyone gets two.'),{id:'numbers'});t.remove();await coach(teachOf('Say the numbers loud and clear. People are counting on you.','Hold up two fingers','Fingers help people see the number.','holdUp'));
await play(`Otto proud| Fair and square! No fights in my bakery today.
Otto calm| Thank you. Don’t worry about me, it’s no big deal. I’ll figure it out.
Pip calm| ‘No big deal’ means ‘it’s not a big problem’. But Otto looks quite worried, doesn’t he?
Otto happy| Here, take this little wooden bread stand. I don’t have enough bread to fill it right now anyway. Put it somewhere nice.`);S.flags=(S.flags||[]).concat('wheat');await card('Otto','@Otto','Good morning, my friends.')};
A.r2={rest:['You asked for help, you helped other people and you gave directions. That was a busy night.','What was the hardest part tonight? You can tell me anything.','The hardest part was…'],check:['Did I say ‘excuse me’ or ‘please’ when I asked for something?','Did I point or use my hands to help people understand?','Did I give a reason using the word ‘because’?'],mission:'Ask someone at home ‘Where is the...?’ in English, and go and find it.',end:'Tomorrow we go to the till. And we have to talk to Lola about her prices.'};
A.s9=async n=>{await spot('mart',8.4,-3.0,{Finn:[.55,-.35,-.4]},{b:[-.6,.4,.6],w:3.5,h:3.6,y:1});
await play(`Finn sad| ...
Pip calm| Here’s a Stage Coach tip. When someone is small and scared, get down low and speak softly.
? finn1 | What do you want to say?
+ name | What’s your name? | Hi. Your name? | Hi. What’s your name? | Hi, I’m [Name]. What’s your name? | Speak softly and slowly, like you’re talking to a little puppy. | Crouch down to his height | Small kids feel safer when you’re not towering over them. | crouch
> Finn shy| ...My name is Finn.
+ ask | Are you lost? | Lost? | Are you lost? | Hey, are you okay? Are you lost? | A gentle question needs a gentle face. | Crouch down and give a small smile | A soft face tells him he’s safe with you. | crouch
> Finn sad| I was looking at the big fish tank. Then I turned around, and my mum was gone.
+ star | Give a sticker | Sticker for you. | Here, this is for you. | Do you want a sticker? It’s a gold star. | Say it while you hold it out to him. | Crouch down and hold it out slowly | Slow moves don’t scare people. | openHands
> Finn amazed| A gold star! ...I’m Finn. I lost my mum.
? finn2 | What do you want to ask next?
+ ask | Who are you looking for? | Who? | Who are you looking for? | Who were you shopping with today? | Ask one question, then wait. Don’t rush him. | Stay crouched down and keep looking at him kindly | Waiting shows you’re patient. | crouch
> Finn sad| My mum. I came with my mum.
+ curly | What does she look like? | Mum looks like? | What does your mum look like? | Can you tell me what your mum looks like? | ‘What does she look like’ means ‘how does she look’. | Point to your own hair, then your clothes | It shows him what kind of answer you need. | nod
+ friends | Let’s find her | Find her together. | Let’s find her together. | Don’t worry, we’re going to find her together. | Keep your voice steady. You’re the calm one now. | Hold out your hand | When you’re calm, everyone around you gets calmer too. | openHands
> Finn happy| Okay. Together.
Finn curious| She has curly hair and a big yellow bag. And she says ‘FINN!’ really, really loud.`);
await spot('mart',-6.5,8.0,{Ivy:[-1.4,-.1,.45],Finn:[1.6,.3,-.7]},{b:[.5,.2,-.7],w:5});
await play(`Ivy curious| Oh no. Is someone lost?
Ivy calm| You can tell the whole mart at once. Use the microphone, so everybody hears you.
Pip calm| Before a big announcement, let’s breathe. Watch the balloon. In for four... and out for four.
@ balloon 2`);
const parts=[['Her hair',[['curly','curly'],['straight','straight'],['short','shorthair']]],['Her bag',[['yellow','bagy'],['red','bagr'],['no bag','nobag']]],['Her top',[['striped','striped'],['plain','plain'],['spotty','spotty']]]],got=[];const mum=el('<div class="show"></div>');for(const [q,o] of parts){for(;;){const c=await pickOne(q+'?',o.map(x=>({pic:x[1],short:x[0]})));if(c.short==='yellow'||c.short==='curly'||q==='Her top'){got.push(c.pic);break}await say('Finn',q==='Her hair'?'No, her hair is curly.':'No, her bag is big and yellow.','curious')}mum.innerHTML=`<div class="big"><div class="strip" style="margin:0">${got.map(p=>`<i class="in">${PIC[p]}</i>`).join('')}</div></div>`}
const m2=topPic(bigPic('mic2'));let r=await turn({en:say3('Finn’s mum, please come. Curly hair, yellow bag.','Attention, please. We found Finn. His mum has curly hair and a yellow bag.','Attention, please. We found a little boy called Finn by the frozen peas. His mum has curly hair and a yellow bag. Please come to the help desk.'),id:'announce',need:1.4});live(n);m2.remove();mum.remove();await praise(r);
await coach(teachOf('Use your microphone voice: slow, with a pause after each sentence.','Stand tall, with your mouth close to the microphone','Pauses help everyone in a big room hear every word.','standTall'));
await say('Clara','FINN!','excited');await town.bring('Clara',-1.6,8.4,-1.5);await stroll('Clara',-4.3,8.4,4);ST.cast.Clara.ry=-.8;ST.act('Finn','cheer');frameOn(-5.6,8.1,{w:5.4});
await play(`Finn excited| Mum! I saw a fish that was as big as a car!
Clara happy| Thank you so, so much. I only looked away for one second. Wait, I know you! You caught the drips at my school the other day!
* Clara comfort
Buddy surprised| Oh. Okay. Hello. Nice to meet you.
Clara happy| Please take this lamp. We just bought it, but you deserve it. It’ll make your garden glow at night.`);await card('Finn','@Finn','Okay. Together.')};
A.s10=async n=>{S.vars=S.vars||{};const f=F().fresh[0];await spot('mart',4.2,-5.5,{Lola:[.8,-.3,-.5,0]},{b:[-.75,.1,.6],w:3.7,h:4.2,y:1.25,dir:[0,.16,1]});
await say('Lola',`${cap(f)}. Thirty coins a bag. That’s my final price.`,'sassy');await say('Pip','‘Final price’ means she says she won’t change it. But sometimes people do.','calm');await say('Pip','First, let’s open your wallet and check how much we’ve got.','curious');const b=budget(55);await say('Pip',`So far we’ve spent fifty-five. The list said about eighty in total. So let’s try to pay about twenty for ${/^a /.test(f)?f.replace(/^a /,'the '):'the '+f}.`,'calm');b.remove();
await play(`Pip calm| Take a slow breath first. Then stand tall, smile and use a calm voice. Say a number, and give a reason.
@ balloon 1
? haggle | What do you want to say?
+ note20 | Can you do twenty? | Twenty, please? | Can you do twenty? | Thirty is quite a lot. Could you do twenty? | Say your number clearly, then stop talking and wait. | Stand tall and keep looking at her | Staying quiet after a number shows you mean it. | standTall
+ basket | I’m buying a lot | Buying lots. Twenty? | I’m buying a lot today. Can you do twenty? | I’m doing all my shopping here today. Could you do twenty for the bag? | A good reason makes your number easier to say yes to. | Point at your full basket | Showing it backs up your words. | point
> Lola proud| A reason! I like reasons. Okay, twenty it is.
+ coins | Pay thirty | Okay. Thirty. | Okay, thirty is fine. | That’s okay, I’ll pay thirty. | Paying the full price is fine too. Just say it clearly. | Nod | A clear yes is still a strong answer. | nod
> Lola sassy| Thirty? Wow. Nobody ever pays thirty.
> Lola sassy| Here’s a free banana. Don’t tell anyone.`);let p=[25,20,30][n.pick];
if(n.pick===0){await say('Lola','Twenty? Ha! I’ll do twenty-five.','sassy');const c=await pickOne('What do you want to say?',[{pic:'thumb',short:'Okay, twenty-five.',v:25},{pic:'think',short:'What about twenty-two?',v:22}]);await sayIt(c.short,{id:'haggle'});p=c.v;if(p===22){await say('Lola','...Fine. Twenty-two. You’re a little shark, aren’t you?','surprised>proud')}}S.vars.p=p;save();
/* Deal or No Deal, only if they want it */const m=await pickOne('Do you want to play Deal or No Deal with Lola?',[{pic:'happy',short:'Yes, please',y:1},{pic:'shakehead',short:'Not right now'}]);if(m.y)await dealGame(n)};
async function dealGame(n){for(const [w,p,hi,lo] of [['a big mango','mango',20,15],['a bag of carrots','carrot',18,12],['a box of berries','berries',25,20]]){const t=topPic(bigPic(p,`${hi} play coins`));await say('Lola',`${cap(w)}. ${cap(NUMW[hi]||String(hi))} coins. So, is it a deal or no deal?`,'sassy');const c=await pickOne('Deal or no deal?',[{pic:'thumb',short:'Deal.',d:1},{pic:'shakehead',short:'No deal.'}]);if(c.d){await sayIt('Deal!');await say('Lola','Deal. Easy.','happy')}else{await sayIt(say3(`No deal. ${cap(NUMW[lo])}?`,`No deal. Can you do ${NUMW[lo]}?`,`No deal. Could you do ${NUMW[lo]}, because I’m buying a lot today?`),{id:'haggle'});await say('Lola',`${cap(NUMW[lo])}? ...Okay. Deal.`,'proud')}t.remove();live(n)}spark(5)}
A.s11=async n=>{await spot('mart',6.0,7.5,{Lola:[2.9,-1.1,-1.1,.25],Milo:[-2.2,.0,.6],Max:[-2.9,1.0,1.4]},{b:[-1.0,.35,1.1],w:6,h:4.6,y:1.25});await stroll('Max',6.0,8.15,3);ST.cast.Max.ry=.5;
const tot=PAID();await play(`Max smug| Sorry, I’m in a big hurry. I’m a very important person.
Pip calm| Stay calm. Stand tall. You don’t need to shout to be heard.
? max_line | What do you want to say?
+ stop | I was here first | Excuse me. Me first. | Excuse me, I was here first. | Excuse me, I think I was here first. The line starts back there. | Calm and clear is stronger than loud and angry. | Stand tall, look at him, keep your hands relaxed | Being calm makes you look strong. | standTall,wrongShout
> Max shy| Oh. Right. Yes. I knew that, obviously.
+ @Lola | Tell Lola | Lola? He cut in. | Lola, he cut in front of us. | Sorry Lola, he just cut in front of us in the line. | Asking a grown-up for help is smart, not weak. | Look at Lola and gently point at the line | It shows what happened without starting a fight. | point
> Lola sassy| Max. Back of the line. Right now.
> Max sad| Ugh. Fine.
+ hello | After you | You go first. | After you. | It’s okay, after you. You’ve only got one thing. | ‘After you’ means ‘you can go first’. It’s kind and calm. | Hold an open hand towards the till | An open hand says ‘go ahead’ before you even speak. | openHands`);
if(n.pick===2){ST.act('Max','oops');await wait(900);await say('Max','...I meant to do that too.','surprised')}stroll('Max',2.9,8.4,3);if(town.here.pay)town.here.pay(town.basket.list.length?town.basket.list.slice():F().sh.map(x=>x[1]));await wait(1500);
await say('Lola',`That comes to ${NUMW[tot]} coins.`,'sassy');await say('Pip','Open your wallet. Which notes are you going to give her?','calm');const give=tot===85?90:80;await payWith(tot,give);await sayIt(say3(`Here. ${cap(NUMW[give])}.`,`Here’s ${NUMW[give]}.`,give===80?'Here’s fifty, twenty and ten. That makes eighty.':'Here’s fifty, twenty and twenty. That makes ninety.'),{id:'money'});
await coach(teachOf(`Say the amount out loud as you hand it over, right to the end of the word: ${give===80?'eighTY':'nineTY'}.`,'Hand it over with both hands and look at her','Saying it out loud stops mistakes.','openHands'));const ch=give-tot,wr=ch===5?2:ch===3?1:0;
if(ch&&S.lv>0){await say('Lola',`And here’s your change. ${wr===1?'One coin':'Two coins'}.`,'sassy');await say('Pip',`Hmm. ${cap(NUMW[give])} take away ${NUMW[tot]}. Is ${wr===1?'one coin':'two coins'} right?`,'curious');await sayIt(say3(`${cap(NUMW[ch])}, please.`,`Sorry, I think it’s ${NUMW[ch]}.`,`Sorry, I gave you ${NUMW[give]}, so I think my change should be ${NUMW[ch]}, not ${wr===1?'one':'two'}.`),{id:'change'});await coach(teachOf('‘Sorry, I think’ is very polite. Use it to tell someone they made a mistake.','Keep a calm face and show her the coins','Polite and calm gets it fixed quickly.','smile'));await say('Lola',`Sharp! Okay, okay. Here’s ${NUMW[ch]}.`,'proud')}else if(ch)await say('Lola',`And here’s your change. ${cap(NUMW[ch])} coins.`,'sassy');
if(ch){await play(`? leftover | What do you want to do with the coins?
+ jarw | Save it | Save it. | I’ll save it. | I’m going to save it in my jar at home. | Saving is a plan. Say it like one. | Put the coins in the wallet and close it | Closing the wallet shows you’re done spending. | nod
> Pip proud| ${cap(NUMW[ch])} coins saved. Your savings jar is growing.
+ juice | Juice for Milo | One juice, please. | Can I have one juice, please? | Can I get a juice for my friend, please? | Ask for exactly what you want. | Point to the juice | Clear asking gets clear answers. | point
> Milo excited| For me? This is the best day ever.
+ school | The school jar | For the school. | This is for the school roof. | I want to give this to help fix the school roof. | Say why you’re giving it. | Drop it in, then look at Lola | When you say why, other people want to help too. | openHands
> Lola happy| Huh. Clara would like that.`);if(n.pick===0)coins(ch)}
await sayIt('Can I have a bag, please?',{id:'can_i'});await sayIt('Thank you. Have a nice day.');await say('Lola','...You too, kid. You too.','sassy>happy');
/* hot seat as Max */await spot('mart',0,8.0,{Max:[1.4,-.1,-.6],Berry:0,Clem:0,Ruby:0},{b:[-.6,.2,.3]});ST.act('Buddy','sit');await hotSeat(n,'Sit in the hot seat. Now you’re Max. I’m going to ask you questions, and you answer like Max would.',[['Max, why did you cut in the line?',say3('I was in a hurry.','I was in a hurry, so I cut in.','I thought I was too important to wait, but I was wrong.')],['How did you feel when your beans rolled away?',say3('Silly.','I felt a bit silly.','I felt silly, but I pretended I was fine.')],['What would you do differently next time?',say3('I will wait.','I will wait for my turn.','Next time, I will wait at the back of the line like everyone else.')]],teachOf('Now you talk as a character. Change your voice and your face to match them.','Sit like Max, with your chin up','Thinking like someone else helps you understand them. It’s also easier to be brave as someone else.','hips'))};
async function hotSeat(n,intro,qs,t){await say('Pip',intro,'curious');let i=0;for(const [q,a] of qs){await say('Pip',q,'curious');await sayIt(a,{id:'hotseat'});if(!i++)await coach(t)}town.me.stop();spark(5)}
A.r3={rest:['You helped a lost kid. You got a better price from Lola, and you checked your change. That’s a big night.','Tell me, how did it feel when you spoke into the microphone?','It felt…'],check:['Did I stay calm when something went wrong?','Did I say my numbers clearly?','Did I take a pause instead of saying ‘umm’?'],mission:'Pay for something small with a grown-up. Say the amount and ‘thank you’ in English.',end:'Tomorrow, we finally get to cook.'};
A.s12=async n=>{await spot('mart',0,7.9,{Milo:[1.25,-.1,-.5],Berry:0,Clem:0,Max:0,Ruby:0},{b:[-1,.1,.4]});await say('Milo','Please be careful. The last time I packed eggs, it got very, very messy.','nervous');
/* Bag Stack */const f=F().sh,P=[['milk','milk',0],['the '+f[0][0],f[0][1],1],['bread','bread',2],['eggs','eggs',3]];round:for(;;){const t=topPic(strip(P.map(p=>p[1]),0)+bigPic('bag'));let k=0;for(const p of P){for(;;){const c=await pickOne(`Where ${is(p[0])==='are'?'do':'does'} ${p[0].startsWith('the ')?p[0]:'the '+p[0]} go?`,[{pic:'bottomp',short:'at the bottom',v:0},{pic:'middlep',short:'in the middle',v:1},{pic:'topp',short:'on top',v:3}],{id:'places'});if(p[2]===3&&c.v<3){ST.mood('Buddy','hurt');SND.tone(200,.4,'sawtooth',0,.2,90);await popUp('Oh no, the eggs! Let’s start again.');t.remove();continue round}if(p[2]===0&&c.v!==0){await popUp('Milk is heavy. Heavy things go at the bottom.');continue}const nm=the(p[0].replace('the ',''));await sayIt(say3(`${cap(nm)}, ${c.v===0?'bottom':c.v===1?'middle':'top'}.`,`The ${nm} ${is(nm)==='are'?'go':'goes'} ${c.short}.`,p[2]===3?'Heavy things go at the bottom. So put the eggs right on top.':`Put the ${nm} ${c.short}, because ${p[2]===0?'it’s heavy':'it’s not too heavy'}.`),{id:'places'});break}t.innerHTML=strip(P.map(q=>q[1]),++k)+bigPic('bag');if(k===1)await coach(teachOf('Say the place word clearly: on top, under, next to.','Show it with your hands, one hand on top of the other','Your hands make place words easy to see.','openHands'))}t.remove();break}
await say('Milo','Not one single broken egg! You’re a professional packer.','proud');
await spot('square',0,-9.4,{Rosie:[.9,-5.0,-.1,1.07],Dex:[2.7,-6.4,-.2,1.07],Benny:[-1.6,-5.0,.2,1.07],Milo:[1.3,.3,2.6]},{b:[-.3,.4,2.9],w:7.4,h:6.4,y:1.9,dir:[0,.24,1]});
await play(`Rosie happy| Hey, you two! We’re the Echoes. We’re about to start our morning warm-up. Do you want to join in?
? echoes | Do you want to join in?
+ happy | Yes, please! | Yes, please! | Yes, please, I’d love to. | Yes, please! I’ve never done a voice warm-up before. | Say yes like you mean it, with a big smile. | Step towards the stage | Moving closer shows you really want to join. | smile
> Rosie excited| Brilliant! Stand right here, next to Dex.
+ ask | What is it? | Voice warm-up? | What’s a voice warm-up? | What do you mean by a voice warm-up? | It’s always okay to ask what something means. | Tilt your head a little | It shows you’re curious, not confused. | listenPose
> Rosie happy| It’s like stretching before you run, but for your voice. Come and try it.
+ eyes2 | Watch first | Watch first? | Can I just watch first? | Is it okay if I watch first, and join in after? | It’s fine to take your time. Just ask politely. | Smile and give a little wave | It tells them you’re friendly, just a bit shy. | wave
> Rosie calm| Of course. Watch Dex do it first. Then you can join in whenever you’re ready.`);
/* Zip Zap Zop */await say('Dex','Point at someone and say ‘zip’. They point at someone else and say ‘zap’. Then ‘zop’. Then start again!','cheery');await zipZap(n);await say('Rosie','That’s how actors wake up before a show. Quick, loud and looking at each other.','happy');
await warmUp(n,true);await card('The Echoes','@Rosie','Wake up, town, it’s a brand new day!')};
async function zipZap(n){const W=['Zip!','Zap!','Zop!'],P=['Rosie','Dex','Benny'];let i=0;for(let k=0;k<3;k++){for(const p of P.slice(0,2)){ST.act(p,'point');await utter(p,W[i++%3]);await wait(200);live(n)}const w=W[i++%3];const c=await pickOne(w+' Who do you point at?',P.map(p=>({pic:'@'+p,short:p,p})));ST.act('Buddy','point');await sayIt(w,{silent:1});ST.act(c.p,'cheer')}spark(4)}
/* ---------- Path B: the new friend ---------- */
const BB={};
BB.n1=async n=>{await spot('square',-1.8,4.4,{Nell:[-1.1,-.6,.45],Milo:[2.5,.6,-.6]},{b:[1.1,.4,-.6],w:5.8,h:4.8});
await play(`Milo nervous| You go first. You’re better at this than me.
Pip calm| Watch [Name] for a second.`);ST.act('Buddy','wrongShout');await say('Buddy','HI!','excited');await wait(500);ST.act('Buddy','wave');await wait(1200);
await play(`Pip happy| Which one felt nicer? The slow one. Walk up slowly, and stop a little way away. Then smile before you speak.
Nell shy| Oh. Hi.
? nell1 | What do you want to say?
+ name | Say your name | Hi! I’m [Name]. | Hi, my name is [Name]. What’s your name? | Hi, I’m [Name]. I just moved here too. What’s your name? | Say your name a little slower than the other words. Then people can remember it. | Wave with an open hand | An open hand shows you’re friendly. | wave
> Nell shy| I’m Nell. We moved here yesterday. I don’t know anybody yet.
+ bag | Nice backpack | Nice bag! | I like your backpack. Is it new? | I really like your backpack. Are those badges from places you’ve been? | Saying something nice is a lovely way to start talking. | Point gently at the bag, then look back at her face | People like it when you notice things about them. | point
> Nell happy| Thank you! My grandma sewed the badges on. I’m Nell, by the way.
+ friends | Can I sit? | Can I sit? | Can I sit here with you? | Is it okay if I sit next to you for a bit? | Asking first is polite. Then wait for the answer. | Sit down slowly and leave a little space | A little space helps shy people feel safe. | sit
> Nell shy| Okay. I’m Nell. I don’t really know anyone here.
Pip curious| Now ask Nell a question about her. Questions show you’re interested.`);town.me.stop();
/* Question ball */const Q=[['home2',say3('Where from?','Where are you from?','Where did you live before you came here?'),'I’m from a town by the sea.'],['chart',say3('How old?','How old are you?','How old are you, Nell?'),'I’m seven.'],['fish2',say3('Any pets?','Do you have a pet?','Do you have any pets?'),'And I have a goldfish called Captain.']];const left=Q.slice();for(let k=0;k<3;k++){const c=await pickOne('What do you want to ask?',left.map(q=>({pic:q[0],short:['a house','a number','a pet'][Q.indexOf(q)],q})),{id:'questions'});left.splice(left.indexOf(c.q),1);await sayIt(c.q[1],{id:'questions'});if(!k)await coach(teachOf('Where, what, who and how are question words. Put them at the start.','Tilt your head a little','It tells people a question is coming.','listenPose'));await say('Nell',c.q[2],'happy');if(k===0){await say('Nell','What about you? How old are you?','curious');await sayIt(say3(`${cap(NUM[S.age||7])}.`,`I am ${NUM[S.age||7]}.`,`I am ${NUM[S.age||7]} years old.`),{id:'ask_age'})}}
await card('Nell','@Nell','Hi. I’m Nell.')};
BB.n2=async n=>{await spot('square',-1.8,4.4,{Nell:[-1.1,-.6,.45],Milo:[2.5,.6,-.6]},{b:[1.1,.4,-.6],w:5.8,h:4.8});
await play(`Nell nervous| I don’t know where anything is. I’m scared I’ll get lost.
Milo excited| [Name], do you want to be the tour guide? You can show her your favourite places.
Pip excited| Real tour guides talk to big groups. So they speak loud and slow. And they hold their flag up high. Let’s try it.`);const f=topPic(bigPic('flag'));await sayIt('Follow me, everyone!',{id:'tour'});f.remove();await coach(teachOf('A tour guide voice comes from your tummy. It goes all the way to the back.','Hold your flag up high','The people at the back want to hear too.','holdUp'));
const PL=[['park','slide','Bubble Park','park',19.6,-2.6,'big slide','It has the biggest slide in town, and a bubble machine that turns on at lunchtime.'],['mart','basket','The mart','mart',0,7.9,'food','You can buy food here, but be careful of Lola’s can pyramid.'],['school','school','The school','street',23.2,-2.4,'leaky roof','Ms. Clara teaches here, but the old roof leaks when it rains.'],['fountain','fountain','The fountain','square',3.6,3.6,'cold water','You can make a wish here, but you have to keep it a secret.'],['farm','farm','The farm','farm',1.6,3.6,'big windmill','It has a tall windmill, a red barn and some very cheeky goats.']];const L2={park:'This is the park. It has a big slide.',mart:'This is the mart. It sells food.',school:'This is the school. It has an old roof.',fountain:'This is the fountain. It has cold water.',farm:'This is the farm. It has a big windmill.'};let left=PL.slice();
for(let k=0;k<3;k++){const c=await pickOne('Where shall we take Nell?',left.map(p=>({pic:p[1],short:p[2],p})));left=left.filter(p=>p!==c.p);const p=c.p;await spot(p[3],p[4],p[5],Object.assign({Nell:[1.1,.1,-.5],Milo:[2.2,.5,-.7]},p[3]==='mart'?{Berry:0,Clem:0}:{}),{b:[-.9,.2,.4],w:6,h:5.4,y:1.6});ST.act('Buddy','openHands');await sayIt(say3(`${cap(the(p[2]).replace('The ',''))}. ${cap(p[6])}.`,L2[p[0]],`This is ${p[2].replace('The','the')}. ${p[7]}`),{id:'tour'});if(!k)await coach(teachOf('Add a describing word to make it more interesting. Try big, small, tall, old or shiny.','Show big with your arms wide, and small with your fingers close','Your hands help people picture it.','openHands'));ST.act('Nell','cheer');jar(p[6]);await wait(700)}
await say('Nell','This town is so much nicer than I thought.','amazed')};
BB.n3=async n=>{await spot('park',.8,5.6,{Nell:[1.2,.1,-.5]},{b:[-.8,.3,.5],w:5});
await play(`Nell sad| I really want to play, but I don’t know what to say. What if they say no?
Pip calm| Let’s practise first. [Name], you pretend to be Ruby. Nell, you ask.
* Nell tiptoe
Nell shy| Umm... can I... maybe...
Pip curious| What could help Nell? Tell her one tip.
? nell_tip | Which tip do you want to give her?
+ boots | Stand up tall | Stand tall! | Stand up tall, like this. | Stand up tall and put your shoulders back. You’ll feel braver.
> Nell proud| Like this?
+ eyes2 | Look and smile | Look and smile! | Look at Ruby and smile. | Look at Ruby’s face and smile first, then ask.
> Nell happy| Okay. Look, and smile.
+ loud | Say it louder | Louder! | Say it a bit louder. | Say it a bit louder and slower, so she can hear you properly.
> Nell excited| Can I play? Was that louder?
^ When you help a friend, say what to do, then show them. | Show her, and let her copy you | Showing is easier to understand than just telling. | standTall
Pip happy| Now swap. Nell is Ruby, and you ask her.
= play_too | Can I play? | Hi, can I play too? | Hi, that looks really fun. Can I play with you?`);
await spot('park',8.4,-2.2,{Nell:[-.9,.1,.6],Ruby:[1.2,-.1,-.5],Finn:[2.3,-1.0,-.4]},{b:[-2.3,.7,.8],w:5.8});ST.act('Nell','standTall');await wait(900);
await play(`Nell shy| Hi. Can I play too?
* Ruby toss
Ruby cheery| Of course! Catch!
* Nell cheer
Nell excited| I did it! I was so nervous, but I did it.
Pip curious| How do you think Nell feels now?
= feelings | Happy! | She feels happy and brave. | She was nervous before, but now she feels brave and happy.
^ Feelings can change. Nervous first, brave after. Say both. | Make a nervous face, then a brave face | It helps people understand how you feel. | standTall`);['nervous','brave','happy'].forEach(jar)};
BB.n4=async n=>{await spot('square',-1.8,4.4,{Nell:[-1.1,-.6,.45]},{b:[1.1,.4,-.6],w:5});await say('Nell','You helped me so much today. Can I teach you my secret handshake? I only teach it to my best friends.','happy');ST.act('Nell','clap');await wait(1200);ST.act('Nell','dance');await wait(1500);
const t=topPic(strip(['handup','handup','thumb','wiggle'],4));ST.act('Buddy','clap');await sayIt('Clap, clap, thumbs up, wiggle!',{id:'handshake'});t.remove();ST.act('Buddy','dance');ST.act('Nell','dance');await wait(1500);
await play(`Nell happy| Now you’re officially my first friend in Marmalade Town.
? nell_thanks | What do you want to say to Nell?
+ hands | Say thank you | Thank you! | Thank you so much, Nell. I love it. | Thank you so much, Nell. I’m going to do it with you every time I see you.
+ star | Say something nice | So cool! | That’s so cool. You’re really good at making things up. | You’re really good at making things up. Can you teach me another one tomorrow?
+ sun | Make a plan | Play tomorrow? | Do you want to play again tomorrow? | Do you want to meet here tomorrow? I can show you the beach when it opens.
^ Look at the person, smile, then say it. | Look at her and smile | It shows you really mean it. | smile
Nell happy| I’m really glad you came to say hi. I was so lonely this morning.
Pip calm| Remember how quiet Nell was this morning? You helped her feel brave. You can do that for yourself too. Stand tall, take a breath, and speak.`)};
BB.r={rest:['You made a friend today. That’s a big thing.','How do you make a new friend? Tell me your best tip.','My best tip is…'],check:['Did I smile and say my name clearly?','Did I ask Nell questions about her?','Did I help Nell feel brave?'],mission:'Say hi to someone new, in English. Tell them your name, and ask them one question.',end:'You made a friend today. That’s a big thing. Sleep well.'};
/* ---------- Path C: the farm ---------- */
const CC={};
CC.f1=async n=>{await spot('farm',2.0,3.7,{Hattie:[1.15,-.2,-.5]},{b:[-1.0,.2,.5],w:5,h:4.6,y:1.35});
await play(`Hattie nervous| Thank goodness you came! The wind blew the gate open last night. Five of my goats ran off. I can only see the big brown one from here.
Pip calm| Animals get scared by fast moves and loud shouts. Move slowly and talk softly, like this.
* Buddy tiptoe
~ 1500`);
const G=[['Biscuit',-8.4,-6.0,'by the big red barn','near the barn'],['Cloudy',-7.2,-12.2,'behind the haystack','behind the haystack'],['Domino',3.0,-4.6,'on top of the tractor','on top of the tractor'],['Freckles',-21.8,-5.0,'by the chicken house','next to the chicken house']],W=['One','Two','Three','Four'];let k=0;for(const [g,x,z,p] of G){await ST.goTo(x,z,1.4);const q=ST.cast[g],b=town.me.group.position;if(q){q.staged=true;town.st.face=Math.atan2(q.group.position.x-b.x,q.group.position.z-b.z);const mx=(q.group.position.x+b.x)/2,mz=(q.group.position.z+b.z)/2;ST.pair=true;frameOn(mx,mz,{w:Math.max(4.6,Math.abs(q.group.position.x-b.x)+3),h:4.8,y:1.3});ST.act(g,'hop')}
await sayIt(k===0?say3('Goat! One.','I can see one goat by the barn.','I can see one goat by the big red barn.'):say3(`${W[k]} goats!`,`Now there are ${W[k].toLowerCase()} goats.`,`There’s a goat ${p}. That makes ${W[k].toLowerCase()} goats so far.`),{id:'goats'});if(k===1)await coach(teachOf('One goat, two goats. When there’s more than one, add an s at the end.','Hold up two fingers','That little s tells people there’s more than one.','holdUp'));k++;live(n)}
await spot('farm',2.0,3.7,{Hattie:[1.15,-.2,-.5]},{b:[-1.0,.2,.5],w:5,h:4.6,y:1.35});await say('Hattie','Four! You found four. But where’s my little Pudding?','surprised');['goat','barn','tractor','haystack'].forEach(jar);await card('Farmer Hattie','@Hattie','You’ve got good eyes!')};
CC.f2=async n=>{await spot('farm',-1.2,1.2,{Hattie:[-4.4,-7.6,.4],Biscuit:[2.4,-1.0,-.6],Domino:[3.4,-2.4,-.5,0],Cloudy:[1.5,-2.8,-.3],Freckles:[2.9,.1,-.8]},{b:[-1.1,1.0,2.4],w:7.4,h:6.2,y:1.5,dir:[.05,.32,1]});
await say('Hattie','They listen to clear voices. Tell them where to go!','calm');const O=[['Come here!',say3('Come here!','Come here, goat!','Come here, please, and stand next to me.'),'hello',.2],['Go left!',say3('Go left!','Turn left and go into the barn.','Turn left, then walk straight into the barn.'),'left',-1],['Jump!',say3('Jump!','Jump over the log!','Jump over the log, then walk straight into the barn.'),'flip',0],['Stop!',say3('Stop!','Stop right there, goat!','Stop at the gate, then walk slowly into the barn.'),'stop',0]];let left=['Biscuit','Domino','Cloudy','Freckles'],k=0;
while(left.length){const g=left.length>1?(await pickOne('Which goat?',left.map(g=>({pic:'@'+g,short:g,g})))).g:left[0];const c=await pickOne('Tell the goat what to do',O.map(o=>({pic:o[2],short:o[0],o})),{id:'goat_do'});let r=await sayIt(c.o[1],{id:'goat_do'});if(r.how==='voice'&&!r.r.clear){ST.act(g,'eatair');await say('Pip','Try sending your voice to Hattie’s hat.','curious');await sayIt(c.o[1],{id:'goat_do',silent:1})}
if(!k)await coach(teachOf('Start with the doing word. Come here! Go left! Stop!','Point the way','The doing word is the most important part, so it goes first.','point'));if(k===1)await coach(teachOf('Take a big breath, but don’t shout. Send your voice all the way to Hattie.','Stand tall, feet apart, and point the way','Use a strong voice and a clear point. Then everyone understands you, even goats.','standTall'));const q=ST.cast[g].group.position;if(c.o[2]==='flip'){ST.act(g,'hop');await wait(1300)}if(c.o[2]==='stop'){ST.act(g,'wave');await wait(900)}if(c.o[2]==='hello')await stroll(g,q.x-1,q.z+1,3);await stroll(g,-5.2,-5.6,4.2);ST.act('Hattie','cheer');SND.good();left=left.filter(x=>x!==g);k++;live(n)}
await say('Hattie','Four goats home! You’ve got a real farmer’s voice.','happy')};
CC.f3=async n=>{await spot('farm',28.2,-.9,{Pudding:[1.6,-.5,-.6,.56],Hattie:[-2.4,-.3,.6]},{b:[-.7,.3,.7],w:5.4,h:4.4,y:1.1});
await play(`Hattie sad| That’s Pudding, my littlest. She’s too scared to jump back. If I go in, she might fall.
Pip calm| When someone is scared, a big loud voice makes it worse. Kneel down, so you look small and safe. Then talk slowly.
? pudding | What do you want to say to Pudding?
+ hands | It’s okay | It’s okay. | It’s okay, Pudding. Don’t be scared. | It’s okay, Pudding. I know it’s scary, but you’re going to be fine.
+ friends | I’m here | I’m here. | I’m here. You’re safe. | I’m right here, and I’m not going anywhere until you’re safe.
+ star | You can do it | You can jump! | You can do it. Just one little jump. | You can do it, Pudding. It’s only one small jump to me.
^ Slow and soft. Leave a little pause between your words. | Kneel down and hold out your hands | A calm voice helps someone else feel calm too. | crouch`);
const p=ST.cast.Pudding;p.play('hop');await wait(400);const a=p.group.position.clone(),b=town.me.group.position.clone().add(new THREE.Vector3(.75,0,.15));let u=0;await new Promise(r=>{const t=dt=>{u=Math.min(1,u+dt/.8);p.group.position.lerpVectors(a,b,u);p.group.position.y+=Math.sin(u*Math.PI)*1.1;if(u>=1||n.dead){ST.ticks.delete(t);r()}};ST.ticks.add(t)});p.setMood('bliss');p.ry=-1;ST.act('Buddy','cheer');SND.win();await wait(1200);
await spot('farm',-11.0,-8.2,{Pudding:[1.0,.2,-.6],Hattie:[2.1,-.1,-.6]},{b:[-.8,.2,.4],w:5.2,h:4.8});ST.act('Buddy','sit');await hotSeat(n,'Now you’re Pudding. Pudding, how did you feel on the rock? And how do you feel now?',[['How did you feel on the rock?',say3('Scared.','I was scared on the rock.','I was so scared that I couldn’t move.')],['And how do you feel now?',say3('Now happy!','Now I feel safe.','But now I feel safe, and a bit hungry.')]],teachOf('Pudding was scared, so make your voice small and wobbly. Then make it bright when she’s safe.','Curl up small, then sit up tall','Your voice can show feelings, not just words.','standTall'));await card('Pudding','@Pudding','Meh!')};
CC.f4=async n=>{await spot('farm',4.2,9.9,{Hattie:[1.5,-.2,-.5],Pudding:[-2.3,.2,.6]},{b:[-.9,.2,.5],w:5.4,h:4.8});
await say('Hattie','I need to give the goats their dinner. Could you look after the stand?','happy');ST.remove('Hattie');await town.bring('Pickett',5.4,9.8,-.5);await say('Pickett','Good afternoon. What lovely eggs.','calm');
await sayIt(say3('Hello! What would you like?','Good afternoon. What would you like?','Good afternoon, Mayor. What would you like today?'),{id:'stand'});await coach(teachOf('What would you like? is the most polite way to ask.','Smile, and hand things over with two hands','Polite words make customers want to come back.','openHands'));await say('Pickett','The eggs, please. How much are they?','happy');const t=topPic(`<div class="strip">${[['eggs',10],['apple',5],['honey',20]].map(x=>`<i class="in" style="width:92px;height:96px;grid-auto-flow:row;font-style:normal;font-weight:800">${PIC[x[0]].replace('<img','<img style="width:52px;height:52px"')}${x[1]}</i>`).join('')}</div>`);for(;;){const c=await pickOne('How much are the eggs?',[{pic:'coin5',short:'five',v:5},{pic:'note10',short:'ten',v:10},{pic:'note20',short:'twenty',v:20}],{id:'money'});if(c.v===10)break;await popUp('Look at the price under the eggs.')}
await sayIt(say3('Ten coins.','The eggs are ten coins, please.','The eggs are ten coins, and the honey is twenty.'),{id:'money'});t.remove();ST.act('Pickett','offer');await say('Pickett','Here you are. Twenty coins.','proud');for(;;){const c=await pickOne('Twenty take away ten. How much change?',[{pic:'coin5',short:'five',v:5},{pic:'note10',short:'ten',v:10}],{id:'change'});if(c.v===10)break;await popUp('Count up from ten to twenty.')}
await sayIt(say3('Here. Change.','Here’s your change.','Here’s your change. Have a nice day!'),{id:'change'});await say('Pickett','What a polite shop. Good day!','happy');ST.remove('Pickett');await town.bring('Hattie',5.6,9.7,-.5);
await say('Hattie','Well, look at that. Pudding has picked you. Come and visit her any time. And see that empty field next to the barn? It’s yours if you want it. Grow some wheat, and Otto at the bakery will always buy it.','happy');await sayIt(say3('Yes, please!','Yes, please! Thank you, Hattie.','Yes, please! I promise I’ll look after her really well.'),{id:'yes'});
await plantWheat(n);await card('Mayor Pickett','@Pickett','A better town! Next year.')};
async function plantWheat(n){await spot('farm',11.2,3.0,{Hattie:[1.5,.1,-.5],Pudding:[-2.0,.6,.7],Pickett:0},{b:[-.7,.2,.4],w:5.4,h:4.8});await say('Hattie','Let me show you how to plant these. Tell [Name] what to do, step by step.','happy');
await orderGame([{w:'dig a hole',pic:'dig',s:'Dig.',l:'Dig a hole.',t:'First, dig a small hole.'},{w:'put the seed in',pic:'seed',s:'Seed.',l:'Put the seed in.',t:'Then, put the seed in.'},{w:'cover it',pic:'soil',s:'Soil.',l:'Cover it.',t:'Next, cover it with soil.'},{w:'water it',pic:'water',s:'Water.',l:'Water it.',t:'Finally, give it some water.'}],{words:['First','Then','Next','Finally'],id:'steps',say:s=>say3(s.s,s.l,s.t),done:async(s,k)=>{ST.act('Buddy',['crouch','crouch','crouch','offer'][k]);await wait(900);SND.pop()}});await coach(teachOf('First, then, finally. They help people follow your steps.','Count the steps on your fingers','Fingers help you and the listener keep track.','nod'));S.wheat=dayNo();save();['seed','soil','wheat'].forEach(jar);await say('Pip','Your wheat grows a little every real day. Come back and see it.','happy')}
CC.r={rest:['You found every goat, and you saved Pudding. What a day.','What’s your favourite animal, and why?','My favourite animal is…'],check:['Did I make my voice reach all the way across the field?','Did I use a soft, slow voice for Pudding?','Did I help a customer politely?'],mission:'Tell a grown-up the names of three animals, in English. Then make their sounds.',end:'Pudding is already asleep in her shed. Goodnight, farmer [Name].'};
/* ---------- the finale ---------- */
const FI={};
FI.s13=async n=>{await spot('kitchen',.6,1.0,{Milo:[1.15,.1,-.5]});const f=F();await say('Milo','Okay, you’re the chef tonight, and I’m your helper. Just tell me what to do, step by step.','excited');
await orderGame(f.st.map((x,i)=>({w:x[0],pic:x[1]})),{id:'steps',say:(s,k,w)=>say3(`${w}, ${s.w.split(' ')[0]}.`,`${w}, ${s.w}.`,`${w}, we ${s.w}.`),wrong:async(s,k)=>{ST.act('Milo','oops');await say('Milo','Um, I think we might have skipped a step.','surprised')},done:async(s,k)=>{ST.act('Buddy',['knead','offer','cheer'][k]);ST.act('Milo',['knead','clap','cheer'][k]);await wait(1300);if(!k)await coach(teachOf('First, then, finally. These words tell people the order.','Count on your fingers: one, two, three','Your fingers help people follow the steps.','nod'))}});
await say('Milo','Now it’s topping time. What should we put on top?','curious');const c=await pickOne('What should we put on top?',f.top.map(x=>({pic:x[1],short:x[0],x})),{who:'Milo'});const w=c.x[0];await sayIt(say3(cap(the(w))+'!',`Let’s add ${w}.`,`Let’s add ${w}, because ${/s$/.test(w)?'they look':'it looks'} so yummy.`),{id:'top'});await coach(teachOf('Say it like a real chef, nice and proud.','Do a chef’s kiss with your fingers','Acting confident helps you feel confident.','hips'));await say('Milo','Everybody, please welcome Chef [Name]!','excited');
await say('Milo',`Let’s play a game. I say something, and you say ‘Yes, and...’ and add something. Ready? This ${S.food} is magic.`,'excited');const Y=[[say3('Yes, and it flies!','Yes, and it can fly.','Yes, and if you eat it, you can talk to animals.'),'Yes, and the first animal I’d talk to is a very grumpy goat.'],[say3('Yes, and it sings!','Yes, and the goat can sing.','Yes, and the goat sings so loudly that the windows shake.'),'Yes, and now it wants to be in the Echoes.'],[say3('Yes, and they dance!','Yes, and everyone is dancing.','Yes, and the whole town is dancing on the roof.'),'Yes, and that’s why the school roof is leaking!']];let i=0;for(const [a,b] of Y){await turn({en:a,free:1,need:1,id:'yes_and'}).then(praise);live(n);ST.act('Milo','cheer');await say('Milo',b,'excited');if(!i++)await coach(teachOf('Never say no in this game. Always add something.','Open your hands, like you’re giving a present','It helps you keep talking. It works even when you don’t know what comes next.','openHands'))}};
FI.s14=async n=>{town.kitchenTable&&town.kitchenTable(true);await spot('kitchen',0,.6,{Milo:[1.35,-1.9,-.1],Clara:[-1.5,-1.7,.2],Finn:[-2.4,-1.3,.4,.5],Nell:[2.3,-1.4,-.3,.5],Otto:[3.7,-1.9,-.5],Hattie:[-3.4,-1.5,.6],Grandpa:[.5,-2.2,0]},{b:[-.45,-1.5,0],w:6.6,h:5.6,y:1.4,dir:[0,.3,1]});
await play(`Clara surprised| Wow! Did you two really make all of this by yourselves?
Milo proud| [Name] did most of it. I was in charge of watching.
Clara curious| So come on, tell us all about it. How was your first week in Marmalade Town?
Pip calm| Let’s do a quick balloon breath first. In for four... and out for four. Now stand tall, and tell your story in three parts.
@ balloon 1`);const O=(S.order.length===3?S.order:['a','b','c']),C={a:['basket','Mart.','I helped a lost kid at the mart.','I went to the mart and helped a little boy find his mum.'],b:['@Nell','Nell.','I made a new friend.','I met Nell and showed her around town.'],c:['@Pudding','Goats.','I brought Hattie’s goats home.','I helped Hattie bring her goats home, and I saved Pudding from a rock.']},W=['First, ','Then ','Finally, '];const t=topPic(strip(O.map(k=>C[k][0]),3));let i=0;for(const k of O){await sayIt(say3(C[k][1],C[k][2],W[i]+C[k][3]),{id:'story'});if(!i++)await coach(teachOf('Beginning, middle and end. Take a little pause between each part.','Stand tall and look around the table at everyone','Looking at everyone makes each person feel included.','standTall'))}t.remove();['Clara','Finn','Nell','Milo','Otto','Hattie'].forEach(w=>ST.act(w,'clap'));SND.win();await wait(1400);
await play(`Clara proud| That was a really good story. You should be very proud of yourself.
Otto happy| That was a better story than anything on the news.
Grandpa happy| If you keep speaking up like that, you’ll go very far.
* Buddy bow`);S.badges=Object.assign(S.badges||{},{'New in Town':'gold'});spark(30);save();await card('New in Town','badge','And that was my first week in Marmalade Town.')};
FI.show=async n=>{const seats={Milo:[-3.0,5.6,3.1],Nell:[-1.7,5.4,3.1],Clara:[2.3,5.7,3.1],Finn:[1.4,5.3,3.1],Hattie:[3.5,5.6,3.1],Otto:[5.0,6.2,3.1],Max:[-4.4,6.4,3.1],Pudding:[-.7,4.3,2.8],Rosie:[2.4,-.3,-.4,1.07],Dex:[3.4,-1.5,-.4,1.07],Benny:[-2.8,-.9,.4,1.07]};
await spot('square',0,-14.7,seats,{b:[0,0,0,1.07],w:6.4,h:5.2,y:2.3,dir:[.08,.13,1]});ST.pair=false;
await play(`Rosie excited| Every new star needs a first show. Ready?
Pip nervous| I’m nervous as well.
Pip calm| Let’s breathe together.
@ balloon 1
= twister | Red lorry, yellow lorry. | Red lorry, yellow lorry. | Red lorry, yellow lorry.
Pip calm| Walk to the middle, stop, look at the audience, then speak.
= intro | Hi, I’m [Name]. My show is called New in Town. | Hi, my name is [Name]. Tonight’s show is called New in Town. | Hi, my name is [Name]. Tonight’s show is called New in Town.`);
for(const [p,w,a] of [['@Finn','I found a little boy who was lost.','crouch'],['@Nell','I helped Nell feel brave.','standTall'],['@Pudding','I saved little Pudding from a rock.','openHands']]){const t=topPic(bigPic(p));ST.act('Buddy',a);await wait(900);await sayIt(w,{id:'show'});t.remove()}
await sayIt('And that was my first week in Marmalade Town. Thank you!',{id:'show'});ST.act('Buddy','bow');frameOn(0,-11.4,{w:9.5,h:7,y:1.7,dir:[.35,.42,1]});['Milo','Nell','Clara','Finn','Hattie','Otto','Rosie','Benny'].forEach(w=>ST.act(w,'clap'));SND.win();SND.good();await wait(1800);ST.act('Max','clap');await say('Nell','Well done!','excited');await wait(500);
await say('Pip','Your voice reached the very back row. Next time, try a longer pause before the ending. Then everyone gets ready to clap.','proud');S.done.show=1;save();
const c=await pickOne('What next?',[{pic:'family',short:'Show a grown-up',g:1},{pic:'next2',short:'Carry on'}]);if(c.g){await say('Pip','Call your grown-up over. Then do the show again, live. Nothing is recorded.','happy');return FI.show(n)}};
FI.end=async n=>{town.kitchenTable&&town.kitchenTable(false);await spot('kitchen',.2,1.0,{Otto:[-2.0,-.7,.5],Nell:[.7,.1,-.4],Lola:[1.7,-.3,-.6,0],Milo:[2.7,-.9,-.6],Clara:0,Finn:0,Hattie:0,Grandpa:0},{b:[-.5,.4,.3],w:6});
await play(`Otto calm| About that missing wheat. I’m going to the mill tomorrow to find out what’s going on. I could really use someone who talks as well as you do.
Nell excited| Come to my house tomorrow! I want to know what you like to do. Then we can do it together.
Lola sassy| My delivery driver just quit. You’re good at talking to people. Do you want a job?
Pip curious| Three invitations for Level 2. Which one do you want to start with? You can do all of them, in any order.
? level2 | Which one do you want to start with?
+ wheat | Help Otto | Help Otto. | I’ll help Otto find the wheat. | Otto, I’ll come to the mill with you tomorrow and help you find out what happened.
> Otto excited| Ha! Wonderful. Bring your boots, because farms are very muddy.
+ @Nell | Nell’s house | Nell’s house! | I’ll come to your house, Nell. | Yes, Nell, I’ll come over tomorrow, and you can show me your room.
> Nell happy| Yay! I’ll make lemonade. Not from just one lemon, I promise.
+ phone | Lola’s job | Yes, the job! | Yes, I’ll take the job. | Okay Lola, I’ll do your deliveries for you.
> Lola sassy| Good. Seven o’clock in the morning. Don’t be late, and bring a smile.
^ Say yes like you really mean it, clear and sure. | Nod and look at the person | A sure yes makes people trust you. | nod
Pip proud| That’s Level 1 finished. Look how far you’ve come since the lemon.`)};
FI.r={rest:['The town is full of people you know by name now.','What was your favourite moment from the whole chapter?','My favourite moment was…'],check:['Did I tell my story with a beginning, a middle and an end?','Did I look at everyone at the table while I talked?','Do I feel braver than I did on the first night?'],mission:'Tell your family the story of your day, in English. Give it three parts.',end:'Get some rest. Tomorrow, someone in town is counting on you.',last:1};
const PATHS={a:{who:'Milo',list:['s2','s3','s4','r1','s5','s6','s7','s8','r2','s9','s10','s11','r3','s12'],D:A},b:{who:'Nell',list:['n1','n2','n3','n4','r'],D:BB},c:{who:'Hattie',list:['f1','f2','f3','f4','r'],D:CC},f:{who:'Milo',list:['s13','s14','show','end','r'],D:FI}};
const pathDone=k=>S.path[k]>=PATHS[k].list.length;
