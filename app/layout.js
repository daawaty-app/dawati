import './globals.css';
import { Cairo } from 'next/font/google';
import Link from 'next/link';
const font = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '700', '800'], variable: '--font' });
export const metadata = {
  metadataBase: new URL('https://dawati-liard.vercel.app'),
  title: 'دعواتي | دعوات Instinct مجانية من مجتمع الناس',
  description: 'مجتمع مستقل لتبادل دعوات Instinct مجانًا: خد دعوة وسيب دعوة لغيرك. من غير إيميل ومن غير رقم موبايل. غير تابع رسميًا لـ Instinct.',
  openGraph: { title: 'دعواتي: خد دعوة وادّي الدور للي بعدك', description: 'تبادل دعوات Instinct مجانًا، من غير إيميل ومن غير رقم موبايل.', locale: 'ar_EG', type: 'website', siteName: 'دعواتي', url: '/', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'دعواتي' }] },
  twitter: { card: 'summary_large_image', title: 'دعواتي: خد دعوة وادّي الدور للي بعدك', description: 'تبادل دعوات Instinct مجانًا، من غير إيميل ومن غير رقم موبايل.', images: ['/og.png'] },
};
export const viewport = { themeColor: '#070b1a' };
export default function Root({ children }) {
  return (
    <html lang="ar" dir="rtl" className={font.variable}>
      <body>
        <div className="glow" />
        <div className="w">
          <nav>
            <Link href="/" className="br"><img src="/logo.svg" alt="" /><span>دعواتي</span></Link>
            <div className="nl"><Link href="/#how">إزاي بتشتغل</Link><Link href="/leaderboard">المتبرعين</Link><Link href="/guide">الدليل</Link><Link href="/privacy">الخصوصية</Link></div>
            <Link href="/#take" className="cta">هات دعوة</Link>
          </nav>
          {children}
          <footer>
            <span>© دعواتي · مجتمع مستقل غير تابع رسميًا لـ Instinct</span>
            <span><Link href="/privacy">الخصوصية</Link> · <Link href="/terms">الشروط</Link> · <Link href="/give">سيب دعوات</Link></span>
          </footer>
        </div>
      </body>
    </html>
  );
}
