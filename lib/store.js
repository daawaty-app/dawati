import crypto from 'node:crypto';
// Storage: Upstash/Vercel KV Redis REST when env vars exist, otherwise in-memory (dev only).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'sharara:state:v1';
const empty = () => ({ invites: [], claims: [], queue: [], rate: {}, reqs: [], gifts: [] });
const fix = (o) => { o.reqs ||= []; o.gifts ||= []; o.rate ||= {}; return o; };
let mem = empty();
export async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  return (await r.json()).result;
}
export async function load() {
  if (!URL_) return fix(mem);
  const raw = await redis(['GET', KEY]);
  return fix(raw ? JSON.parse(raw) : empty());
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
  const reqs = s.reqs || [], gifts = s.gifts || [];
  return {
    total: reqs.length,
    sent: reqs.filter((r) => r.status === 'sent').length,
    waiting: reqs.filter((r) => r.status !== 'sent').length,
    gifts: gifts.length,
  };
}
export function leaderboard() { return []; }
export function normPhone(raw) {
  let d = String(raw || '').replace(/[\s\-().]/g, '');
  const plus = d.startsWith('+');
  d = d.replace(/\D/g, '');
  if (!plus && d.startsWith('00')) d = d.slice(2);
  else if (!plus && /^01\d{9}$/.test(d)) d = '20' + d.slice(1);
  return d.length >= 8 && d.length <= 15 ? d : null;
}
