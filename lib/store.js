import crypto from 'node:crypto';
// Storage: Upstash/Vercel KV Redis REST when env vars exist, otherwise in-memory (dev only).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'sharara:state:v1';
const empty = () => ({ invites: [], claims: [], queue: [], rate: {} });
let mem = empty();
export async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  return (await r.json()).result;
}
export async function load() {
  if (!URL_) return mem;
  const raw = await redis(['GET', KEY]);
  return raw ? JSON.parse(raw) : empty();
}
export async function save(s) {
  if (!URL_) { mem = s; return; }
  await redis(['SET', KEY, JSON.stringify(s)]);
}
export const id = (n = 8) => crypto.randomBytes(n).toString('hex');
export function fingerprint(req) {
  const ip = (req.headers.get('x-forwarded-for') || '0').split(',')[0].trim();
  const day = new Date().toISOString().slice(0, 10);
  return crypto.createHash('sha256').update(`${ip}|${day}|${process.env.HASH_SALT || 'sharara'}`).digest('hex').slice(0, 24);
}
export const MAX_USES = 10, MAX_FLAGS = 3, MAX_TAKES_PER_DAY = 3;
export const isLive = (i) => i.status === 'active' && i.taken < i.max && i.flags < MAX_FLAGS;
export const mask = (u) => (u.length > 34 ? u.slice(0, 30) + '…' + u.slice(-4) : u.slice(0, 20) + '…');
export function stats(s) {
  const live = s.invites.filter(isLive);
  const taken = s.invites.reduce((a, i) => a + i.taken, 0);
  const confirmed = s.claims.filter((c) => c.status === 'worked').length;
  const failed = s.claims.filter((c) => c.status === 'failed').length;
  return {
    available: live.reduce((a, i) => a + (i.max - i.taken), 0),
    links: live.length,
    delivered: taken,
    waiting: s.queue.length,
    donors: new Set(s.invites.map((i) => i.donor)).size,
    successRate: confirmed + failed ? Math.round((confirmed / (confirmed + failed)) * 100) : null,
    preview: live.slice(0, 6).map((i) => mask(i.url)),
  };
}
export function leaderboard(s) {
  const m = {};
  for (const i of s.invites) {
    const d = (m[i.donor] ||= { name: i.donor, gave: 0, helped: 0 });
    d.gave += i.max; d.helped += i.confirmed;
  }
  return Object.values(m).sort((a, b) => b.helped - a.helped || b.gave - a.gave).slice(0, 10);
}
