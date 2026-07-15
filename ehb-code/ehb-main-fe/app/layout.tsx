import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { OfflineBanner } from '@/components/offline-banner';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'EHB — Education Health Business',
  description: 'Your single identity for all EHB platforms',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.className}>
        <div className="flex h-screen flex-col">
          <OfflineBanner />
          <div className="min-h-0 flex-1 overflow-auto">{children}</div>
        </div>
      </body>
    </html>
  );
}
