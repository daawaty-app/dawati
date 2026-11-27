'use client';
import { useState } from 'react';
export default function GiveForm() {
  const [text, setText] = useState(''); const [name, setName] = useState(''); const [msg, setMsg] = useState(null); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await fetch('/api/give', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, name }) });
    setBusy(false);
    if (r.ok) { setMsg({ t: 'ok', m: 'وصلت الدعوة لصاحب الموقع. شكرًا ليك! 💛' }); setText(''); }
    else setMsg({ t: 'err', m: r.status === 429 ? 'بعتّ كتير النهاردة. جرّب بكرة.' : 'الصق الدعوة الأول.' });
  };
  return (
    <form className="panel" onSubmit={submit}>
      <h3>سيب دعوتك</h3><p>الصق دعوتك (لينك أو كود) هنا. بتوصل لصاحب الموقع بس، ومبتتعرضش لأي حد.</p>
      <label className="lb">اسمك (اختياري)</label>
      <input className="in" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="فاعل خير" />
      <label className="lb">الدعوة</label>
      <textarea className="in" dir="ltr" value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} placeholder="https://app.instinct.com/invite?t=..." />
      <div className="warn">ماتحطش غير دعوة بتاعتك فعلًا. الدعوات مجانية ومش للبيع.</div>
      <button className="btn" style={{ width: '100%' }} disabled={busy || text.trim().length < 4}>{busy ? 'ثواني…' : 'ابعت الدعوة'}</button>
      {msg && <div className={msg.t}>{msg.m}</div>}
    </form>
  );
      }
