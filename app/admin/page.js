'use client';
import { useState } from 'react';
export default function Admin() {
  const [key, setKey] = useState(''); const [rows, setRows] = useState(null); const [err, setErr] = useState('');
  const load = async () => { const r = await fetch('/api/admin', { headers: { 'x-admin-key': key } }); if (!r.ok) return setErr('مفتاح غلط'); setErr(''); setRows((await r.json()).invites); };
  const act = async (id, action) => { await fetch('/api/admin', { method: 'POST', headers: { 'x-admin-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ id, action }) }); load(); };
  return (<div style={{ maxWidth: 900, margin: '30px auto' }}><h1 style={{ fontSize: 30 }}>لوحة الإدارة</h1>
    <div className="row"><input className="in" type="password" placeholder="مفتاح الإدارة" value={key} onChange={(e) => setKey(e.target.value)} style={{ maxWidth: 300 }} /><button className="btn" style={{ padding: '10px 22px' }} onClick={load}>دخول</button></div>
    {err && <div className="err">{err}</div>}
    {rows && <table style={{ marginTop: 20, fontSize: 13 }}><thead><tr><th>اللينك</th><th>المتبرع</th><th>مستخدم</th><th>أكد</th><th>بلاغات</th><th>الحالة</th><th /></tr></thead><tbody>{rows.map((i) => (<tr key={i.id}><td style={{ direction: 'ltr', wordBreak: 'break-all' }}>{i.url}</td><td>{i.donor}</td><td>{i.taken}/{i.max}</td><td>{i.confirmed}</td><td>{i.flags}</td><td>{i.status}</td><td><button className="btn ghost" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => act(i.id, i.status === 'active' ? 'hide' : 'show')}>{i.status === 'active' ? 'إخفاء' : 'إظهار'}</button> <button className="btn ghost" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => act(i.id, 'delete')}>حذف</button></td></tr>))}</tbody></table>}
  </div>);
}
