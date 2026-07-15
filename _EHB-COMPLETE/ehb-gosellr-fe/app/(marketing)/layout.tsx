import { Navbar } from '@/components/layout/navbar';
import { SiteFooter } from '@/components/landing/site-footer';

/**
 * Layout for the public marketing / legal / help pages (footer links).
 * Wraps them in the standard GoSellr chrome (navbar + footer).
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 w-full max-w-[820px] mx-auto px-4 md:px-6 py-10 md:py-14">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
