import { load, save, isLive } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
// result: "worked" | "failed". On "failed" the user gets one replacement.
export async function POST(req) {
  const { token, result } = await req.json().catch(() => ({}));
  const s = await load();
  const claim = [...s.claims].reverse().find((c) => c.token === token && c.status === 'open');
  if (!claim) return json({ error: 'no_open_claim' }, 404);
  const inv = s.invites.find((i) => i.id === claim.inviteId);
  if (result === 'worked') {
    claim.status = 'worked'; if (inv) inv.confirmed += 1;
    await save(s); return json({ status: 'confirmed' });
  }
  claim.status = 'failed'; if (inv) inv.flags += 1;
  if (claim.replaced) { await save(s); return json({ status: 'failed_no_more' }); }
  const next = s.invites.find((i) => isLive(i) && i.id !== claim.inviteId);
  if (!next) { await save(s); return json({ status: 'no_replacement' }); }
  next.taken += 1;
  s.claims.push({ token, inviteId: next.id, status: 'open', replaced: true, ts: Date.now() });
  await save(s);
  return json({ status: 'replaced', url: next.url });
}
