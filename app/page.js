import Home from '@/components/Home';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
export const dynamic = 'force-dynamic';
export default async function Page() {
  const S = await getSettings();
  return (<>
    <Home S={S} />
    <h2 id="how">{S.howTitle}</h2><p className="sub">{S.howSub}</p>
    <div className="g3">
      <div className="f"><div className="n">١</div><h3>{S.s1t}</h3><p>{S.s1d}</p></div>
      <div className="f"><div className="n">٢</div><h3>{S.s2t}</h3><p>{S.s2d}</p></div>
      <div className="f"><div className="n">٣</div><h3>{S.s3t}</h3><p>{S.s3d}</p></div>
    </div>
    <div className="pv">
      <div><h2 style={{ textAlign: 'right' }}>خصوصيتك أولًا</h2><p style={{ color: 'var(--m)' }}>دعواتي مجتمع مستقل، مش تابع رسميًا لـ Instinct. <Link href="/privacy" style={{ color: 'var(--k)' }}>اقرأ سياسة الخصوصية</Link></p></div>
      <ul><li>رقمك بيتستخدم <b>بس</b> عشان صاحب الموقع يبعتلك الدعوة على واتساب.</li><li>الدعوات اللي بتسيبها <b>مبتتعرضش</b> لأي حد.</li><li>الدعوات <b>مجانية</b> ومش للبيع.</li></ul>
    </div>
  </>);
}
