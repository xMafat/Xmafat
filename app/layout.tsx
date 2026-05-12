import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Navigation } from '@/components/ui/navigation';
import { Footer } from '@/components/ui/footer';
import { Providers } from '@/components/providers';
import { themeBootstrapInlineScript } from '@/lib/theme-bootstrap';

export const metadata: Metadata = {
  title: 'XMAFAT',
  description: 'Official digital platform for MAFAT veterans and active alumni',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  icons: {
    icon: '/Logo-color-dark.png',
    apple: '/Logo-color-dark.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="overflow-x-hidden" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <Script
          id="xmafat-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeBootstrapInlineScript() }}
        />
        <Providers>
          <Navigation />
          <main className="flex-grow">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

