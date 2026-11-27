'use client';
import { useStats } from './Counters';
import Counters from './Counters';
import TakeFlow from './TakeFlow';
export default function Home() {
  const s = useStats();
  return (<>
    <div className="hero">
      <div>
        <span className="pill"><i />مجتمع مستقل · مجاني ١٠٠٪</span>
        <h1>خد دعوة، <span>وادّي الدور</span> للي بعدك</h1>
        <p className="lead">ادخل Instinct بدعوة مجانية من ناس جربوا قبلك. وبعد ما تدخل، سيب دعوة لواحد بعدك.</p>
        <div className="row"><a className="btn" href="#take">هات دعوتك دلوقتي</a><a className="btn ghost" href="/give">سيب دعواتك</a></div>
        <div className="tr"><span><b>✓</b> من غير إيميل</span><span><b>✓</b> من غير رقم موبايل</span><span><b>✓</b> مجاني دايمًا</span></div>
      </div>
      <TakeFlow stats={s} />
    </div>
    <Counters stats={s} />
  </>);
}
