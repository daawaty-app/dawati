import { load, save } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  const { token } = await req.json().catch(() => ({}));
  const s = await load();
  const claim = [...s.claims].reverse().find((c) => c.token === token && c.status === 'open');
  if (!claim) return json({ error: 'no_open_claim' }, 404);
  const inv = s.invites.find((i) => i.id === claim.inviteId);
  if (inv) inv.flags += 1;
  await save(s);
  return json({ status: 'flagged' });
}
