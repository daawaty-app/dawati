'use client';
import { useState } from 'react';
export default function GiveForm() {
  const [links, setLinks] = useState(''); const [name, setName] = useState(''); const [msg, setMsg] = useState(null); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await fetch('/api/give', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ links, name }) });
    const d = await r.json().catch(() => ({})); setBusy(false);
    if (r.ok) { setMsg({ t: 'ok', m: d.added ? `تمام! اتضاف ${d.added.toLocaleString('ar-EG')} لينك. شكرًا ليك.` : 'اللينكات دي متضافة قبل كده.' }); setLinks(''); }
    else setMsg({ t: 'err', m: d.error === 'invalid_link' ? 'فيه لينك مش لينك دعوة Instinct صحيح (لازم https وعلى instinct.com).' : 'الصق لينك واحد على الأقل.' });
  };
  return (
    <form className="panel" onSubmit={submit}>
      <h3>سيب دعواتك</h3><p>اللينك الواحد بيدخّل لحد ١٠ ناس. معاك أكتر من لينك؟ حط لحد ٣ في المرة، سطر لكل لينك.</p>
      <label className="lb">اسمك اللي يظهر في القايمة (اختياري)</label>
      <input className="in" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} placeholder="فاعل خير" />
      <label className="lb">لينكات الدعوة</label>
      <textarea className="in" value={links} onChange={(e) => setLinks(e.target.value)} placeholder="https://app.instinct.com/invite?t=..." />
      <div className="warn">ماتحطش غير لينكات دعوة بتاعتك فعلًا. الدعوات مجانية ومش للبيع.</div>
      <button className="btn" style={{ width: '100%' }} disabled={busy || !links.trim()}>{busy ? 'ثواني…' : 'سيب الدعوات'}</button>
      {msg && <div className={msg.t}>{msg.m}</div>}
    </form>
  );
      }
