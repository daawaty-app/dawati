import Home from '@/components/Home';
import Link from 'next/link';
export default function Page() {
  return (<>
    <Home />
    <h2 id="how">٣ خطوات وخلاص</h2><p className="sub">من غير تسجيل في الموقع ومن غير تعقيد</p>
    <div className="g3">
      <div className="f"><div className="n">١</div><h3>هات دعوة</h3><p>دوس الزرار ويظهرلك لينك واحد جاهز فورًا، أو مكانك في الطابور.</p></div>
      <div className="f"><div className="n">٢</div><h3>سجّل وقولنا</h3><p>جرّب الدعوة وقولنا اشتغلت ولا لأ. لو مشتغلتش بنبدّلها مرة واحدة.</p></div>
      <div className="f"><div className="n">٣</div><h3>رجّع الجميل</h3><p>بعد ما تدخل، حط دعواتك هنا ليستفيد بيها غيرك. اللينك الواحد بيخدم لحد ١٠ ناس.</p></div>
    </div>
    <div className="pv">
      <div><h2 style={{ textAlign: 'right' }}>خصوصيتك أولًا</h2><p style={{ color: 'var(--m)' }}>دعواتي مجتمع مستقل، مش تابع رسميًا لـ Instinct. <Link href="/privacy" style={{ color: 'var(--k)' }}>اقرأ سياسة الخصوصية</Link></p></div>
      <ul><li><b>مفيش</b> إيميلات ولا أرقام موبايل ولا حسابات.</li><li>بصمة مشفّرة للشبكة لمدة <b>يوم واحد</b> بس لمنع الإساءة.</li><li>الدعوات <b>مجانية</b> ومش للبيع.</li></ul>
    </div>
  </>);
}
