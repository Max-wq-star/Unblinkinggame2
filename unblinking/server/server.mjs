// Serves the game and relays group messages. No accounts, no database, nothing stored.
import http from 'node:http'; import https from 'node:https'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { randomInt } from 'node:crypto'; import { WebSocketServer } from 'ws';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'), PORT = +process.env.PORT || 8080, MAX = 8;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const handler = (req, res) => {
  const u = decodeURIComponent((req.url || '/').split('?')[0]); if (u === '/api/hello') { res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' }); return res.end('{"game":"unblinking","v":1}'); }
  const f = path.normalize(path.join(ROOT, u === '/' ? 'index.html' : u)); if (!f.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('Not found'); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); res.end(d); });
};
const safe = (q, s) => { try { handler(q, s); } catch { s.writeHead(400); s.end(); } };
const server = process.env.TLS_KEY && process.env.TLS_CERT ? https.createServer({ key: fs.readFileSync(process.env.TLS_KEY), cert: fs.readFileSync(process.env.TLS_CERT) }, safe) : http.createServer(safe);
const rooms = new Map(), fails = new Map(); let nid = 1, seq = 1; const wss = new WebSocketServer({ noServer: true, maxPayload: 65536 });
server.on('upgrade', (q, s, h) => { if (q.url !== '/ws') return s.destroy(); wss.handleUpgrade(q, s, h, w => wss.emit('connection', w, q)); });
const tx = (c, m) => { if (c.w.readyState === 1 && c.w.bufferedAmount < 1e6) c.w.send(JSON.stringify(m)); };
wss.on('connection', (w, q) => {
  const ip = String(q.headers['x-forwarded-for'] || q.socket.remoteAddress).split(',')[0]; const c = { w, id: nid++, room: null, r: null, q: 1e15, n: 0, alive: true }; const all = m => { if (c.room) for (const o of c.room.m.values()) if (o !== c) tx(o, m); };
  const enter = R => { c.room = R; tx(c, { t: 'room', code: R.code, id: c.id, peers: [...R.m.values()].map(o => ({ id: o.id, r: o.r, q: o.q })) }); all({ t: 'joined', id: c.id }); R.m.set(c.id, c); };
  w.on('pong', () => { c.alive = true; }); c.beat = setInterval(() => { c.n = 0; }, 1000); c.ping = setInterval(() => { if (!c.alive) return w.terminate(); c.alive = false; w.ping(); }, 15000);
  w.on('message', d => {
    if (++c.n > 240) return; let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
    if (!c.room) { if (m.t === 'create') { let code; do code = String(randomInt(100000, 1000000)); while (rooms.has(code)); const R = { code, m: new Map() }; rooms.set(code, R); enter(R); } else if (m.t === 'join') { const f = fails.get(ip) || { n: 0, t: 0 }; if (f.n >= 12 && Date.now() - f.t < 60000) return tx(c, { t: 'err', e: 'Too many wrong numbers. Wait a minute.' }); const R = rooms.get(String(m.code)); if (!R) { fails.set(ip, { n: Date.now() - f.t < 60000 ? f.n + 1 : 1, t: Date.now() }); return tx(c, { t: 'err', e: 'No group answers to that number.' }); } if (R.m.size >= MAX) return tx(c, { t: 'err', e: 'That group already has eight.' }); enter(R); } return; }
    if (m.t === 'reg') { if (!m.same || c.r !== m.r) { c.r = String(m.r).slice(0, 20); c.q = seq++; } tx(c, { t: 'reg', id: c.id, r: c.r, q: c.q }); all({ t: 'reg', id: c.id, r: c.r, q: c.q }); } else if (m.t === 'm') all({ t: 'm', id: c.id, m: m.m }); else if (m.t === 'to') { const o = c.room.m.get(m.to); if (o) tx(o, { t: 'm', id: c.id, m: m.m }); }
  });
  w.on('close', () => { clearInterval(c.beat); clearInterval(c.ping); if (c.room) { c.room.m.delete(c.id); all({ t: 'left', id: c.id }); if (!c.room.m.size) rooms.delete(c.room.code); } }); w.on('error', () => { });
});
setInterval(() => { for (const [k, f] of fails) if (Date.now() - f.t > 60000) fails.delete(k); }, 60000).unref();
server.listen(PORT, () => console.log(`Unblinking is awake on ${server instanceof https.Server ? 'https' : 'http'}://localhost:${PORT}`));
