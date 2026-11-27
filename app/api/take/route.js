import { load, save, id, fingerprint, isLive, MAX_TAKES_PER_DAY, stats } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (!body.promise) return json({ error: 'promise_required' }, 400);
  const s = await load();
  const fp = fingerprint(req);
  const day = new Date().toISOString().slice(0, 10);
  for (const k of Object.keys(s.rate)) if (!k.endsWith(day)) delete s.rate[k];
  const rk = fp + day;
  if ((s.rate[rk] || 0) >= MAX_TAKES_PER_DAY) return json({ error: 'rate_limited' }, 429);
  const token = body.token && s.queue.find((q) => q.token === body.token) ? body.token : id(12);
  const inv = s.invites.find(isLive);
  if (!inv) {
    if (!s.queue.find((q) => q.token === token)) s.queue.push({ token, ts: Date.now() });
    await save(s);
    return json({ status: 'queued', token, position: s.queue.findIndex((q) => q.token === token) + 1 });
  }
  inv.taken += 1;
  s.queue = s.queue.filter((q) => q.token !== token);
  s.rate[rk] = (s.rate[rk] || 0) + 1;
  s.claims.push({ token, inviteId: inv.id, status: 'open', replaced: false, ts: Date.now() });
  await save(s);
  return json({ status: 'ok', token, url: inv.url, claimId: s.claims.length - 1 });
}
