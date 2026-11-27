'use client';
import { useStats } from './Counters';
import Counters from './Counters';
import TakeFlow from './TakeFlow';
import { DEFAULTS } from '@/lib/fields';
export default function Home({ S = DEFAULTS }) {
  const s = useStats();
  return (<>
    <div className="hero">
      <div className="up">
        <span className="pill"><i />{S.heroBadge}</span>
        <h1>{S.heroT1} <span>{S.heroT2}</span> {S.heroT3}</h1>
        <p className="lead">{S.heroLead}</p>
        <div className="row"><a className="btn" href="#take">{S.btnTake}</a><a className="btn ghost" href="/give">{S.btnGive}</a></div>
        <div className="tr"><span><b>✓</b> {S.trust1}</span><span><b>✓</b> {S.trust2}</span><span><b>✓</b> {S.trust3}</span></div>
      </div>
      <TakeFlow stats={s} />
    </div>
    <Counters stats={s} S={S} />
  </>);
}
