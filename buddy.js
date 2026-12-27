/* ==========================================================================
   BUDDY for the OffPodium website. Needs three.js r128 on the page first.
   This is the same Buddy as in "Buddy and His World": same shape, colours,
   moods and actions. The other characters are left out to keep it light.

     const buddy = createCharacter('Buddy', 'classic');
     scene.add(buddy.group);
     each frame: buddy.update(dt, camera);
     buddy.setMood('happy');  buddy.play('wave');

   Added for the website (marked WEBSITE below): wink, flapEar, micArm,
   handPin, highFive, earAt, handAt.
   ========================================================================== */
(function () {
'use strict';
const PALETTES = {
  buddy: {
    body: '#3BA7F5', belly: '#FFF3D6', accent: '#FF6B5B', dark: '#1E2A4A',
    earInner: '#A9DBFF', shade: '#7C9BE0', rim: '#D6F0FF', brow: '#2467B8',
    irisDeep: '#3A1C2E', iris: '#A8502F', irisGlow: '#FFB45E',
    cheek: '#FF8E86', mouth: '#8E2C45', tongue: '#FF8E86'
  }
};
const CHARACTERS = { Buddy: { palette: 'buddy', shape: 'buddy', rest: 'happy' } };

/* lids: 1 wide open, 0 shut. arch: 1 turns shut eyes into a happy ^ ^.
   armL / armR: how far each arm lifts, in radians. ear: 1 pricked up, 0 relaxed. */
const MOODS = {
  happy:     { lids: .94, arch: 0, slant: 0, pupil: 1,    browY: 0,   browTilt: .16, browLift: 0,
               mouthW: .21, smile: .16, open: 0,   round: 0,  smirk: .03, tongue: 0, cheek: .70,
               lean: 0,   tilt: 0,    twist: 0,    armL: -.22, armR: -.22, armLf: 0, armRf: 0, ear: .5, bob: 0, shake: 0, pant: 0, sink: 0 },
  listening: { lids: 1,   pupil: 1.08, browY: .7,  browTilt: .24, browLift: .5, mouthW: .13, smile: .10, open: .10, round: .8, smirk: 0, cheek: .60,
               lean: .16, tilt: -.16, twist: -.06, armL: -.05, armR: .98, armLf: -.25, armRf: -.10, ear: 1 },
  excited:   { lids: 0,   arch: 1, browY: .9, browTilt: .22, mouthW: .31, smile: .13, open: .39, smirk: 0, tongue: 1, cheek: 1,
               lean: -.05, armL: .92, armR: .92, armLf: -.1, armRf: -.1, ear: .9, bob: 1 },
  proud:     { lids: .84, slant: .05, browY: .3, browTilt: .02, browLift: .3, mouthW: .24, smile: .20, smirk: .10, cheek: .9, lean: -.12, armL: .12, armR: .12, armLf: .5, armRf: .5, ear: .9 },
  surprised: { lids: 1,   pupil: .74, browY: 1.5, browTilt: .1, mouthW: .12, smile: 0, open: .26, round: 1, smirk: 0, lean: -.10, armL: .45, armR: .45, armLf: -.3, armRf: -.3, ear: 1 },
  curious:   { lids: 1,   pupil: 1.05, browY: .5, browTilt: .1, browLift: .9, mouthW: .13, smile: .08, smirk: .12, lean: .08, tilt: .17, armR: .30, armRf: -.7, ear: .85 },
  shy:       { lids: .92, slant: -.12, pupil: 1.12, browY: .3, browTilt: .42, mouthW: .13, smile: .10, smirk: .10, cheek: 1.25, lean: .07, tilt: .14, twist: .14, armL: -.12, armR: -.12, armLf: -.55, armRf: -.55, ear: .15 },
  sad:       { lids: .94, slant: -.24, pupil: 1.14, browY: .35, browTilt: .62, mouthW: .17, smile: -.15, smirk: 0, cheek: .5, lean: .17, armL: -.30, armR: -.30, ear: -.5, sink: .4 },
  scared:    { lids: 1, slant: -.08,  pupil: .62, browY: .9, browTilt: .60, mouthW: .20, smile: -.06, open: .13, round: .2, smirk: 0, cheek: .3, lean: -.08, armL: .15, armR: .15, armLf: -1.0, armRf: -1.0, ear: -.6, shake: 1, sink: .5 },
  hurt:      { lids: 0,   arch: -.35, browY: -.2, browTilt: .75, mouthW: .24, smile: -.12, open: .22, round: 0, smirk: .08, cheek: 1.1, lean: .10, tilt: .12, armL: .62, armR: .10, armLf: -.8, armRf: -1.0, ear: -.7, shake: .55, sink: .7 },
  tired:     { lids: .52, slant: -.16, pupil: 1.02, browY: -.1, browTilt: .45, mouthW: .17, smile: -.02, open: .15, round: .6, smirk: 0, tongue: .8, cheek: 1, lean: .24, armL: -.34, armR: -.34, armLf: -.25, armRf: -.25, ear: -.7, pant: 1, sink: .5 },
  angry:     { lids: .86, slant: .34, pupil: .86, browY: -.7, browTilt: -.62, mouthW: .24, smile: -.13, open: .10, round: 0, smirk: 0, cheek: 1.2, lean: .06, armL: .05, armR: .05, ear: -.5, shake: .25 },
  crying:    { lids: 0,   arch: -.45, browY: .5, browTilt: .75, mouthW: .33, smile: -.10, open: .50, round: .35, smirk: 0, tongue: 1, cheek: 1.4, ear: -.7 },
  hungry:    { lids: .84, slant: -.16, pupil: 1.14, browY: .3, browTilt: .5, mouthW: .20, smile: -.03, open: .10, round: .3, smirk: 0, tongue: .9, cheek: .5, ear: -.4 },
  bloated:   { lids: .56, slant: -.08, browY: .2, browTilt: .4, mouthW: .13, smile: -.05, open: 0, smirk: .06, cheek: 1.1, lean: -.10, armL: .10, armR: .10, ear: -.3 },
  bliss:     { lids: 0,   arch: 1, browY: .5, browTilt: .2, mouthW: .20, smile: .17, open: 0, smirk: 0, cheek: 1.2, ear: .4 },
  grumpy:    { lids: .62, slant: .22, browY: -.3, browTilt: -.42, mouthW: .20, smile: -.13, smirk: 0, cheek: .4, lean: .04, armL: -.2, armR: -.2, ear: .2 },
  sleepy2:   { lids: .55, slant: -.14, browY: 0, browTilt: .3, mouthW: .14, smile: .08, smirk: 0, cheek: .8, tilt: .08, ear: .1 },
  sleeping:  { lids: 0,   arch: -.1, browY: -.1, browTilt: .22, mouthW: .10, smile: .03, open: .06, round: 1, smirk: 0, cheek: .9, ear: -.5 },
  /* resting faces for the side characters */
  nervous:   { lids: 1,   slant: -.10, pupil: .88, browY: .5, browTilt: .5, mouthW: .17, smile: .02, open: .04, round: .2, smirk: -.10, cheek: .6, lean: .05, tilt: .06, armL: -.18, armR: -.10, armLf: -.45, armRf: -.45, ear: .2 },
  cheery:    { lids: 1,   pupil: 1.06, browY: .6, browTilt: .16, mouthW: .30, smile: .14, open: .26, tongue: 1, smirk: .04, cheek: 1, armL: .22, armR: .22, ear: .8, bob: .45 },
  amazed:    { lids: 1,   pupil: .84, browY: 1.2, browTilt: .14, mouthW: .11, smile: 0, open: .20, round: 1, smirk: 0, cheek: .7, armL: .25, armR: .25, ear: .8 },
  sassy:     { lids: .74, slant: .10, browY: .1, browTilt: -.05, browLift: .9, mouthW: .20, smile: .14, smirk: .22, cheek: .7, tilt: .10, twist: -.08, ear: .7 },
  smug:      { lids: .76, slant: .04, browY: .2, browTilt: -.10, browLift: .8, mouthW: .25, smile: .13, smirk: .24, cheek: .7, lean: -.10, tilt: -.06, armL: .06, armR: .06, armLf: .4, armRf: .4, ear: .8 },
  calm:      { lids: .72, slant: -.06, browY: .2, browTilt: .18, mouthW: .18, smile: .17, smirk: 0, cheek: .9, tilt: .05, armL: -.16, armR: -.16, armLf: -.5, armRf: -.5, ear: .6 },
  sleepy:    { lids: .10, browY: -.1, browTilt: .3, mouthW: .10, smile: .05, open: .08, round: 1, smirk: 0, lean: .10, tilt: .20, armL: -.34, armR: -.34, ear: -.4, sink: .3 }
};
const REACTIONS = { 'voice:loud': 'excited', 'voice:start': 'listening', 'quiet': 'listening', 'rest': null,
  'ouch': 'hurt', 'worn-out': 'tired', 'wow': 'surprised', 'boo': 'scared', 'well-done': 'proud', 'sad-news': 'sad', 'hmm': 'curious', 'bedtime': 'sleepy' };

/* ---------- small helpers ---------- */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rand = (a, b) => a + Math.random() * (b - a);
function seeded(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const lin = hex => new THREE.Color(hex).convertSRGBToLinear();
const calmQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

/* closed surface with no seam: fn(angle, 0..1) -> [x, y, z] */
function blob(nu, nv, fn) {
  const pos = [], idx = [];
  pos.push(...fn(0, 0));
  for (let j = 1; j < nv; j++) for (let i = 0; i < nu; i++) pos.push(...fn(i / nu * Math.PI * 2, j / nv));
  pos.push(...fn(0, 1));
  const last = 1 + (nv - 1) * nu, at = (i, j) => 1 + (j - 1) * nu + (i % nu);
  for (let i = 0; i < nu; i++) {
    idx.push(0, at(i + 1, 1), at(i, 1));
    for (let j = 1; j < nv - 1; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    idx.push(last, at(i, nv - 1), at(i + 1, nv - 1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  /* make sure it faces outwards whichever way fn was drawn */
  let vol = 0; const c = [0, 1, 2].map(k => { let t = 0; for (let i = k; i < pos.length; i += 3) t += pos[i]; return t / (pos.length / 3); });
  for (let i = 0; i < idx.length; i += 3) { const [p, q, r] = [0, 1, 2].map(n => [0, 1, 2].map(k => pos[idx[i + n] * 3 + k] - c[k])); vol += p[0] * (q[1] * r[2] - q[2] * r[1]) + p[1] * (q[2] * r[0] - q[0] * r[2]) + p[2] * (q[0] * r[1] - q[1] * r[0]); }
  if (vol < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* one geometry out of several, each with one colour (or a colour per vertex) */
function merge(parts) {
  const pos = [], nor = [], col = [], idx = [];
  for (const [g, c] of parts) {
    const base = pos.length / 3, p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i));
      const k = typeof c === 'function' ? c(p.getX(i), p.getY(i), p.getZ(i)) : c;
      col.push(k.r, k.g, k.b);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
    else for (let i = 0; i < p.count; i++) idx.push(base + i);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.setIndex(idx);
  return out;
}
/* ---------- one-piece sculpting ----------
   The whole body is one soft skin. Each part below is a rounded volume, the
   volumes melt into each other like clay, and the result is turned into a single
   mesh with bones inside. That is why no joins or separate shapes show. */
const melt = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const egg = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = Math.hypot(a, b, d), k1 = Math.hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const limb = (x, y, z, a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - lerp(ra, rb, h); };

const starShape = (R, r) => { const p = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, q = i % 2 ? r : R; p[i ? 'lineTo' : 'moveTo'](Math.sin(a) * q, Math.cos(a) * q); } return new THREE.ExtrudeGeometry(p, { depth: R * .16, bevelEnabled: true, bevelSize: R * .14, bevelThickness: R * .14, bevelSegments: 2, curveSegments: 4 }); };
const ROCKS = Array.from({ length: 22 }, (_, i) => { const y = 1 - (i + .5) / 11, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * q, y, Math.sin(a) * q]; });
/* a boulder: a ball with flat faces cut into it */
const rock = (x, y, z, c, r, round, seed) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2]; let m = -9; for (let i = 0; i < 22; i++) { const n = ROCKS[i], h = .86 + .14 * Math.abs(Math.sin(i * 12.9 + seed * 7.7)), v = a * n[0] + b * n[1] + d * n[2] - h; m = m < -8 ? v : -melt(-m, -v, .10); } return m * Math.min(...r); };
/* The shapes. x is mirrored, so one arm, leg and ear describe both. */
const SHAPES = {
  buddy: {
    neck: 1.06, hip: .42, shoulder: [.33, .93, .02], ear: [.40, 2.16, -.04], leg: [.20, .42, 0], min: [-1.35, -.06, -.85], max: [1.35, 3.05, 1.02],
    head(x, y, z, rx) {
      let d = egg(x, y, z, [0, 1.76, 0], [.87, .66, .74]);
      d = melt(d, egg(x, y, z, [.40, 1.53, .10], [.50, .40, .54]), .30);          // mochi cheeks
      d = melt(d, egg(x, y, z, [0, 1.43, .50], [.24, .15, .22]), .22);            // the smallest hint of a muzzle
      d = melt(d, limb(x, y, z, [.78, 1.50, 0], [1.03, 1.40, -.02], .15, .062), .14); // cheek fluff
      d = melt(d, limb(x, y, z, [.74, 1.40, 0], [.92, 1.225, -.02], .14, .060), .13);
      const curl = melt(limb(rx, y, z, [-.05, 2.28, .10], [-.02, 2.52, .20], .17, .115), limb(rx, y, z, [-.02, 2.52, .20], [.17, 2.60, .25], .115, .058), .10);
      d = melt(d, curl, .14);                                                     // one soft curl of hair
      return d;
    },
    ears(x, y, z) {
      const s = .50, c = Math.cos(s), n = Math.sin(s), ox = x - .40, oy = y - 2.12, u = ox * c - oy * n, v = ox * n + oy * c, w = z + .05 - .10 * v * v;
      return melt(egg(u, v, w, [0, .42, 0], [.245, .46, .125]), limb(u, v, w, [0, .55, 0], [.01, .90, 0], .15, .070), .16);
    },
    torso(x, y, z) { let d = egg(x, y, z, [0, .70, .02], [.46, .40, .40]); d = melt(d, egg(x, y, z, [0, .98, 0], [.33, .26, .28]), .16); return melt(d, egg(x, y, z, [0, .62, -.42], [.15, .15, .16]), .08); },
    arms(x, y, z) { return melt(limb(x, y, z, [.30, .95, .02], [.66, .72, .08], .115, .135), egg(x, y, z, [.70, .69, .09], [.155, .15, .145]), .08); },
    legs(x, y, z) { const d = melt(limb(x, y, z, [.20, .46, 0], [.23, .22, .01], .175, .175), egg(x, y, z, [.245, .13, .09], [.205, .155, .285]), .10); return Math.max(d, .012 - y); },
    cheek: [.555, 1.375, .135, .085],
    face: { eyes: [[.365, 1.565], [-.365, 1.565]], eyeSize: .232, mouthY: 1.335, mouthSize: .42, nose: 1, brow: [.345, 1.895, .082] },
    paint: `        /* pale face, dipping between the brows */
        float dip = 0.10 * exp(-ax * ax * 60.0);
        float fm = sup(vec2(ax / 0.665, (o.y - 1.485 + dip * step(1.485, o.y)) / 0.335), 2.5);
        float face = front * (1.0 - smoothstep(0.965, 1.02, fm)) * step(1.08, o.y);
        /* tummy */
        float tm = sup(vec2(ax / 0.285, (o.y - 0.70) / 0.31), 2.2), tum = front * (1.0 - smoothstep(0.95, 1.03, tm));
        /* cheek fluff tips */
        float fl = 1.0 - smoothstep(0.86, 1.12, length((vec2(ax, o.y) - vec2(1.06, 1.32)) / vec2(0.19, 0.23)));
        /* ears: soft inside, coral tips */
        vec2 e = vec2(ax - 0.40, o.y - 2.12); e = vec2(e.x * 0.8776 - e.y * 0.4794, e.x * 0.4794 + e.y * 0.8776);
        float ear = step(2.18, o.y) * smoothstep(0.10, 0.22, e.y);
        float inner = ear * smoothstep(-0.03, 0.02, o.z + 0.05 - 0.10 * e.y * e.y) * (1.0 - smoothstep(0.80, 1.06, length(vec2(e.x / 0.150, (e.y - 0.42) / 0.40))));
        float tip = ear * smoothstep(0.62, 0.84, e.y);
        /* boots with a pale sole */
        float boot = 1.0 - smoothstep(0.292, 0.304, o.y), sole = 1.0 - smoothstep(0.056, 0.066, o.y);
        c = mix(c, c_belly, max(max(face, tum), fl));
        c = mix(c, c_earInner, inner); c = mix(c, c_accent, tip);
        c = mix(c, c_accent, boot); c = mix(c, c_belly, sole);
`
  }
};
const EXTRAS = {};

function sculpt(S) {
  const K = Object.assign({ arm: .11, leg: .10, ear: .15, neck: .09, earFrom: 1.9 }, S.k);
  const parts = (x, y, z) => { const a = Math.abs(x); return [S.head(a, y, z, x), S.ears(a, y, z), S.torso(a, y, z), S.arms(a, y, z), S.legs(a, y, z)]; };
  const field = (x, y, z) => { const a = Math.abs(x); let d = S.torso(a, y, z); d = melt(d, S.arms(a, y, z), K.arm); d = melt(d, S.legs(a, y, z), K.leg); let h = S.head(a, y, z, x); if (y > K.earFrom) h = melt(h, S.ears(a, y, z), K.ear); return melt(d, h, K.neck); };
  const e = .004, slope = (x, y, z) => { const gx = field(x + e, y, z) - field(x - e, y, z), gy = field(x, y + e, z) - field(x, y - e, z), gz = field(x, y, z + e) - field(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l]; };
  /* surface nets: one point per crossed cell, then each point is pulled exactly onto the skin */
  const s = S.cell || .060, n = [0, 1, 2].map(k => Math.ceil((S.max[k] - S.min[k]) / s) + 1), [nx, ny, nz] = n, f = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  const B = 5; for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) {   // WEBSITE: skip boxes that are nowhere near the skin, so he is ready sooner
    const mid = field(S.min[0] + (i0 + 2) * s, S.min[1] + (j0 + 2) * s, S.min[2] + (k0 + 2) * s), far = Math.abs(mid) > s * 6;
    for (let k = k0; k < Math.min(nz, k0 + B); k++) for (let j = j0; j < Math.min(ny, j0 + B); j++) for (let i = i0; i < Math.min(nx, i0 + B); i++) f[id(i, j, k)] = far ? mid : field(S.min[0] + i * s, S.min[1] + j * s, S.min[2] + k * s);
  }
  const cell = new Int32Array(f.length).fill(-1), pos = [], nor = [], ao = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0; for (let c = 0; c < 8; c++) if (f[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))] < 0) mask |= 1 << c;
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) { const o = c | b, A = f[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))], B = f[id(i + (o & 1), j + (o >> 1 & 1), k + (o >> 2))]; if (A < 0 !== B < 0) { const t = A / (A - B); x += lerp(c & 1, o & 1, t); y += lerp(c >> 1 & 1, o >> 1 & 1, t); z += lerp(c >> 2, o >> 2, t); m++; } }
    x = S.min[0] + (i + x / m) * s; y = S.min[1] + (j + y / m) * s; z = S.min[2] + (k + z / m) * s;
    let g; for (let r = 0; r < 3; r++) { g = slope(x, y, z); const d = clamp(field(x, y, z), -.03, .03); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; }
    cell[id(i, j, k)] = pos.length / 3; pos.push(x, y, z); nor.push(...g);
    let a = 0; for (const r of [.08, .18, .34]) a += clamp(field(x + g[0] * r, y + g[1] * r, z + g[2] * r) / r, 0, 1) / 3; ao.push(a);
  }
  const st = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = id(i, j, k); for (let q = 0; q < 3; q++) { const A = f[p] < 0, B = f[p + st[q]] < 0; if (A === B) continue; const u = st[(q + 1) % 3], v = st[(q + 2) % 3], a = cell[p], b = cell[p - u], c = cell[p - u - v], d = cell[p - v]; if (A) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); } }
  /* bones: 0 body, 1 head, 2 3 arms, 4 5 legs, 6 7 ears (right side of the screen first) */
  const si = [], sw = [];
  for (let i = 0; i < pos.length; i += 3) { const [h, r, t, a, l] = parts(pos[i], pos[i + 1], pos[i + 2]), o = pos[i] > 0 ? 0 : 1, w = [[0, t, 13], [1, h, 13], [2 + o, a + .02, 16], [4 + o, l, 16], [6 + o, r + .05, 13]].map(([b, d, k]) => [b, Math.exp(-clamp(d, -.25, 1) * k)]).sort((p, q) => q[1] - p[1]).slice(0, 4), sum = w.reduce((p, q) => p + q[1], 0); w.forEach(q => { si.push(q[0]); sw.push(q[1] / sum); }); }
  const g = new THREE.BufferGeometry(), put = (k, v, c) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, c));
  put('position', pos, 3); put('normal', nor, 3); put('ao', ao, 1); put('skinWeight', sw, 4); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setIndex(idx);
  /* where the skin is at x, y. Past the edge of the head it gives the nearest point, never a miss */
  const front = (x, y) => { let z = S.max[2] + .1, best = 9, at = 0; for (let i = 0; i < 60 && z > -.3; i++) { const d = field(x, y, z); if (d < best) { best = d; at = z; } if (d < .0008) break; z -= Math.max(d * .9, .002); } return at; };
  return { g, front, field, slope };
}

/* ---------- character materials ---------- */
const matCache = {}, rimLevel = { value: 1 };
/* soft toy finish, with every colour area painted on the one skin */
function skinMaterial(P, S, key) {
  const bl = S.belly || [0, S.neck * .64, .26, .42], u = { uRimLevel: rimLevel, uCheekOn: { value: .6 }, uHot: { value: 0 }, uGlowK: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uBloat: { value: 0 }, uPuff: { value: new THREE.Vector2() }, uBel: { value: new THREE.Vector4(...bl) }, uChk: { value: new THREE.Vector4(S.cheek[0], S.cheek[1] - .02, S.max[2] * .45, Math.max(.12, S.cheek[2] * 1.7)) } };
  for (const k of ['belly', 'cheek', 'rim', 'accent', 'earInner', 'shade', 'c5', 'c6']) u['c_' + k] = { value: lin(P[k] || '#ffffff') };
  const m = new THREE.MeshStandardMaterial({ color: lin(P.body), roughness: .72, metalness: 0, skinning: true });
  m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying vec3 vO;varying float vAo;uniform float uBloat;uniform vec2 uPuff;uniform vec4 uBel,uChk;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vO = position; vAo = ao; { vec3 b = (position - uBel.xyz) / uBel.w; vec3 pl = (position - vec3(uChk.x, uChk.yz)) / uChk.w, pr = (position - vec3(-uChk.x, uChk.yz)) / uChk.w;
        transformed += normalize(position - vec3(0.0, uBel.y, 0.0) + vec3(0.0, 0.0, 0.001)) * uBloat * uBel.w * 0.55 * exp(-dot(b, b) * 0.55) + normal * uChk.w * 0.62 * (uPuff.x * exp(-dot(pl, pl)) + uPuff.y * exp(-dot(pr, pr))); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vO;varying float vAo;uniform vec3 c_belly,c_cheek,c_rim,c_accent,c_earInner,c_shade,c_c5,c_c6;uniform float uRimLevel,uCheekOn,uHot,uGlowK;uniform vec3 uTint;
        float sup(vec2 p, float n) { return pow(pow(abs(p.x), n) + pow(abs(p.y), n), 1.0 / n); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 o = vO; float ax = abs(o.x), front = smoothstep(0.0, 0.12, o.z); vec3 c = diffuseColor.rgb;
${S.paint}
        float ck = length((vec2(ax, o.y) - vec2(${S.cheek[0].toFixed(3)}, ${S.cheek[1].toFixed(3)})) / vec2(${S.cheek[2].toFixed(3)}, ${S.cheek[3].toFixed(3)}));
        c = mix(c, c_cheek, front * uCheekOn * exp(-ck * ck * 1.5));
        c = mix(c, vec3(1.0, 0.16, 0.10), uHot * 0.55 * front * smoothstep(${(S.cheek[1] - S.cheek[3] * 5).toFixed(2)}, ${(S.cheek[1] + .4).toFixed(2)}, o.y)); c *= uTint;
        diffuseColor.rgb = c * mix(c_shade, vec3(1.0), smoothstep(0.10, 0.95, vAo));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float fr = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
        totalEmissiveRadiance += diffuseColor.rgb * uGlowK; totalEmissiveRadiance += diffuseColor.rgb * uRimLevel * (0.17 + 0.20 * fr) + c_rim * uRimLevel * 0.26 * pow(fr, 3.0);`);
  };
  m.customProgramCacheKey = () => 'skin-' + key;
  return m;
}
/* a drawing moulded onto the face. The drawing itself is code, so it blends
   between any two expressions and never goes blurry. */
function decal(vars, code, uniforms, key) {
  const m = new THREE.MeshStandardMaterial({ roughness: .45, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  m.userData.u = uniforms;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms, { uRimLevel: rimLevel });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 mp;varying vec2 vMp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMp = mp;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vMp;uniform float uRimLevel;' + vars)
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 ink = vec4(0.0); float lit = 0.0;\n' + code + '\nif (ink.a < 0.01) discard; diffuseColor = ink;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (0.17 * uRimLevel + lit);');
  };
  m.customProgramCacheKey = () => key; return m;
}
const EYE = `
  vec2 p = vMp; p.x *= uSide;                      /* + is the outer side */
  float w = 0.84, k = clamp(p.x / w, -1.0, 1.0), arc = sqrt(max(0.0, 1.0 - k * k));
  float shut = mix(-0.34 - 0.20 * (1.0 - k * k), -0.42 + 0.56 * (1.0 - k * k), uE.y);   /* blink, or a happy arch */
  float top = mix(shut, arc * 0.98 + 0.05 * k, uE.x) + uE.w * k - abs(uE.w) * 0.55, bot = mix(shut, -arc * 0.98, uE.x);
  float aa = 0.035, inx = 1.0 - smoothstep(w - aa, w, abs(p.x));
  float ball = inx * smoothstep(bot - aa, bot + aa, p.y) * (1.0 - smoothstep(top - aa, top + aa, p.y)) * smoothstep(0.02, 0.12, uE.x);
  vec2 q = p - vec2(uLook.x * uSide - 0.05, uLook.y); float r = length(q / vec2(0.70, 0.86)) / uE.z;
  vec3 col = mix(vec3(0.90, 0.93, 1.0), vec3(1.0), smoothstep(0.9, 0.2, p.y));
  float g = smoothstep(0.55, -0.75, q.y);
  vec3 ir = mix(uDeep, uIris, smoothstep(0.10, 0.75, g)); ir = mix(ir, uGlow, smoothstep(0.62, 1.0, g) * (1.0 - smoothstep(0.55, 0.95, r)));
  ir = mix(ir, uDeep, smoothstep(0.80, 0.97, r)); ir = mix(ir, uDeep * 0.6, 1.0 - smoothstep(0.36, 0.50, r));
  col = mix(col, ir, 1.0 - smoothstep(0.96, 1.02, r));
  col *= mix(0.70, 1.0, smoothstep(0.02, 0.34, top - p.y));                                /* soft shade under the lash */
  float h1 = length((p - vec2(uGlint * uSide * 0.27 + uLook.x * uSide * 0.5, 0.40 + uLook.y * 0.4)) / vec2(0.235, 0.27));
  float h2 = length((p - vec2(-uGlint * uSide * 0.27 + uLook.x * uSide * 0.5, -0.44 + uLook.y * 0.4)) / vec2(0.12, 0.13));
  float gl = max(1.0 - smoothstep(0.88, 1.06, h1), 1.0 - smoothstep(0.80, 1.10, h2)); col = mix(col, vec3(1.0), gl); lit = max(gl * 0.7, 0.10);
  /* one soft brush stroke for the lash: thin at the nose, full on the outside */
  float lash = 0.0; vec2 a0 = vec2(0.0);
  for (int i = 0; i <= 14; i++) {
    float t = float(i) / 14.0, th = mix(0.16, 3.02, t), xx = -w * cos(th), k1 = xx / w;
    float s1 = mix(-0.34 - 0.20 * (1.0 - k1 * k1), -0.42 + 0.56 * (1.0 - k1 * k1), uE.y);
    vec2 b0 = vec2(xx, mix(s1, sin(th) * 0.98 + 0.05 * k1, uE.x) + uE.w * k1 - abs(uE.w) * 0.55) + vec2(0.05, 0.03) * smoothstep(0.8, 1.0, t);
    if (i > 0) { vec2 ba = b0 - a0, pa = p - a0; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0), at = t - (1.0 - h) / 14.0;
      float wd = mix(0.030, 0.105, smoothstep(0.0, 0.62, at)) * (1.0 - 0.55 * smoothstep(0.80, 1.0, at));
      lash = max(lash, 1.0 - smoothstep(wd - aa, wd + aa, length(pa - ba * h))); }
    a0 = b0;
  }
  ink = vec4(mix(col, uDark, lash), max(ball, lash)); lit *= 1.0 - lash;`;
const MOUTH = `
  /* uM = half width, smile, open, round. uN = smirk, tongue, nose size */
  float w = uM.x, x = clamp(vMp.x, -w, w), k = x / w, arch = sqrt(max(0.0, 1.0 - k * k));
  float base = uM.y * (k * k - 0.45) + uN.x * k * 0.5;
  float up = base + arch * uM.z * mix(0.05, 0.62, uM.w), lo = base - arch * uM.z * mix(0.95, 0.62, uM.w);
  float d = 9.0; vec2 a0 = vec2(0.0), a1 = vec2(0.0);
  for (int i = 0; i <= 12; i++) {
    float th = float(i) / 12.0 * 3.14159, kk = -cos(th), sn = sin(th), bb = uM.y * (kk * kk - 0.45) + uN.x * kk * 0.5;
    vec2 b0 = vec2(kk * w, bb + sn * uM.z * mix(0.05, 0.62, uM.w)), b1 = vec2(kk * w, bb - sn * uM.z * mix(0.95, 0.62, uM.w));
    if (i > 0) { vec2 g0 = b0 - a0, h0 = vMp - a0, g1 = b1 - a1, h1 = vMp - a1; d = min(d, min(length(h0 - g0 * clamp(dot(h0, g0) / dot(g0, g0), 0.0, 1.0)), length(h1 - g1 * clamp(dot(h1, g1) / dot(g1, g1), 0.0, 1.0)))); }
    a0 = b0; a1 = b1;
  }
  if (abs(vMp.x) < w && vMp.y < up && vMp.y > lo) d = -d;
  float t = 0.034, aa = 0.014, inside = (1.0 - smoothstep(-aa, aa, d + t * 0.3)) * smoothstep(0.03, 0.10, uM.z);
  vec3 c = mix(uIn * 0.75, uIn, smoothstep(up, lo, vMp.y));
  float tg = length((vMp - vec2(0.0, lo + 0.01)) / vec2(w * 0.62, 0.24 * uN.y + 0.001));
  c = mix(c, uTongue, (1.0 - smoothstep(0.92, 1.06, tg)) * step(0.05, uN.y));
  ink = vec4(mix(uDark, c, inside), 1.0 - smoothstep(t - aa, t + aa, d));
  /* button nose */
  float n = length((vMp - vec2(0.0, 0.235)) / (vec2(0.092, 0.060) * max(uN.z, 0.01))); float no = step(0.05, uN.z) * (1.0 - smoothstep(0.86, 1.06, n));
  ink = mix(ink, vec4(mix(uDark, vec3(1.0), 0.55 * (1.0 - smoothstep(0.2, 0.42, length((vMp - vec2(-0.028, 0.258)) / vec2(0.09, 0.06))))), 1.0), no);`;

let blobShadowTex;
function shadowTexture() {
  if (blobShadowTex) return blobShadowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (blobShadowTex = new THREE.CanvasTexture(c));
}

/* ==========================================================================
   createCharacter(name, skin)
   ========================================================================== */
/* ==========================================================================
   ACTING. Every action below is a little performance in the order an animator
   works: the eyes go first, then a wind up, the action, an overshoot and a
   settle. X holds the pose offsets; anything not set drifts back to rest.
   bend  hips forward   nod  head down     turn  head sideways   tip  head tilt
   aL aR arms out       fL fR arms forward sink  knees bend      rise off the ground
   lay   1 = lying down puff cheeks        bloat tummy           size whole body
   open  mouth          shut eyelids       spin  turn on the spot
   hold  1 = both hands on the thing in the grip   up  1 = grip at the mouth
   ========================================================================== */
const REST = { bend: 0, side: 0, nod: 0, turn: 0, tip: 0, aL: 0, aR: 0, fL: 0, fR: 0, sink: 0, rise: 0, lay: 0, puffL: 0, puffR: 0, bloat: 0, size: 1, open: 0, wide: 0, shut: 0, spin: 0, hold: 0, up: 0, kL: 0, kR: 0, sq: 0, sit: 0, hx: 0, hy: 0, hz: 0, reach: 0 };
/* key(t, 0,0, .2,1, 1,0): smooth value through time, value pairs */
const key = (t, ...k) => { if (t <= k[0]) return k[1]; for (let i = 2; i < k.length; i += 2) if (t < k[i]) return lerp(k[i - 1], k[i + 1], smooth(k[i - 2], k[i], t)); return k[k.length - 1]; };
const wob = (t, f, d) => Math.sin(t * f) * Math.exp(-t * (d || 0));
const ACTS = {
  /* ---- using things ---- */
  pickup: { time: 1.25, run(t, X, o, me) { const low = clamp(1 - o.h, 0, 1), high = clamp(o.h - 1.25, 0, 1), g = key(t, .12, 0, .48, 1, .62, 1, .85, 0); me.gaze(o.at); X.nod = key(t, 0, 0, .15, low * .35 - high * .4, .6, low * .3 - high * .4, 1, 0); X.sink = g * low * 1.15 - high * g * .2 + key(t, 0, 0, .1, -.15, .2, 0); X.bend = g * low * .75; X.rise = high * g * .10;
      X.reach = key(t, .15, 0, .45, 1, .62, 1, .8, 0); if (t > .58 && !o.took) { o.took = 1; me.take(o.item, o.heavy); me.kick(1.6); me.fx('pop'); } if (o.took) { X.hold = 1; X.up = key(t, .58, 0, .85, .42, 1.15, 0); X.sq = key(t, .6, 0, .72, .07, .9, -.04, 1.1, 0); if (o.heavy) { X.sink += .4; X.bend = -.18; X.tip = wob(t, 40, 0) * .03; } } } },
  putdown: { time: .9, run(t, X, o, me) { X.hold = t < .5 ? 1 : 0; X.sink = key(t, 0, 0, .4, 1, .6, 1, .9, 0); X.bend = key(t, 0, 0, .4, .65, .6, .65, .9, 0); X.up = key(t, 0, 0, .4, -.9); X.nod = key(t, 0, 0, .3, .3, .9, 0); if (t > .48 && !o.d) { o.d = 1; me.drop(); } } },
  eat: { time: 4.7, run(t, X, o, me) { const n = Math.min(2, Math.floor(t / 1.2)), u = t - n * 1.2; if (t < 3.6) { X.hold = 1; X.up = key(u, 0, .1, .30, 1.05, .45, 1.05, .62, .15); X.nod = key(u, 0, 0, .22, -.16, .34, .24, .5, 0); X.open = u < .34 ? key(u, .05, 0, .24, .85, .30, .85, .34, 0) : Math.max(0, Math.sin(u * 17)) * .10; X.wide = u < .34 ? .5 : 0; X.shut = u > .3 && u < .42 ? 1 : 0;
        const ch = u > .36 ? key(u, .36, 0, .46, 1, 1.05, .85, 1.18, .2) : (n ? .2 : 0), side = Math.sin(u * 8.5); X.puffL = ch * (.75 + side * .45); X.puffR = ch * (.75 - side * .45); X.tip = u > .4 ? side * .05 : 0; if (u > .33 && o.b !== n) { o.b = n; me.bite(n === 2 ? 0 : [.78, .5][n]); me.kick(-1.2); me.fx('crumb'); me.face('bliss'); } }
      else { const g = t - 3.6; X.hold = 0; X.puffL = X.puffR = key(g, 0, .6, .22, 0); X.nod = key(g, 0, 0, .18, -.25, .36, .14, .6, 0); X.sq = key(g, .12, 0, .26, .08, .42, -.07, .7, 0); X.bloat = key(g, .25, 0, .4, .35, .8, 0); X.aL = X.aR = key(g, .4, 0, .6, .5, 1, 0); if (g > .3 && !o.g) { o.g = 1; me.fx('gulp'); me.face('bliss'); } } } },
  offer: { time: 1.9, run(t, X, o, me) { X.hold = 1; X.up = key(t, 0, 0, .4, .1); X.hz = key(t, .1, 0, .5, .34, 1.4, .34, 1.8, 0); X.bend = key(t, .1, 0, .5, .22, 1.4, .22, 1.8, 0); X.tip = key(t, .3, 0, .6, .16, 1.4, .16, 1.8, 0); me.face('shy'); } },
  toss: { time: .9, run(t, X, o, me) { X.hold = t < .42 ? 1 : 0; X.up = key(t, 0, 0, .22, -.7, .42, .9); X.sink = key(t, 0, 0, .22, .7, .42, -.2, .7, 0); X.nod = key(t, 0, 0, .2, .2, .45, -.25, .8, 0); if (t > .42) { X.aL = X.aR = key(t, .42, 1.1, .85, 0); } if (t > .42 && !o.d) { o.d = 1; me.fling(o.to); } } },
  /* ---- the body ---- */
  hungry: { time: 3.6, run(t, X, o, me) { me.face('hungry'); const r = key(t, .3, 0, .5, 1, 1.2, 1, 1.4, 0, 2.1, 0, 2.25, .8, 2.6, .8, 2.8, 0); X.bloat = -.35 * key(t, 0, 0, .4, 1, 3, 1, 3.5, 0) + r * Math.sin(t * 34) * .13; X.nod = key(t, 0, 0, .5, .42, 1.3, .42, 1.7, -.15, 2.2, .35, 3, .2, 3.6, 0); X.reach = key(t, .3, 0, .7, .95, 2.9, .95, 3.4, 0); X.bend = key(t, .2, 0, .6, .16, 3, .16, 3.5, 0); X.tip = Math.sin(t * 2.6) * .06; me.touch('belly', Math.sin(t * 7) * .09); if (t > .35 && !o.a) { o.a = 1; me.fx('rumble'); } if (t > 1.5 && !o.b) { o.b = 1; me.fx('think'); } } },
  burp: { time: 2.5, run(t, X, o, me) { if (t < 1) { X.puffL = X.puffR = key(t, 0, 0, .8, 1.25); X.shut = key(t, .4, 0, .7, 1); X.bend = key(t, 0, 0, .9, -.26); X.sq = key(t, 0, 0, .9, -.08); X.tip = wob(t, 30, 0) * .02 * t; X.bloat = .35 * t; } else { const u = t - 1; if (!o.a) { o.a = 1; me.fx('burp'); me.kick(3); me.face('surprised'); } X.open = key(u, 0, 1.0, .35, .8, .5, 0); X.nod = key(u, 0, -.35, .5, 0); X.bend = key(u, 0, .22, .4, 0); if (u > .7) { me.face('shy'); X.reach = key(u, .7, 0, .9, 1, 1.3, 1, 1.5, 0); me.touch('mouth', 0); X.tip = key(u, .7, 0, 1, .15, 1.4, 0); } } } },
  pat: { time: 2.4, run(t, X, o, me) { me.face('bloated'); X.bend = key(t, 0, 0, .4, -.16, 2, -.16, 2.4, 0); X.reach = key(t, .1, 0, .5, 1, 2, 1, 2.3, 0); me.touch('belly', Math.sin(t * 9) * .05); X.nod = key(t, 0, 0, .5, .25, 2, .1, 2.4, 0); X.puffL = X.puffR = .35 * key(t, .8, 0, 1.2, 1, 2, 0); } },
  yawn: { time: 2.7, run(t, X, o, me) { me.face('tired'); X.open = key(t, .3, 0, .9, 1.05, 1.7, 1.05, 2.1, 0); X.wide = -.1; X.shut = key(t, .5, 0, .9, 1, 1.9, 1, 2.3, 0); X.nod = key(t, .2, 0, 1, -.42, 1.7, -.42, 2.2, .1, 2.7, 0); X.bend = key(t, .2, 0, 1, -.16, 1.7, -.16, 2.2, 0); X.aL = key(t, .4, 0, 1.1, 1.15, 1.8, 1.15, 2.4, 0); X.aR = key(t, .5, 0, 1.2, 1.0, 1.8, 1.0, 2.4, 0); X.sq = key(t, .4, 0, 1.1, .10, 1.8, .10, 2.2, -.05, 2.6, 0); if (t > .8 && !o.a) { o.a = 1; me.fx('yawn'); } } },
  /* sleep: yawn, rub an eye, nod off twice, turn round like a puppy, flop, breathe */
  sleep: { time: 1e9, run(t, X, o, me) { if (t < 2.5) { ACTS.yawn.run(t, X, o, me); return; } let u = t - 2.5;
      if (u < 1.3) { me.face('tired'); X.reach = key(u, 0, 0, .25, 1, 1, 1, 1.25, 0); me.touch('eye', Math.sin(u * 16) * .035); X.tip = key(u, 0, 0, .3, .16, 1, .16, 1.3, 0); return; } u -= 1.3;
      if (u < 2.6) { me.face('sleepy'); X.nod = key(u, 0, 0, .9, .55, 1.0, -.08, 1.2, 0, 2.1, .6, 2.25, -.05, 2.5, 0); X.shut = key(u, .2, 0, .8, 1, .98, 1, 1.02, 0, 1.4, 0, 2, 1, 2.2, 1, 2.26, 0); X.bend = X.nod * .3; X.sink = X.nod * .3; return; } u -= 2.6;
      if (u < 1.7) { me.face('sleepy'); X.spin = key(u, 0, 0, 1.6, Math.PI * 2); X.sink = .5; X.bend = .3; X.nod = .3; me.shuffle(u < 1.55); return; } u -= 1.7; me.shuffle(false);
      me.face('sleeping'); const d = smooth(0, .75, u); X.spin = Math.PI * 2; X.lay = d; X.shut = 1; X.sq = key(u, 0, .05, .6, .04, .8, -.10, 1.05, .03, 1.3, 0); const b = Math.sin(u * 1.35); if (u > 1.2) { X.bloat = .10 + b * .16; X.sq += b * .012; X.open = Math.max(0, b) * .22; X.tip = .20 + .02 * b; } else X.tip = .20 * d; if (u > .7 && !o.f) { o.f = 1; me.fx('flop'); } if (u > 1.6 && (o.z || 0) < Math.floor((u - .4) / 2.33)) { o.z = Math.floor((u - .4) / 2.33); me.fx('zzz'); } o.deep = u > 1; } },
  wake: { time: 2.4, run(t, X, o, me) { X.lay = key(t, .5, 1, 1.0, 0); X.shut = key(t, 0, 1, .25, .4, .35, 1, .5, .2, .8, 0); X.nod = key(t, 0, 0, .3, -.3, .6, 0); X.sq = key(t, .7, 0, 1, .06, 1.2, 0); if (t > 1) { X.aL = X.aR = key(t, 1, 0, 1.4, 1.15, 1.8, 1.15, 2.2, 0); X.bend = key(t, 1, 0, 1.4, -.2, 1.8, -.2, 2.2, 0); X.sq += key(t, 1, 0, 1.4, .1, 1.8, .1, 2.1, -.05, 2.4, 0); X.tip = t > 1.9 ? Math.sin(t * 40) * .10 : 0; me.face('happy'); } } },
  shiver: { time: 2.4, run(t, X, o, me) { me.face('scared'); X.reach = key(t, 0, 0, .3, 1, 2, 1, 2.3, 0); me.touch('hug', 0); X.sink = .35 * key(t, 0, 0, .3, 1, 2, 1, 2.4, 0); X.tip = Math.sin(t * 46) * .022; X.puffL = X.puffR = .3; if (Math.floor(t * 1.6) !== o.n) { o.n = Math.floor(t * 1.6); me.fx('breath'); } } },
  slip: { time: 2.8, run(t, X, o, me) { if (t < .9) { me.face('scared'); const s = Math.sin(t * 24); X.side = s * .16; X.aL = 1.0 + s * .5; X.aR = 1.0 - s * .5; X.kL = s * .7; X.kR = -s * .7; X.bend = -.10 + s * .1; } else { const u = t - .9; X.sit = key(u, 0, 0, .22, 1, 1.4, 1, 1.75, 0); X.bend = key(u, 0, -.5, .25, -.05); X.rise = key(u, 0, .35, .18, 0); if (u > .18 && !o.a) { o.a = 1; me.kick(-3.4); me.face('hurt'); me.fx('bump'); } if (u > .9) { me.face('shy'); X.reach = key(u, .9, 0, 1.1, .8, 1.4, .8, 1.6, 0); me.touch('head', Math.sin(u * 12) * .04); } } } },
  /* ---- mushrooms ---- */
  hiccup: { time: 5.2, run(t, X, o, me) { const n = Math.floor(t / .85), u = t - n * .85; me.face(u < .3 ? 'surprised' : 'shy'); X.sq = key(u, 0, 0, .06, .16, .22, -.05, .4, 0); X.rise = key(u, 0, 0, .07, .16, .2, 0); X.aL = X.aR = key(u, 0, 0, .07, .7, .35, 0); X.open = key(u, 0, 0, .04, .6, .2, 0); if (o.n !== n) { o.n = n; me.fx('hic'); me.tint(n < 5 ? n + 1 : 0); } }, end(o, me) { me.tint(0); } },
  tiny: { time: 7.5, run(t, X, o, me) { X.size = t < .9 ? key(t, 0, 1, .15, 1.12, .3, .75, .45, .9, .6, .5, .75, .6, .9, .34) : t < 6.4 ? .34 : key(t, 6.4, .34, 6.6, .8, 6.75, .6, 7, 1.12, 7.4, 1); me.face(t < 1.4 ? 'surprised' : t < 6.5 ? 'curious' : 'excited'); if (t > 1.2 && t < 2.6) { X.nod = -.45; X.turn = Math.sin(t * 3.4) * .6; } if ((o.k || 0) < (t > .05 ? 1 : 0) + (t > 6.4 ? 1 : 0)) { o.k = (o.k || 0) + 1; me.fx('poof'); } } },
  giant: { time: 7.5, run(t, X, o, me) { X.size = t < 1.1 ? key(t, 0, 1, .2, .9, .4, 1.4, .55, 1.25, .8, 1.8, .95, 1.65, 1.1, 2.0) : t < 6.4 ? 2 : key(t, 6.4, 2, 7.1, 1); me.face(t < 1.6 ? 'surprised' : 'proud'); if (t > 1.8 && t < 3.6) { const s = Math.sin(t * 13); X.reach = 1; me.touch('chest', s * .10); X.bend = -.2; X.open = .5; } if (!o.a) { o.a = 1; me.fx('poof'); } if (t > 6.5 && t < 7) { X.puffL = X.puffR = 1; if (!o.b) { o.b = 1; me.fx('burp'); } } } },
  balloon: { time: 7, run(t, X, o, me) { const g = key(t, 0, 0, 1.2, 1, 5, 1, 5.2, .9, 6.1, 0); X.bloat = g * 1.9; X.puffL = X.puffR = g * 1.3; X.rise = key(t, .7, 0, 2.2, 1.7, 5, 1.9, 6.2, 0) + Math.sin(t * 1.8) * .12 * g; me.face(t < 5 ? 'scared' : 'surprised'); X.aL = g * (.9 + Math.sin(t * 9) * .3); X.aR = g * (.9 - Math.sin(t * 9) * .3); X.kL = Math.sin(t * 7) * .6 * g; X.kR = -X.kL; X.side = Math.sin(t * 1.3) * .22 * g; if (t > 5.1 && t < 6.2) { X.spin = (t - 5.1) * 22; X.open = .5; if (!o.a) { o.a = 1; me.fx('whoosh'); } } }, end(o, me) { me.kick(-2.6); me.fx('bump'); } },
  dance: { time: 6, run(t, X, o, me) { const b = t * 7.8, s = Math.sin(b / 2), k = Math.abs(Math.sin(b / 2)); me.face(o.forced && t < 2.4 ? 'surprised' : 'excited'); X.side = s * .20; X.tip = -s * .22; X.sink = .30 - k * .30; X.aL = .6 + s * .7; X.aR = .6 - s * .7; X.kL = Math.max(0, s) * -.8; X.kR = Math.max(0, -s) * -.8; X.rise = k * .05; const p = Math.floor(t / 1.6) % 4; if (p === 1) { X.fL = X.fR = -1.1; X.aL = X.aR = .1 + s * .3; } if (p === 3) { X.spin = (t % 1.6) / 1.6 * Math.PI * 2; } if (Math.floor(t * 2) !== o.n) { o.n = Math.floor(t * 2); me.fx('note'); } } },
  /* ---- small talk without words ---- */
  wave: { time: 1.9, run(t, X, o, me) { me.face('happy'); X.aR = key(t, 0, 0, .1, -.1, .35, 1.25, 1.5, 1.25, 1.8, 0) + (t > .35 && t < 1.5 ? Math.sin(t * 15) * .28 : 0); X.tip = -.10; X.sq = wob(t, 12, 3) * .04; X.rise = .02; } },
  cheer: { time: 1.8, run(t, X, o, me) { me.face('excited'); const h = Math.abs(Math.sin(t * 5.2)); X.rise = h * .32; X.aL = X.aR = 1.0; X.sq = h * .08 - .04; } },
  shrug: { time: 1.6, run(t, X, o, me) { const g = key(t, 0, 0, .25, 1, 1.1, 1, 1.5, 0); me.face('curious'); X.aL = X.aR = g * .55; X.fL = X.fR = -g * .6; X.tip = g * .24; X.sink = -g * .12; } },
  sniff: { time: 2.8, run(t, X, o, me) { me.face(t < 1.5 ? 'curious' : 'bliss'); const s = t < 1.4 ? Math.max(0, Math.sin(t * 15)) * .06 : 0; X.nod = key(t, 0, 0, .4, -.28, 2.3, -.34, 2.8, 0) - s; X.bend = key(t, 0, 0, .6, .18, 2.3, .18, 2.8, 0); X.sq = s * .5; X.rise = key(t, 1.4, 0, 1.8, .10, 2.4, .10, 2.7, 0); X.turn = Math.sin(t * 2.2) * .25; if (t > 1.4 && !o.a) { o.a = 1; me.fx('heart'); } } },
  tiptoe: { time: 2.2, run(t, X, o, me) { const g = key(t, 0, 0, .4, 1, 1.7, 1, 2.1, 0); X.sq = g * .13; X.rise = g * .07 + (t > .9 && t < 1.6 ? Math.abs(Math.sin(t * 9)) * .12 : 0); X.aR = g * 1.3; X.aL = g * .2; X.nod = -g * .4; me.face('curious'); X.puffL = g * .4; } },
  coverEars: { time: 2.4, run(t, X, o, me) { me.face('hurt'); X.reach = key(t, 0, 0, .25, 1, 2, 1, 2.3, 0); me.touch('ears', 0); X.sink = .5 * key(t, 0, 0, .3, 1, 2, 1, 2.4, 0); X.tip = Math.sin(t * 20) * .03; } },
  comfort: { time: 3.6, run(t, X, o, me) { me.face('shy'); X.sink = key(t, 0, 0, .6, 1.2, 3, 1.2, 3.5, 0); X.bend = key(t, 0, 0, .6, .2, 3, .2, 3.5, 0); X.tip = key(t, .4, 0, .8, .2, 3, .2, 3.4, 0); X.fR = key(t, .5, 0, .8, -1.35, 3, -1.35, 3.4, 0) + (t > .8 && t < 3 ? Math.sin(t * 8) * .16 : 0); X.aR = key(t, .5, 0, .8, .2, 3, 0); X.nod = t > 1 && t < 3 ? Math.sin(t * 5) * .07 : 0; if (t > 1.2 && !o.a) { o.a = 1; me.fx('heart'); } } },
  /* ---- side characters losing it ---- */
  tantrum: { time: 1e9, run(t, X, o, me) { const c = o.calm; if (c) { const u = t - (o.c0 = o.c0 || t); X.lay = key(u, 0, o.down ? 1 : 0, .8, 0); me.face(u < 2.6 ? 'sad' : 'happy'); X.nod = key(u, 1, 0, 1.4, .3, 2.4, .2, 3, 0); X.sq = u > .9 && u < 2.6 ? Math.max(0, Math.sin(u * 7)) * .06 : 0; X.reach = key(u, 1.0, 0, 1.3, 1, 2.2, 1, 2.6, 0); me.touch('eye', Math.sin(u * 14) * .03); if (u > 3) o.done = 1; return; }
      const L = t % 15; o.down = L > 6 && L < 13.4; if (L < 1.8) { me.face('sad'); X.fR = -1.5; X.aR = .2; X.bend = .18; X.side = Math.sin(t * 7) * .08; if (o.p !== 1) { o.p = 1; me.fx('want'); } } else if (L < 3) { o.p = 2; me.face('sad'); X.nod = .3; X.puffL = X.puffR = key(L, 1.8, 0, 2.8, 1); X.sq = -key(L, 1.8, 0, 2.9, .09); X.tip = Math.sin(t * 40) * .012 * (L - 1.8); }
      else if (L < 6) { me.face('crying'); const s = Math.sin(t * 15); X.kL = Math.max(0, s) * -1.0; X.kR = Math.max(0, -s) * -1.0; X.aL = .9 + s * .4; X.aR = .9 - s * .4; X.fL = s * .5; X.fR = -s * .5; X.nod = -.25; X.sq = Math.abs(s) * .05; me.tears(1); if (Math.floor(t * 4.8) !== o.n) { o.n = Math.floor(t * 4.8); me.fx('stamp'); } }
      else if (L < 10) { me.face('crying'); X.lay = smooth(6, 6.5, L); const s = Math.sin(t * 17); X.kL = s * .75; X.kR = -s * .75; X.fL = -.5 + s * .55; X.fR = -.5 - s * .55; X.tip = Math.sin(t * 5) * .22; X.nod = -.12; me.tears(1.4); if (Math.floor(t * 5.4) !== o.n) { o.n = Math.floor(t * 5.4); me.fx('stamp'); } }
      else if (L < 12) { me.face('curious'); X.lay = 1; X.shut = Math.sin((L - 10) * 1.6) * .1; X.turn = key(L, 10, 0, 10.5, .7, 11.2, .7, 11.5, -.5, 12, -.5); X.kL = X.kR = 0; } // is anybody looking?
      else if (L < 13.4) { me.face('crying'); X.lay = 1; const s = Math.sin(t * 19); X.kL = s * .8; X.kR = -s * .8; me.tears(1.6); } else { me.face('sad'); X.lay = key(L, 13.4, 1, 14.1, 0); X.sq = Math.max(0, Math.sin(L * 9)) * .06; } } },
  rage: { time: 9.5, run(t, X, o, me) { const p = me.parts.phones; me.face(t < 7 ? 'angry' : t < 8.4 ? 'surprised' : 'shy'); if (t < 1.8) { const s = Math.abs(Math.sin(t * 9)); X.kR = -s * .45; X.reach = key(t, 0, 0, .3, .9, 1.5, .9, 1.8, 0); me.touch('hug', 0); X.puffL = X.puffR = key(t, .4, 0, 1.6, 1.3); X.tip = -.08; me.hot(t / 1.8); }
      else if (t < 3) { const u = t - 1.8; X.reach = key(u, 0, 0, .25, 1, .8, 1, 1.0, 0); me.touch('ears', 0); X.sink = key(u, 0, 0, .4, .5, .9, 0); X.rise = u > .5 ? .05 : 0; if (p) { const k = smooth(.3, .8, u); p.position.y = k * .75; p.position.z = k * .15; } X.aL = X.aR = key(u, .5, 0, .9, 1.2); if (u > .85) X.reach = 0; me.hot(1); }
      else if (t < 4.2) { const u = t - 3; X.aL = X.aR = key(u, 0, 1.2, .25, 1.35, .42, -.2, .9, 0); X.fL = X.fR = key(u, 0, 0, .25, .5, .42, -1.7, .7, -1, 1.1, 0); X.bend = key(u, 0, 0, .25, -.35, .45, .5, .9, .1, 1.2, 0); X.open = key(u, .25, 0, .4, 1, .9, .7, 1.2, 0); if (u > .38 && !o.a) { o.a = 1; me.kick(2); me.fx('throwPhones'); } me.hot(1); }
      else if (t < 7) { const s = Math.sin(t * 16); X.kL = Math.max(0, s) * -.9; X.kR = Math.max(0, -s) * -.9; X.aL = .5 + s * .3; X.aR = .5 - s * .3; X.open = .4 + s * .1; me.hot(1 - smooth(6, 7, t)); if (Math.floor(t * 5) !== o.n) { o.n = Math.floor(t * 5); me.fx(o.n % 3 ? 'stamp' : 'steam'); } } else { X.nod = key(t, 7, 0, 7.4, .3, 8.2, .3, 8.6, 0); X.tip = key(t, 8.2, 0, 8.6, .2, 9.4, 0); if (t > 8.3 && !o.b) { o.b = 1; me.fx('phonesBack'); } } }, end(o, me) { me.hot(0); } },
  flop: { time: 6, run(t, X, o, me) { if (t < 1) { me.face('surprised'); X.sq = key(t, 0, 0, .15, .16, .6, .1, .9, .05); X.aL = X.aR = 1; X.open = .5; } else if (t < 4.4) { me.face('surprised'); X.lay = smooth(1, 1.35, t); const b = Math.max(0, Math.sin((t - 1.3) * 9)); X.rise = b * .30; X.side = Math.sin(t * 9) * .35; X.kL = X.kR = Math.sin(t * 18) * .5; X.aL = X.aR = Math.abs(Math.sin(t * 18)) * .8; if (Math.floor((t - 1.3) * 1.43) !== o.n) { o.n = Math.floor((t - 1.3) * 1.43); me.fx('stamp'); } } else { X.lay = key(t, 4.4, 1, 5, 0); me.face('shy'); } } },
  knock: { time: 4.2, run(t, X, o, me) { me.face('sassy'); X.turn = key(t, 0, 0, .5, -.75, 1.2, -.75, 1.5, .1, 2.4, .1, 2.7, -.7, 3.6, 0); X.reach = 0; X.aR = 0; X.fL = key(t, 1.4, 0, 1.8, -.3, 2.1, -.1, 2.4, -.35, 2.8, .4, 3.4, 0); X.aL = key(t, 1.4, 0, 1.8, .55, 2.4, .7, 2.65, 1.1, 3.2, 0); X.shut = key(t, 3, 0, 3.3, 1, 3.7, 1, 4, 0); if (t > 2.55 && !o.a) { o.a = 1; me.fx('knock'); } } },
  panic: { time: 5, run(t, X, o, me) { me.face('scared'); const s = Math.sin(t * 13); if (t < 1.6) { X.turn = Math.sin(t * 8) * .7; X.sq = .04; X.reach = .9; me.touch('mouth', 0); } else if (t < 3.8) { X.aL = 1.0 + s * .4; X.aR = 1.0 - s * .4; X.kL = Math.max(0, s) * -.7; X.kR = Math.max(0, -s) * -.7; X.spin = (t - 1.6) * 5.7; X.open = .4; } else { X.spin = 12.57; me.face('tired'); X.sink = .6; X.bend = .3; X.reach = 1; me.touch('chest', Math.sin(t * 5) * .03); } } },
  oops: { time: 4.6, run(t, X, o, me) { if (t < 1.6) { me.face('smug'); X.aL = X.aR = .4; X.bend = -.18; X.nod = -.1; X.tip = Math.sin(t * 5) * .07; } else if (t < 2.8) { if (!o.a) { o.a = 1; me.fx('topple'); } me.face('surprised'); X.aL = X.aR = 1; X.sink = .5; X.reach = t > 2.1 ? 1 : 0; me.touch('ears', 0); } else { me.face('happy'); X.reach = 0; X.aL = X.aR = -.1; X.fL = X.fR = .75; X.nod = -.3; X.turn = Math.sin(t * 3) * .5; X.open = .22; X.wide = -.5; if (Math.floor(t * 2.4) !== o.n) { o.n = Math.floor(t * 2.4); me.fx('note'); } } } },
  knead: { time: 6.5, run(t, X, o, me) { me.face(t < 4 ? 'happy' : t < 5.2 ? 'surprised' : 'shy'); if (t < 4) { const s = Math.sin(t * 6.5); X.bend = .22 + s * .10; X.fL = -1.15 - s * .25; X.fR = -1.15 + s * .2; X.aL = X.aR = -.15; X.nod = .22 + s * .05; X.sq = s * .02; } else if (t < 5.2) { const u = t - 4; X.nod = key(u, 0, -.1, .7, -.4, .82, .5, 1.1, .1); X.shut = u > .3 ? 1 : 0; X.open = key(u, .2, 0, .7, .6, .8, .9, .95, 0); X.sq = key(u, .3, 0, .7, .08, .82, -.12, 1.1, 0); if (u > .8 && !o.a) { o.a = 1; me.fx('flour'); } } else { X.reach = key(t, 5.2, 0, 5.5, .9, 6, .9, 6.4, 0); me.touch('head', Math.sin(t * 13) * .03); } } },
  mop: { time: 1e9, run(t, X, o, me) { me.face(t % 9 > 7 ? 'bliss' : 'happy'); const s = Math.sin(t * 2.6); X.side = s * .10; X.bend = .20; X.fL = -.95 + s * .15; X.fR = -.95 - s * .15; X.aL = -.1 + s * .25; X.aR = -.1 - s * .25; X.tip = -s * .08; X.turn = s * .2; X.nod = .1; } },
  breathe: { time: 6, run(t, X, o, me) { me.face('calm'); const b = .5 - .5 * Math.cos(t * Math.PI * 2 / 3); X.sq = b * .05; X.aL = X.aR = b * .85; X.shut = 1; X.nod = -b * .12; X.rise = b * .02; } },
  /* ---- signature moves, one each ---- */
  storm: { time: 5.6, run(t, X, o, me) { if (t < 1.8) { me.face('sad'); X.puffL = X.puffR = key(t, 0, 0, 1.6, 1); X.sq = key(t, 0, 0, 1.7, .10); X.nod = key(t, .6, 0, 1.6, -.35); X.shut = key(t, 1, 0, 1.5, 1); X.tip = Math.sin(t * 38) * .02 * t; X.bloat = key(t, 0, 0, 1.7, .4); } else if (t < 2.4) { X.nod = .5; X.sq = key(t, 1.8, .1, 1.9, -.16, 2.3, .03); X.open = .8; X.shut = t < 2 ? 1 : 0; if (!o.a) { o.a = 1; me.fx('bolt'); me.kick(-1); } me.glow(t < 2.05 ? .8 : 0); } else if (t < 3.6) { me.face('surprised'); X.rise = key(t, 2.4, 0, 2.55, .35, 2.75, 0); X.turn = Math.sin(t * 9) * .4; } else { me.face('shy'); X.nod = .15; X.tip = .15; if (Math.floor(t * 9) !== o.n) { o.n = Math.floor(t * 9); me.fx('drip'); } } }, end(o, me) { me.glow(0); } },
  boil: { time: 6.2, run(t, X, o, me) { const p = me.parts.lid; if (t < 2.6) { me.face('angry'); const k = t / 2.6; me.hot(k * .9); X.puffL = X.puffR = k; X.tip = Math.sin(t * 50) * .03 * k; X.sq = Math.abs(Math.sin(t * (8 + k * 16))) * .05 * k; if (p) { p.position.y = p.userData.y + Math.abs(Math.sin(t * 30)) * .07 * k; p.rotation.z = Math.sin(t * 34) * .10 * k; } if (Math.random() < k * .25) me.fx('steam'); } else if (t < 4.6) { me.face('crying'); X.nod = -.25; X.sq = .10; X.rise = .06 + Math.abs(Math.sin(t * 22)) * .03; X.aL = X.aR = .8; me.hot(1 - smooth(3.6, 4.6, t)); if (!o.a) { o.a = 1; me.fx('whistle'); } if (Math.floor(t * 14) !== o.n) { o.n = Math.floor(t * 14); me.fx('jet'); } if (p) { p.position.y = p.userData.y + .30 + Math.sin(t * 20) * .07; p.rotation.z = Math.sin(t * 11) * .3; } } else { me.face('bliss'); X.sq = key(t, 4.6, 0, 4.8, -.09, 5.2, .02, 5.6, 0); if (p) { p.position.y = lerp(p.position.y, p.userData.y, .3); p.rotation.z *= .7; } if (!o.b) { o.b = 1; me.kick(-2); me.fx('steam'); } } }, end(o, me) { me.hot(0); const p = me.parts.lid; if (p) { p.position.y = p.userData.y; p.rotation.z = 0; } } },
  glow: { time: 6, run(t, X, o, me) { const b = Math.pow(Math.max(0, Math.sin(t * 2.6)), 2); me.face(t < 1.4 ? 'scared' : 'bliss'); X.sq = b * .14 - .04; X.rise = .05 + b * .16; me.glow(t < 1.4 ? Math.random() * .25 : .08 + b * .26); X.aL = X.aR = .3 + b * .7; X.spin = t > 1.4 ? smooth(1.4, 6, t) * Math.PI * 2 : 0; if (t > 1.4 && Math.floor(t * 3) !== o.n) { o.n = Math.floor(t * 3); me.fx('spark'); } }, end(o, me) { me.glow(0); } },
  crumble: { time: 6.5, run(t, X, o, me) { if (t < 1.6) { me.face('surprised'); X.tip = Math.sin(t * 44) * .03; X.side = Math.sin(t * 36) * .03; X.shut = key(t, 0, 0, 1.2, 1); X.nod = key(t, .5, 0, 1.4, -.3); X.puffL = X.puffR = .6; } else if (t < 4.2) { me.face('sleeping'); X.sq = key(t, 1.6, .1, 1.8, -.30); X.sink = 1.2; X.aL = X.aR = -.5; X.nod = .35; X.tip = .2; if (!o.a) { o.a = 1; me.fx('rocks'); me.kick(-2); } } else { me.face(t < 5.4 ? 'curious' : 'proud'); X.sq = key(t, 4.2, -.30, 4.9, .10, 5.2, 0); X.tip = key(t, 4.2, .2, 4.9, -.1, 5.4, 0); if (!o.b) { o.b = 1; me.fx('rocks'); } X.aL = X.aR = key(t, 4.6, -.4, 5.2, .7, 6.2, 0); } } },
  roar: { time: 6.6, run(t, X, o, me) { const W = me.parts.wings, fl = v => { if (W) W.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * v; }); }; if (t < .9) { me.face('proud'); X.bend = -.2; X.nod = -.3; X.sq = .06; X.puffL = X.puffR = key(t, .2, 0, .8, .9); } else if (t < 1.9) { X.bend = .2; X.open = key(t, .9, 0, 1, 1, 1.5, .8, 1.8, 0); if (!o.a) { o.a = 1; me.fx('smoke'); } } else if (t < 2.8) { me.face('shy'); X.nod = .25; X.turn = Math.sin(t * 5) * .3; } else if (t < 4.1) { me.face('angry'); X.bend = key(t, 2.8, 0, 4, -.35); X.nod = key(t, 2.8, .2, 4, -.45); X.puffL = X.puffR = key(t, 2.8, 0, 4, 1.5); X.sq = key(t, 2.8, 0, 4, .12); X.bloat = key(t, 2.8, 0, 4, .7); fl(key(t, 2.8, 0, 4, .7)); X.aL = X.aR = -.2; } else if (t < 5.2) { X.bend = .25; X.nod = .05; X.turn = .75; X.open = 1; X.aL = X.aR = .8; X.rise = .05; fl(-.3 + Math.sin(t * 30) * .2); if (Math.floor(t * 22) !== o.n) { o.n = Math.floor(t * 22); me.fx('fire'); } if (!o.b) { o.b = 1; me.fx('roar'); } } else { me.face(t < 5.8 ? 'surprised' : 'excited'); fl(Math.sin(t * 22) * .5); } }, end(o, me) { if (me.parts.wings) me.parts.wings.forEach(w => { w.rotation.z = 0; }); } },
  blush: { time: 6, run(t, X, o, me) { const n = Math.min(5, Math.floor(t / .9)); if (o.n !== n) { o.n = n; me.tint(n < 5 ? n + 1 : 0); me.kick(1.4); me.face(['surprised', 'happy', 'curious', 'angry', 'shy', 'shy'][n]); if (n < 5) me.fx('poof2'); } const u = t % .9; X.sq = key(u, 0, .08, .3, -.03, .6, 0); X.side = Math.sin(t * 5) * .06; X.aL = X.aR = [1, .6, .2, .5, -.2, 0][n]; if (n >= 4) { X.reach = .9; me.touch('mouth', 0); X.nod = .15; } if (t > 5.2 && !o.b) { o.b = 1; me.fx('ink'); } }, end(o, me) { me.tint(0); } },
  wobble: { time: 5, run(t, X, o, me) { const d = Math.exp(-t * .55), c = me.parts.cherry; me.face(t < 2.6 ? 'surprised' : 'excited'); X.side = Math.sin(t * 13) * .20 * d; X.sq = Math.sin(t * 17) * .13 * d; X.tip = -Math.sin(t * 13 - .7) * .22 * d; X.bloat = Math.sin(t * 15) * .35 * d; X.aL = X.aR = .7 * d; if (c) { const h = Math.max(0, Math.sin(clamp((t - .3) / 1.7, 0, 1) * Math.PI)); c.position.y = .27 + h * 1.5; c.rotation.z = t > .3 && t < 2 ? t * 9 : 0; } if (t > 2 && !o.a) { o.a = 1; me.kick(-2.6); me.fx('pop'); } }, end(o, me) { const c = me.parts.cherry; if (c) { c.position.y = .27; c.rotation.z = 0; } } },
  cloak: { time: 6, run(t, X, o, me) { const w = key(t, .3, 0, .9, 1, 2.6, 1, 2.75, 0, 3.3, 0, 3.7, 1, 4.7, .6, 5.4, 0); X.fL = X.fR = -w * 1.05; X.aL = X.aR = -w * .35 + (1 - w) * .3; X.sink = w * .5; X.nod = w * .22; me.face(t < 2.6 ? 'scared' : t < 3.4 ? 'excited' : 'sleepy'); if (t > 2.7 && !o.a) { o.a = 1; me.kick(2.4); me.fx('spark'); } if (t > 4) X.nod = .3; } },
  fan: { time: 6, run(t, X, o, me) { me.fan(key(t, 0, .55, .5, 0, 1.2, 1, 4.6, 1, 5.6, .55), t > 1.4 && t < 4.4 ? Math.sin(t * 26) * .02 : 0); me.face(t < .6 ? 'sassy' : 'proud'); X.nod = key(t, .4, 0, 1, -.18, 3, -.18, 3.4, .5, 4.1, .5, 4.6, 0); X.bend = key(t, 3, 0, 3.4, .35, 4.1, .35, 4.6, 0); X.spin = key(t, 1.6, 0, 2.9, Math.PI * 2); X.aL = X.aR = key(t, .5, 0, 1.2, .5, 4.4, .5, 5, 0); if (t > 1.2 && !o.a) { o.a = 1; me.fx('spark'); } }, end(o, me) { me.fan(.55, 0); } },
  tuck: { time: 4.6, run(t, X, o, me) { const w = key(t, .1, 0, .3, 1, 2.6, 1, 2.9, .35, 3.6, .35, 3.9, 0); me.face(t < 2.6 ? 'scared' : 'curious'); X.sink = w * 1.3; X.sq = -w * .16; X.nod = w * .25; X.aL = X.aR = -w * .4; X.shut = t < 2.5 ? w : 0; X.turn = t > 2.8 && t < 3.6 ? Math.sin(t * 6) * .5 : 0; if (t < .3 && !o.a) { o.a = 1; me.fx('hic'); } } },
  hop: { time: 1.6, run(t, X, o, me) { me.face('excited'); for (const a of [.12, .82]) { const u = clamp((t - a) / .55, 0, 1); X.rise += Math.sin(u * Math.PI) * .55; X.sq += u > 0 && u < 1 ? .07 : 0; } X.aL = X.aR = X.rise * 1.2; if (t > .68 && !o.a) { o.a = 1; me.kick(-1.6); me.fx('stamp'); } if (t > 1.38 && !o.b) { o.b = 1; me.kick(-1.6); me.fx('stamp'); } } },
  horn: { time: 3.4, run(t, X, o, me) { const w = key(t, .1, 0, .9, 1, 2.6, 1, 2.9, 0); me.face(t < 2.8 ? 'surprised' : 'proud'); X.puffL = X.puffR = w * 1.7; X.shut = w > .8 ? 1 : 0; X.fL = X.fR = 0; X.aL = -.1; X.aR = w * .38; X.nod = -.25 * w; X.sq = w * .05 * Math.sin(t * 26); X.bend = -.12 * w; if (t > .95 && !o.a) { o.a = 1; me.fx('honk'); } if (t > 1 && t < 2.6 && Math.floor(t * 5) !== o.n) { o.n = Math.floor(t * 5); me.fx('note'); } } },
  eatair: { time: 3.2, run(t, X, o, me) { me.face('bliss'); X.nod = key(t, 0, 0, .4, .55, 1.2, .55, 1.7, 0); X.bend = key(t, 0, 0, .4, .25, 1.2, .25, 1.7, 0); const c = Math.sin(t * 13); X.puffL = Math.max(0, c) * .7; X.puffR = Math.max(0, -c) * .7; X.open = t < 1.2 ? .35 + .3 * c : 0; if (Math.floor(t * 4) !== o.n) { o.n = Math.floor(t * 4); me.fx('crumb'); } } },
  flap: { time: 1e9, run() {} }
};

const everyone = [], sculpted = {};
function createCharacter(name, skin) {
  const C = CHARACTERS[name] || CHARACTERS.Buddy, P = PALETTES[C.palette], S = SHAPES[C.shape];
  const body = sculpted[C.shape] || (sculpted[C.shape] = sculpt(S)), { front } = body;
  const matte = (hex, k) => new THREE.MeshStandardMaterial({ color: lin(hex), roughness: .9, emissive: lin(hex), emissiveIntensity: k || .12 }), cloth = matte(P.accent), F = S.face;
  const M = { skin: skinMaterial(P, S, C.shape), cloth };
  const group = new THREE.Group(); group.name = name;
  const hop = new THREE.Group(); group.add(hop);          // leaves the ground in a jump; squash and stretch happen here

  /* bones */
  const bone = (parent, at) => { const b = new THREE.Bone(); b.userData.at = at; const p = parent.userData.at || [0, 0, 0]; b.position.set(at[0] - p[0], at[1] - p[1], at[2] - p[2]); parent.add(b); return b; };
  const flip = a => [-a[0], a[1], a[2]];
  const hips = bone(hop, [0, S.hip, 0]), head = bone(hips, [0, S.neck, 0]);
  const arms = [bone(hips, S.shoulder), bone(hips, flip(S.shoulder))], legs = [bone(hop, S.leg), bone(hop, flip(S.leg))], ears = [bone(head, S.ear), bone(head, flip(S.ear))];
  hop.updateMatrixWorld(true);
  const mesh = new THREE.SkinnedMesh(body.g, M.skin); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; hop.add(mesh);
  mesh.bind(new THREE.Skeleton([hips, head, ...arms, ...legs, ...ears]), new THREE.Matrix4());
  /* anything pinned to a bone is still placed in whole-body coordinates */
  const pin = b => { const g = new THREE.Group(); g.position.fromArray(b.userData.at).negate(); b.add(g); return g; };
  const onHead = pin(head), onBody = pin(hips);

  /* a patch of face that follows the skin exactly */
  function patch(cx, cy, hw, hh, unit, mat, order) {
    const nx = 16, ny = 14, pos = [], nor = [], mp = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = cx + lerp(-hw, hw, i / nx), y = cy + lerp(-hh, hh, j / ny), z = front(x, y), n = body.slope(x, y, z); pos.push(x + n[0] * .006, y + n[1] * .006, z + n[2] * .006); nor.push(...n); mp.push((x - cx) / unit, (y - cy) / unit); if (i < nx && j < ny) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('mp', new THREE.Float32BufferAttribute(mp, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.renderOrder = order; onHead.add(m); return m;
  }
  const dark = { value: lin(P.dark) };
  const eyes = F.eyes.map(([x, y, k]) => {
    const s = x < 0 ? -1 : 1, z = (k || 1) * F.eyeSize;
    const u = { uSide: { value: s }, uE: { value: new THREE.Vector4(1, 0, 1, 0) }, uLook: { value: new THREE.Vector2() }, uGlint: { value: -1 }, uDark: dark, uDeep: { value: lin(P.irisDeep) }, uIris: { value: lin(P.iris) }, uGlow: { value: lin(P.irisGlow) } };
    patch(x, y, 1.056 * z, 1.228 * z, z, decal('uniform float uSide,uGlint;uniform vec4 uE;uniform vec2 uLook;uniform vec3 uDark,uDeep,uIris,uGlow;', EYE, u, 'eye'), 3);
    return { s, u, late: rand(0, .035) };
  });
  const mu = F.mouthSize;
  const mouthU = { uM: { value: new THREE.Vector4(.4, .3, 0, 0) }, uN: { value: new THREE.Vector3(0, 0, F.nose) }, uDark: dark, uIn: { value: lin(P.mouth) }, uTongue: { value: lin(P.tongue) } };
  patch(0, F.mouthY, .595 * mu, .476 * mu, mu, decal('uniform vec4 uM;uniform vec3 uN,uDark,uIn,uTongue;', MOUTH, mouthU, 'mouth'), 4);
  /* brows: two short soft strokes */
  const browMat = matte(P.brow, .15);
  const brows = [1, -1].map(s => { const [bx, y, bw] = F.brow, x = bx * s, z = front(x, y), b = new THREE.Group(); b.position.set(x, y, z - .002); b.rotation.y = .32 * s; const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), browMat); m.scale.set(bw, bw * .26, .022); b.add(m); onHead.add(b); return { b, s, y }; });

  /* skin: what Buddy wears. Only this part changes between skins */
  let tails = [];
  const SKINS = {
    classic() {
      const nu = 44, nv = 10, pos = [], idx = [];
      for (let i = 0; i < nu; i++) { const a = i / nu * Math.PI * 2; for (let j = 0; j < nv; j++) { const b = j / nv * Math.PI * 2, R = .385 + .012 * Math.sin(a * 6 + 1) + Math.cos(b) * .088; pos.push(Math.sin(a) * R * 1.06, 1.045 - .035 * Math.cos(a) + Math.sin(b) * (.105 + .010 * Math.sin(a * 5)), Math.cos(a) * R * .98 + .02); const p = i * nv + j, q = ((i + 1) % nu) * nv + j, r = i * nv + (j + 1) % nv, t = ((i + 1) % nu) * nv + (j + 1) % nv; idx.push(p, q, r, q, t, r); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const put = (geo, parent) => { const m = new THREE.Mesh(geo, M.cloth); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
      put(g, onBody);
      const kx = .215, ky = .975, kz = .435, k = put(new THREE.SphereGeometry(1, 14, 10), onBody); k.position.set(kx, ky, kz); k.scale.set(.095, .085, .07);
      for (const [r, len, w] of [[-.20, .32, .085], [.34, .25, .075]]) { const t = new THREE.Group(); t.position.set(kx, ky - .03, kz + .01); t.rotation.z = r; onBody.add(t); put(blob(12, 10, (a, v) => { const e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * v - 1), 8))); return [Math.sin(a) * lerp(.045, w, smooth(0, .75, v)) * e, -len * v, Math.cos(a) * .032 * e + .03 * v]; }), t); tails.push({ g: t, r }); }
    }
  };
  const parts = {};
  const kit = { parts, P, M, matte, front, onHead, onBody, onHand: [pin(arms[0]), pin(arms[1])], tails, add(geo, mat, parent, cast) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = true; parent.add(m); return m; } };
  if (S.gear) S.gear(kit); if (EXTRAS[name]) EXTRAS[name](kit, skin);
  if (!S.gear) (SKINS[skin] || SKINS.classic)();

  const HAND = S.hand || { milo: [.56, 1.13, .14], ruby: [.87, .64, .21], finn: [.86, .66, .16], lola: [.41, 1.02, .60], max: [.72, .64, .10], ivy: [.565, .665, .17], juniper: [.585, .755, .07], pocket: [.60, .62, .09], grumbo: [1.07, .44, .16], zib: [.60, .71, .14] }[C.shape] || [.70, .69, .09];
  const BEL = S.belly || [0, S.neck * .64, .26, .42], mouthAt = [0, F.mouthY, front(0, F.mouthY)], grip = new THREE.Group(); onBody.add(grip); let held = null, heldW = .2, heavy = false, pull = 1; const pullFrom = new THREE.Vector3(), pullQ = new THREE.Quaternion();
  if (parts.lid) parts.lid.userData.y = parts.lid.position.y;
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), color: new THREE.Color(P.dark), transparent: true, opacity: .5, depthWrite: false }));
  contact.position.y = .012; contact.renderOrder = 1; group.add(contact);

  /* ---------- the emotion engine ---------- */
  const cur = Object.assign({}, MOODS.happy, MOODS[C.rest]);
  let from = Object.assign({}, cur), to = cur, mix = 1, mixTime = .3, mood = C.rest;
  let time = rand(0, 10), blink = -1, nextBlink = rand(1, 3), twice = false, glance = { x: 0, y: 0 }, nextGlance = rand(1.5, 3);
  let breath = rand(0, 6), breathRate = 1.7, eyeX = 0, eyeY = 0, yaw = 0, voice = 0, nod = 0;
  let gait = 0, gaitTo = 0, step = 0, stepRate = 0, chat = 0, chatOn = false, float = S.hover ? 1 : 0, float2 = C.fly ? 1 : 0;
  let sq = 0, sqV = 0, air = -1, airH = 0, nextJump = 0, height = 0, earV = 0, earA = 0, side = -1;
  const tmp = new THREE.Vector3(); let target = null;
  let winkTo = 0, winkV = 0, micTo = 0, micV = 0, five = 0; const micAt = [-.42, .84, .58], flaps = [9, 9];   // WEBSITE

  let idleOff = 0; const X = Object.assign({}, REST), Y = Object.assign({}, REST); let act = null, touchAt = null, touchW = 0, shuffling = false, base = { bloat: 0 }, tearOn = 0, tearT = 0; const gazeAt = new THREE.Vector3(); let gazing = 0;
  const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3(), restDir = [1, -1].map(s => new THREE.Vector3((HAND[0] - S.shoulder[0]) * s, HAND[1] - S.shoulder[1], HAND[2] - S.shoulder[2])), armLen = restDir[0].length(); restDir.forEach(v => v.normalize());
  const spotOf = (n, s, w) => { const c = S.cheek, bz = BEL[2] + BEL[3] * .42 + X.bloat * BEL[3] * .4; return { belly: [.17 * s + w, BEL[1] + .02, bz], mouth: [.09 * s, F.mouthY - .02, mouthAt[2] + .08], eye: s > 0 ? [F.eyes[0][0] + w, F.eyes[0][1] - .06, front(F.eyes[0][0], F.eyes[0][1]) + .04] : null, hug: [-.12 * s, BEL[1] + .18, BEL[2] + BEL[3] * .75], chest: [.14 * s + w * s, BEL[1] + .26, BEL[2] + BEL[3] * .72], head: s > 0 ? [S.cheek[0] * .7 + w, F.brow[1] + .22, .12] : null, ears: [(S.cheek[0] + .34) * s, F.eyes[0][1] + .08, .10] }[n]; };
  const me = {
    parts, face(m) { if (m !== mood) face(m); }, kick(v) { sqV += v; earV -= v * 2; }, fx(n, d) { if (api.onfx) api.onfx(n, d); }, gaze(p) { gazeAt.copy(p); gazing = .15; }, touch(n, w) { touchAt = n; touchW = w; }, shuffle(v) { shuffling = v; }, hot(v) { M.skin.userData.u.uHot.value = v; }, glow(v) { M.skin.userData.u.uGlowK.value = v; }, fan(o, w) { if (parts.fan) parts.fan.children.forEach(f => { f.rotation.z = -f.userData.a * lerp(.16, 1.32, o) + w * (1 + Math.abs(f.userData.a) * 3); f.scale.setScalar(lerp(.62, 1, o)); f.rotation.x = lerp(-1.05, 0, o); }); }, tears(k) { tearOn = k; },
    tint(n) { M.skin.userData.u.uTint.value.set(['#ffffff', '#ffb3e0', '#fff29a', '#b9ffb0', '#ffb08a', '#d7b8ff'][n]); },
    take(item, hv) { held = item; heavy = !!hv; heldW = item.userData.w || .2; item.updateWorldMatrix(true, false); const p = item.getWorldPosition(vA), q = item.getWorldQuaternion(q0); grip.updateWorldMatrix(true, false); const inv = new THREE.Matrix4().copy(grip.matrixWorld).invert(); pullFrom.copy(p).applyMatrix4(inv); grip.getWorldQuaternion(q1); pullQ.copy(q1.invert()).multiply(q); const ws = item.getWorldScale(vB).x; grip.add(item); grip.getWorldScale(vC); item.scale.setScalar(ws / vC.x); item.userData.s0 = item.scale.x; pull = 0; },
    bite(k) { if (!held) return; if (k <= 0) { grip.remove(held); const h = held; held = null; if (h.userData.eaten) h.userData.eaten(); } else held.scale.setScalar(held.userData.s0 * k); },
    drop() { const h = held; held = null; if (h && api.ondrop) api.ondrop(h, null); }, fling(to) { const h = held; held = null; if (h && api.ondrop) api.ondrop(h, to || null); }
  };
  function face(m) {
    if (m === mood) return;
    from = Object.assign({}, cur); to = Object.assign({}, MOODS.happy, MOODS[m]); mix = 0; mixTime = rand(.22, .38); mood = m;
    if (m === 'excited') nextJump = .10;
    if (m === 'listening') { sqV += .9; earV += 5; }        // a small perk up
  }
  function jump(h) { if (air < 0 && !calmQuery.matches) { air = 0; airH = h; } }

  function update(dt, camera, light) {
    dt = Math.min(dt, .05); time += dt;
    const calm = calmQuery.matches;
    if (mix < 1) { mix = Math.min(1, mix + dt / mixTime); const e = mix * mix * (3 - 2 * mix); for (const k in cur) cur[k] = lerp(from[k], to[k], e); }

    /* the action on stage */
    Object.assign(Y, REST); touchAt = null; tearOn = 0; if (held) { Y.hold = 1; if (heavy) { Y.bend = -.14; Y.sink = .25; } } Y.bloat = base.bloat;
    if (act) { const a = act; a.t += dt; const b0 = Y.bloat; Y.bloat = 0; a.def.run(a.t, Y, a.o, me); Y.bloat += b0; if (act === a && (a.t >= a.def.time || a.o.done)) finish(); }
    for (const k in REST) { const fast = k === 'spin' || k === 'size'; X[k] = fast ? Y[k] : lerp(X[k], Y[k], 1 - Math.exp(-dt * (k === 'hold' || k === 'lay' ? 14 : 22))); }
    { const u = M.skin.userData.u; u.uBloat.value = X.bloat; u.uPuff.value.set(X.puffL, X.puffR); }
    if (tearOn && (tearT -= dt) < 0) { tearT = .05 / tearOn; me.fx('tear'); }

    /* blink, glance and breathe at uneven gaps */
    nextBlink -= dt; let shut = 0;
    if (blink < 0 && nextBlink <= 0 && !calm) blink = 0;
    if (blink >= 0) { blink += dt / .18; shut = Math.pow(Math.sin(clamp(blink, 0, 1) * Math.PI), .7); if (blink >= 1) { blink = -1; twice = !twice && Math.random() < .18; nextBlink = twice ? .09 : rand(1.6, 5.2); } }
    nextGlance -= dt;
    if (nextGlance <= 0) { const away = mood === 'happy' ? .4 : 0; glance = Math.random() < away ? { x: rand(-.5, .5), y: rand(-.15, .3) } : { x: rand(-.04, .04), y: rand(-.03, .03) }; nextGlance = rand(.7, 3.2); }
    breath += dt * breathRate; if (Math.random() < dt * .2) breathRate = rand(1.4, 2.1);

    /* look at the kid (the camera) or at a target */
    let gx = 0, gy = 0;
    gazing -= dt; if (gazing > 0 || camera || target) { tmp.copy(gazing > 0 ? gazeAt : target || camera.position); group.worldToLocal(tmp); gx = clamp(Math.atan2(tmp.x, tmp.z), -1.2, 1.2); gy = Math.atan2(tmp.y - F.eyes[0][1], Math.hypot(tmp.x, tmp.z)); }
    yaw = lerp(yaw, gx * .8 + glance.x * .30, 1 - Math.exp(-dt * 4)); nod = lerp(nod, gy * .5 + glance.y * .25, 1 - Math.exp(-dt * 4));
    eyeX = lerp(eyeX, clamp(gx - yaw - cur.twist + glance.x, -.5, .5), 1 - Math.exp(-dt * 16));
    eyeY = lerp(eyeY, clamp(gy - nod + glance.y + cur.lean, -.35, .4), 1 - Math.exp(-dt * 16));

    /* jumps: squash, stretch, land, wobble */
    if (mood === 'excited') { nextJump -= dt; if (nextJump <= 0 && air < 0) { jump(rand(.30, .50)); nextJump = rand(1.0, 1.8); } }
    let stretch = 0, tuck = 0; height = 0;
    if (air >= 0) {
      air += dt; const pre = .13, fly = .26 + airH * .55;
      if (air < pre) stretch = -.15 * Math.sin(air / pre * Math.PI * .5);
      else if (air < pre + fly) { const t = (air - pre) / fly; height = airH * 4 * t * (1 - t); stretch = lerp(.13, .04, Math.sin(t * Math.PI)); tuck = Math.sin(t * Math.PI); sq = stretch; sqV = 0; }
      else { air = -1; sq = -.05; sqV = -2.3; earV -= 7; }
    }
    sqV += (-sq * 210 - sqV * 13) * dt; sq += sqV * dt;
    const bob = calm ? 0 : cur.bob * Math.abs(Math.sin(time * 7.5)) * .035 * (air < 0 ? 1 : 0), br = Math.sin(breath);
    /* walk, drawn the way animators time a human walk: contact, down, passing, up.
       The body dips just after each foot lands and rises as the legs pass, the arms
       swing against the legs, shoulders twist against hips, and the head and ears drag. */
    gait = lerp(gait, shuffling ? .8 : gaitTo, 1 - Math.exp(-dt * 9)); step += (shuffling ? 11 : stepRate) * dt;
    const W = gait * (1 - float), sw = Math.sin(step), dip = -Math.cos(step * 2 - .55), run = smooth(1.05, 1.7, gait);
    chat = lerp(chat, chatOn ? .35 + .65 * Math.abs(Math.sin(time * 9.1) * Math.sin(time * 5.3 + 1)) : 0, 1 - Math.exp(-dt * 20));
    const shake = calm ? 0 : cur.shake * Math.sin(time * 38) * .022, pant = cur.pant * Math.sin(time * 6.2);
    const now = (air >= 0 ? stretch : sq + W * dip * .028) + X.sq, sy = clamp(1 + now - bob * .8, .70, 1.26), sx = 1 / Math.sqrt(sy);
    const hold = X.hold, LAY = X.lay, SIT = X.sit, drop = X.sink * S.hip * .34; hop.rotation.set(0, X.spin, X.side); hop.scale.set(sx * X.size, sy * X.size, sx * X.size); hop.position.set(shake, X.rise + height + W * (.03 + run * .05) * Math.max(0, dip) + float * (.32 + Math.sin(time * 1.7) * .07) * (1 - X.lay) - cur.sink * .10, 0);
    if (chatOn) { hips.userData.n = Math.sin(time * 4.3) * .03; }
    hips.scale.set(1 + br * .010 + pant * .02, 1 + br * .008 + pant * .02, 1 + br * .014 + pant * .03);
    hips.rotation.set(cur.lean * .55 + W * (.09 + run * .10) + pant * .03, yaw * .35 + cur.twist * .4 - W * sw * .16, cur.tilt * .35 + W * sw * .045);
    hips.position.z = cur.lean * .10 - SIT * .06; hips.position.y = lerp(S.hip - drop, S.hip * .55 + .10, LAY) - SIT * S.hip * .52; hips.rotation.x += X.bend + LAY * 1.32 - SIT * .12; hips.rotation.y *= 1 - LAY;
    head.rotation.set(cur.lean * .45 - nod * .6 - now * .5 - W * (.06 + .05 * Math.cos(step * 2 - 1.5)) + (chatOn ? Math.sin(time * 5.1) * .035 : 0), yaw * .65 + cur.twist * .6 + W * sw * .10, cur.tilt * .8 - W * sw * .05 + (mood === 'listening' ? Math.sin(time * 1.3) * .025 : 0));
    head.position.y = S.neck - S.hip + br * .008; head.rotation.x += X.nod - X.bend * .55 - LAY * 1.22; head.rotation.y += X.turn; head.rotation.z += X.tip; head.position.z = LAY * -.02;

    /* face */
    if (light) side = lerp(side, light.side < 0 ? -1 : 1, 1 - Math.exp(-dt * 3));
    for (const e of eyes) { e.u.uE.value.set(clamp(cur.lids - e.late * 2, 0, 1) * (1 - shut) * (1 - clamp(X.shut, 0, 1)) * (e.s > 0 ? 1 - winkV : 1), e.s > 0 ? lerp(cur.arch, 1, winkV) : cur.arch, cur.pupil, cur.slant); e.u.uLook.value.set(eyeX * .55, eyeY * .5); e.u.uGlint.value = side; }
    for (const b of brows) { b.b.position.y = b.y + cur.browY * .06 + (b.s > 0 ? cur.browLift * .07 : 0) - shut * .012; b.b.rotation.z = -cur.browTilt * b.s; }
    voice = lerp(voice, 0, 1 - Math.exp(-dt * 10));
    const flap = mood === 'excited' && !calm ? Math.sin(time * 9) * .05 : 0;
    mouthU.uM.value.set(lerp(cur.mouthW, .20 + .05 * Math.sin(time * 3.7), chat * .5) + X.open * .13 + X.wide * .10, cur.smile, Math.max(0, cur.open + flap * cur.open + pant * .05, chat * .30, X.open * .60), lerp(lerp(cur.round, .45, chat * .6), .34, clamp(X.open * 1.4 - X.wide, 0, 1))); mouthU.uN.value.set(cur.smirk, cur.tongue, F.nose);
    M.skin.userData.u.uCheekOn.value = cur.cheek;

    /* arms, legs, ears and scarf follow a beat behind */
    const flail = calm ? 0 : cur.bob * Math.sin(time * 15) * .13;
    const bird = S.face.beak, flapA = C.fly ? (.15 + Math.sin(time * (gait > .1 ? 24 : 17)) * .85) * float2 : 0;
    arms.forEach((a, i) => { a.scale.setScalar(1); const s = i ? -1 : 1, out = (s > 0 ? cur.armR + X.aR : cur.armL + X.aL) + flapA, f = s > 0 ? cur.armRf + X.fR : cur.armLf + X.fL; const swing = W * sw * s * (.62 + run * .35) * -1; a.rotation.set(f + swing, -s * (Math.max(0, out) * .55 + W * .25), (out - W * .30 + (chatOn ? Math.max(0, Math.sin(time * 2.3 + s)) * .35 : 0) + br * .03 + flail * s - now * 1.1) * s); });
    /* hands go exactly where the action needs them: on the thing being held, or on a spot */
    { const gy0 = lerp(BEL[1] + .10, F.mouthY - .04, clamp(X.up, 0, 1)) + Math.min(0, X.up) * .45, gz = lerp(BEL[2] + BEL[3] * .75 + heldW * .8 + Math.max(0, X.bloat) * .2, mouthAt[2] + .08 + heldW * .55, clamp(X.up, 0, 1)); grip.position.set(X.hx, gy0 + X.hy, gz + X.hz);
      if (held && pull < 1) { pull = Math.min(1, pull + dt / .34); const e = pull * pull * (3 - 2 * pull); held.position.copy(pullFrom).multiplyScalar(1 - e); held.quaternion.copy(pullQ).slerp(q0.identity(), e); } else if (held) { held.position.set(0, 0, 0); held.quaternion.identity(); }
      const aim = (i, p, k) => { const s = i ? -1 : 1, a = arms[i]; vB.set(p[0] - S.shoulder[0] * s, p[1] - S.shoulder[1], p[2] - S.shoulder[2]); const L = vB.length(); vB.normalize(); q0.setFromUnitVectors(restDir[i], vB); a.quaternion.slerp(q0, k); a.scale.setScalar(lerp(1, clamp(L / armLen, .85, 1.42), k)); };
      if (hold > .02) for (let i = 0; i < 2; i++) { const s = i ? -1 : 1; aim(i, [grip.position.x + (heldW + .03) * s, grip.position.y - .02, grip.position.z - .04], hold); }
      winkV = lerp(winkV, winkTo, 1 - Math.exp(-dt * 20)); micV = lerp(micV, micTo, 1 - Math.exp(-dt * 9)); if (micV > .01) aim(1, micAt, micV); if (five > .01) { aim(0, [.86, 1.20, .95], five); arms[0].scale.setScalar(lerp(1, 1.95, five)); }   // WEBSITE
      if (X.reach > .02) { if (act && act.o.at && !touchAt) { onBody.worldToLocal(vC.copy(act.o.at)); for (let i = 0; i < 2; i++) aim(i, [vC.x + .14 * (i ? -1 : 1), vC.y, vC.z], X.reach); } else if (touchAt) for (let i = 0; i < 2; i++) { const p = spotOf(touchAt, i ? -1 : 1, touchW); if (p) aim(i, p, X.reach); } } }
    legs.forEach((l, i) => { const s = i ? -1 : 1; const lift = Math.max(0, -Math.cos(step) * s); const kick = s > 0 ? X.kR : X.kL; l.rotation.set(tuck * .45 * (s > 0 ? 1 : -.5) + W * sw * s * (.62 + run * .25) + W * lift * .35 + kick + LAY * 1.35 - SIT * 1.45, 0, tuck * .15 * s); l.position.y = lerp(S.leg[1] + W * lift * .10 + (LAY < .5 ? Math.min(0, kick) * -.10 : 0), S.hip * .42, LAY) - SIT * S.leg[1] * .45; l.position.z = -LAY * S.hip * .55 + SIT * .10; l.scale.y = 1 - clamp(X.sink, 0, 1.2) * .30 * (1 - LAY); });
    if (parts.beakUp) { const o = clamp(cur.open * 1.2 + X.open + chat * .7, 0, 1); parts.beakUp.rotation.x = -o * .35; parts.beakLow.rotation.x = o * .55; }
    earV += (-earA * 150 - earV * 9 - (now * 60) - W * dip * 9) * dt; earA = clamp(earA + earV * dt, -.6, .5);
    ears.forEach((e, i) => { const s = i ? -1 : 1; e.rotation.set(-.06 * cur.ear + earA * .25 - W * (.16 + run * .25) + Math.sin(time * 1.6 + i * 1.7) * .035, 0, (-.10 + .20 * (1 - cur.ear) - earA * .7 - voice * .10 + Math.sin(time * 1.35 + i * 2.2) * .055 + Math.pow(Math.max(0, Math.sin(time * .83 + i * 2.6)), 24) * Math.sin(time * 26) * .10) * -s); });
    ears.forEach((e, i) => { const u = flaps[i] += dt; if (u < 1.3) { const k = Math.exp(-u * 2.2), s = i ? 1 : -1; e.rotation.z += s * Math.sin(u * 21) * .62 * k; e.rotation.x += Math.sin(u * 21 + 1) * .30 * k; } });   // WEBSITE
    tails.forEach((t, i) => { t.g.rotation.z = t.r + Math.sin(time * 2.1 + i * 2) * .06; t.g.rotation.x = -clamp(sq * 2.5 + tuck * .8, -.3, .9) - .10 + Math.sin(time * 1.6 + i) * .04 + W * .35; });
    const near = (1 - clamp((height + X.rise) / 1.1, 0, .75)) * (1 - float * .35);
    contact.scale.set(1.75 * (S.wide || 1) * X.size * (1 + LAY * .35) * lerp(.75, 1, near), 1, 1.35 * (S.wide || 1) * X.size * (1 + LAY * .8) * lerp(.75, 1, near)); contact.material.opacity = .50 * near;
  }

  function finish() { const a = act; act = null; if (a) { if (a.def.end) a.def.end(a.o, me); shuffling = false; if (!a.keep) face(C.rest); a.ok(true); } }
  const api = {
    /* play('eat'), play('sleep'), play('pickup', { item, at, h }). Resolves when the action ends. */
    play(n, o) { const def = ACTS[n]; if (!def) return Promise.resolve(false); if (act) finish(); return new Promise(ok => { act = { name: n, def, o: o || {}, t: 0, ok }; idleOff = 0; }); },
    stop() { if (act) finish(); }, get acting() { return act ? act.name : null; }, get playing() { return act; }, get held() { return held; }, give(item, hv) { me.take(item, hv); }, lose() { const h = held; if (h) grip.remove(h); held = null; return h; },
    set bloat(v) { base.bloat = v; }, get bloat() { return base.bloat; }, set flying(v) { float2 = v ? 1 : 0; }, parts, onfx: null, ondrop: null, headAt(v) { return head.localToWorld((v || new THREE.Vector3()).set(0, F.mouthY - S.neck, mouthAt[2])); }, topAt(v) { return head.localToWorld((v || new THREE.Vector3()).set(0, S.max[1] - S.neck - .25, 0)); }, eyeAt(i, v) { const e = F.eyes[i]; return head.localToWorld((v || new THREE.Vector3()).set(e[0], e[1] - S.neck - .05, front(e[0], e[1]) + .03)); },
    name, group, update, jump,
    setMood(event) { const m = event in REACTIONS ? (REACTIONS[event] || C.rest) : (MOODS[event] ? event : null); if (m) face(m); return mood; },
    hear(level) { voice = Math.max(voice, clamp(level, 0, 1)); },
    lookAt(v) { target = v || null; },
    /* speed in world units a second; feet keep pace with the ground */
    walk(speed) { gaitTo = speed < .05 ? 0 : clamp(.55 + speed * .30, 0, 1.8); stepRate = speed / (C.stride || 1.35) * Math.PI * 2; },
    talk(on) { chatOn = !!on; },
    land() { air = -1; sq = -.07; sqV = -2.8; earV -= 8; }, spring(v) { sqV += v; },
    wear(hex) { M.cloth.color.copy(lin(hex)); M.cloth.emissive.copy(M.cloth.color); },
    /* WEBSITE. Side 0 is the right of the screen, side 1 is the left. */
    wink(on) { winkTo = on ? 1 : 0; }, flapEar(i) { flaps[i] = 0; }, micArm(on) { micTo = on ? 1 : 0; }, highFive(v) { five = v; }, handPin(i) { return kit.onHand[i]; }, micAt, shoulder: S.shoulder, hand: HAND, contact,
    earAt(i, v) { return ears[i].localToWorld((v || new THREE.Vector3()).set(.20 * (i ? -1 : 1), .36, 0)); },
    handAt(i, v) { const s = i ? -1 : 1; return arms[i].localToWorld((v || new THREE.Vector3()).set((HAND[0] - S.shoulder[0]) * s, HAND[1] - S.shoulder[1], HAND[2] - S.shoulder[2])); },
    get mood() { return mood; },
    get triangles() { let n = 0; group.traverse(o => { if (o.geometry) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return n; }
  };
  me.fan(.55, 0); group.scale.setScalar(C.size || 1); everyone.push(api);
  return api;
}

const DRAW = { heart: ['M64 112C10 74 12 26 42 24c14 0 20 10 22 18 2-8 8-18 22-18 30 2 32 50-22 88z', '#FF6B8E'], star: ['M64 12l15 34 37 4-28 25 8 37-32-19-32 19 8-37-28-25 37-4z', '#FFC94D'], tear: ['M64 14C40 54 28 70 28 86a36 32 0 0 0 72 0c0-16-12-32-36-72z', '#8FD8FF'], bolt: ['M74 8L26 70h30l-10 50 56-68H70z', '#FFD94D'], fire: ['M64 10c26 26 40 44 36 72-4 24-20 36-36 36s-34-12-36-34c-2-16 8-26 14-36 2 10 8 14 12 14-2-22 0-36 10-52z', '#FF8A35'], spark: ['M64 8q6 50 56 56-50 6-56 56-6-50-56-56 50-6 56-56z', '#FFF3B8'], rock: ['M34 100L18 66l22-38 40-6 30 34-8 42z', '#A7A5BE'], crumb: ['M64 30a34 34 0 1 0 .1 0z', '#E2A55A'], ink: ['M64 14a46 46 0 1 0 .1 0z', '#3A3A7A'], bang: ['M50 14h28l-6 62H56zM64 86a13 13 0 1 0 .1 0z', '#FF6B5B'] };
const fxTex = {}; function fxTexture(n) { if (fxTex[n]) return fxTex[n]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.lineJoin = x.lineCap = 'round'; if (DRAW[n]) { const p = new Path2D(DRAW[n][0]); x.strokeStyle = '#fff'; x.lineWidth = 9; x.stroke(p); x.fillStyle = DRAW[n][1]; x.fill(p); if (n === 'fire') { x.fillStyle = '#FFE48A'; x.beginPath(); x.ellipse(64, 92, 16, 20, 0, 0, 7); x.fill(); } } else if (n === 'puff') { const g = x.createRadialGradient(64, 64, 6, 64, 64, 60); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } else if (n === 'note' || n === 'z') { const p = new Path2D(n === 'z' ? 'M36 34h56L36 94h56' : 'M48 92V26l48-10v64'); for (const [w, k] of [[24, '#fff'], [12, '#3D5BD9']]) { x.lineWidth = w; x.strokeStyle = k; x.stroke(p); } if (n === 'note') { x.fillStyle = '#3D5BD9'; for (const [a, b] of [[36, 94], [84, 82]]) { x.beginPath(); x.ellipse(a, b, 16, 12, -.4, 0, 7); x.fill(); } } } const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return (fxTex[n] = t); }
function createFX(scene) {
  const pool = Array.from({ length: 80 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false })); s.visible = false; s.renderOrder = 9; scene.add(s); return { s, t: 9, life: 0 }; }), jobs = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c3 = new THREE.Vector3(); let k = 0, clock = 0;
  const pop = (n, p, v, o) => { o = o || {}; const q = pool[k = (k + 1) % 80]; q.t = 0; q.life = o.life || 1; q.v = v; q.g = o.g || 0; q.z = o.size || .3; q.gr = o.grow || 0; q.s.material.map = fxTexture(n); q.s.material.color.set(o.color || '#fff'); q.s.material.needsUpdate = true; q.s.material.rotation = o.rot ? rand(-.6, .6) : 0; q.s.position.copy(p); q.s.visible = true; }, vec = (x, y, z) => new THREE.Vector3(x, y, z), burst = (n, p, m, w, o) => { for (let i = 0; i < m; i++) pop(n, p, vec(rand(-1, 1) * w, rand(.2, 1) * w, rand(-.2, 1) * w), o); };
  return { pop, play(ch, f) { const h = ch.headAt(a), top = ch.topAt(b), g = c3.copy(ch.group.position), s = ch.group.scale.x, later = (t, fn) => jobs.push([clock + t, fn]);
      if (f === 'tear') { const i = Math.random() < .5 ? 0 : 1; pop('tear', ch.eyeAt(i), vec((i ? -1 : 1) * rand(.8, 1.8), rand(1.2, 2), .5), { g: 7, size: .14 * s + .04, life: .6 }); } else if (f === 'heart') for (let i = 0; i < 3; i++) later(i * .16, () => pop('heart', ch.topAt(), vec(rand(-.4, .4), .8, .1), { size: .32, life: 1.3, rot: 1 })); else if (f === 'note') pop('note', top, vec(rand(-.7, .7), .9, .1), { life: 1.2, rot: 1 }); else if (f === 'zzz') pop('z', top, vec(.35, .5, .1), { life: 2, grow: .6, size: .34 }); else if (f === 'crumb') burst('crumb', h, 5, 1, { g: 6, size: .08, life: .55 });
      else if (f === 'bolt') { for (let i = 0; i < 4; i++) pop('bolt', g.clone().add(vec(rand(-1, 1) * s, 1.4 * s, .3)), vec(rand(-2, 2), rand(.5, 2), .4), { size: .6 * s, life: .45, rot: 1 }); burst('puff', h, 8, 1.4, { size: .5, life: .7, grow: .8 }); } else if (f === 'drip') pop('tear', g.clone().add(vec(rand(-.6, .6) * s, .45 * s, rand(0, .5))), vec(0, -.4, 0), { g: 5, size: .14, life: .4 }); else if (f === 'steam') for (const q of [-1, 1]) pop('puff', top.clone().add(vec(q * .5 * s, -.3 * s, 0)), vec(q * 1.1, .8, 0), { size: .34, life: .7, grow: .9 }); else if (f === 'jet') { const r = ch.group.rotation.y; pop('puff', g.clone().add(vec(Math.sin(r) * 1.3 * s, 1.2 * s, Math.cos(r) * 1.3 * s)), vec(Math.sin(r) * 1.6 + rand(-.2, .2), rand(1.6, 2.4), Math.cos(r) * 1.6), { size: .38 * s, life: .9, grow: 1.4 }); }
      else if (f === 'spark') burst('spark', top.lerp(g, .35), 7, 1.8, { size: .26, life: .9, rot: 1 }); else if (f === 'rocks') { burst('rock', g.clone().add(vec(0, .7 * s, .4 * s)), 8, 2.4, { g: 8, size: .22, life: .8, rot: 1 }); burst('puff', g, 8, 1.6, { size: .5, life: .7 }); } else if (f === 'smoke') pop('puff', h, vec(.05, .35, .7), { size: .3, life: 1.2, grow: 1, color: '#B9B4CC' }); else if (f === 'fire') { const r = ch.group.rotation.y + .95; pop('fire', h.add(vec(Math.sin(r) * .35 * s, -.05, Math.cos(r) * .3 * s)), vec(Math.sin(r) * 3.6 + rand(-.7, .7), rand(-.1, .8), Math.cos(r) * 3), { size: .30 * s, life: .55, grow: 1.6, rot: 1 }); } else if (f === 'poof' || f === 'poof2' || f === 'flour' || f === 'whoosh') burst('puff', f === 'flour' ? h : g.add(vec(0, .7 * s, 0)), 9, 1.1, { size: .6, life: .8, grow: .8 }); else if (f === 'ink') burst('ink', g.add(vec(0, .4 * s, .4)), 12, 1.5, { size: .32, life: .8, grow: .6 });
      else if (f === 'bump' || f === 'flop' || f === 'topple') { burst('puff', g.clone(), 6, 1.2, { size: .35, life: .5 }); burst('star', top, 4, 1.4, { g: 3, size: .24, life: .9 }); } else if (f === 'stamp') pop('puff', g.add(vec(rand(-.3, .3), .06, .2)), vec(rand(-.8, .8), .3, .3), { size: .22, life: .4 }); else if (f === 'hic' || f === 'want') pop('bang', top, vec(.1, .5, 0), { size: .36, life: .6 }); else if (f === 'breath') pop('puff', h, vec(.1, .25, .6), { life: 1, grow: .8 }); else if (f === 'burp') pop('puff', h, vec(0, .5, 1), { size: .4, life: 1.1, grow: .8, color: '#CDEB8A' }); },
    update(dt) { clock += dt; for (let i = jobs.length; i--;) if (jobs[i][0] <= clock) jobs.splice(i, 1)[0][1](); for (const q of pool) if (q.t < q.life) { q.t += dt; q.v.y -= q.g * dt; q.s.position.addScaledVector(q.v, dt); const u = q.t / q.life; q.s.scale.setScalar(Math.max(.001, q.z * (1 + q.gr * u) * Math.min(1, u * 8))); q.s.material.opacity = 1 - smooth(.6, 1, u); if (q.t >= q.life) q.s.visible = false; } }, clear() { pool.forEach(q => { q.t = 9; q.life = 0; q.s.visible = false; }); } };
}

window.BuddyWorld = { ACTS, MOODS, createCharacter, createFX, tools: { merge, blob, lin, key, smooth } };
window.createCharacter = createCharacter;
})();
