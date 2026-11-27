'use client';
import { useEffect, useState } from 'react';
import { FIELDS, GROUPS, DEFAULTS } from '@/lib/fields';
const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const readFile = (f) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });
async function fitImage(file, w, h, mode, type) {
  const img = await loadImg(await readFile(file));
  const iw = img.naturalWidth || img.width || w, ih = img.naturalHeight || img.height || h;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  const s = mode === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
  x.drawImage(img, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s);
  return c.toDataURL(type, 0.88);
}
async function genOg(v, logoUrl) {
  const FF = 'Cairo, "Noto Sans Arabic", Tahoma, sans-serif';
  try { await document.fonts.load('800 100px Cairo'); await document.fonts.load('700 40px Cairo'); } catch {}
  const c = document.createElement('canvas'); c.width = 1200; c.height = 630;
  const x = c.getContext('2d');
  x.fillStyle = v.c_bg; x.fillRect(0, 0, 1200, 630);
  const gl = x.createRadialGradient(960, 0, 0, 960, 0, 520); gl.addColorStop(0, v.c_a2 + '55'); gl.addColorStop(1, v.c_a2 + '00');
  x.fillStyle = gl; x.fillRect(0, 0, 1200, 630);
  try { const img = await loadImg(logoUrl || '/logo.svg'); x.drawImage(img, 110, 185, 260, 260); } catch {}
  x.direction = 'rtl'; x.textAlign = 'right';
  const fit = (t, w, size, weight) => { let s = size; x.font = `${weight} ${s}px ${FF}`; while (x.measureText(t).width > w && s > 18) { s -= 2; x.font = `${weight} ${s}px ${FF}`; } };
  const g = x.createLinearGradient(520, 150, 1090, 330); g.addColorStop(0, v.c_a1); g.addColorStop(0.55, v.c_a2); g.addColorStop(1, v.c_a3);
  x.fillStyle = g; fit(v.name, 640, 120, 800); x.fillText(v.name, 1090, 300);
  x.fillStyle = v.c_text; fit(v.tagline, 640, 44, 700); x.fillText(v.tagline, 1090, 385);
  x.fillStyle = v.c_muted; fit(v.ogDesc, 640, 30, 400); x.fillText(v.ogDesc, 1090, 445);
  return c.toDataURL('image/jpeg', 0.88);
}
const card = { background: 'var(--card)', border: '1px solid var(--l)', borderRadius: 6, padding: 18, marginBottom: 16 };
const lab = { display: 'block', fontSize: 14, color: 'var(--m)', margin: '10px 0 4px' };
export default function Admin() {
  const [key, setKey] = useState('');
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('set');
  const [v, setV] = useState(null);
  const [logo, setLogo] = useState(undefined);
  const [og, setOg] = useState(undefined);
  const [has, setHas] = useState({ logo: false, og: false });
  const [auto, setAuto] = useState(false);
  const [msg, setMsg] = useState('');
  const [rows, setRows] = useState(null);
  const [gifts, setGifts] = useState(null);
  const H = { 'x-admin-key': key, 'Content-Type': 'application/json' };
  const loadSettings = async () => { const r = await (await fetch('/api/settings')).json(); setV(r.settings); setHas({ logo: r.hasLogo, og: r.hasOg }); };
  const loadRows = async (k = key) => { const r = await fetch('/api/admin', { headers: { 'x-admin-key': k } }); if (r.ok) { const d = await r.json(); setRows(d.reqs); setGifts(d.gifts); } };
  const login = async () => {
    const r = await fetch('/api/admin', { headers: { 'x-admin-key': key } });
    if (!r.ok) return setErr('المفتاح غلط');
    setErr(''); setOk(true); sessionStorage.setItem('dk', key); { const d = await r.json(); setRows(d.reqs); setGifts(d.gifts); } loadSettings();
  };
  useEffect(() => { const k = sessionStorage.getItem('dk'); if (k) { setKey(k); fetch('/api/admin', { headers: { 'x-admin-key': k } }).then(async (r) => { if (r.ok) { setOk(true); { const d = await r.json(); setRows(d.reqs); setGifts(d.gifts); } loadSettings(); } }); } }, []);
  const set = (k, val) => { setV((o) => ({ ...o, [k]: val })); if (/^(name|tagline|c_|ogDesc)/.test(k) && og === undefined) setAuto(true); };
  const save = async () => {
    setMsg('بيتحفظ...');
    let ogOut = og;
    if (auto && og === undefined) { const lg = logo === undefined ? (has.logo ? '/brand-logo?x=' + Date.now() : null) : logo; ogOut = await genOg(v, logo ? logo : lg); }
    const body = { values: v }; if (logo !== undefined) body.logo = logo; if (ogOut !== undefined) body.og = ogOut;
    const r = await fetch('/api/settings', { method: 'POST', headers: H, body: JSON.stringify(body) });
    if (!r.ok) return setMsg('حصلت مشكلة، جرّب تاني (ممكن الصورة كبيرة)');
    setLogo(undefined); setOg(undefined); setAuto(false); await loadSettings(); setMsg('اتحفظ ✓ افتح الموقع وشوف التغيير.');
  };
  const resetAll = async () => { if (!confirm('ترجّع كل حاجة للإعدادات الأصلية؟')) return; await fetch('/api/settings', { method: 'POST', headers: H, body: JSON.stringify({ reset: true }) }); try { const d = (await (await fetch('/api/settings')).json()).settings; await fetch('/api/settings', { method: 'POST', headers: H, body: JSON.stringify({ og: await genOg(d, null) }) }); } catch {} setLogo(undefined); setOg(undefined); setAuto(false); await loadSettings(); setMsg('اتساوى كل شيء زي الأول ✓'); };
  const act = async (kind, id, action) => { await fetch('/api/admin', { method: 'POST', headers: H, body: JSON.stringify({ kind, id, action }) }); loadRows(); };
  const fmt = (t) => new Date(t).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' });
  const urlOf = (t) => { const m = String(t).match(/https:\/\/[^\s]+/); return m ? m[0] : null; };
  if (!ok) return (
    <div style={{ maxWidth: 420, margin: '60px auto' }}>
      <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 14 }}>لوحة التحكم</div>
      <div className="row"><input className="in" type="password" placeholder="مفتاح الإدارة" value={key} onChange={(e) => setKey(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && login()} /><button className="btn" onClick={login}>دخول</button></div>
      {err && <p style={{ color: 'var(--bad)' }}>{err}</p>}
    </div>
  );
  const logoSrc = logo !== undefined ? logo : has.logo ? '/brand-logo?x=' + Date.now() : '/logo.svg';
  const ogSrc = og !== undefined ? og : '/og.png?x=' + (v?.ogVer || 0);
  return (
    <div style={{ maxWidth: 900, margin: '30px auto' }}>
      <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 12 }}>لوحة التحكم</div>
      <div className="row" style={{ marginBottom: 16 }}>
        <button className={'btn' + (tab === 'set' ? '' : ' ghost')} onClick={() => setTab('set')}>شكل ومحتوى الموقع</button>
        <button className={'btn' + (tab === 'req' ? '' : ' ghost')} onClick={() => { setTab('req'); loadRows(); }}>الطلبات{rows ? ' (' + rows.filter((x) => x.status !== 'sent').length + ')' : ''}</button>
        <button className={'btn' + (tab === 'gift' ? '' : ' ghost')} onClick={() => { setTab('gift'); loadRows(); }}>الدعوات المستلمة{gifts ? ' (' + gifts.filter((x) => x.status !== 'sent').length + ')' : ''}</button>
        <a className="btn ghost" href="/" target="_blank">فتح الموقع</a>
      </div>
      {tab === 'set' && v && (<>
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>الشعار (اللوجو)</h3>
          <div className="row" style={{ alignItems: 'center' }}>
            <img src={logoSrc} alt="" style={{ width: 88, height: 88, borderRadius: 20, background: '#eee', objectFit: 'contain' }} />
            <label className="btn ghost" style={{ cursor: 'pointer' }}>اختار صورة جديدة<input type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) { setLogo(await fitImage(f, 256, 256, 'contain', 'image/png')); if (og === undefined) setAuto(true); } }} /></label>
            <button className="btn ghost" onClick={() => { setLogo(null); if (og === undefined) setAuto(true); }}>رجّع الشعار الأصلي</button>
          </div>
          <p style={{ color: 'var(--m)', fontSize: 13 }}>الأفضل صورة مربعة بخلفية شفافة (PNG). بتتصغّر تلقائيًا وبتظهر كمان كأيقونة التبويب.</p>
        </div>
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>صورة معاينة المشاركة (اللي بتظهر في واتساب)</h3>
          <img src={ogSrc} alt="" style={{ width: '100%', maxWidth: 520, borderRadius: 12, border: '1px solid var(--l)' }} />
          <div className="row" style={{ marginTop: 10 }}>
            <label className="btn ghost" style={{ cursor: 'pointer' }}>ارفع صورتك (١٢٠٠×٦٣٠)<input type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) { setOg(await fitImage(f, 1200, 630, 'cover', 'image/jpeg')); setAuto(false); } }} /></label>
            <button className="btn ghost" onClick={async () => { setOg(await genOg(v, logo !== undefined ? logo : has.logo ? '/brand-logo?x=' + Date.now() : null)); setAuto(false); }}>ولّد صورة تلقائيًا من الاسم والألوان</button>
            <button className="btn ghost" onClick={() => { setOg(null); setAuto(false); }}>الصورة الأصلية</button>
          </div>
          {auto && og === undefined && <p style={{ color: 'var(--k)', fontSize: 13 }}>هتتحدّث صورة المعاينة تلقائيًا لما تدوس حفظ، عشان تطابق الاسم والألوان الجديدة.</p>}
        </div>
        {GROUPS.map((g) => (
          <div key={g} style={card}>
            <h3 style={{ marginTop: 0 }}>{g}</h3>
            <div style={g === 'الألوان' ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10 } : {}}>
              {FIELDS.filter((f) => f.g === g).map((f) => (
                <div key={f.k}>
                  <label style={lab}>{f.l}</label>
                  {f.t === 'color' ? (
                    <div className="row" style={{ alignItems: 'center', flexWrap: 'nowrap' }}>
                      <input type="color" value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} style={{ width: 48, height: 40, border: 0, background: 'none', padding: 0 }} />
                      <input className="in" value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} style={{ direction: 'ltr', maxWidth: 120 }} />
                    </div>
                  ) : f.t === 'area' ? (
                    <textarea className="in" rows={3} value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} style={{ width: '100%' }} />
                  ) : (
                    <input className="in" value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} style={{ width: '100%' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{ position: 'sticky', bottom: 0, background: 'var(--bg)', padding: '12px 0' }}>
          <div className="row" style={{ alignItems: 'center' }}>
            <button className="btn" onClick={save}>حفظ التغييرات</button>
            <button className="btn ghost" onClick={resetAll}>رجّع كل حاجة زي الأول</button>
            <span style={{ color: 'var(--k)' }}>{msg}</span>
          </div>
        </div>
      </>)}
      {tab === 'req' && (rows ? rows.map((i) => (
        <div key={i.id} style={{ ...card, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', opacity: i.status === 'sent' ? 0.55 : 1 }}>
          <div style={{ flex: 1, minWidth: 200 }}><div style={{ direction: 'ltr', textAlign: 'right', fontSize: 20, fontWeight: 700 }}>+{i.phone}</div><div style={{ color: 'var(--m)', fontSize: 13 }}>{fmt(i.ts)} · {i.status === 'sent' ? 'اتبعتت ✓' : 'جديد'}</div></div>
          <a className="btn" style={{ padding: '10px 18px', fontSize: 15 }} href={'https://wa.me/' + i.phone} target="_blank" rel="noopener noreferrer">افتح واتساب</a>
          <button className="btn ghost" onClick={() => act('req', i.id, i.status === 'sent' ? 'new' : 'sent')}>{i.status === 'sent' ? 'رجّعه جديد' : 'اتبعتت ✓'}</button>
          <button className="btn ghost" onClick={() => confirm('حذف؟') && act('req', i.id, 'delete')}>حذف</button>
        </div>
      )) : <p>...</p>)}
      {tab === 'req' && rows && !rows.length && <p style={{ color: 'var(--m)' }}>مفيش طلبات لسه.</p>}
      {tab === 'gift' && (gifts ? gifts.map((i) => (
        <div key={i.id} style={{ ...card, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', opacity: i.status === 'sent' ? 0.55 : 1 }}>
          <div style={{ flex: 1, minWidth: 220 }}><div style={{ direction: 'ltr', textAlign: 'left', fontSize: 14, wordBreak: 'break-all' }}>{i.text}</div><div style={{ color: 'var(--m)', fontSize: 13 }}>{i.name || 'فاعل خير'} · {fmt(i.ts)} · {i.status === 'sent' ? 'اتستخدمت ✓' : 'جديدة'}</div></div>
          {urlOf(i.text) && <a className="btn ghost" href={urlOf(i.text)} target="_blank" rel="noopener noreferrer">افتح</a>}
          <button className="btn ghost" onClick={() => navigator.clipboard?.writeText(i.text)}>انسخ</button>
          <button className="btn ghost" onClick={() => act('gift', i.id, i.status === 'sent' ? 'new' : 'sent')}>{i.status === 'sent' ? 'رجّعها جديدة' : 'اتستخدمت ✓'}</button>
          <button className="btn ghost" onClick={() => confirm('حذف؟') && act('gift', i.id, 'delete')}>حذف</button>
        </div>
      )) : <p>...</p>)}
      {tab === 'gift' && gifts && !gifts.length && <p style={{ color: 'var(--m)' }}>مفيش دعوات مستلمة لسه.</p>}
    </div>
  );
                               }
