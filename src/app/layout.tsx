import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Navigation } from '@/components/layout/navigation';
import { site } from '@/content/site';
import { fonts } from './style';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.fullName, template: `%s | ${site.fullName}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: '#aac6dc' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={fonts}>
      <body className="font-sans">
        <a href="#main" className="skip-link">
          رفتن به محتوا
        </a>
        <Header />
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
