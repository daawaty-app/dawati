import { load, leaderboard } from '@/lib/store';
import { json } from '@/lib/api';
export const dynamic = 'force-dynamic';
export async function GET() { return json({ donors: leaderboard(await load()) }); }
