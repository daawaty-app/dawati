'use client';
import { useEffect, useState } from 'react';
export default function Board() {
  const [d, set] = useState(null);
  useEffect(() => { fetch('/api/leaderboard').then((r) => r.json()).then((x) => set(x.donors)).catch(() => set([])); }, []);
  return (
    <div className="panel">
      {!d ? <p>بيتحمّل…</p> : !d.length ? <p>لسه مفيش متبرعين. كن أول واحد!</p> : (
        <table><thead><tr><th>#</th><th>المتبرع</th><th>ساعد</th><th>حط</th></tr></thead>
          <tbody>{d.map((x, i) => (<tr key={i}><td><span className={'rk' + (i === 0 ? ' r1' : '')}>{(i + 1).toLocaleString('ar-EG')}</span></td><td>{x.name}</td><td>{x.helped.toLocaleString('ar-EG')}</td><td>{x.gave.toLocaleString('ar-EG')}</td></tr>))}</tbody></table>
      )}
      <p style={{ fontSize: 13, marginTop: 14 }}>«ساعد» هو عدد الناس اللي دخلوا بدعواتك وقالوا «اشتغلت». «حط» هو سعة الدعوات اللي حطيتها (كل لينك بـ ١٠). الأرقام من استخدام الموقع ده بس.</p>
    </div>
  );
}
