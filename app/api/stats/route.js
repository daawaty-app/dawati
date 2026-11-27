import { load, stats } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function GET() { return json(stats(await load())); }
