import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { CartProvider } from '@/lib/cart-context';
import { I18nProvider } from '@/lib/i18n-context';
import { AiWidget, SmartBoxes, DevAiSidePanel, DevAiPanelProvider } from '@/components/ai';
import { AppShell } from '@/components/layout/app-shell';

export const metadata: Metadata = {
  title: 'EHB Technologies — One Platform. 37 Industries.',
  description:
    'Global super-app unifying 37 industries with AI + Polkadot blockchain trust. By EHB Technologies (Pvt.) Ltd.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0c0e1a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* A11y · skip-to-main · per Mobile-A11y-Audit Fix #2 (WCAG 2.1 AA) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#7B6EF6] focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <I18nProvider>
          <AuthProvider>
            <CartProvider>
              <DevAiPanelProvider>
                <AppShell>{children}</AppShell>
                {/* Premium AI architecture — global widget + smart boxes + dev-ai side panel */}
                <SmartBoxes />
                <AiWidget />
                <DevAiSidePanel />
              </DevAiPanelProvider>
            </CartProvider>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
