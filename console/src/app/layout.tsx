/**
 * الشكل العام لكل الصفحات: الاتجاه من اليمين، الخط، والخلفية.
 *
 * `lang="ar" dir="rtl"` هنا مش تجميل: هو اللي بيخلي المتصفح يرتّب النص
 * والأرقام واللينكات صح من الأول، وبيخلي قارئ الشاشة ينطق عربي.
 */
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'مساعد EYB Tech — عرض تجريبي',
  description: 'واجهة تجريبية لوكيل دعم عملاء EYB Tech، مع لوحة تحكم.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f7f9',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
