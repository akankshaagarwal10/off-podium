/* ================= Pip: always in the corner, always ready to help ================= */
const HELPMODE={hindi:['Hindi first','hi'],mix:['Hinglish','mix'],eng:['English only','easy']};
const PIP={last:null,turn:null,open:null,
reset(){this.turn=null;if(this.open){this.open.remove();this.open=null}},
/* says it in Hindi or Hinglish, out loud only. If this phone has no Hindi voice, a simpler English line is used */
async explain(id){const L=HL[id]||HL.any,k=(HELPMODE[S.help]||HELPMODE.mix)[1];if(k!=='easy'&&(L.rec&&L.rec[k]||hasHindi()))return utter('Pip',L[k],{lang:'hi-IN',rec:L.rec&&L.rec[k]});await utter('Pip',L.easy)},
/* cut a sentence into small pieces to say one at a time */
pieces(t){const w=t.split(' '),o=[];if(w.length<=2)return [t];const k=w.length<=6?2:3;for(let i=0;i<w.length;i+=k)o.push(w.slice(i,i+k).join(' '));if(o.length>1&&o[o.length-1].split(' ').length===1){const z=o.pop();o[o.length-1]+=' '+z}return o},
/* when the kid is stuck: explain it, say it slowly, small pieces, put it back together */
async four(o){const n=NOW,p=ST.cast.Pip,ps=o.pieces||this.pieces(o.en),card=el(`<div class="four"><div class="face">${this.pic()}</div><p>${ps.map(x=>`<span>${esc(x)}</span>`).join(' ')}</p></div>`),sp=[...card.querySelectorAll('span')];SND.chirp();if(p)p.talk(true);cover(card);
try{await this.explain(o.id);live(n);await wait(250);sp.forEach(s=>s.className='on');await utter('Pip',o.en,{slow:1});live(n);await wait(300);
for(let i=0;i<ps.length;i++){sp.forEach((s,j)=>s.className=j===i?'on now':'');await utter('Pip',ps[i].replace(/[.!?,]+$/,''),{slow:1});live(n);await wait(Math.max(900,ps[i].split(' ').length*520))}
sp.forEach(s=>s.className='on');await utter('Pip','Now the whole thing. '+o.en);live(n)}finally{if(p)p.talk(false);card.remove()}},
pic(){return this.img?`<img alt="" src="${this.img}">`:PIC.parrot},
/* photograph Pip once for the button */
photo(){try{const T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.outputEncoding=T.sRGBEncoding;R.setSize(220,220);const s=new T.Scene(),lin=BuddyWorld.tools.lin,u=new T.DirectionalLight(lin('#FFF3DC'),.95);u.position.set(-3,5,6);s.add(u,new T.HemisphereLight(lin('#DCEBFF'),lin('#E9D9C6'),.75));const c=createCharacter('Pip','classic');c.group.rotation.y=.25;s.add(c.group);c.setMood('happy');for(let i=0;i<20;i++)c.update(.03,null,{side:-.7});c.group.updateMatrixWorld(true);const b=new T.Box3().setFromObject(c.group),m=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3()),k=Math.max(z.x*.8,z.y)*.52,cam=new T.OrthographicCamera(-k,k,k,-k,.1,40);cam.position.set(m.x,m.y,10);R.render(s,cam);this.img=R.domElement.toDataURL('image/png');R.dispose();R.forceContextLoss()}catch(e){console.error(e)}$('pip').innerHTML=this.pic()},
/* four pictures: again slowly, show me, what does it mean, where do I go */
tap(){const n=NOW;if(this.open){this.open.remove();this.open=null;return}if(this.turn&&this.turn.busy&&this.turn.busy())return;SND.chirp();const t=this.turn,l=this.last,go=ST.goal||NOW.name==='town'&&!NOW.busy&&window.GAME_guide;const b=this.open=el(`<div class="tray"><button data-p="slow">${PIC.slowp}<span>Again, slowly</span></button><button data-p="show" ${t?'':'disabled'}>${PIC.speech}<span>Show me</span></button><button data-p="mean">${PIC.think}<span>What is it?</span></button><button data-p="way" ${go?'':'disabled'}>${PIC.trailp}<span>Where to?</span></button></div>`,$('over'));
utter('Pip','How can I help?');on(b,'click',async e=>{const k=(e.target.closest('button')||{dataset:{}}).dataset.p;if(!k)return;b.remove();this.open=null;if(t&&t.helped)t.helped();
if(k==='way'&&!ST.goal&&NOW.name==='town'){if(!GAME.guide())popUp('You helped everyone! Walk anywhere you like.');return}
if(k==='slow'&&(l||t)){const x=t&&t.say||l.text;await popUp(x,{slow:1})}
else if(k==='show')await popUp('You can say: '+t.ex());
else if(k==='mean')await this.explain(t?t.id:go?'go_there':l&&l.id||'any');
else if(k==='way'){ST.bright=true;later(()=>ST.bright=false,7000);await this.explain('go_there')}live(n)})}};
