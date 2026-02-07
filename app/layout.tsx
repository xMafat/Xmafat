import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/ui/navigation';
import { Footer } from '@/components/ui/footer';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'Xmafat Foundation',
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
    <html lang="he" dir="rtl" className="overflow-x-hidden">
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <Providers>
          <Navigation />
          <main className="flex-grow">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

