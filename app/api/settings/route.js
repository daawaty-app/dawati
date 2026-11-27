import { getSettings, saveSettings, rget, imgKeys } from '@/lib/settings';
import { DEFAULTS } from '@/lib/fields';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
const ok = (req) => process.env.ADMIN_KEY && req.headers.get('x-admin-key') === process.env.ADMIN_KEY;
export async function GET() {
  const settings = await getSettings();
  return json({ settings, defaults: DEFAULTS, hasLogo: !!(await rget(imgKeys.logo)), hasOg: !!(await rget(imgKeys.og)) });
}
export async function POST(req) {
  if (!ok(req)) return json({ error: 'forbidden' }, 403);
  const body = await req.json().catch(() => ({}));
  await saveSettings({ values: body.values, logo: body.logo, og: body.og, reset: !!body.reset });
  return json({ ok: true });
}
