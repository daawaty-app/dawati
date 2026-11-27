'use client';
import { useEffect, useState } from 'react';
const ar = (n) => (n == null ? '—' : Number(n).toLocaleString('ar-EG'));
export function useStats() {
  const [s, set] = useState(null);
  useEffect(() => { let on = true; const f = () => fetch('/api/stats').then((r) => r.json()).then((d) => on && set(d)).catch(() => {}); f(); const t = setInterval(f, 20000); return () => { on = false; clearInterval(t); }; }, []);
  return s;
}
import { DEFAULTS } from '@/lib/fields';
export default function Counters({ stats, S = DEFAULTS }) {
  const s = stats;
  return (
    <div className="st">
      <div><b>{ar(s?.total)}</b><span>{S.cnt1}</span></div>
      <div><b style={{ color: 'var(--k)' }}>{ar(s?.sent)}</b><span>{S.cnt2}</span></div>
      <div><b>{ar(s?.gifts)}</b><span>{S.cnt3}</span></div>
      <div><b>{ar(s?.waiting)}</b><span>{S.cnt4}</span></div>
    </div>
  );
}
