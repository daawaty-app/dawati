import { load, save, id, fingerprint } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const text = String(body.text || '').trim().slice(0, 1000);
  const name = String(body.name || '').trim().slice(0, 40);
  if (text.length < 4) return json({ error: 'empty' }, 400);
  const s = await load();
  const fp = fingerprint(req);
  const day = new Date().toISOString().slice(0, 10);
  for (const k of Object.keys(s.rate)) if (!k.endsWith(day)) delete s.rate[k];
  const rk = 'g' + fp + day;
  if ((s.rate[rk] || 0) >= 5) return json({ error: 'rate_limited' }, 429);
  s.rate[rk] = (s.rate[rk] || 0) + 1;
  if (!s.gifts.find((g) => g.text === text)) s.gifts.push({ id: id(6), text, name, status: 'new', ts: Date.now() });
  await save(s);
  return json({ ok: true });
}
