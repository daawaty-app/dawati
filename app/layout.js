import './globals.css';
import { Cairo } from 'next/font/google';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
const font = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '700', '800'], variable: '--font' });
export const dynamic = 'force-dynamic';
export async function generateMetadata() {
  const S = await getSettings();
  const og = `/og.png?v=${S.ogVer}`;
  const logo = S.logoVer ? `/brand-logo?v=${S.logoVer}` : null;
  return {
    metadataBase: new URL('https://dawati-liard.vercel.app'),
    title: S.metaTitle,
    description: S.metaDesc,
    openGraph: { title: S.ogTitle, description: S.ogDesc, locale: 'ar_EG', type: 'website', siteName: S.name, url: '/', images: [{ url: og, width: 1200, height: 630, alt: S.name }] },
    twitter: { card: 'summary_large_image', title: S.ogTitle, description: S.ogDesc, images: [og] },
    ...(logo ? { icons: { icon: logo, apple: logo } } : {}),
  };
}
export const viewport = { themeColor: '#070b1a' };
export default async function Root({ children }) {
  const S = await getSettings();
  const css = `:root{--bg:${S.c_bg};--t:${S.c_text};--m:${S.c_muted};--k:${S.c_ok};--g:linear-gradient(135deg,${S.c_a1},${S.c_a2} 55%,${S.c_a3})}.glow{background:radial-gradient(600px 360px at 78% 8%,${S.c_a2}42,transparent 70%),radial-gradient(520px 340px at 15% 20%,${S.c_ok}21,transparent 70%)}`;
  const logo = S.logoVer ? `/brand-logo?v=${S.logoVer}` : '/logo.svg';
  return (
    <html lang="ar" dir="rtl" className={font.variable}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="glow" />
        <div className="w">
          <nav>
            <Link href="/" className="br"><img src={logo} alt="" /><span>{S.name}</span></Link>
            <div className="nl"><Link href="/#how">إزاي بتشتغل</Link><Link href="/leaderboard">المتبرعين</Link><Link href="/guide">الدليل</Link><Link href="/privacy">الخصوصية</Link></div>
            <Link href="/#take" className="cta">هات دعوة</Link>
          </nav>
          {children}
          <footer>
            <span>{S.footer}</span>
            <span><Link href="/privacy">الخصوصية</Link> · <Link href="/terms">الشروط</Link> · <Link href="/give">سيب دعوات</Link></span>
          </footer>
        </div>
      </body>
    </html>
  );
}
