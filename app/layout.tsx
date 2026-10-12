import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Rubik, Heebo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Navigation } from '@/components/ui/navigation';
import { Footer } from '@/components/ui/footer';
import { Providers } from '@/components/providers';
import { themeBootstrapInlineScript } from '@/lib/theme-bootstrap';

// Hebrew-first typography. Rubik for confident display headings,
// Heebo for highly legible body copy. Both ship full Hebrew + Latin glyphs.
const rubik = Rubik({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'XMAFAT',
  description: 'Official digital platform for MAFAT veterans and active alumni',
  icons: {
    icon: '/Logo-color-dark.png',
    apple: '/Logo-color-dark.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${rubik.variable} ${heebo.variable} overflow-x-hidden`}
      suppressHydrationWarning
    >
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

