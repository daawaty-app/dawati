import data from '@/lib/ogdata';
import { rget, imgKeys } from '@/lib/settings';
import { dataResponse } from '@/lib/img';
export const dynamic = 'force-dynamic';
export async function GET() {
  const r = dataResponse(await rget(imgKeys.og));
  if (r) return r;
  return new Response(Buffer.from(data, 'base64'), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300' } });
}
