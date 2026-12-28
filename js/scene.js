/* OffPodium opening scene. The character lives in character.js.
   To change what he says, edit SCRIPT. Times are in seconds. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const hero = $('top'), canvas = $('stage'), still = $('still'), sayBox = $('say'), words = $('words'), tail = $('tail'), spoken = $('spoken'), bar = $('bar'), skip = $('skip'), again = $('again'), hint = $('hint');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const HELLO = 'Hi! Welcome to OffPodium!', PICK = 'Where do you want to go? Pick one below!';
/* at: when it starts */
const SCRIPT = [
  { at: .3,  say: HELLO, go: 'wave' },
  { at: 2.5, say: 'Wait, let me grab my mic...', go: 'grab' },
  { at: 4.7, go: 'zoom' },
  { at: 6.5, go: 'leap' },
  { at: 7.9, say: 'Welcome to OffPodium! We help kids speak everyday English, loud and clear, at any age.', go: 'talk' },
  { at: 12,  go: 'end' }
];
const TICKLE = 'Hee hee, that tickles!', FIVE = 'High five!';
const FACES = [['happy', 'Hello there!'], ['laugh', 'Ha ha ha!'], ['surprised', 'Ooh, surprise!'], ['wink', 'Psst, speak up with me!']];

/* ---------- speech bubble and bottom bar (these work without 3D too) ---------- */
let buddy = null, talkFor = 0;
function say(text) {
  words.textContent = ''; spoken.textContent = text; sayBox.classList.remove('quiet');
  const list = text.split(' ');
  list.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.style.animationDelay = i * .13 + 's'; words.append(s, ' '); });
  talkFor = list.length * .13 + .25; bubbleH = 0;
}
const hush = () => sayBox.classList.add('quiet');
const showBar = () => { bar.classList.add('on'); hint.classList.add('off'); };
bar.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || document.querySelector(a.getAttribute('href'))) return;   // the section exists: just scroll to it
  e.preventDefault(); say(a.textContent.trim() + (a.hash === '#resources' || a.hash === '#experiences' ? ' are' : ' is') + ' coming soon!');
  if (buddy && !busy) buddy.play('cheer'); scrollTo({ top: 0 });
});
addEventListener('scroll', () => { if (scrollY > innerHeight * .4) showBar(); }, { passive: true });

/* the bubble sits over a point on the screen, and its tail points there */
let bubbleH = 0, bubbleW = 0;
function placeBubble(x, y, W) {
  if (!bubbleH) { bubbleH = sayBox.offsetHeight; bubbleW = sayBox.offsetWidth; }
  const left = Math.min(W - bubbleW - 14, Math.max(14, x - bubbleW / 2)), top = Math.max(68, y - bubbleH - 22);
  sayBox.style.transform = 'translate(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px)';
  tail.style.left = Math.min(bubbleW - 40, Math.max(40, x - left)).toFixed(1) + 'px';
}
/* how much of the world the close-up shows. The still picture in style.css uses the same numbers */
const closeUp = (W, H) => { const h = Math.max(3.45, 2.12 / (W / H)); return { h, bottom: .42 }; };
placeBubble(hero.clientWidth / 2, 0, hero.clientWidth);

let busy = true;
function noThree() {                       // no 3D on this device: his picture, his words and the bar
  still.classList.remove('off'); busy = false; skip.hidden = true; showBar(); say(PICK); placeBubble(hero.clientWidth / 2, 0, hero.clientWidth);
  document.querySelectorAll('[data-tap]').forEach(b => { b.hidden = true; });
  addEventListener('resize', () => { bubbleH = 0; placeBubble(hero.clientWidth / 2, 0, hero.clientWidth); });
}
skip.addEventListener('click', () => { if (!buddy) { showBar(); say(PICK); skip.hidden = true; skipped = true; } });
let skipped = false;
if (!window.THREE || !window.BuddyWorld) { noThree(); return; }

/* ---------- renderer ---------- */
let R;
try { R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { noThree(); return; }
R.outputEncoding = THREE.sRGBEncoding;
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); canvas.classList.remove('on'); noThree(); });
const { ACTS, MOODS, createCharacter, createFX, tools: { lin, key, smooth } } = window.BuddyWorld;
const V = (x, y, z) => new THREE.Vector3(x, y, z), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * t * (t * (t * 6 - 15) + 10);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .2, 60);
scene.background = lin('#1d1129'); scene.fog = new THREE.Fog(lin('#2b1b3d'), 16, 42);
scene.add(new THREE.HemisphereLight(lin('#efe2ff'), lin('#7a4a78'), .68));
const sun = new THREE.DirectionalLight(lin('#ffe9c4'), .82); sun.position.set(-3, 7, 8); scene.add(sun);

/* ---------- the stage ---------- */
const TOP = 1.5, FRONT = 2.1;              // stage height, and how far forward it comes
const mat = (hex, o) => new THREE.MeshLambertMaterial(Object.assign({ color: lin(hex) }, o));
const add = (g, m, x, y, z, p) => { const o = new THREE.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); (p || scene).add(o); return o; };
/* velvet curtain: soft folds in one sheet, darker in the valleys */
function curtain(w, h, folds, deep, dark, light) {
  const nx = folds * 8, g = new THREE.PlaneGeometry(w, h, nx, 6), P = g.attributes.position, c = [], a = lin(dark), b = lin(light), q = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const u = P.getX(i) / w * folds * Math.PI * 2, y = P.getY(i) / h + .5, s = Math.sin(u + Math.sin(u * .37) * .8); P.setZ(i, s * deep * (1.15 - y * .4)); q.copy(a).lerp(b, Math.pow(s * .5 + .5, 1.4) * lerp(1, .45, y)); c.push(q.r, q.g, q.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return new THREE.Mesh(g, mat('#ffffff', { vertexColors: true, side: THREE.DoubleSide }));
}
const back = curtain(34, 20, 30, .30, '#2c1840', '#7b4596'); back.position.set(0, TOP + 9.8, -3.4); scene.add(back);
for (const s of [-1, 1]) { const c = curtain(11, 20, 15, .26, '#8f2e35', '#ff6b5b'); c.position.set(s * 9.9, 9.8, .5); scene.add(c); }
/* floor in front of the stage */
add(new THREE.PlaneGeometry(60, 40).rotateX(-Math.PI / 2), mat('#4b2d63'), 0, 0, 12);
/* the stage itself: rounded corners, coral front, wooden top */
const plan = (w, d, r) => { const s = new THREE.Shape(); s.moveTo(-w, -6); s.lineTo(-w, d - r); s.quadraticCurveTo(-w, d, -w + r, d); s.lineTo(w - r, d); s.quadraticCurveTo(w, d, w, d - r); s.lineTo(w, -6); return s; };
const slab = (w, d, h) => new THREE.ExtrudeGeometry(plan(w, d, 1.3), { depth: h, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 10 }).rotateX(Math.PI / 2);
add(slab(5.2, FRONT, TOP - .28), mat('#ee5748'), 0, TOP - .22);
add(slab(5.36, FRONT + .16, .10), mat('#ffb27a'), 0, TOP - .05);
add(slab(5.36, FRONT + .16, .12), mat('#b93b3f'), 0, .17);
const planks = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: lin('#e08a58') })), pl = [];
for (let x = -5; x <= 5; x += .72) pl.push(x, TOP + .006, -3.4, x, TOP + .006, FRONT - (Math.abs(x) > 4.2 ? .6 : 0)); planks.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pl, 3)); scene.add(planks);
/* footlights */
const bulbs = [], bulbGeo = new THREE.SphereGeometry(.085, 10, 8), bulbA = new THREE.MeshBasicMaterial({ color: lin('#fff0b0') }), bulbB = new THREE.MeshBasicMaterial({ color: lin('#ffb52e') });
for (let i = 0; i < 17; i++) { const x = (i - 8) * .5; for (const y of [TOP - .30, .32]) bulbs.push(add(bulbGeo, bulbA, x, y, FRONT + .10)); }
/* the name, painted once the font is ready */
const sign = document.createElement('canvas'); sign.width = 1024; sign.height = 224;
const signTex = new THREE.CanvasTexture(sign); signTex.encoding = THREE.sRGBEncoding; signTex.anisotropy = 4;
add(new THREE.PlaneGeometry(3.5, .766), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }), 0, .80, FRONT + .075);
function paintSign() { const x = sign.getContext('2d'); x.clearRect(0, 0, 1024, 224); x.font = '700 206px Fredoka, "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#8f2430'; x.fillText('OffPodium', 512, 126, 1000); x.fillStyle = '#fff7ea'; x.fillText('OffPodium', 512, 114, 1000); signTex.needsUpdate = true; }
paintSign(); if (document.fonts) document.fonts.load('700 100px Fredoka').then(paintSign, () => {});
/* paper stars on strings */
const starGeo = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = i % 2 ? .15 : .30; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .05, bevelThickness: .04, bevelSegments: 2 }); })();
const hung = [[-2.1, 7.4, '#ffc93c'], [2.3, 8.3, '#38b6ee'], [-3.6, 9.4, '#ff6b5b'], [.5, 10.1, '#ffc93c'], [3.7, 6.7, '#ffc93c'], [-1.1, 12.2, '#38b6ee'], [2.0, 12.6, '#ff6b5b'], [-3.9, 6.1, '#38b6ee']].map(([x, y, c], i) => { const g = new THREE.Group(); g.position.set(x, 19, -1.6 + (i % 3) * .4); scene.add(g); add(starGeo, mat(c, { emissive: lin(c), emissiveIntensity: .28 }), 0, y - 19, 0, g).scale.setScalar(1.15); add(new THREE.CylinderGeometry(.012, .012, 19 - y), mat('#b79acb'), 0, (y - 19) / 2, 0, g); return g; });
/* the spotlight: a soft beam that follows him, and the pool it makes */
const beam = add(new THREE.CylinderGeometry(.35, 2.1, 1, 40, 1, true).translate(0, -.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  vertexShader: 'varying float h;varying vec3 n,v;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader: 'varying float h;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.90,.66)*e*(.035+.17*h)*smoothstep(0.,.18,h),1.);}' })); beam.renderOrder = 5;
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.62, 'rgba(255,255,255,.72)'); g.addColorStop(.8, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const pool = add(new THREE.PlaneGeometry(5, 4.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTex, color: lin('#ffdf9a'), transparent: true, opacity: .42, depthWrite: false, blending: THREE.AdditiveBlending }));
const halo = add(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: glowTex, color: lin('#c06a9a'), transparent: true, opacity: .30, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), 0, TOP + 2.2, -2.7);

/* ---------- the character, his mic and his extra moves ---------- */
Object.assign(MOODS, {                     // happy and surprised are already his
  laugh: { lids: 0, arch: 1, browY: .8, browTilt: .22, mouthW: .30, smile: .13, open: .36, smirk: 0, tongue: 1, cheek: 1.1, lean: -.05, armL: .2, armR: .2, ear: .9, bob: .8 },
  hello: Object.assign({}, MOODS.happy, { armL: .30, armR: .30, armLf: -.55, armRf: -.55, ear: .8 }),   // paws up, so his hands show in the close-up
  wink: { lids: 1, pupil: 1.06, browY: .4, browTilt: .1, browLift: .5, mouthW: .24, smile: .20, open: .12, tongue: 1, smirk: .12, cheek: 1, tilt: .14, ear: .9 }
});
buddy = createCharacter('Buddy', 'classic'); scene.add(buddy.group);
const fx = createFX(scene); buddy.onfx = n => fx.play(buddy, n);
const mic = new THREE.Group(); {
  add(new THREE.CylinderGeometry(.062, .046, .40, 14), mat('#2b1b3d', { emissive: lin('#2b1b3d'), emissiveIntensity: .5 }), 0, 0, 0, mic);
  add(new THREE.CylinderGeometry(.085, .068, .07, 14), mat('#ffc93c', { emissive: lin('#ffc93c'), emissiveIntensity: .2 }), 0, .21, 0, mic);
  add(new THREE.SphereGeometry(.125, 16, 12), new THREE.MeshStandardMaterial({ color: lin('#d9d3e6'), roughness: .5, metalness: .1, emissive: lin('#8b83a0'), emissiveIntensity: .25 }), 0, .32, 0, mic);
  const s = buddy.shoulder, h = buddy.hand, from = V(-(h[0] - s[0]), h[1] - s[1], h[2] - s[2]).normalize(), to = V(buddy.micAt[0] + s[0], buddy.micAt[1] - s[1], buddy.micAt[2] - s[2]).normalize();
  const turn = new THREE.Quaternion().setFromUnitVectors(from, to).invert(), aim = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(.30, .66, .62).normalize());
  mic.quaternion.copy(turn).multiply(aim); mic.position.set(-h[0], h[1], h[2] + .05); mic.visible = false; buddy.handPin(1).add(mic);
}
const setMic = on => { mic.visible = on; buddy.micArm(on); };
/* X is his pose: rise off the ground, sink into the knees, bend, nod, arms out (aL aR), arms forward (fL fR) */
ACTS.grabMic = { time: 2.0, run(t, X, o, me) {
  me.face(t < .45 ? 'surprised' : t < 1.2 ? 'curious' : 'proud');
  X.rise = key(t, .3, 0, .42, .10, .75, -1.42, 1.18, -1.42, 1.42, .16, 1.62, 0); X.bend = key(t, .35, 0, .7, .2, 1.15, .2, 1.4, -.1, 1.7, 0); X.nod = key(t, .1, 0, .3, .3, 1.2, .3, 1.42, -.2, 1.7, 0);
  X.tip = t > .7 && t < 1.2 ? Math.sin(t * 34) * .12 : 0; X.aL = X.aR = key(t, 0, 0, .3, .7, .8, 0, 1.2, 0, 1.45, 1.1, 1.8, 0); X.sq = key(t, 1.2, 0, 1.4, .10, 1.62, -.06, 1.85, 0);
  if (t > 1.1 && !o.a) { o.a = 1; setMic(true); buddy.micArm(false); } if (t > 1.45 && !o.b) { o.b = 1; buddy.micArm(true); me.fx('spark'); } } };
ACTS.leap = { time: 1.35, run(t, X, o, me) {
  me.face(t < .42 ? 'curious' : t < 1.0 ? 'excited' : 'laugh');
  X.sink = key(t, 0, 0, .34, 1.15, .44, 0, 1.0, 0, 1.08, .8, 1.3, 0); X.sq = key(t, 0, 0, .34, -.13, .46, .14, .8, .05, 1.0, .08, 1.06, -.12, 1.3, 0); X.bend = key(t, 0, 0, .34, .35, .5, -.12, .95, .12, 1.3, 0);
  X.aR = key(t, 0, 0, .34, -.5, .5, 1.35, .95, 1.1, 1.3, 0); X.aL = 0; X.kL = key(t, .4, 0, .65, -.8, 1.0, 0); X.kR = key(t, .4, 0, .65, .6, 1.0, 0); } };
ACTS.five = { time: 1.15, run(t, X, o, me) {
  me.face('laugh'); buddy.highFive(key(t, .10, 0, .30, 1.06, .40, .96, .74, 1, 1.05, 0)); X.aR = key(t, 0, 0, .10, -.2, .2, 0); X.turn = key(t, .1, 0, .3, -.12, .8, -.10, 1.1, 0); X.rise = key(t, .1, 0, .30, .14, .5, 0); X.sq = key(t, 0, 0, .1, -.06, .28, .08, .5, -.04, .7, 0); X.tip = key(t, 0, 0, .3, -.10, .8, -.06, 1.1, 0);
  if (t > .30 && !o.a) { o.a = 1; stars(buddy.handAt(0), 9); } }, end() { buddy.highFive(0); } };
ACTS.giggle = { time: 1.3, run(t, X, o, me) { me.face('laugh'); X.tip = Math.sin(t * 13) * .09 * (1 - t / 1.4); X.sink = .25 * key(t, 0, 0, .2, 1, .9, 1, 1.25, 0); X.sq = Math.sin(t * 22) * .025; X.nod = key(t, 0, 0, .2, .14, .9, .08, 1.2, 0); } };

/* ---------- camera ---------- */
let W = 1, H = 1; const shots = { close: {}, wide: {}, end: {} }, HOME = V(0, TOP, 0), LAND = V(0, 0, 5.2), tan = Math.tan(18 * Math.PI / 180);
function frame() {
  W = hero.clientWidth; H = hero.clientHeight; const a = W / H, tall = a < 1;
  cam.aspect = a; cam.updateProjectionMatrix(); R.setPixelRatio(ratio); R.setSize(W, H, false); bubbleH = 0;
  const c = closeUp(W, H), d = c.h / 2 / tan;
  shots.close = { p: V(0, TOP + 1.25, d + .35), l: V(0, TOP + c.bottom + c.h / 2, .35) };
  /* wide: the whole stage, name and all */
  const w = Math.max(7.6, (tall ? 5.9 : 10.5) / a), dw = w / 2 / tan;
  shots.wide = { p: V(0, 3.6, FRONT + dw), l: V(0, tall ? Math.max(2.9, w * .33) : 3.05, 0) };
  /* end: he is down in front on the right, the name still showing on the left */
  LAND.x = tall ? 2.72 : 3.1; const e = Math.max(6.0, (tall ? 5.3 : 7.6) / a), de = e / 2 / tan, cx = tall ? 1.32 : 1.0;
  shots.end = { p: V(cx, 3.3, LAND.z + de), l: V(cx, e / 2 - Math.max(.95, 112 / H * e), LAND.z) };
}
let shot = 'close', from = null, shotT = 1, shotTime = 1; const camP = V(0, 0, 0), camL = V(0, 0, 0);
const cut = n => { shot = n; from = null; shotT = 1; }, glide = (n, s) => { from = { p: camP.clone(), l: camL.clone() }; shot = n; shotT = 0; shotTime = s; };

/* ---------- the show ---------- */
let clock = 0, next = 0, air = -1, saidAt = 0;
const on = {
  wave() { buddy.play('wave'); },
  grab() { buddy.wink(false); faceT = 0; buddy.play('grabMic'); },
  zoom() { hush(); hint.classList.add('off'); glide('wide', 1.75); },
  leap() { buddy.play('leap'); air = 0; },
  talk() { buddy.setMood('laugh'); setTimeout(() => { if (!buddy.acting) buddy.setMood('happy'); }, 900); },
  end: finish
};
function start() {
  clock = 0; next = 0; air = -1; busy = true; buddy.stop(); setMic(false); buddy.wink(false); buddy.setMood('happy'); buddy.talk(false); buddy.contact.visible = true; fx.clear();
  buddy.group.position.copy(HOME); cut('close'); hush(); bar.classList.remove('on'); hint.classList.remove('off'); skip.hidden = false; again.hidden = true;
}
function finish() {
  const skippedAhead = shot !== 'end'; next = SCRIPT.length; busy = false; air = -1;
  if (skippedAhead) { buddy.stop(); buddy.wink(false); }
  buddy.contact.visible = true; setMic(true); buddy.group.position.copy(LAND); if (shot !== 'end') cut('end'); buddy.setMood('happy');
  say(PICK); showBar(); const f = document.activeElement === skip; skip.hidden = true; again.hidden = false; if (f) again.focus();
}
skip.addEventListener('click', finish); again.addEventListener('click', () => { start(); skip.focus({ preventScroll: true }); });
function show(dt) {
  clock += dt;
  while (next < SCRIPT.length && clock >= SCRIPT[next].at) { const s = SCRIPT[next++]; if (s.say) say(s.say); on[s.go](); }
  if (air >= 0) {                          // the jump: crouch, a high arc, land with a puff
    air += dt; const u = clamp((air - .40) / .62, 0, 1);
    buddy.group.position.set(lerp(HOME.x, LAND.x, u), lerp(HOME.y, 0, u) + 4 * 1.55 * u * (1 - u), lerp(HOME.z, LAND.z, u)); buddy.contact.visible = u === 0 || u === 1;
    if (air > .34 && shot !== 'end') glide('end', 1.25);
    if (u === 1) { air = -1; buddy.land(); fx.play(buddy, 'bump'); jolt = 1; }
  }
}
let jolt = 0;

/* ---------- tapping him ---------- */
let faceN = 0, faceT = 0; const tmp = V(0, 0, 0), look = V(0, 0, 0); let lookT = 0;
function stars(p, n) { const d = tmp.copy(cam.position).sub(p).normalize(), k = shot === 'close' ? .8 : 1.15; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.random() * .5; fx.pop('star', p.clone().addScaledVector(d, .45), V(Math.cos(a) * 2.1 * k, Math.sin(a) * 2.0 * k + .9, .3), { size: (.16 + Math.random() * .14) * k, life: .85, g: 2.6, rot: 1 }); } }
function tap(what, p, side) {
  if (!buddy) return; const show = busy && (buddy.acting === 'grabMic' || buddy.acting === 'leap' || shot !== 'close');   // mid-trick: stars only
  if (what !== 'hands') stars(p || (what === 'ears' ? buddy.earAt(side || 0) : buddy.headAt()), what ? 9 : 5);
  if (!what || show) { if (what === 'ears') { buddy.flapEar(0); buddy.flapEar(1); } return; }
  buddy.wink(false);
  if (what === 'ears') { buddy.flapEar(side || 0); setTimeout(() => buddy.flapEar(side ? 0 : 1), 90); buddy.play('giggle'); say(TICKLE); }
  else if (what === 'hands') { buddy.play('five'); say(FIVE); }
  else { buddy.stop(); faceN = (faceN + 1) % FACES.length; const f = FACES[faceN]; buddy.setMood(f[0]); buddy.wink(f[0] === 'wink'); buddy.spring(1.6); say(f[1]); faceT = f[0] === 'happy' ? 0 : 3.2; }
}
document.querySelectorAll('[data-tap]').forEach(b => b.addEventListener('click', () => tap(b.dataset.tap)));
const px = (v, o) => { v.project(cam); o.x = (v.x + 1) / 2 * W; o.y = (1 - v.y) / 2 * H; return o; };
function hit(x, y) {                       // which part of him is under the finger
  const g = buddy.group, unit = H / (2 * tan * Math.max(1, cam.position.distanceTo(tmp.copy(g.position).setY(g.position.y + 1.6)))), o = {};
  const near = (v, r) => { px(v, o); return Math.hypot(o.x - x, o.y - y) < Math.max(r * unit, 24); };
  for (const i of [0, 1]) if (near(buddy.handAt(i, V(0, 0, 0)), .27)) return ['hands', i];
  const h = buddy.headAt(V(0, 0, 0)); h.y += .32; const face = near(h, .74);
  for (const i of [0, 1]) if (near(buddy.earAt(i, V(0, 0, 0)), .42) && !(face && y > o.y + .3 * unit)) return ['ears', i];
  if (face || near(V(g.position.x, g.position.y + .75, g.position.z + .3), .5)) return ['face'];
  return null;
}
const spot = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const ray = new THREE.Vector3();
const pointAt = (x, y, z) => { ray.set(x / W * 2 - 1, 1 - y / H * 2, .5).unproject(cam).sub(cam.position); return ray.multiplyScalar((z - cam.position.z) / ray.z).add(cam.position).clone(); };
canvas.addEventListener('click', e => { const [x, y] = spot(e), h = hit(x, y); tap(h && h[0], pointAt(x, y, buddy.group.position.z + .8), h && h[1]); });
const follow = e => { const [x, y] = spot(e); look.copy(pointAt(x, y, buddy.group.position.z + 2.1)); lookT = 2.2; buddy.lookAt(look); if (e.pointerType === 'mouse') canvas.style.cursor = hit(x, y) ? 'pointer' : ''; };
canvas.addEventListener('pointermove', follow, { passive: true }); canvas.addEventListener('pointerdown', follow, { passive: true });

/* ---------- every frame ---------- */
let ratio = Math.min(devicePixelRatio || 1, 2), raf = 0, last = 0, seen = true, slow = 0, count = 0, T = 0;
function step(dt) {
  T += dt; show(dt);
  talkFor -= dt; buddy.talk(talkFor > 0 && !sayBox.classList.contains('quiet') && buddy.acting !== 'giggle');
  if (lookT > 0 && (lookT -= dt) <= 0) buddy.lookAt(null);
  if (faceT > 0 && (faceT -= dt) <= 0 && !buddy.acting) { buddy.wink(false); buddy.setMood('happy'); }
  if (shot === 'close' && !buddy.acting && buddy.mood === 'happy') buddy.setMood('hello');
  /* camera */
  const s = shots[shot]; shotT = Math.min(1, shotT + dt / shotTime); const e = ease(shotT);
  if (from && shotT < 1) { camP.lerpVectors(from.p, s.p, e); camL.lerpVectors(from.l, s.l, e); } else { camP.copy(s.p); camL.copy(s.l); }
  cam.position.copy(camP); jolt = Math.max(0, jolt - dt * 3.2); if (!calm.matches) { cam.position.y += Math.sin(jolt * 19) * jolt * .07; cam.position.x += Math.sin(T * .5) * .05; } cam.lookAt(camL); cam.updateMatrixWorld();
  for (let left = dt; left > .001; left -= .04) buddy.update(Math.min(left, .04), cam);
  buddy.group.updateMatrixWorld(true); fx.update(dt);
  /* lights follow him */
  const g = buddy.group.position; pool.position.set(g.x, (g.z < FRONT + .1 ? TOP : 0) + .02, g.z + .1); beam.position.set(g.x * .35, 15, g.z - 1.5); tmp.set(g.x, Math.min(g.y, TOP), g.z).sub(beam.position); const len = tmp.length(); beam.quaternion.setFromUnitVectors(V(0, -1, 0), tmp.normalize()); beam.scale.set(1, len, 1);
  if (!calm.matches) { hung.forEach((h, i) => { h.rotation.z = Math.sin(T * .8 + i * 1.7) * .012; h.children[0].rotation.y = Math.sin(T * .7 + i) * .7; }); bulbs.forEach((b, i) => { b.material = ((i >> 1) + Math.floor(T * 2.2)) % 2 ? bulbA : bulbB; }); }
  /* bubble over his head, steady while he bounces */
  tmp.set(g.x, g.y + 3.0, g.z); const o = px(tmp, {}); placeBubble(o.x, o.y, W);
}
const draw = () => R.render(scene, cam);
function loop(now) {
  raf = requestAnimationFrame(loop); const ms = now - last; last = now; if (!seen || ms <= 0) return; step(Math.min(.1, ms / 1000)); draw();
  /* a slow phone gets fewer pixels, so the movement stays smooth */
  if (ms < 200 && ++count > 20) { slow += ms; if (count === 65) { if (slow / 45 > 23 && ratio > .8) { ratio = Math.max(.8, ratio * .8); R.setPixelRatio(ratio); R.setSize(W, H, false); } count = 20; slow = 0; } }
}
frame(); start(); step(.001); draw();
addEventListener('resize', () => { frame(); if (shot === 'end' && air < 0) buddy.group.position.copy(LAND); });
new IntersectionObserver(x => { seen = x[0].isIntersecting; last = performance.now(); }).observe(hero);
canvas.classList.add('on'); still.classList.add('off');
if (calm.matches || skipped) finish();     // people who ask for less motion go straight to the end
raf = requestAnimationFrame(t => { last = t; loop(t); });
window.offPodium = { cam, step, draw, hit, tap, finish, start, stop: () => cancelAnimationFrame(raf), get buddy() { return buddy; }, info: () => ({ clock, shot, ratio, tris: R.info.render.triangles, calls: R.info.render.calls }) };   // for testing
})();
