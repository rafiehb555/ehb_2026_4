'use client';

import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/lib/store';
import { setCredentials } from '@/lib/store/auth.slice';
import { Navbar } from '@/components/layout/navbar';
import { useGetProductsQuery, type Product } from '@/lib/store/api/products.api';
import { useAddToCartMutation } from '@/lib/store/api/orders.api';
import { useSwitchRoleMutation } from '@/lib/store/api/auth.api';
import { toast } from '@/components/ui/toaster';
import { useGetHomeBannersQuery, useGetHomeStatsQuery } from '@/lib/store/api/home.api';
import { HeroBanner } from '@/components/landing/hero-banner';
import { PopularCategories } from '@/components/landing/popular-categories';
import { ProductRow } from '@/components/landing/product-row';
import { AllProductsSection } from '@/components/landing/all-products-section';
import { PromoTile } from '@/components/landing/promo-tile';
import { BrandStores } from '@/components/landing/brand-stores';
import { SiteFooter } from '@/components/landing/site-footer';
import {
  ShieldCheck, Truck, BadgeCheck, Sparkles,
} from 'lucide-react';

/**
 * GoSellr landing page — fully data-driven.
 *
 * The "All Products" section uses status='all' so it surfaces every active
 * product on the marketplace, regardless of SQ verification state. Each card
 * shows a small badge (Verified / Pending / Unverified / Rejected) so buyers
 * can tell at a glance which products are SQ-trusted.
 *
 * Themed rows above (popular, grocery, fashion, etc.) keep the default
 * approved-only filter so featured surfaces only show vetted items.
 */
export default function LandingPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((s: RootState) => s.auth);
  const [switchRole] = useSwitchRoleMutation();

  // Themed rows — verified products only, by category/sort
  const popular        = useGetProductsQuery({ limit: 5, page: 1, sort: 'popular' });
  const groceries      = useGetProductsQuery({ limit: 5, page: 1, category: 'Groceries' });
  const homeAppliances = useGetProductsQuery({ limit: 5, page: 1, category: 'Home & Garden' });
  const fashion        = useGetProductsQuery({ limit: 5, page: 1, category: 'Clothing' });
  const winter         = useGetProductsQuery({ limit: 5, page: 1, category: 'Clothing', sort: 'price_desc' });

  const banners = useGetHomeBannersQuery();
  const stats   = useGetHomeStatsQuery();
  const [addToCart] = useAddToCartMutation();

  const promoMidRow1 = (banners.data?.promo_tiles ?? []).filter(t => t.slot === 'mid_row_1').sort((a, b) => a.order - b.order);
  const promoMidRow2 = (banners.data?.promo_tiles ?? []).filter(t => t.slot === 'mid_row_2').sort((a, b) => a.order - b.order);
  const promoWide    = (banners.data?.promo_tiles ?? []).filter(t => t.slot === 'wide_banner').sort((a, b) => a.order - b.order)[0];

  const handleAddToCart = async (product: Product) => {
    if (!isAuthenticated) { router.push('/login'); return; }
    // A seller/rider who taps "Add to cart" clearly wants to shop. Switch them
    // into Buyer mode via a REAL role switch (not the old bounce to their
    // dashboard) — so buyer mode is reached through role switching, fulfilling
    // their intent in one tap instead of dead-ending them.
    if (user?.role !== 'buyer') {
      try {
        const res = await switchRole({ role: 'buyer' }).unwrap();
        dispatch(setCredentials({ user: res.user, token: res.access_token }));
        toast({ title: 'Switched to Buyer mode', description: 'You can now shop and manage your cart.' });
      } catch {
        toast({ title: 'Couldn’t switch to Buyer mode', description: 'Please try again.', variant: 'destructive' });
        return;
      }
    }
    try {
      await addToCart({
        product_id: product.id,
        product_name: product.title,
        product_image_url: product.images[0] ?? undefined,
        unit_price: product.price,
        quantity: 1,
      }).unwrap();
      router.push('/cart');
    } catch {
      toast({ title: 'Couldn’t add to cart', description: 'Please try again.', variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pb-12">
        <HeroBanner />

        {/* Trust strip */}
        <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-6 md:mt-8">
          <div className="bg-card border border-border rounded-xl px-4 md:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 shadow-card">
            <TrustItem icon={ShieldCheck} label="SQ-Verified Sellers"
              value={stats.data ? `${stats.data.sq_verified_pct}%` : '100%'} loading={stats.isLoading} />
            <TrustItem icon={BadgeCheck} label="Industries Covered"
              value={stats.data ? `${stats.data.industries_covered}+` : '38+'} loading={stats.isLoading} />
            <TrustItem icon={Truck} label="On-time Delivery"
              value={stats.data ? `${stats.data.on_time_delivery_pct}%` : '98.4%'} loading={stats.isLoading} />
            <TrustItem icon={Sparkles} label="Trusted by Buyers"
              value={stats.data ? formatBigNumber(stats.data.trusted_buyers_count) : '50k+'} loading={stats.isLoading} />
          </div>
        </section>

        <PopularCategories />

        {/* All Products — surfaced right after Popular Categories */}
        <AllProductsSection onAddToCart={handleAddToCart} />

        <ProductRow
          title="Today's Best Deals For You"
          viewAllHref="/browse?deals=1"
          products={popular.data?.data ?? []}
          isLoading={popular.isLoading}
          isError={popular.isError}
          onRetry={popular.refetch}
          onAddToCart={handleAddToCart}
          emptyMessage="Featured deals are on the way."
        />

        {promoMidRow1.length > 0 && (
          <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {promoMidRow1.map((t) => (
              <PromoTile key={t.id} variant={t.variant} subtitle={t.subtitle} title={t.title}
                highlight={t.highlight} ctaLabel={t.ctaLabel} href={t.href} />
            ))}
          </section>
        )}

        <ProductRow
          title="60% Off Or More On Winter Wear"
          viewAllHref="/browse?category=Clothing"
          products={winter.data?.data ?? []}
          isLoading={winter.isLoading}
          isError={winter.isError}
          onRetry={winter.refetch}
          onAddToCart={handleAddToCart}
          emptyMessage="Winter collection coming soon."
        />

        <BrandStores />

        {promoMidRow2.length > 0 && (
          <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {promoMidRow2.map((t) => (
              <PromoTile key={t.id} variant={t.variant} subtitle={t.subtitle} title={t.title}
                highlight={t.highlight} ctaLabel={t.ctaLabel} href={t.href} />
            ))}
          </section>
        )}

        <ProductRow
          title="Bestseller In Grocery"
          viewAllHref="/browse?category=Groceries"
          products={groceries.data?.data ?? []}
          isLoading={groceries.isLoading}
          isError={groceries.isError}
          onRetry={groceries.refetch}
          onAddToCart={handleAddToCart}
          emptyMessage="Grocery bestsellers coming soon."
        />

        <ProductRow
          title="Bestsellers In Home Appliances"
          viewAllHref="/browse?category=Home%20%26%20Garden"
          products={homeAppliances.data?.data ?? []}
          isLoading={homeAppliances.isLoading}
          isError={homeAppliances.isError}
          onRetry={homeAppliances.refetch}
          onAddToCart={handleAddToCart}
          emptyMessage="Home appliance bestsellers coming soon."
        />

        {promoWide && (
          <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-10 md:mt-12">
            <PromoTile variant={promoWide.variant} subtitle={promoWide.subtitle}
              title={promoWide.title} highlight={promoWide.highlight}
              ctaLabel={promoWide.ctaLabel} href={promoWide.href} size="lg" />
          </section>
        )}

        <ProductRow
          title="Style & Fashion"
          viewAllHref="/browse?category=Clothing"
          products={fashion.data?.data ?? []}
          isLoading={fashion.isLoading}
          isError={fashion.isError}
          onRetry={fashion.refetch}
          onAddToCart={handleAddToCart}
          emptyMessage="Fashion picks coming soon."
        />

        {!isAuthenticated && (
          <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-12 md:mt-16">
            <div className="bg-gradient-hero rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15)_0%,_transparent_60%)] pointer-events-none" />
              <div className="relative">
                <h2 className="text-2xl md:text-4xl font-extrabold mb-3">Ready to grow with GoSellr?</h2>
                <p className="text-primary-100 max-w-xl mx-auto mb-6 text-sm md:text-base">
                  Join verified sellers and riders building Pakistan&apos;s most trusted marketplace.
                  Complete your SQ verification and start reaching millions.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a href="/register" className="inline-flex items-center gap-2 bg-white text-primary px-5 py-2.5 rounded-pill font-semibold text-sm hover:bg-white/95 transition-colors">Become a Seller</a>
                  <a href="/register" className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-2.5 rounded-pill font-semibold text-sm hover:bg-white/10 transition-colors">Earn as a Rider</a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

function TrustItem({
  icon: Icon, label, value, loading,
}: { icon: React.ElementType; label: string; value: string; loading?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-pill bg-accent-50 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-accent" />
      </div>
      <div className="min-w-0">
        <div className="text-base font-extrabold text-foreground">
          {loading ? <span className="inline-block w-12 h-4 bg-surface-alt rounded animate-pulse-soft" /> : value}
        </div>
        <div className="text-xs text-muted-foreground leading-tight">{label}</div>
      </div>
    </div>
  );
}

function formatBigNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M+`;
  if (n >= 1_000) return `${Math.floor(n / 1_000)}k+`;
  return String(n);
}
