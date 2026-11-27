'use client';
import { useEffect, useState } from 'react';
const ar = (n) => (n == null ? '—' : Number(n).toLocaleString('ar-EG'));
export function useStats() {
  const [s, set] = useState(null);
  useEffect(() => { let on = true; const f = () => fetch('/api/stats').then((r) => r.json()).then((d) => on && set(d)).catch(() => {}); f(); const t = setInterval(f, 20000); return () => { on = false; clearInterval(t); }; }, []);
  return s;
}
import { DEFAULTS } from '@/lib/fields';
function N({ v }) {
  const [x, setX] = useState(0);
  useEffect(() => {
    if (v == null) return;
    let raf, t0;
    const step = (t) => { t0 ??= t; const p = Math.min(1, (t - t0) / 1100); setX(Math.round(v * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [v]);
  return ar(v == null ? null : x);
}
export default function Counters({ stats, S = DEFAULTS }) {
  const s = stats;
  return (
    <div className="st">
      <div><b><N v={s?.total} /></b><span>{S.cnt1}</span></div>
      <div><b><N v={s?.sent} /></b><span>{S.cnt2}</span></div>
      <div><b><N v={s?.gifts} /></b><span>{S.cnt3}</span></div>
      <div><b><N v={s?.waiting} /></b><span>{S.cnt4}</span></div>
    </div>
  );
}
