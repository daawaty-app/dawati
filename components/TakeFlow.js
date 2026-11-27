'use client';
import { useState } from 'react';
export default function TakeFlow() {
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [done, setDone] = useState(false);
  const send = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await fetch('/api/take', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone }) });
    setBusy(false);
    if (r.ok) return setDone(true);
    setMsg(r.status === 429 ? 'بعتّ طلبات كتير النهاردة. جرّب بكرة.' : 'اكتب رقم موبايل صح (ممكن مع كود الدولة، زي ‎+201012345678).');
  };
  return (
    <form className="panel up" style={{ animationDelay: '.18s' }} id="take" onSubmit={send}>
      {done ? (<>
        <svg className="ck" viewBox="0 0 54 54"><circle cx="27" cy="27" r="24" /><path d="M16 28l8 8 14-16" /></svg>
        <h3>وصل طلبك</h3>
        <p>صاحب الموقع هيبعتلك الدعوة على واتساب على الرقم اللي كتبته. خليك قريب من الموبايل.</p>
      </>) : (<>
        <h3>اطلب دعوة</h3>
        <p>اكتب رقم موبايلك (واتساب) وصاحب الموقع هيبعتلك دعوة بنفسه.</p>
        <input className="in" type="tel" inputMode="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678 أو +201012345678" />
        <div className="warn" style={{ marginTop: 10 }}>رقمك بيتستخدم بس عشان صاحب الموقع يبعتلك الدعوة على واتساب. مبيظهرش لأي حد ومبنشاركوش.</div>
        <button className="btn" style={{ width: '100%', marginTop: 12 }} disabled={busy || phone.trim().length < 8}>{busy ? 'ثواني…' : 'ابعتلي دعوة'}</button>
        {msg && <div className="err">{msg}</div>}
      </>)}
    </form>
  );
        }
