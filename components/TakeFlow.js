'use client';
import { useEffect, useState } from 'react';
const post = (u, b) => fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(async (r) => ({ ok: r.ok, status: r.status, ...(await r.json().catch(() => ({}))) }));
export default function TakeFlow({ stats }) {
  const [promise, setPromise] = useState(false);
  const [token, setToken] = useState('');
  const [url, setUrl] = useState('');
  const [pos, setPos] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [done, setDone] = useState(false);
  useEffect(() => { const t = localStorage.getItem('sh_token'); if (t) setToken(t); }, []);
  const take = async () => {
    setBusy(true); setMsg(null);
    const r = await post('/api/take', { promise, token });
    setBusy(false);
    if (r.status === 429) return setMsg({ t: 'err', m: 'خدت الحد الأقصى النهاردة. جرّب بكرة.' });
    if (!r.ok) return setMsg({ t: 'err', m: 'حصلت مشكلة. جرّب تاني.' });
    localStorage.setItem('sh_token', r.token); setToken(r.token);
    if (r.status === 'queued') { setPos(r.position); setUrl(''); } else { setUrl(r.url); setPos(0); }
  };
  const confirm = async (result) => {
    const r = await post('/api/confirm', { token, result });
    if (r.status === 'confirmed') { setDone(true); setMsg({ t: 'ok', m: 'شكرًا إنك أكدت. دلوقتي دورك: سيب دعواتك لغيرك.' }); }
    else if (r.status === 'replaced') { setUrl(r.url); setMsg({ t: 'ok', m: 'بدّلنالك الدعوة مرة واحدة. جرّب اللينك الجديد.' }); }
    else setMsg({ t: 'err', m: r.status === 'no_replacement' ? 'مفيش دعوة بديلة دلوقتي. هتفضل في الطابور.' : 'ده كان البديل الوحيد. ارجع بعدين.' });
    if (r.status !== 'replaced') setUrl('');
  };
  const copy = () => navigator.clipboard?.writeText(url);
  const none = stats && stats.available === 0;
  return (
    <div className="panel" id="take">
      {!url && !done && (<>
        <h3>خد دعوتك</h3>
        <p>{none ? 'مفيش دعوات متاحة دلوقتي. هنحجزلك دورك في الطابور.' : 'دوس الزرار وهيظهرلك لينك واحد جاهز.'}</p>
        <label className="chk"><input type="checkbox" checked={promise} onChange={(e) => setPromise(e.target.checked)} /><span>أوعد إني أرجع أسيب دعواتي هنا بعد ما أسجّل، عشان غيري يستفيد.</span></label>
        <button className="btn" style={{ width: '100%' }} disabled={!promise || busy} onClick={take}>{busy ? 'ثواني…' : 'هات دعوة'}</button>
        {pos > 0 && <div className="ok">⏳ إنت رقم {pos.toLocaleString('ar-EG')} في الطابور. مكانك محفوظ في المتصفح ده، فارجع من نفسه.</div>}
        {stats?.preview?.length > 0 && (<div className="pre" aria-label="معاينة">{stats.preview.slice(0, 3).map((p, i) => <div key={i}>{p}</div>)}</div>)}
      </>)}
      {url && (<>
        <h3>🎉 دي دعوتك</h3>
        <div className="ln">{url}</div>
        <div className="row"><a className="btn" href={url} target="_blank" rel="noopener noreferrer">افتح الدعوة</a><button className="btn ghost" onClick={copy}>انسخ اللينك</button></div>
        <div className="warn">اتأكد إن الصفحة اللي هتفتح تابعة لـ Instinct فعلًا (النطاق instinct.com) قبل ما تكتب أي بيانات. اللينك بيوصل لكذا حد، فسجّل دلوقتي.</div>
        <p style={{ margin: '12px 0 8px' }}>دخلت؟ قولنا النتيجة:</p>
        <div className="row"><button className="btn" style={{ padding: '11px 22px', fontSize: 15 }} onClick={() => confirm('worked')}>اشتغلت ✅</button><button className="btn ghost" style={{ padding: '11px 22px', fontSize: 15 }} onClick={() => confirm('failed')}>مشتغلتش ❌</button></div>
        <p style={{ fontSize: 13, margin: '10px 0 0' }}>لو مشتغلتش هنبدّلها مرة واحدة.</p>
      </>)}
      {done && <p><a className="btn" href="/give" style={{ marginTop: 8 }}>روح لسيب دعوة</a></p>}
      {msg && <div className={msg.t}>{msg.m}</div>}
    </div>
  );
}
