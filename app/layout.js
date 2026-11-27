import './globals.css';
import { Cairo } from 'next/font/google';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import Reveal from '@/components/Reveal';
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
export const viewport = { themeColor: '#ffffff' };
export default async function Root({ children }) {
  const S = await getSettings();
  const css = `:root{--bg:${S.c_bg};--t:${S.c_text};--m:${S.c_muted};--k:${S.c_ok};--a:${S.c_a1};--a2:${S.c_a2};--a3:${S.c_a3};--card:${S.c_card};--l:${S.c_line}}.hd{background:${S.c_bg}ee}.panel,.f,.faq details{background:${S.c_bg}}.in{background:${S.c_bg}}`;
  const logo = S.logoVer ? `/brand-logo?v=${S.logoVer}` : '/logo.svg';
  return (
    <html lang="ar" dir="rtl" className={font.variable}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <Reveal />
        <header className="hd"><div className="w">
          <nav>
            <Link href="/" className="br"><img src={logo} alt="" /><span>{S.name}</span></Link>
            <div className="nl"><Link href="/#how">إزاي بتشتغل</Link><Link href="/guide">الدليل</Link><Link href="/privacy">الخصوصية</Link></div>
            <Link href="/#take" className="cta">اطلب دعوة</Link>
          </nav>
        </div></header>
        <main className="w">{children}</main>
        <footer className="ft"><div className="w">
          <span>{S.footer}</span>
          <span className="fl"><Link href="/privacy">الخصوصية</Link> · <Link href="/terms">الشروط</Link> · <Link href="/give">سيب دعوات</Link></span>
        </div></footer>
      </body>
    </html>
  );
}
