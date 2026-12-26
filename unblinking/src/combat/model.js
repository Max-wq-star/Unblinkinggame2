// Creature kit: named moving parts + one shared animator, so new creatures are mostly data.
import * as THREE from 'three';
import { cached, makeMat } from '../core/gfx.js';
import { V, clamp, damp, TAU } from '../core/util.js';
const _v = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), UP = V(0, 1, 0), Z = V(0, 0, 1);
export class Model {
  constructor(type) { this.type = type; this.root = new THREE.Group(); this.mat = makeMat({ double: true }); this.eyes = []; this.legs = []; this.arms = []; this.wings = []; this.spin = []; this.sway = []; this.hits = []; this.n = 0; this.body = new THREE.Group(); this.root.add(this.body); this.mouth = null; }
  part(parent, pos, fn, key) { const m = new THREE.Mesh(cached(`${this.type}:${key ?? this.n++}`, fn), this.mat); m.position.set(...pos); (parent || this.body).add(m); return m; }
  // hit volume fixed to a moving part: a sphere, or a capsule when q is given. k = damage multiplier.
  // limb = arms, legs, trailing bits: you can cut them, but they never count as the body bumping into you. shield = blocks.
  hit(o, p, r, k = 1, limb = 0, q = null, shield = 0) { this.hits.push({ o: o || this.body, p: V(...p), q: V(...(q || p)), r, k, limb, shield }); return this; }
  // eye that tracks its target. o.fix = never moves
  eye(parent, pos, r, o = {}) { const m = new THREE.Mesh(cached('eye:' + r + JSON.stringify(o), g => g.eye(r, o)), this.mat); m.position.set(...pos); if (o.face) m.rotation.set(...o.face); (parent || this.body).add(m); m.q0 = m.quaternion.clone(); m.lim = o.lim ?? .7; m.bp = Math.random() * 9; m.r = r; if (!o.fix) this.eyes.push(m); return m; }
  limb(parent, pos, l1, l2, r, c, o = {}) { // hangs down -Y from pos
    // chunky by design: thick shoulder, soft elbow, forearm that swells toward the wrist
    const a = new THREE.Group(); a.position.set(...pos); (parent || this.body).add(a); const id = this.n++, wr = o.wrist ?? 1.15;
    a.add(new THREE.Mesh(cached(`${this.type}:u${o.key ?? id}`, g => { g.pill([0, 0, 0], [0, -l1, 0], r * 1.1, r * .85, c, { n: o.n || 8 }); }), this.mat));
    const b = new THREE.Group(); b.position.y = -l1; a.add(b); b.add(new THREE.Mesh(cached(`${this.type}:l${o.key ?? id}`, g => { g.pill([0, 0, 0], [0, -l2, 0], r * .85, r * wr, o.c2 ?? c, { n: o.n || 8 }); o.end && o.end(g, l2); }), this.mat)); a.el = b; a.side = pos[0] < 0 ? -1 : 1; a.l = l1 + l2;
if (!o.nohit) { const m = o.hk ?? .7, w = r * wr; this.hit(a, [0, 0, 0], r * 1.1, m, 1, [0, -l1, 0]); this.hit(b, [0, 0, 0], Math.max(r * .9, (r * .85 + w) / 2), m, 1, [0, -l2, 0]); if (o.hr) this.hit(b, [0, -l2 - o.hr * .6, o.hr * .15], o.hr * .95, m, 1); } return a;
  }
  arm(parent, pos, l1, l2, r, c, o) { const a = this.limb(parent, pos, l1, l2, r, c, o); a.bx = o?.bx ?? -.25; a.bz = o?.bz ?? .18; a.be = o?.be ?? -.4; a.wp = !!o?.wp; this.arms.push(a); return a; }
  leg(parent, pos, l1, l2, r, c, o) { const a = this.limb(parent, pos, l1, l2, r, c, o); a.bx = o?.bx ?? 0; a.bz = o?.bz ?? 0; a.be = o?.be ?? .15; a.ph = o?.ph ?? this.legs.length * Math.PI; this.legs.push(a); return a; }
  wing(parent, pos, len, h, c, o = {}) { const s = pos[0] < 0 ? -1 : 1, w = this.part(parent, pos, g => { const n = o.n || 4; for (let i = 0; i < n; i++) { const a0 = o.a0 ?? .5, a = a0 - i * (o.da ?? .32), L = len * (1 - i * .16), dx = Math.cos(a) * L, dy = Math.sin(a) * L; g.tri([[0, 0, 0], [dx * .5, dy * .5 + h * .2, .02], [dx, dy, -.04], [dx * .55, dy * .55 - h * .22, -.02]], i % 2 ? (o.c2 ?? c) : c, { glow: o.glow || 0 }); g.tube([[0, 0, 0], [dx * .5, dy * .5 + h * .16, .01], [dx, dy, -.04]], .03 * (len + .3), .008, o.bone ?? 0x3a2438, { n: 5 }); } }, 'w' + (o.key ?? this.n++)); w.scale.x = s; w.side = s; w.ph = o.ph || 0; w.rate = o.rate || 1; w.amp = o.amp ?? .6; w.ry = o.ry ?? .3; this.wings.push(w); return w; }
  dispose() { this.root.removeFromParent(); this.mat.dispose(); }
}
const ease = u => u * u * (3 - 2 * u);
export function animate(e, dt, tgt) {
  const M = e.model, t = e.t, st = e.state, a = e.atk, u = a ? clamp(e.st / (st === 'wind' ? e.windT : st === 'act' ? a.act : st === 'rec' ? a.rec : 1), 0, 1) : 0, d = e.def; const v = e.spd, K = Math.min(1, dt * 14);
  const an = a && (st === 'wind' || st === 'act' || st === 'rec') ? a.anim || 'bite' : ''; const rate = d.gait || 5;
  let bx = 0, by = 0, bz = 0, bry = 0, eyeW = 1;
  if (e.def.fly) by = Math.sin(t * 1.7 + e.seed) * .12 * (d.bob ?? 1) + Math.sin(t * 4.3) * .03; else by = Math.abs(Math.sin(t * rate)) * Math.min(.08, v * .025) * (d.size || 1);
  bz = Math.sin(t * rate) * Math.min(.12, v * .03) + Math.sin(t * .9 + e.seed) * .03;
  if (an === 'bite' || an === 'lunge') { if (st === 'wind') { bx = -.45 * ease(u); by -= .1 * u; eyeW = 1 + .25 * u; } else if (st === 'act') bx = .5; }
  if (an === 'cast' || an === 'shoot') { eyeW = st === 'wind' ? 1 + .35 * u : st === 'act' ? 1.25 : 1; if (st === 'wind') { bx = -.2 * u; bz += Math.sin(t * 40) * .025 * u; } }
  if (an === 'slam') { bx = st === 'wind' ? -.35 * ease(u) : st === 'act' ? .45 : .2 * (1 - u); by += st === 'wind' ? .35 * u * (d.size || 1) : 0; }
  if (an.startsWith('sweep')) { const s = an === 'sweepL' ? -1 : 1; bry = st === 'wind' ? s * .8 * ease(u) : st === 'act' ? s * (.8 - 1.7 * ease(u)) : -s * .9 * (1 - u); }
  if (an === 'spin') bry = st === 'act' ? u * TAU * (a.turns || 2) : 0;
  if (st === 'stag') { bx = -.4; bz += Math.sin(t * 30) * .08; eyeW = .5; } if (st === 'open') { bx = .25; eyeW = 1.35; by += -.1; bz += Math.sin(t * 3) * .1; }
  if (st === 'dead') { by -= e.st * .8; bz += e.st * 1.4; }
  const B = M.body; const k = an === 'spin' && st === 'act' ? 1 : K; B.rotation.x += (bx - B.rotation.x) * K; B.rotation.z += (bz - B.rotation.z) * K; B.rotation.y += (bry - B.rotation.y) * k; B.position.y += (by - B.position.y) * K;
  for (const l of M.legs) { const s = Math.sin(t * rate + l.ph), w = Math.min(1, v * .45); l.rotation.x = l.bx + s * .65 * w; l.rotation.z = l.bz + Math.sin(t * 1.3 + l.ph) * .04; l.el.rotation.x = l.be + Math.max(0, -Math.cos(t * rate + l.ph)) * .7 * w; }
  for (let i = 0; i < M.arms.length; i++) {
    const r = M.arms[i]; let x = r.bx + Math.sin(t * rate * .9 + i * 2.1) * .35 * Math.min(1, v * .4) + Math.sin(t * .8 + i) * .08, z = r.bz * r.side, y = 0, el = r.be; const act = a && a.arms ? a.arms.includes(i) : true;
    if (act) {
      if (an === 'slam') { if (st === 'wind') { x = (r.wp ? -2.1 : -2.8) * ease(u); el = -.7; } else if (st === 'act') { x = r.wp ? -.45 : -.7; el = r.wp ? .3 : -.1; } }
      else if (an.startsWith('sweep')) { const s = an === 'sweepL' ? -1 : 1; if (st === 'wind') { x = r.wp ? -.9 : -1.4; y = s * 1.1 * ease(u); el = r.wp ? .2 : -.5; } else if (st === 'act') { x = r.wp ? -.75 : -1.45; y = s * (1.1 - 2.3 * ease(u)); el = r.wp ? .6 : -.05; } z = 0; }
      else if (an === 'bite' || an === 'lunge') { x = st === 'wind' ? .7 * u : -1.5; el = st === 'wind' ? -1.4 : -.1; }
      else if (an === 'cast' || an === 'shoot') { x = -1.2 * (st === 'wind' ? ease(u) : 1 - (st === 'rec' ? u : 0)); z = r.side * (.5 + .8 * (st === 'wind' ? u : 1)); }
      else if (an === 'combo') { const ph = st === 'act' ? (e.st / (a.gap || .5) + i * .5) % 1 : 0; x = st === 'wind' ? -2.2 * ease(u) : st === 'act' ? -2.3 + 1.8 * ease(Math.min(1, ph * 1.6)) : r.bx; el = r.wp ? .15 : -.3; }
      else if (an === 'spin') { z = r.side * (r.wp ? .9 : 1.5); x = -.2; el = 0; }
      else if (an === 'reach') { x = st === 'wind' ? -.6 - u * .5 : -1.57; el = st === 'wind' ? -1.6 * u : 0; }
    }
    if (st === 'stag' || st === 'open') { z = r.side * .7; x = .3; el = -.2; }
    r.rotation.x += (x - r.rotation.x) * K; r.rotation.y += (y - r.rotation.y) * K; r.rotation.z += (z - r.rotation.z) * K; r.el.rotation.x += (el - r.el.rotation.x) * K;
  }
  for (const w of M.wings) { const f = Math.sin(t * 13 * w.rate + w.ph) * w.amp + Math.sin(t * 2 + w.ph) * .1; w.rotation.y = -w.side * (w.ry + f * .5); w.rotation.z = w.side * f * .45; }
  for (const s of M.spin) s.rotation[s.ax || 'y'] += dt * (s.sp || 1) * (st === 'act' ? 2.5 : 1);
  for (const s of M.sway) { s.rotation.x = Math.sin(t * (s.fr || 1.4) + (s.ph || 0)) * (s.am || .15); s.rotation.z = Math.cos(t * (s.fr || 1.4) * .8 + (s.ph || 0)) * (s.am || .15); }
  // eyes: follow the target, blink out of step with each other
  if (tgt) for (const y of M.eyes) {
    const bl = (t * .8 + y.bp) % (3 + y.bp * .4) < .16 && st !== 'wind' ? .12 : 1; const w = y.r > .05 ? eyeW : 1; y.scale.set(w, w * bl, w);
    y.parent.updateWorldMatrix(true, false); _m.copy(y.parent.matrixWorld).invert(); _v.copy(tgt).applyMatrix4(_m).sub(y.position).normalize(); const base = Z.clone().applyQuaternion(y.q0); const ang = base.angleTo(_v); _q.setFromUnitVectors(Z, _v); _q2.copy(y.q0); if (ang > .001) _q2.slerp(_q, Math.min(1, y.lim / ang)); y.quaternion.slerp(_q2, Math.min(1, dt * 7));
  }
}
