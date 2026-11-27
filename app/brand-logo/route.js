import { rget, imgKeys } from '@/lib/settings';
import { dataResponse } from '@/lib/img';
import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export async function GET(req) {
  const r = dataResponse(await rget(imgKeys.logo));
  return r || NextResponse.redirect(new URL('/logo.svg', req.url));
}
