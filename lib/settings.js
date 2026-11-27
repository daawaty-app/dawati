import { redis } from '@/lib/store';
import { FIELDS, DEFAULTS } from '@/lib/fields';
const HAS = !!(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
const mem = (globalThis.__dawatiMem ||= new Map());
const K = 'sharara:settings:v1', KL = 'sharara:img:logo', KO = 'sharara:img:og';
export async function rget(k) { return HAS ? redis(['GET', k]) : mem.get(k) ?? null; }
async function rset(k, v) { if (HAS) await redis(['SET', k, v]); else mem.set(k, v); }
async function rdel(k) { if (HAS) await redis(['DEL', k]); else mem.delete(k); }
export async function getSettings() {
  let o = {};
  try { const raw = await rget(K); if (raw) o = JSON.parse(raw); } catch {}
  const S = { ...DEFAULTS };
  for (const f of FIELDS) if (typeof o[f.k] === 'string' && o[f.k].trim()) S[f.k] = o[f.k];
  S.logoVer = o.logoVer || 0; S.ogVer = o.ogVer || 0;
  return S;
}
const IMG = /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+$/;
export async function saveSettings({ values, logo, og, reset }) {
  if (reset) { await rdel(K); await rdel(KL); await rdel(KO); return; }
  let o = {};
  try { const raw = await rget(K); if (raw) o = JSON.parse(raw); } catch {}
  for (const f of FIELDS) {
    const v = values && values[f.k];
    if (typeof v !== 'string') continue;
    const t = v.trim().slice(0, f.t === 'area' ? 400 : 160);
    if (f.t === 'color') { if (/^#[0-9a-fA-F]{6}$/.test(t)) o[f.k] = t; } else o[f.k] = t;
  }
  const now = Date.now();
  if (logo === null) { await rdel(KL); o.logoVer = 0; }
  else if (typeof logo === 'string' && IMG.test(logo) && logo.length < 700000) { await rset(KL, logo); o.logoVer = now; }
  if (og === null) { await rdel(KO); o.ogVer = now; }
  else if (typeof og === 'string' && IMG.test(og) && og.length < 700000) { await rset(KO, og); o.ogVer = now; }
  await rset(K, JSON.stringify(o));
}
export const imgKeys = { logo: KL, og: KO };
