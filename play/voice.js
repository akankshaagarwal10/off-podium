/* ================= sound, voices and listening =================
   THE LISTENING PLUG. The game always calls hear(). Where the listening happens can change:
   'app'       inside the Android app. The phone turns speech into words by itself. Nothing leaves the phone.
   'computer'  Chrome on some computers can do the same. Only used if a grown-up turns it on.
   'private'   any browser. Measures how long, how loud and how smoothly. It can't tell which words.
   'none'      no microphone. The kid says it and taps "I said it".
   The game never uses a speech service on the internet. */
const LANG='en-IN';let AC=null;
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();SND.bus=AC.createGain();SND.bus.gain.value=.7;SND.bus.connect(AC.destination)}if(AC.state==='suspended'&&!document.hidden)AC.resume()}catch(e){}return AC}
const SND={listening:false,tone(f,d,type,at,v,to){if(!S.set.sound||this.listening)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(at||0);o.type=type||'triangle';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v||.1,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(this.bus);o.start(t);o.stop(t+d+.03)},
tap(){this.tone(520,.06,'triangle',0,.08,700)},pop(){this.tone(340,.1,'sine',0,.2,900)},good(){[523,659,784].forEach((f,i)=>this.tone(f,.2,'triangle',i*.08,.12))},soft(){this.tone(300,.16,'sine',0,.12,240)},chirp(){this.tone(1500,.07,'sine',0,.08,2100);this.tone(1800,.08,'sine',.09,.08,2400)},step(k){this.tone(k?150:130,.05,'sine',0,.07,90)},win(){[392,523,659,784,1047].forEach((f,i)=>this.tone(f,.3,'triangle',i*.1,.13))},
babble(f,words){(this.bt||[]).forEach(clearTimeout);this.bt=[];if(!f)return;for(let i=0;i<words*2;i++)this.bt.push(setTimeout(()=>this.tone(f*(1+Math.random()*.3),.07,'triangle',0,.1,f*(.9+Math.random()*.3)),i*140))}};
/* ---------- speaking ---------- */
const VOX={Buddy:{p:1.35,r:.92,b:520},Pip:{p:1.75,r:.95,b:760},Milo:{p:.95,r:.9,b:270},Clara:{p:1.15,r:.88,b:400},Finn:{p:1.6,r:.9,b:600},Lola:{p:1.3,r:.9,b:460},Nell:{p:1.45,r:.86,b:540},Otto:{p:.55,r:.84,b:150},Ruby:{p:1.25,r:1,b:440},Ivy:{p:1.1,r:.86,b:380},Max:{p:1.05,r:.96,b:330},Gus:{p:.65,r:.72,b:170},Hattie:{p:1,r:.94,b:320},Rosie:{p:1.35,r:.95,b:480},Dex:{p:.8,r:.98,b:230},Benny:{p:1.15,r:.92,b:360},Pickett:{p:.75,r:.86,b:210},Bao:{p:1.1,r:.94,b:320},Berry:{p:1.7,r:.95,b:640},Perry:{p:1.5,r:.86,b:560},Clem:{p:1.6,r:1,b:600},Mudge:{p:.8,r:.84,b:220},Grandpa:{p:.7,r:.78,b:190}};
/* beginners hear everybody speak more slowly. It gets faster by itself when their speaking level goes up */
const PACE=[.8,.9,1],pace=()=>PACE[S.lv]||1;
let hushN=0;function hush(){hushN++;try{speechSynthesis.cancel()}catch(e){}if(MOUTH.app())try{window.OffPodiumMouth.stop()}catch(e){}if(utter.au){utter.au.pause();utter.au=null}SND.babble(0)}
/* only voices that live on this device. Internet voices are never used */
const voices=()=>{try{return speechSynthesis.getVoices().filter(v=>v.localService)}catch(e){return []}};voices();
/* the Android app speaks with the phone's own voice, because the browser inside an app has none. window.OffPodiumMouth: ready(lang), say(id,json{text,lang,rate,pitch}), stop(). It answers with window.OffPodiumSaid(id) */
const MOUTH={cb:{},n:0,app(l){try{return !!(window.OffPodiumMouth&&window.OffPodiumMouth.ready(l||LANG))}catch(e){return false}}};window.OffPodiumSaid=id=>{const f=MOUTH.cb[id];delete MOUTH.cb[id];if(f)f()};
const voiceFor=l=>{const v=voices(),c=x=>x.lang.replace('_','-');return v.find(x=>c(x)===l)||(/^en/.test(l)?v.find(x=>c(x)==='en-GB')||v.find(x=>/^en/i.test(x.lang)):v.find(x=>c(x).slice(0,2)===l.slice(0,2)))};
const hasHindi=()=>MOUTH.app('hi-IN')||!!voiceFor('hi-IN');
/* says one line. Ends when it has been said, or when hush() is called. o: {slow, lang, rec} */
function utter(who,text,o){o=o||{};hush();const my=hushN,v1=VOX[who]||VOX.Buddy,v0={p:v1.p,b:v1.b,r:v1.r*pace()},r=o.slow?.55:v0.r,n=text.split(' ').length,est=(n*340+500)/r;return new Promise(res=>{let done=false,t;const iv=setInterval(()=>{if(hushN!==my)fin()},40);const fin=()=>{if(!done){done=true;clearInterval(iv);clearTimeout(t);res()}};
if(o.clip&&S.set.sound){const a=ac();if(a){a.decodeAudioData(o.clip,b=>{if(done||hushN!==my)return fin();const q=a.createBufferSource(),g=a.createGain();q.buffer=b;g.gain.value=1.25;q.connect(g).connect(a.destination);q.onended=fin;utter.au={pause(){try{q.stop()}catch(e){}}};q.start();t=setTimeout(fin,b.duration*1000+900)},fin);return}}
if(o.rec&&S.set.sound){try{const a=utter.au=new Audio(o.rec);a.onended=a.onerror=fin;a.play().catch(fin);t=setTimeout(fin,30000);return}catch(e){}}
if(S.set.sound&&MOUTH.app(o.lang)){const id='u'+(++MOUTH.n);MOUTH.cb={[id]:fin};try{window.OffPodiumMouth.say(id,JSON.stringify({text,lang:o.lang||LANG,rate:r,pitch:v0.p}));t=setTimeout(fin,est*2+1500);return}catch(e){}}
const vc=S.set.sound&&voiceFor(o.lang||LANG);if(vc){try{const u=new SpeechSynthesisUtterance(text);u.lang=o.lang||LANG;u.pitch=v0.p;u.rate=r;u.voice=vc;u.onend=u.onerror=fin;speechSynthesis.speak(u);t=setTimeout(fin,est*2+1500);return}catch(e){}}
if(S.set.sound)SND.babble(v0.b,n);t=setTimeout(fin,est)})}
/* ---------- the microphone ---------- */
const canMic=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
const MIC={state:canMic?'ask':'off',why:canMic?'':'browser',hard:'',cur:null,finish:null,
set(st,why){this.state=st;this.why=why||'';if(typeof NOW!=='undefined'&&NOW&&NOW.sync)NOW.sync()},usable(){return EARS.app()||this.state!=='off'},
async check(){if(EARS.app())return this.set('on');if(window.isSecureContext===false)return this.set('off','insecure');if(!canMic)return this.set('off','browser');
try{const p=document.permissionsPolicy||document.featurePolicy;if(p&&p.allowsFeature&&!p.allowsFeature('microphone'))return this.set('off','frame')}catch(e){}
let st='prompt';try{const q=await navigator.permissions.query({name:'microphone'});st=q.state;if(!this.watch){this.watch=q;q.onchange=()=>{this.hard='';this.check()}}}catch(e){}
if(st==='denied')return this.set('off','blocked');if(this.hard)return this.set('off',this.hard);this.set(st==='granted'?'on':'ask','')},
fail(w){this.hard=w;this.set('off',w)},abort(){const c=this.cur;this.cur=this.finish=null;if(c)c()}};
const MICWHY={browser:'This browser cannot use a microphone. Open the game in Chrome.',insecure:'The microphone needs a secure (https) page.',frame:'The microphone is off in this view. Open the link in Chrome.',blocked:'The microphone was not allowed. Allow it in Chrome, then try again.',nomic:'No microphone was found, or another app is using it.'};
/* a voice repeats itself many times a second. Claps, fans and wind do not. */
function voiced(buf,sr){const n=512,d=voiced.d||(voiced.d=new Float32Array(n));let e=0;for(let i=0;i<n;i++){const v=(buf[i*4]+buf[i*4+1]+buf[i*4+2]+buf[i*4+3])/4;d[i]=v;e+=v*v}if(e<1e-7)return false;const r=sr/4;let best=0;for(let lag=Math.floor(r/520);lag<=Math.ceil(r/85);lag++){let c=0,p=0,q=0;for(let i=0;i<n-lag;i+=2){c+=d[i]*d[i+lag];p+=d[i]*d[i];q+=d[i+lag]*d[i+lag]}const k=c/Math.sqrt(p*q+1e-12);if(k>best)best=k}return best>.55}
/* private listening. Gives {kind:'voice',sec,pause,run,start,clear}, or 'quiet', 'noise' or 'off'. Never invented. */
async function measure(o,done){if(!MIC.usable())return done({kind:'off'});let over=false,stream=null,tm=null,nodes=[];
const stop=()=>{over=true;clearInterval(tm);if(stream)stream.getTracks().forEach(t=>t.stop());nodes.forEach(n=>{try{n.disconnect()}catch(e){}});SND.listening=false;MIC.cur=MIC.finish=null};MIC.cur=stop;SND.listening=true;
try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false}})}catch(e){if(over)return;stop();MIC.fail(/NotFound|NotReadable|Overconstrained/.test(e.name)?'nomic':'blocked');return done({kind:'off'})}
if(over){stream.getTracks().forEach(t=>t.stop());return}MIC.hard='';MIC.set('on');const a=ac();if(!a){stop();MIC.fail('browser');return done({kind:'off'})}
const src=a.createMediaStreamSource(stream),hp=a.createBiquadFilter(),lp=a.createBiquadFilter(),an=a.createAnalyser();hp.type='highpass';hp.frequency.value=90;lp.type='lowpass';lp.frequency.value=4200;an.fftSize=2048;src.connect(hp).connect(lp).connect(an);nodes=[src,hp,lp,an];
const buf=new Float32Array(2048),win=[];let t0=performance.now(),last=t0,lastV=-1e9,rn=0,sec=0,pause=0,eng=0,en=0,floor=-60,vo=0,all=0,start=0,seg=0,run=0;
const fin=()=>{if(over)return;stop();const db=en?10*Math.log10(eng/en):-90;if(sec<.35)return done({kind:'quiet'});if(vo/Math.max(1,all)<.3)return done({kind:'noise'});done({kind:'voice',sec:Math.round(sec*10)/10,pause,run:Math.round(Math.max(run,seg)*10)/10,start:Math.round(start*10)/10,db:Math.round(db),clear:db>-40&&db-floor>9})};MIC.finish=fin;
tm=setInterval(()=>{if(over)return;const now=performance.now(),dt=Math.min(.5,(now-last)/1000);last=now;an.getFloatTimeDomainData(buf);let e=0;for(let i=0;i<2048;i++)e+=buf[i]*buf[i];e/=2048;const db=10*Math.log10(e+1e-10);
win.push(db);if(win.length>120)win.shift();floor=Math.max(-78,Math.min(-34,[...win].sort((x,y)=>x-y)[Math.floor(win.length*.1)]));
const v=db>Math.max(-52,floor+9);rn=v?rn+dt:0;let add=0;if(v){all++;if(voiced(buf,a.sampleRate))vo++}
if(v&&rn>.08){const gap=(now-lastV)/1000;if(sec>=.35&&gap>=(o.gap||1.5)){pause++;run=Math.max(run,seg);seg=0}if(!start)start=(now-t0)/1000;add=gap>.25?.08:dt;lastV=now;eng+=e;en++}else if((now-lastV)/1000<.25)add=dt;
sec+=add;seg+=add;const real=vo/Math.max(1,all)>=.3,el=(now-t0)/1000,q=(now-lastV)/1000;if(o.live)o.live(v?Math.max(.08,Math.min(1,(db+58)/40)):0,real?add:0,sec);
if(sec>=.35?q>=(o.hold||1.4):el>(o.wait||9))fin();else if(el>(o.max||20))fin()},50)}
/* ---------- which ears are we using? ---------- */
const EARS={comp:null,
/* window.OffPodiumEars is put there by the Android app. See android/README.md */
app(){try{return !!(window.OffPodiumEars&&window.OffPodiumEars.ready())}catch(e){return false}},
get kind(){return this.app()?'app':!MIC.usable()?'none':this.comp?'computer':'private'},
get words(){return this.kind==='app'||this.kind==='computer'},
/* a grown-up can turn this on, on computers that can do it on the device */
async tryComputer(){this.comp=null;try{const C=window.SpeechRecognition;if(!C||!C.available||!('processLocally' in C.prototype))return false;for(const l of [LANG,'en-US']){let a=await C.available({langs:[l],processLocally:true});if(a==='downloadable'&&C.install){await C.install({langs:[l],processLocally:true});a=await C.available({langs:[l],processLocally:true})}if(a==='available'){this.comp=l;return true}}}catch(e){}return false}};
/* the app sends its news here: level (0 to 1), partial words, final words, error */
let appCB=null;window.OffPodiumHeard=(type,data)=>{if(appCB)appCB(type,data)};
function appListen(o,done){let over=false,t0=performance.now(),last=t0,lastV=0,sec=0,seg=0,run=0,pause=0,start=0,text='',part='',lv=0,peak=0,tm;const words=()=>(text+' '+part).trim();
const stop=()=>{over=true;clearInterval(tm);appCB=null;SND.listening=false;MIC.cur=MIC.finish=null;try{window.OffPodiumEars.stop()}catch(e){}};
const fin=()=>{if(over)return;const w=words();stop();if(!w&&sec<.35)return done({kind:'quiet'});if(!w)return done({kind:'noise'});done({kind:'voice',sec:Math.round(Math.max(sec,w.split(' ').length*.3)*10)/10,pause,run:Math.round(Math.max(run,seg)*10)/10,start:Math.round(start*10)/10,clear:peak>.35,text:w})};
MIC.cur=stop;MIC.finish=fin;SND.listening=true;const go=()=>{try{window.OffPodiumEars.start(JSON.stringify({lang:LANG,hints:o.hints||[]}))}catch(e){stop();done({kind:'off'})}};
appCB=(type,d)=>{if(over)return;if(type==='level'){lv=+d;peak=Math.max(peak,lv)}else if(type==='partial'){part=d;lastV=performance.now()}else if(type==='final'){text=(text+' '+d).trim();part='';if(o.long)go();else fin()}else if(type==='error'){if(d==='permission'){stop();MIC.fail('blocked');return done({kind:'off'})}if(d==='language'||d==='missing'){stop();return done({kind:'off'})}if(o.long&&!over)go();else fin()}};
tm=setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;const v=lv>.18;if(v){if(!start)start=(now-t0)/1000;if(lastV&&(now-lastV)/1000>=(o.gap||1.5)){pause++;run=Math.max(run,seg);seg=0}lastV=now;sec+=dt;seg+=dt}if(o.live)o.live(v?lv:0,v?dt:0,sec,words());const el=(now-t0)/1000,q=lastV?(now-lastV)/1000:0;if(lastV?q>=(o.hold||1.4)+.6:el>(o.wait||9))fin();else if(el>(o.max||20))fin()},50);go()}
function computerListen(o,done){let text='',rec;try{rec=new SpeechRecognition();rec.lang=EARS.comp;rec.processLocally=true;if(rec.processLocally!==true)throw 0;rec.continuous=rec.interimResults=true;rec.onresult=e=>text=[...e.results].map(r=>r[0].transcript).join(' ');rec.onerror=()=>{};rec.start()}catch(e){rec=null}
measure(Object.assign({},o,{live:(l,d,s)=>o.live&&o.live(l,d,s,text)}),r=>{setTimeout(()=>{try{rec&&rec.stop()}catch(e){}if(r.kind==='voice'&&text)r.text=text;done(r)},rec?350:0)})}
/* the one door to all listening. o: {live(level,dt,sec,words), hold, wait, max, gap, long, hints} */
function hear(o,done){const k=EARS.kind;if(k==='none')return done({kind:'off'});if(k==='app')return appListen(o,done);if(k==='computer')return computerListen(o,done);measure(o,done)}
/* ---------- how close were the words? Very forgiving. ---------- */
const clean=t=>String(t).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);
const near=(a,b)=>{if(a===b)return true;if(Math.abs(a.length-b.length)>2)return false;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]<=(Math.max(a.length,b.length)>5?2:Math.max(a.length,b.length)>3?1:0)};
const SMALL=new Set('a an the to is it i of and my me in on'.split(' '));
function match(text,want){const h=clean(text),w=clean(want),big=w.filter(x=>!SMALL.has(x)),q=big.length?big:w;return q.length?q.filter(x=>h.some(y=>near(x,y))).length/q.length:0}
/* did that count? ok: yes, move on. sure: said well, with no help needed */
function judge(r,o){if(r.kind!=='voice')return {ok:false};const need=o.need||Math.max(.5,clean(o.en).length*.26);if(r.text){const m=match(r.text,o.en);if(o.free)return {ok:true,sure:clean(r.text).length>=4,m};if(m>=.34)return {ok:true,sure:m>=.7,m};return {ok:r.clear&&r.sec>=need*.8,sure:false,m}}
return {ok:r.sec>=need*(o.free?.35:.5),sure:r.clear&&r.pause===0&&r.sec>=need*.8}}
