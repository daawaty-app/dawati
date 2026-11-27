import { load, save, id, MAX_USES } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
function valid(u) {
  try { const x = new URL(u); return x.protocol === 'https:' && (x.hostname === 'instinct.com' || x.hostname.endsWith('.instinct.com')) && u.length < 300; } catch { return false; }
}
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const links = [...new Set(String(body.links || '').split(/\s+/).filter(Boolean))].slice(0, 3);
  const donor = String(body.name || '').trim().slice(0, 24) || 'فاعل خير';
  if (!links.length) return json({ error: 'empty' }, 400);
  const bad = links.filter((l) => !valid(l));
  if (bad.length) return json({ error: 'invalid_link', count: bad.length }, 400);
  const s = await load();
  let added = 0, dup = 0;
  for (const url of links) {
    if (s.invites.find((i) => i.url === url)) { dup++; continue; }
    s.invites.push({ id: id(6), url, donor, max: MAX_USES, taken: 0, confirmed: 0, flags: 0, status: 'active', ts: Date.now() }); added++;
  }
  await save(s);
  return json({ added, duplicates: dup });
}
