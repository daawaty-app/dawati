import { NextResponse } from 'next/server';
export const json = (d, status = 200) => NextResponse.json(d, { status, headers: { 'Cache-Control': 'no-store' } });
