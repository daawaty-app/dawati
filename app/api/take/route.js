import { load, save, id, fingerprint, normPhone } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const phone = normPhone(body.phone);
  if (!phone) return json({ error: 'bad_phone' }, 400);
  const s = await load();
  const fp = fingerprint(req);
  const day = new Date().toISOString().slice(0, 10);
  for (const k of Object.keys(s.rate)) if (!k.endsWith(day)) delete s.rate[k];
  const rk = 'r' + fp + day;
  if ((s.rate[rk] || 0) >= 3) return json({ error: 'rate_limited' }, 429);
  s.rate[rk] = (s.rate[rk] || 0) + 1;
  if (!s.reqs.find((r) => r.phone === phone && r.status !== 'sent')) s.reqs.push({ id: id(6), phone, status: 'new', ts: Date.now() });
  await save(s);
  return json({ ok: true });
}
