'use client';
import { useEffect, useState } from 'react';
const ar = (n) => (n == null ? '—' : Number(n).toLocaleString('ar-EG'));
export function useStats() {
  const [s, set] = useState(null);
  useEffect(() => { let on = true; const f = () => fetch('/api/stats').then((r) => r.json()).then((d) => on && set(d)).catch(() => {}); f(); const t = setInterval(f, 20000); return () => { on = false; clearInterval(t); }; }, []);
  return s;
}
export default function Counters({ stats }) {
  const s = stats;
  return (
    <div className="st">
      <div><b>{ar(s?.delivered)}</b><span>دعوة اتسلّمت</span></div>
      <div><b style={{ color: 'var(--k)' }}>{s?.successRate == null ? '—' : ar(s.successRate) + '٪'}</b><span>نسبة النجاح</span></div>
      <div><b>{ar(s?.available)}</b><span>متاحة دلوقتي</span></div>
      <div><b>{ar(s?.waiting)}</b><span>مستنيين دورهم</span></div>
    </div>
  );
}
