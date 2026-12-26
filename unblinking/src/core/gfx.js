// One shader for the whole world: vertex colours, half-lambert light, rim, glow, 4 point lights, fog.
// Everything is baked to vertices so a Quest can draw it cheaply.
import * as THREE from 'three';
import { V, rand } from './util.js';
export const U = {
  uTime: { value: 0 }, uSunDir: { value: V(.3, .8, .4).normalize() }, uSunCol: { value: new THREE.Color(1, 1, 1) },
  uSky: { value: new THREE.Color(.3, .3, .4) }, uGnd: { value: new THREE.Color(.2, .1, .2) }, uRim: { value: new THREE.Color(.3, .2, .5) },
  uFogCol: { value: new THREE.Color(.1, 0, .1) }, uFog: { value: new THREE.Vector2(15, 90) },
  uLP: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, -999, 0, 1)) }, uLC: { value: [0, 1, 2, 3].map(() => new THREE.Color(0, 0, 0)) },
};
const VERT = `
attribute vec4 aCol;
uniform float uTime,uSway,uFlash,uGlow; uniform vec3 uSunDir,uSunCol,uSky,uGnd,uRim,uFogCol,uTint,uFlashCol; uniform vec2 uFog; uniform vec4 uLP[4]; uniform vec3 uLC[4];
varying vec3 vC;
void main(){
 vec4 p=vec4(position,1.); vec3 n=normal;
 #ifdef USE_INSTANCING
  p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
 #endif
 vec4 w=modelMatrix*p; n=normalize(mat3(modelMatrix)*n);
 if(uSway>0.){ float s=uSway*max(position.y,0.); w.x+=sin(uTime*1.3+w.x*.35+w.z*.2)*s; w.z+=cos(uTime*1.1+w.z*.4)*s*.7; }
 vec3 c=aCol.rgb*aCol.rgb*uTint;
 float d=dot(n,uSunDir)*.5+.5; vec3 L=uSunCol*d*d+mix(uGnd,uSky,n.y*.5+.5);
 for(int i=0;i<4;i++){ vec3 l=uLP[i].xyz-w.xyz; float q=length(l); float a=max(0.,1.-q/uLP[i].w); L+=uLC[i]*a*a*(dot(n,l/max(q,.01))*.4+.6); }
 vec3 v=normalize(cameraPosition-w.xyz); float r=1.-abs(dot(n,v));
 vC=c*L+uRim*r*r*r*(.25+c)+c*aCol.a*5.*uGlow;
 vC=mix(vC,uFlashCol,uFlash);
 vec4 mv=viewMatrix*w; float f=clamp((-mv.z-uFog.x)/(uFog.y-uFog.x),0.,1.);
 vC=mix(vC,uFogCol,f*f*(3.-2.*f)*(1.-min(aCol.a*uGlow,.85)*.75));
 gl_Position=projectionMatrix*mv;
}`;
const FRAG = `
uniform float uFade; varying vec3 vC;
void main(){
 if(uFade<1.){ float h=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))); if(h>uFade) discard; }
 gl_FragColor=vec4(vC,1.);
 #include <colorspace_fragment>
}`;
export function makeMat(o = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, side: o.double ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: { ...U, uSway: { value: o.sway || 0 }, uFlash: { value: 0 }, uFlashCol: { value: new THREE.Color(1, .9, .8) }, uFade: { value: 1 }, uGlow: { value: o.glow ?? 1 }, uTint: { value: new THREE.Color(1, 1, 1) } },
  });
}
export const worldMat = makeMat(), worldMat2 = makeMat({ double: true });
export const addMat = (color, opacity = 1, o = {}) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, ...o });

const _m = new THREE.Matrix4(), _n = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = V(), _s = V(), _a = V(), _b = V(), _c = V();
const col = {}; const rgb = c => Array.isArray(c) ? c : (col[c] ||= [(c >> 16) & 255, (c >> 8) & 255, c & 255]);
export function mat(p, r, s) { _p.set(...(p || [0, 0, 0])); _q.setFromEuler(_e.set(...(r || [0, 0, 0]))); if (typeof s === 'number') _s.set(s, s, s); else _s.set(...(s || [1, 1, 1])); return new THREE.Matrix4().compose(_p, _q, _s); }
const cache = new Map();
const prim = (k, f) => { let g = cache.get(k); if (!g) { g = f(); if (g.index) g = g.toNonIndexed(); cache.set(k, g); } return g; };
// Geometry accumulator. Colours are sRGB hex; c2 makes a bottom-to-top gradient; glow 0..1 emits light.
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(g, c, o = {}) {
    const pos = g.attributes.position, nor = g.attributes.normal, m = o.m || mat(o.p, o.r, o.s); _n.getNormalMatrix(m);
    const A = rgb(c), B = o.c2 !== undefined ? rgb(o.c2) : A, gl = (o.glow || 0) * 255, flat = o.flat, jit = o.jit ?? .07, ns = o.noise || 0;
    let lo = 0, hi = 1; if (B !== A) { g.boundingBox || g.computeBoundingBox(); lo = g.boundingBox.min.y; hi = g.boundingBox.max.y - lo || 1; }
    const v = [_a, _b, _c];
    for (let i = 0; i < pos.count; i += 3) {
      const base = this.p.length;
      for (let k = 0; k < 3; k++) {
        const w = v[k].fromBufferAttribute(pos, i + k); const t = (w.y - lo) / hi;
        if (ns) { const h = 1 + ns * (Math.sin(w.x * 9.1 + w.y * 7.3) * Math.cos(w.z * 8.7 + w.y * 5.1)); w.multiplyScalar(h); }
        w.applyMatrix4(m); this.p.push(w.x, w.y, w.z);
        const j = 1 + (flat ? 0 : (Math.sin(w.x * 5.3 + w.y * 11.7 + w.z * 7.9) * jit));
        this.c.push(Math.min(255, (A[0] + (B[0] - A[0]) * t) * j), Math.min(255, (A[1] + (B[1] - A[1]) * t) * j), Math.min(255, (A[2] + (B[2] - A[2]) * t) * j), gl);
        if (!flat) { _p.fromBufferAttribute(nor, i + k).applyMatrix3(_n).normalize(); this.n.push(_p.x, _p.y, _p.z); }
      }
      if (flat) {
        _b.sub(_a); _c.sub(_a); _p.crossVectors(_b, _c).normalize(); for (let k = 0; k < 3; k++) this.n.push(_p.x, _p.y, _p.z);
        const f = 1 + (Math.sin(i * 12.9898 + this.p[base] * 3) * jit * 1.6); for (let k = 0; k < 3; k++) for (let q = 0; q < 3; q++) { const ix = this.c.length - 12 + k * 4 + q; this.c[ix] = Math.min(255, this.c[ix] * f); }
      }
    }
    return this;
  }
  merge(o, m, tint) {
    _n.getNormalMatrix(m); const T = tint || [1, 1, 1], P = o.p, N = o.n, C = o.c;
    for (let i = 0, j = 0; i < P.length; i += 3, j += 4) {
      _a.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(m); this.p.push(_a.x, _a.y, _a.z); _a.set(N[i], N[i + 1], N[i + 2]).applyMatrix3(_n).normalize(); this.n.push(_a.x, _a.y, _a.z);
      this.c.push(Math.min(255, C[j] * T[0]), Math.min(255, C[j + 1] * T[1]), Math.min(255, C[j + 2] * T[2]), C[j + 3]);
    } return this;
  }
  box(w, h, d, c, o = {}) { return this.add(prim('b', () => new THREE.BoxGeometry(1, 1, 1)), c, { flat: 1, ...o, s: mul(o.s, [w, h, d]) }); }
  ball(r, c, o = {}) { const d = o.d ?? 2; return this.add(prim('i' + d + (o.flat ? 'f' : ''), () => { const g = new THREE.IcosahedronGeometry(1, d); if (!o.flat) { const p = g.attributes.position; g.setAttribute('normal', p.clone()); } return g; }), c, { ...o, s: mul(o.s, [r, r, r]) }); }
  cyl(r1, r2, h, c, o = {}) { const n = o.n || 7; return this.add(prim(`c${r1 / (r2 || 1e-3)}|${!r2}|${n}|${!!o.open}`, () => new THREE.CylinderGeometry(r2 ? r1 / r2 : r1 ? 1 : 0, r2 ? 1 : 0, 1, n, 1, !!o.open)), c, { flat: 1, ...o, s: mul(o.s, [r2 || r1, h, r2 || r1]) }); }
  cone(r, h, c, o = {}) { return this.cyl(0, r, h, c, o); }
  tor(r, t, c, o = {}) { const k = `t${(t / r).toFixed(3)}|${o.n || 14}|${o.arc || 0}`; return this.add(prim(k, () => new THREE.TorusGeometry(1, t / r, o.k || 5, o.n || 14, o.arc || Math.PI * 2)), c, { ...o, s: mul(o.s, [r, r, r]) }); }
  tube(pts, r0, r1, c, o = {}) { // tapered limb through points
    const n = o.n || 6, up = V(0, 1, .01), P = pts.map(p => V(...p)), rings = [], pos = [], nor = [];
    for (let i = 0; i < P.length; i++) { const t = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize(); const x = V().crossVectors(Math.abs(t.y) > .95 ? V(1, 0, 0) : up, t).normalize(), y = V().crossVectors(t, x); const u = i / (P.length - 1), r = o.rf ? o.rf(u) : r0 + (r1 - r0) * u; rings.push(Array.from({ length: n }, (_, k) => { const a = k / n * 6.2832; const d = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a)); return [P[i].clone().addScaledVector(d, r), d]; })); }
    const put = (...q) => q.forEach(([p, d]) => { pos.push(p.x, p.y, p.z); nor.push(d.x, d.y, d.z); });
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) { const a = rings[i][k], b = rings[i][(k + 1) % n], d = rings[i + 1][k], e = rings[i + 1][(k + 1) % n]; put(a, b, e); put(a, e, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    return this.add(g, c, o);
  }
  // smooth turned shape: profile = [[radius, y], ...] from bottom to top
  lathe(prof, c, o = {}) { const n = o.n || 12; return this.add(prim(`l${n}|${prof}`, () => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)), n)), c, o); }
  // fat round-ended limb from a to b
  pill(a, b, r0, r1, c, o = {}) {
    const A = V(...a), B = V(...b), L = A.distanceTo(B) || 1e-3, k = o.k || 2, pr = []; for (let i = 0; i <= k; i++) { const q = i / k * 1.5708; pr.push([Math.sin(q) * r0, -Math.cos(q) * r0]); } if (o.mid) pr.push([o.mid, L * (o.at ?? .5)]); for (let i = k; i >= 0; i--) { const q = i / k * 1.5708; pr.push([Math.sin(q) * r1, L + Math.cos(q) * r1]); }
    const f = v => +v.toFixed(3); const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return this.lathe(pr.map(v => v.map(f)), c, { n: 8, ...o, m: new THREE.Matrix4().compose(A, q, V(...(o.sq || [1, 1, 1]))) });
  }
  // box with soft corners
  rbox(w, h, d, r, c, o = {}) {
    const key = `rb${[w, h, d, r].map(v => v.toFixed(3))}`; return this.add(prim(key, () => { const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), P = g.attributes.position, N = g.attributes.normal, H = [w / 2, h / 2, d / 2], R = H.map(v => Math.min(r, v * .98)), v = [0, 0, 0], n = [0, 0, 0]; for (let i = 0; i < P.count; i++) { for (let k = 0; k < 3; k++) { const t = P.getComponent(i, k), s = Math.sign(t), inn = H[k] - R[k]; v[k] = s * inn; n[k] = Math.abs(t) > .4 ? s : 0; } const l = Math.hypot(...n) || 1; for (let k = 0; k < 3; k++) { P.setComponent(i, k, v[k] + n[k] / l * R[k]); N.setComponent(i, k, n[k] / l); } } return g; }), c, o);
  }
  tri(pts, c, o = {}) { const g = new THREE.BufferGeometry(), f = []; for (let i = 1; i < pts.length - 1; i++) { f.push(...pts[0], ...pts[i], ...pts[i + 1]); f.push(...pts[0], ...pts[i + 1], ...pts[i]); } g.setAttribute('position', new THREE.Float32BufferAttribute(f, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(f.length), 3)); return this.add(g, c, { flat: 1, ...o }); }
  // an eyeball looking along +Z (or o.r)
  eye(r, o = {}) {
    const M = o.m || mat(o.p, o.r), iris = o.iris ?? 0xc8262e, d = r < .06 ? 1 : 2, k = r < .06 ? 8 : 14, ws = o.w ?? .62;
    const cap = (th, seg) => prim(`cap${th.toFixed(2)}|${seg}|${k}`, () => new THREE.SphereGeometry(1, k, seg, 0, Math.PI * 2, 0, th).rotateX(Math.PI / 2));
    const at = (s, sx = 1) => M.clone().multiply(mat([0, 0, 0], [0, 0, 0], [s * sx, s, s]));
    this.ball(1, o.sclera ?? 0xd9cdb8, { m: at(r), d, c2: o.sclera2 ?? 0xf0e6d6, jit: .05, glow: o.sg || 0 });
    this.add(cap(ws, 2), dark(iris, .5), { m: at(r * 1.012), jit: 0, glow: (o.glow || 0) * .5 });
    this.add(cap(ws * .82, 2), iris, { m: at(r * 1.022), jit: .25, glow: o.glow || 0 });
    this.add(cap(ws * .42, 1), o.pupil ?? 0x08030c, { m: at(r * 1.04, o.slit ? .4 : 1), jit: 0 });
    if (r > .05) this.ball(r * .1, 0xffffff, { m: M.clone().multiply(mat([r * .32, r * .38, r * .9], 0 || [0, 0, 0], r * .1)), d: 0, glow: .3 });
    if (o.lid) this.add(prim('lid' + k, () => new THREE.SphereGeometry(1, k, 4, 0, Math.PI * 2, 0, 1.25)), o.lid, { m: M.clone().multiply(mat([0, 0, 0], [-.35, 0, 0], r * 1.1)), jit: .03 });
    return this;
  }
  build() {
    const n = this.p.length / 3, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3));
    const N = new Int8Array(n * 4); for (let i = 0; i < n; i++) { N[i * 4] = this.n[i * 3] * 127; N[i * 4 + 1] = this.n[i * 3 + 1] * 127; N[i * 4 + 2] = this.n[i * 3 + 2] * 127; }
    g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(new Uint8Array(this.c.map(v => v < 0 ? 0 : v)), 4, true)); g.computeBoundingSphere(); this.tris = n / 3; return g;
  }
  mesh(m = worldMat) { return new THREE.Mesh(this.build(), m); }
}
const mul = (s, b) => s === undefined ? b : typeof s === 'number' ? b.map(v => v * s) : b.map((v, i) => v * s[i]);
export const dark = (c, k) => ((Math.min(255, (c >> 16 & 255) * k) << 16) | (Math.min(255, (c >> 8 & 255) * k) << 8) | Math.min(255, (c & 255) * k)) >>> 0;
export const mixc = (a, b, t) => [16, 8, 0].reduce((v, s) => v | (Math.round((a >> s & 255) * (1 - t) + (b >> s & 255) * t) << s), 0) >>> 0;
const geoCache = new Map();
export const cached = (k, f) => { let g = geoCache.get(k); if (!g) { const G = new Geo(); f(G); g = G.build(); geoCache.set(k, g); } return g; };

// Dynamic point lights: anyone can ask for a light this frame, the nearest four win.
const want = [];
export function light(p, color, radius, power = 1) { want.push({ p, color, radius, power }); }
export function resolveLights(cam) {
  for (const w of want) w.d = w.p.distanceTo(cam) - w.radius * w.power * .5; want.sort((a, b) => a.d - b.d);
  for (let i = 0; i < 4; i++) { const w = want[i]; if (w) { U.uLP.value[i].set(w.p.x, w.p.y, w.p.z, w.radius); U.uLC.value[i].set(w.color).multiplyScalar(w.power); } else U.uLC.value[i].setRGB(0, 0, 0); } want.length = 0;
}

// Particles: one ring buffer, one draw call
const PN = 700;
export class Particles {
  constructor(scene) {
    const g = this.g = new THREE.BufferGeometry(); this.pos = new Float32Array(PN * 3); this.col = new Float32Array(PN * 4); this.vel = new Float32Array(PN * 3); this.l = new Float32Array(PN * 4); this.i = 0;
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aC', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage)); g.boundingSphere = new THREE.Sphere(V(), 1e9);
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uS: { value: 900 } }, vertexShader: 'attribute vec4 aC; varying vec3 vC; uniform float uS; void main(){ vC=aC.rgb; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(aC.a*uS/max(-p.z,.1),90.); if(aC.a<=0.) p.z=9.; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(vC*a*a,a); }' }));
    this.m.frustumCulled = false; scene.add(this.m); this.tmp = new THREE.Color();
  }
  one(p, vx, vy, vz, color, size, life, grav = 0) { const i = this.i = (this.i + 1) % PN; this.pos.set([p.x, p.y, p.z], i * 3); this.vel.set([vx, vy, vz], i * 3); this.tmp.set(color); this.col.set([this.tmp.r, this.tmp.g, this.tmp.b, size], i * 4); this.l.set([life, life, size, grav], i * 4); }
  burst(p, color, n = 14, sp = 3, size = .05, life = .6, grav = 4) { for (let i = 0; i < n; i++) { const a = rand(6.283), u = rand(-1, 1), s = Math.sqrt(1 - u * u), v = sp * rand(.3, 1); this.one(p, Math.cos(a) * s * v, u * v + sp * .25, Math.sin(a) * s * v, color, size * rand(.5, 1.3), life * rand(.5, 1.2), grav); } }
  update(dt) {
    const { pos, vel, l, col } = this;
    for (let i = 0; i < PN; i++) { const j = i * 4; if (l[j] <= 0) continue; l[j] -= dt; const k = i * 3; if (l[j] <= 0) { col[j + 3] = 0; continue; } vel[k + 1] -= l[j + 3] * dt; pos[k] += vel[k] * dt; pos[k + 1] += vel[k + 1] * dt; pos[k + 2] += vel[k + 2] * dt; col[j + 3] = l[j + 2] * Math.min(1, l[j] / l[j + 1] * 1.6); }
    this.g.attributes.position.needsUpdate = this.g.attributes.aC.needsUpdate = true;
  }
}
