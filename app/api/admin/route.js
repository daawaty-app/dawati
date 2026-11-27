import { load, save } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
const ok = (req) => process.env.ADMIN_KEY && req.headers.get('x-admin-key') === process.env.ADMIN_KEY;
export async function GET(req) {
  if (!ok(req)) return json({ error: 'forbidden' }, 403);
  const s = await load();
  return json({ invites: s.invites.map((i) => ({ id: i.id, url: i.url, donor: i.donor, taken: i.taken, max: i.max, confirmed: i.confirmed, flags: i.flags, status: i.status })) });
}
export async function POST(req) {
  if (!ok(req)) return json({ error: 'forbidden' }, 403);
  const { id, action } = await req.json().catch(() => ({}));
  const s = await load();
  const inv = s.invites.find((i) => i.id === id);
  if (!inv) return json({ error: 'not_found' }, 404);
  if (action === 'hide') inv.status = 'hidden';
  if (action === 'show') { inv.status = 'active'; inv.flags = 0; }
  if (action === 'delete') s.invites = s.invites.filter((i) => i.id !== id);
  await save(s);
  return json({ ok: true });
}
