// Groups of up to eight. A tiny relay passes messages; there is no fixed host. Whoever has been in a place longest
// runs its creatures, and if they leave the next person takes over with everything exactly where it was.
import * as THREE from 'three';
import { V, r2, clamp, damp } from '../core/util.js';
import { LOOKS, WEAPONS } from '../game/items.js';
import { avatarHead, avatarBody, handMesh, itemMesh } from '../game/models.js';
import { ST } from '../combat/enemy.js';
const r3 = v => Math.round(v * 1000) / 1000, Q = q => [r3(q.x), r3(q.y), r3(q.z), r3(q.w)], P3 = p => [r2(p.x), r2(p.y), r2(p.z)]; const _a = V(), UP = V(0, 1, 0), TILT = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2);
class Avatar {
  constructor(G, look) { this.G = G; this.g = new THREE.Group(); G.scene.add(this.g); this.look = LOOKS.find(l => l.id === look) || LOOKS[0]; this.head = avatarHead(this.look); this.body = avatarBody(this.look); this.h = [handMesh(-1, this.look), handMesh(1, this.look)]; this.g.add(this.head, this.body, ...this.h); this.w = [null, null]; this.tp = [V(), V(), V()]; this.tq = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()]; this.fresh = true; this.bar = new THREE.Mesh(new THREE.PlaneGeometry(.5, .05), new THREE.MeshBasicMaterial({ color: 0xe2455c, depthWrite: false })); this.g.add(this.bar); }
  name(t) { this.sg?.removeFromParent(); this.sg = this.G.region.sign(t, 0, 0, 0, 0, .35); this.g.add(this.sg); }
  equip(e) { e.forEach((id, i) => { if (this.w[i]?.name === id) return; if (this.w[i]) { this.w[i].removeFromParent(); this.w[i].material.dispose?.(); this.w[i] = null; } if (id && WEAPONS[id]) { this.w[i] = itemMesh(id); this.g.add(this.w[i]); } this.h[i].fist.visible = !!id; this.h[i].open.visible = !id; }); }
  update(dt, p) { const k = this.fresh ? 1 : 1 - Math.exp(-16 * dt); this.fresh = false; const O = [this.head, this.h[0], this.h[1]]; O.forEach((o, i) => { o.position.lerp(this.tp[i], k); o.quaternion.slerp(this.tq[i], k); }); this.body.position.copy(this.head.position); _a.set(0, 0, -1).applyQuaternion(this.head.quaternion); this.body.rotation.y = Math.atan2(-_a.x, -_a.z); this.w.forEach((w, i) => { if (w) { w.position.copy(this.h[i].position); w.quaternion.copy(this.h[i].quaternion).multiply(TILT); } }); const c = this.G.player.head; for (const [o, y] of [[this.sg, .42], [this.bar, .3]]) if (o) { o.position.copy(this.head.position); o.position.y += y; o.lookAt(c); } this.bar.scale.x = clamp(p.hp, .01, 1); this.g.visible = p.region === this.G.region?.id; const dn = p.down ? 1 : 0; this.body.rotation.x = dn * 1.2; }
  dispose() { this.g.removeFromParent(); this.bar.material.dispose(); this.bar.geometry.dispose(); this.w.forEach(w => w?.material.dispose?.()); }
}
export class Net {
  constructor(G) { this.G = G; this.state = 'off'; this.peers = new Map(); this.id = 0; this.seq = 0; this.tP = 0; this.tS = 0; this.available = false; this.err = ''; this.micOn = false; this.out = []; this.rtc = new Map(); this.probe(); }
  async probe() { const p = new URLSearchParams(location.search).get('server'); const base = p || location.origin; if (!/^https?:/.test(base)) return; try { const r = await fetch(base.replace(/\/$/, '') + '/api/hello', { cache: 'no-store' }); const j = await r.json(); if (j.game === 'unblinking') { this.available = true; this.url = base.replace(/^http/, 'ws').replace(/\/$/, '') + '/ws'; dispatchEvent(new Event('groups-ready')); } } catch { } }
  host() { this.open({ t: 'create' }); } join(code) { this.open({ t: 'join', code: String(code).replace(/\D/g, '') }); }
  open(first) { if (!this.available || this.state !== 'off') return; this.err = ''; this.state = 'wait'; const ws = this.ws = new WebSocket(this.url); ws.onopen = () => ws.send(JSON.stringify(first)); ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } this.recv(m); }; ws.onclose = () => { if (this.ws !== ws) return; const was = this.state === 'on'; this.reset(); if (was) { this.G.saveNow(); this.G.hint('The connection to your group was lost. Your progress is saved; you can carry on alone.', 7); } else if (!this.err) this.err = 'Could not reach the server.'; this.G.ui.menu.dirty = true; }; }
  reset() { this.state = 'off'; this.ws = null; for (const p of this.peers.values()) this.gone(p); this.peers.clear(); this.stopMic(); }
  leave() { const w = this.ws; this.G.saveNow(); this.ws = null; w?.close(); this.reset(); this.G.toast('You walk alone again. Progress saved.'); }
  raw(m) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(m)); }
  send(m, to) { if (this.state !== 'on') return; m.rg = this.G.region?.id; this.raw(to ? { t: 'to', to, m } : { t: 'm', m }); }
  // players in this same place, and who runs it
  here() { const r = [], g = this.G.region?.id; for (const p of this.peers.values()) if (p.region === g && p.pose) r.push(p); return r; }
  isAuth() { if (this.state !== 'on') return true; const g = this.G.region?.id; for (const p of this.peers.values()) if (p.region === g && p.q < this.seq) return false; return true; }
  authId() { let b = this.id, q = this.seq; const g = this.G.region?.id; for (const p of this.peers.values()) if (p.region === g && p.q < q) { q = p.q; b = p.id; } return b; }
  setRegion(r) { if (this.state !== 'on') return; this.seq = 1e15; this.raw({ t: 'reg', r }); }
  hello(to) { const s = this.G.save; if (!s) return; const m = { t: 'hello', name: s.name, look: s.look, tut: s.tut, un: s.unlocked, mic: this.micOn }; this.send(m, to); this.equip(to); }
  equip(to) { this.send({ t: 'eq', e: this.G.input.hands.map(h => h.item?.trail ? h.item.entry.id : null) }, to); }
  gone(p) { p.av?.dispose(); p.av = null; this.closeRtc(p.id); }
  recv(m) {
    const { G } = this;
    switch (m.t) {
      case 'room': this.state = 'on'; this.id = m.id; this.code = m.code; this.seq = 1e15; for (const p of m.peers) this.peers.set(p.id, { id: p.id, region: p.r, q: p.q, hp: 1 }); this.setRegion(G.region.id); this.hello(); G.toast(m.peers.length ? 'You found your friends.' : `Group ${m.code.slice(0, 3)} ${m.code.slice(3)} is open.`); G.au.play('portal'); if (G.settings.mic) this.startMic(); G.ui.menu.dirty = true; break;
      case 'err': this.err = m.e; this.ws && (this.ws.onclose = null); this.ws?.close(); this.reset(); this.err = m.e; G.ui.menu.dirty = true; G.hint(m.e); break;
      case 'joined': this.peers.set(m.id, { id: m.id, region: null, q: 1e15, hp: 1 }); this.hello(m.id); this.raw({ t: 'reg', r: G.region.id, same: 1 }); break;
      case 'left': { const p = this.peers.get(m.id); if (p) { const wasAuth = p.region === G.region?.id && this.authId() === p.id; G.toast(`${p.name || 'Someone'} has gone.`); this.gone(p); this.peers.delete(m.id); if (wasAuth) { G.saveNow(); if (this.isAuth()) G.hint('The world leans on you now. Nothing was lost.', 4); } } break; }
      case 'reg': if (m.id === this.id) { this.seq = m.q; if (!this.isAuth()) this.send({ t: 'want' }, this.authId()); } else { const p = this.peers.get(m.id); if (p) { p.region = m.r; p.q = m.q; } } break;
      case 'm': { const p = this.peers.get(m.id); if (p) this.msg(p, m.m); break; }
    }
  }
  msg(p, m) {
    const { G } = this; if (m.t === 'hello') { const fresh = !p.name; p.name = String(m.name || 'Wanderer').slice(0, 16); p.look = m.look; p.tut = m.tut; p.un = m.un; p.mic = m.mic; if (p.av) { p.av.dispose(); p.av = null; } if (fresh) G.toast(`${p.name} is with you.`); if (this.micOn) this.callPeer(p.id); return; } if (m.t === 'eq') { p.eq = m.e; p.av?.equip(m.e); return; } if (m.t === 'rtc') { this.signal(p.id, m); return; }
    if (m.t === 'p') { const d = m.d; if (!Array.isArray(d) || d.some(v => typeof v !== 'number')) return; if (p.region !== G.region?.id) { p.pose = d; p.hp = d[21]; return; } if (!p.av) { p.av = new Avatar(G, p.look); p.av.name(p.name || '...'); if (p.eq) p.av.equip(p.eq); } const a = p.av; p.pose = d; for (let i = 0; i < 3; i++) { a.tp[i].set(d[i * 7], d[i * 7 + 1], d[i * 7 + 2]); a.tq[i].set(d[i * 7 + 3], d[i * 7 + 4], d[i * 7 + 5], d[i * 7 + 6]).normalize(); } p.hp = d[21]; p.down = !!d[22]; return; }
    if (m.rg !== G.region?.id) return; const auth = this.isAuth(), fromAuth = p.id === this.authId();
    switch (m.t) {
      case 'want': if (auth) this.send({ t: 'shared', s: G.region.shared, tm: G.region.t }, p.id); break;
      case 'shared': if (fromAuth) G.region.applyShared(m.s, m.tm); break;
      case 'act': if (auth) G.region.doAct(m.k, m.d || {}); break;
      case 'snap': if (fromAuth) this.snap(m.e); break;
      case 'hz': if (fromAuth) G.haz2.add(m.h); break;
      case 'hit': if (auth) { const e = G.enemies.get(m.e); if (e) G.applyDamage(e, clamp(+m.d || 0, 0, 900), { dir: V(m.x, 0, m.z), charged: m.c, stun: m.s, by: p.id }); } break;
      case 'parry': if (auth) { const e = G.enemies.get(m.e); if (e) G.applyParry(e); } break;
      case 'die': if (fromAuth) { const e = G.enemies.get(m.e); if (e && !e.dead) G.onDeath(e, m.q); } break;
      case 'ev': if (fromAuth) { const e = G.enemies.get(m.e); if (m.k === 'phase' && e) G.onPhase(e, m.p); if (m.k === 'open' && e) G.onOpen(e); if (m.k === 'fx') G.au.play(m.s); if (m.k === 'say') G.say(m.s); } break;
      case 'ps': { const o = m.o; G.pshots.add({ p: V(...o.p), v: V(...o.v), r: o.r, color: o.c, life: o.l, style: o.s, roll: o.o, dmg: 0, ghost: true, grav: o.g, spin: o.n, mesh: o.w ? itemMesh(o.w) : undefined }); break; }
      case 'bolt': G.bolt(V(...m.p), m.c, m.h, true); break;
      case 'rev': G.revive(p); break;
    }
  }
  snap(list) { const { G } = this, seen = new Set(); for (const s of list) { const [id, type, x, y, z, yaw, hp, si, atk, st, max, enc, by, fl, wt, ph] = s; seen.add(id); let e = G.enemies.get(id); if (!e) { if (si === 8) continue; e = G.makeEnemy(id, type, x, y, z, { yaw, hp, maxHp: max, enc, by, hush: true }); if (e.def.boss || e.def.mini) G.ui.bossE = e; } e.net.set(x, y, z); e.netYaw = yaw; e.hp = hp; e.maxHp = max; e.phase = ph; e.hidden = !!(fl & 1); e.lid = !!(fl & 2); e.fury = fl & 4 ? 1 : 0; e.windT = wt; const S = ST[si]; if (e.state !== S && !e.dead && S !== 'dead') { e.state = S; e.st = st; if (S === 'wind') G.au.play('warn', e.pos, e.def.pitch); } e.atk = atk >= 0 ? e.def.list[atk] : null; const t = [...G.targets()].sort((a, b) => a.pos.distanceToSquared(e.pos) - b.pos.distanceToSquared(e.pos))[0]; e.tgtId = t?.id; e.missing = 0; } for (const e of G.enemies.values()) if (!seen.has(e.id) && !e.dead && (e.missing = (e.missing || 0) + 1) > 8) G.removeEnemy(e); }
  sendSnap() { const l = []; for (const e of this.G.enemies.values()) if (!e.dead) l.push([e.id, e.type, r2(e.pos.x), r2(e.pos.y), r2(e.pos.z), r2(e.yaw), Math.round(e.hp), ST.indexOf(e.state), e.atk ? e.atk.ix : -1, r2(e.st), e.maxHp, e.enc, e.by, (e.hidden ? 1 : 0) | (e.lid ? 2 : 0) | (e.fury > 0 ? 4 : 0), r2(e.windT), e.phase]); this.send({ t: 'snap', e: l }); }
  sendShared() { if (this.state === 'on' && this.isAuth()) this.send({ t: 'shared', s: this.G.region.shared, tm: this.G.region.t }); }
  goTo(p) { const { G } = this; if (p.region !== G.region.id) { G.travel(p.region, { guest: true, near: p }); return; } if (p.pose) { G.player.place(V(p.pose[0] + .8, G.region.ground(p.pose[0] + .8, p.pose[2], p.pose[1] + 1), p.pose[2]), G.player.yaw); G.au.play('portal'); } }
  update(dt) {
    if (this.state !== 'on') return; const { G } = this; this.tP -= dt; this.tS -= dt; if (this.tP <= 0) { this.tP = 1 / 15; const I = G.input, q = new THREE.Quaternion().copy(G.player.yawQ).multiply(I.headQ); this.send({ t: 'p', d: [...P3(G.player.head), ...Q(q), ...P3(I.L.pos), ...Q(I.L.quat), ...P3(I.R.pos), ...Q(I.R.quat), r2(G.player.hp / G.player.maxHp), G.player.dead ? 1 : 0] }); }
    if (this.tS <= 0) { this.tS = .1; if (this.isAuth() && this.here().length) this.sendSnap(); }
    for (const p of this.peers.values()) { if (p.region !== G.region?.id && p.av) { p.av.dispose(); p.av = null; } p.av?.update(dt, p); if (p.pan) { const same = p.region === G.region?.id && p.av; p.vg.gain.value = same ? 1 : 0; if (same) { const h = p.av.head.position; p.pan.positionX.value = h.x; p.pan.positionY.value = h.y; p.pan.positionZ.value = h.z; } } if (p.down && p.av && !G.player.dead) { let near = false; for (const h of G.input.hands) if (h.pos.distanceTo(p.av.head.position) < 1.1) near = true; if (p.av.head.position.distanceTo(G.player.head) < 1.9) near = true; p.rv = near ? (p.rv || 0) + dt : 0; if (near && p.rv > .2 && p.rv < .3) G.hint(`Stay close. ${p.name} is getting up.`, 2); if (p.rv > 2) { p.rv = -3; this.send({ t: 'rev' }, p.id); } } }
  }
  // ---- proximity voice (peer to peer)
  toggleMic() { if (this.micOn) { this.G.settings.mic = false; this.stopMic(); this.hello(); } else this.startMic(); }
  async startMic() { this.voiceErr = ''; try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); this.micOn = true; this.G.settings.mic = true; this.hello(); for (const p of this.peers.values()) this.callPeer(p.id); } catch { this.voiceErr = 'The microphone was not allowed. Permit it in the browser and try again.'; } this.G.ui.menu.dirty = true; }
  stopMic() { this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; this.micOn = false; for (const id of [...this.rtc.keys()]) this.closeRtc(id); }
  closeRtc(id) { const c = this.rtc.get(id); if (c) { c.close(); this.rtc.delete(id); } const p = this.peers.get(id); if (p) { p.pan?.disconnect(); p.pan = null; p.el?.remove(); } }
  pc(id) { let c = this.rtc.get(id); if (c) return c; c = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] }); this.rtc.set(id, c); c.polite = this.id > id; this.stream?.getTracks().forEach(t => c.addTrack(t, this.stream)); if (!this.stream) c.addTransceiver('audio', { direction: 'recvonly' }); c.onicecandidate = e => e.candidate && this.send({ t: 'rtc', c: e.candidate }, id); c.onnegotiationneeded = async () => { try { c.making = true; await c.setLocalDescription(); this.send({ t: 'rtc', d: c.localDescription }, id); } catch { } finally { c.making = false; } }; c.ontrack = e => { const p = this.peers.get(id), A = this.G.au; if (!p || !A.ctx) return; const s = e.streams[0] || new MediaStream([e.track]); p.el = new window.Audio(); p.el.muted = true; p.el.srcObject = s; p.el.play().catch(() => { }); p.vg = A.ctx.createGain(); p.pan = A.ctx.createPanner(); p.pan.panningModel = 'HRTF'; p.pan.distanceModel = 'linear'; p.pan.refDistance = 2; p.pan.maxDistance = 32; A.ctx.createMediaStreamSource(s).connect(p.vg); p.vg.connect(p.pan); p.pan.connect(A.voice); }; return c; }
  callPeer(id) { const c = this.rtc.get(id); if (c && this.stream && !c.getSenders().some(s => s.track)) this.stream.getTracks().forEach(t => c.addTrack(t, this.stream)); else this.pc(id); }
  async signal(id, m) { const c = this.pc(id); try { if (m.d) { const clash = m.d.type === 'offer' && (c.making || c.signalingState !== 'stable'); c.ign = !c.polite && clash; if (c.ign) return; await c.setRemoteDescription(m.d); if (m.d.type === 'offer') { await c.setLocalDescription(); this.send({ t: 'rtc', d: c.localDescription }, id); } } else if (m.c) { try { await c.addIceCandidate(m.c); } catch { } } } catch (e) { console.warn('voice', e.message); } }
}
