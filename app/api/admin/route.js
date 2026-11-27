import { load, save } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
const ok = (req) => process.env.ADMIN_KEY && req.headers.get('x-admin-key') === process.env.ADMIN_KEY;
export async function GET(req) {
  if (!ok(req)) return json({ error: 'forbidden' }, 403);
  const s = await load();
  return json({ reqs: [...s.reqs].reverse(), gifts: [...s.gifts].reverse() });
}
export async function POST(req) {
  if (!ok(req)) return json({ error: 'forbidden' }, 403);
  const { kind, id, action } = await req.json().catch(() => ({}));
  const s = await load();
  const key = kind === 'gift' ? 'gifts' : 'reqs';
  const it = s[key].find((x) => x.id === id);
  if (!it) return json({ error: 'not_found' }, 404);
  if (action === 'sent') it.status = 'sent';
  if (action === 'new') it.status = 'new';
  if (action === 'delete') s[key] = s[key].filter((x) => x.id !== id);
  await save(s);
  return json({ ok: true });
}
