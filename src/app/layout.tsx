import type { Metadata } from 'next';
import '@fontsource/tajawal/400.css';
import '@fontsource/tajawal/500.css';
import '@fontsource/tajawal/700.css';
import { documentDirection, documentLanguage } from '../lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: 'Z-Gym Hub — كل إدارة جيمك في مكان واحد',
  description:
    'بيئة تأسيس نظام إدارة الجيمات العربي. الاشتراكات والحضور والتجديدات والتقارير.',
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={documentLanguage} dir={documentDirection}>
      <body>
        <a className="skip-link" href="#main">
          انتقل إلى المحتوى
        </a>
        {children}
      </body>
    </html>
  );
}
