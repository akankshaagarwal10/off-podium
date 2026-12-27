/* ================= new body moves and Buddy's looks. characters.js is not changed. ================= */
(()=>{const A=BuddyWorld.ACTS,k=BuddyWorld.tools.key,on=(t,a,b,c,d)=>k(t,a,0,b,1,c,1,d,0);
/* arms: aL and aR lift sideways, fL and fR swing forward when negative */
const add=(n,time,run)=>A[n]={time,run};
add('point',2.6,(t,X,o,me)=>{const g=on(t,0,.3,2.1,2.5);me.face('happy');X.aR=.86*g;X.fR=-.12*g;X.turn=.42*g;X.side=-.09*g;X.tip=.05*g;X.sq=t>.25&&t<.5?.05:0});
add('nod',1.8,(t,X,o,me)=>{me.face('happy');const g=on(t,0,.15,1.4,1.7);X.nod=(.16+.22*Math.sin(t*11))*g});
add('shakeHead',2,(t,X,o,me)=>{me.face('happy');X.turn=Math.sin(t*9)*.34*on(t,0,.2,1.5,1.9);X.tip=.08*on(t,0,.3,1.5,1.9)});
add('openHands',2.8,(t,X,o,me)=>{const g=on(t,0,.4,2.2,2.7);me.face('happy');X.fL=X.fR=-1.15*g;X.aL=X.aR=.42*g;X.bend=.12*g;X.nod=.05*g});
add('hips',2.8,(t,X,o,me)=>{const g=on(t,0,.35,2.2,2.7);me.face('proud');X.aL=X.aR=.62*g;X.fL=X.fR=.35*g;X.bend=-.12*g;X.sq=.05*g;X.turn=Math.sin(t*2.2)*.3*g});
add('standTall',2.8,(t,X,o,me)=>{me.face(t<.7?'shy':'proud');const g=on(t,.6,1.1,2.3,2.7);X.bend=k(t,0,0,.3,.28,.6,.28,1.05,-.10,2.3,-.10,2.7,0);X.nod=k(t,0,0,.3,.3,.6,.3,1.05,-.10,2.3,-.10,2.7,0);X.sq=.09*g;X.aL=X.aR=.12*g});
add('sit',1e9,(t,X)=>{X.sit=k(t,0,0,.5,1);X.sq=k(t,.4,0,.5,-.08,.75,0)});
add('clap',2.2,(t,X,o,me)=>{me.face('excited');const g=on(t,0,.2,1.8,2.1),c=.5+.5*Math.sin(t*20);X.reach=g;me.touch('hug',.02+c*.16);X.rise=Math.abs(Math.sin(t*10))*.03*g});
add('bow',2.6,(t,X,o,me)=>{me.face(t<1.8?'calm':'happy');const g=on(t,.1,.7,1.5,2.2);X.bend=.85*g;X.nod=.35*g;X.fR=-.5*g;X.aL=.25*g});
add('smile',2.2,(t,X,o,me)=>{me.face('cheery');X.tip=.10*on(t,0,.3,1.7,2.1);X.sq=k(t,.1,0,.25,.07,.5,0)});
add('leanIn',2.6,(t,X,o,me)=>{me.face('listening');const g=on(t,0,.5,2,2.5);X.bend=.30*g;X.nod=-.12*g;X.tip=-.12*g});
add('crouch',3,(t,X,o,me)=>{me.face('shy');const g=on(t,0,.5,2.4,2.9);X.sink=1.5*g;X.bend=.18*g;X.fL=X.fR=-.8*g;X.aL=X.aR=.2*g});
add('listenPose',2.6,(t,X,o,me)=>{me.face('listening');X.nod=(.08+.10*Math.sin(t*5))*on(t,0,.3,2,2.4)});
add('holdUp',2.8,(t,X,o,me)=>{const g=on(t,0,.35,2.2,2.7);me.face('proud');X.hold=g;X.up=.38*g;X.hz=.16*g;X.sq=.05*g;X.bend=-.08*g});
/* already fast asleep, for the opening */
add('snooze',1e9,(t,X,o,me)=>{me.face('sleeping');const b=Math.sin(t*1.35);X.lay=1;X.shut=1;X.bloat=.10+b*.16;X.sq=b*.012;X.open=Math.max(0,b)*.22;X.tip=.20+.02*b;const z=Math.floor(t/2.2);if((o.z||0)<z){o.z=z;me.fx('zzz')}});
/* the funny wrong versions */
add('wrongShoes',2.8,(t,X,o,me)=>{me.face('shy');const g=on(t,0,.4,2.3,2.7);X.nod=.55*g;X.bend=.34*g;X.side=Math.sin(t*3)*.05*g});
add('wrongShout',2.4,(t,X,o,me)=>{me.face('excited');const g=on(t,0,.2,1.9,2.3);X.open=1.2*g;X.wide=.6*g;X.shut=g;X.aL=X.aR=1.15*g;X.bend=-.2*g;X.side=Math.sin(t*34)*.025*g})
})();
/* ---------- Buddy's looks: a new coat of colour, plus things to wear ---------- */
const BODY={blue:['#3BA7F5','#A9DBFF','#7C9BE0','#D6F0FF','#2467B8'],green:['#4FC47B','#BDF0CB','#6FA79A','#DEFBE4','#24794A'],pink:['#FF8CBE','#FFD3E6','#C98BC4','#FFE6F1','#C24A86'],yellow:['#FFC83D','#FFEDB0','#D9A07A','#FFF6D6','#B87B14'],purple:['#9B7BF0','#D9CCFF','#8374D0','#EDE6FF','#5A3FB8'],orange:['#FF944D','#FFD9BA','#D08A86','#FFEBDA','#C2591A'],teal:['#35C4B5','#B5F0E8','#6FA5B8','#DAFBF6','#16857A']};
const TINT={red:'#FF6B5B',blue:'#4C8DF0',yellow:'#FFC94D',green:'#4FB56B',pink:'#FF8FC0',purple:'#9B7BF0',orange:'#FF944D',white:'#FFFBF0'};
const EYES={brown:['#3A1C2E','#A8502F','#FFB45E'],green:['#17332A','#2F8F5A','#B8F08A'],blue:['#17264D','#2F6FD0','#9FDCFF'],purple:['#2A1C4D','#7A4FD0','#D9B8FF']};
const _pal0=Object.assign({},BuddyWorld.PALETTES.buddy);
function makeBuddy(look){const L=look||S.look,P=BuddyWorld.PALETTES.buddy,b=BODY[L.body]||BODY.blue,e=EYES[L.eyes]||EYES.brown;Object.assign(P,_pal0,{body:b[0],earInner:b[1],shade:b[2],rim:b[3],brow:b[4],accent:TINT[L.boots]||TINT.red,irisDeep:e[0],iris:e[1],irisGlow:e[2]});
const c=createCharacter('Buddy','classic');Object.assign(P,_pal0);c.wear(TINT[L.scarf]||TINT.red);
let head;c.group.traverse(o=>{if(o.isBone&&o.userData.at&&o.userData.at[0]===0&&o.userData.at[1]>.8)head=o});const g=new THREE.Group();g.position.fromArray(head.userData.at).negate();head.add(g);
const lin=BuddyWorld.tools.lin,starShape=(R,q)=>{const p=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2,z=i%2?q:R;p[i?'lineTo':'moveTo'](Math.sin(a)*z,Math.cos(a)*z)}return p},mat=(h,e)=>new THREE.MeshStandardMaterial({color:lin(h),roughness:.8,emissive:lin(h),emissiveIntensity:e||.14}),put=(geo,h,x,y,z,o)=>{const m=new THREE.Mesh(geo,typeof h==='string'?mat(h):h);m.position.set(x,y,z);if(o){if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...o.s)}m.castShadow=true;(o&&o.p||g).add(m);return m},SP=(r)=>new THREE.SphereGeometry(r,20,14),hat=new THREE.Group();g.add(hat);
const H={cap(){put(new THREE.SphereGeometry(.66,28,14,0,6.284,0,1.45),'#F0605A',0,2.02,-.02,{s:[1,.80,.94],p:hat});put(new THREE.CylinderGeometry(.44,.44,.06,28,1,false,-1.5708,3.1416),'#C93D3D',0,2.26,.40,{s:[1.04,1,.98],r:[.22,0,0],p:hat});put(SP(.07),'#FFFBF0',0,2.56,-.02,{p:hat})},
beanie(){put(new THREE.SphereGeometry(.68,28,14,0,6.284,0,1.5),'#35C4B5',0,2.02,-.02,{s:[1,.84,.94],p:hat});put(new THREE.TorusGeometry(.655,.10,12,36),'#FFFBF0',0,2.08,-.02,{r:[Math.PI/2,0,0],s:[1,.94,1],p:hat});put(SP(.15),'#FFFBF0',0,2.66,-.02,{p:hat})},
party(){put(new THREE.ConeGeometry(.33,.80,28),'#FF8FC0',0,2.74,0,{p:hat});[[.0,.23,.10],[.22,-.02,.55],[-.24,-.12,1.1]].forEach(([x,y],i)=>put(SP(.055),['#FFC94D','#FFFBF0','#4C8DF0'][i],x*.8,2.70+y,.20-Math.abs(y)*.2,{p:hat}));put(SP(.11),'#FFC94D',0,3.16,0,{p:hat});put(new THREE.TorusGeometry(.33,.05,8,28),'#FFFBF0',0,2.35,0,{r:[Math.PI/2,0,0],p:hat})},
crown(){put(new THREE.CylinderGeometry(.42,.38,.24,30,1,true),new THREE.MeshStandardMaterial({color:lin('#FFC94D'),roughness:.45,side:THREE.DoubleSide,emissive:lin('#FFC94D'),emissiveIntensity:.2}),0,2.46,0,{p:hat});for(let i=0;i<7;i++){const a=i/7*6.283;put(new THREE.ConeGeometry(.17,.34,10),'#FFC94D',Math.sin(a)*.40,2.66,Math.cos(a)*.40,{p:hat});put(SP(.05),i%2?'#F0605A':'#4C8DF0',Math.sin(a)*.41,2.82,Math.cos(a)*.41,{p:hat})}}};
H.flowers=()=>{for(let i=0;i<10;i++){const a=i/10*6.283,x=Math.sin(a)*.62,z=Math.cos(a)*.58-.02;put(SP(.07),'#FFE48A',x,2.32,z,{p:hat});for(let k=0;k<5;k++){const b=k/5*6.283;put(SP(.055),['#FF8FC0','#FFFBF0','#B79CF0'][i%3],x+Math.cos(a)*Math.cos(b)*.10,2.32+Math.sin(b)*.10,z-Math.sin(a)*Math.cos(b)*.10,{p:hat})}}};
H.straw=()=>{put(new THREE.CylinderGeometry(1.02,1.08,.06,36),'#F2D08A',0,2.26,-.02,{p:hat,r:[-.06,0,0]});put(new THREE.SphereGeometry(.60,28,14,0,6.284,0,1.5),'#F6DB9C',0,2.24,-.02,{s:[1,.75,.94],p:hat});put(new THREE.TorusGeometry(.60,.06,10,36),'#F0605A',0,2.34,-.02,{r:[Math.PI/2,0,0],s:[1,.94,1],p:hat})};
H.phones=()=>{put(new THREE.TorusGeometry(.86,.06,10,40,Math.PI),'#22304A',0,1.72,-.05,{p:hat});[-1,1].forEach(s=>put(new THREE.CylinderGeometry(.24,.24,.18,26),'#FF6B5B',s*.88,1.66,-.05,{r:[0,0,Math.PI/2],p:hat}))};
if(H[L.hat])H[L.hat]();
const ez=.70,GL={glasses(){const m=mat('#22304a',.05),w=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.2});[-1,1].forEach(s=>{put(new THREE.TorusGeometry(.225,.032,10,32),m,s*.305,1.60,ez,{r:[-.04,s*.34,0]});put(new THREE.CircleGeometry(.21,28),w,s*.305,1.60,ez,{r:[-.04,s*.34,0]}).castShadow=false});put(new THREE.TorusGeometry(.08,.026,8,14,Math.PI),m,0,1.60,ez+.075)},
stars(){const m=mat('#D6246E',.12);[-1,1].forEach(s=>{const o=starShape(.37,.22),h=starShape(.25,.15);o.holes.push(h);put(new THREE.ExtrudeGeometry(o,{depth:.04,bevelEnabled:false}),m,s*.32,1.60,ez,{r:[-.04,s*.34,0]})});put(new THREE.TorusGeometry(.06,.028,8,14,Math.PI),m,0,1.62,ez+.07)}};
if(GL[L.glasses])GL[L.glasses]();return c}
