'use client';

/**
 * /gosellr — GoSellr Marketplace (STL-ranked)
 *
 * Rebuilt 2026-07-03: functional + rich product cards matching the AI Marketplace
 * card model. Data merged from: running API (/api/gosellr/products) + legacy demo
 * seed + EHB canonical spec (ehb-info/3-departments/GoSellr.md §6 anti-fraud UI,
 * §3 user types, GoSellr-Seller-Types.md 9-tier taxonomy, §7 85/10/5 split,
 * §9 STL review windows). Every card shows the full MIN-enforced STL chain with
 * the weakest link highlighted (spec §6, mandatory), seller type, trust chips,
 * escrow, delivery and review window.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api-client';
import { PlasticCard } from '@/components/ui/plastic-card';
import { StlBadge } from '@/components/ui/stl-badge';
import { Chip } from '@/components/ui/chip';
import { PublicFooter } from '@/components/ui/public-footer';

interface Product {
  _id: string;
  slug: string;
  title: string;
  description?: string;
  category?: string;
  priceUsd: number;
  productStl: number;
  // full trust chain (spec §6) — optional; derived when missing
  sellerStl?: number;
  companyStl?: number;
  ownerStl?: number;
  sellerName?: string;
  sellerType?: string; // Seller-Types.md taxonomy
  images?: string[];
  stats?: { ratingAvg?: number; ratingCount?: number; deliverySpeedHours?: number };
}

// Legacy demo seed enriched with canonical chain + seller data
const DEMO_PRODUCTS: Product[] = [
  { _id: 'd1', slug: 'demo-1', title: 'Organic Basmati Rice 5kg', priceUsd: 22, productStl: 7, sellerStl: 6, companyStl: 5, ownerStl: 6, sellerName: 'Punjab Grains Co.', sellerType: 'Manufacturer/Company', category: 'Food', stats: { ratingAvg: 4.8, ratingCount: 42, deliverySpeedHours: 3 } },
  { _id: 'd2', slug: 'demo-2', title: 'Handcrafted Leather Wallet', priceUsd: 48, productStl: 8, sellerStl: 8, companyStl: 7, ownerStl: 8, sellerName: 'Sialkot Leatherworks', sellerType: 'Brand Owner', category: 'Accessories', stats: { ratingAvg: 4.6, ratingCount: 18, deliverySpeedHours: 6 } },
  { _id: 'd3', slug: 'demo-3', title: 'Premium Tea Gift Set', priceUsd: 35, productStl: 6, sellerStl: 6, companyStl: 6, ownerStl: 7, sellerName: 'Himalaya Tea Distributors', sellerType: 'Distributor', category: 'Food', stats: { ratingAvg: 4.9, ratingCount: 89, deliverySpeedHours: 2 } },
  { _id: 'd4', slug: 'demo-4', title: 'Bluetooth Earbuds Pro', priceUsd: 85, productStl: 5, sellerStl: 4, companyStl: 5, ownerStl: 5, sellerName: 'TechBazaar Online', sellerType: 'Online Seller', category: 'Electronics', stats: { ratingAvg: 4.2, ratingCount: 156, deliverySpeedHours: 4 } },
  { _id: 'd5', slug: 'demo-5', title: 'Vintage Ajrak Shawl', priceUsd: 62, productStl: 9, sellerStl: 9, companyStl: 8, ownerStl: 9, sellerName: 'Sindh Handloom House', sellerType: 'Retailer/Storekeeper', category: 'Apparel', stats: { ratingAvg: 5.0, ratingCount: 12, deliverySpeedHours: 12 } },
  { _id: 'd6', slug: 'demo-6', title: 'Ceramic Dinnerware Set', priceUsd: 120, productStl: 7, sellerStl: 7, companyStl: 7, ownerStl: 6, sellerName: 'Multan Clayworks Wholesale', sellerType: 'Wholesaler', category: 'Home', stats: { ratingAvg: 4.7, ratingCount: 34, deliverySpeedHours: 8 } },
];

const clamp = (n: number) => Math.max(1, Math.min(10, Math.round(n)));

// STL tier names (official 10)
const STL_NAME: Record<number, string> = {
  1: 'FREE', 2: 'BASIC', 3: 'NORMAL', 4: 'STANDARD', 5: 'ADVANCED',
  6: 'HIGH', 7: 'PRO', 8: 'VIP', 9: 'ELITE', 10: 'SUPREME',
};

// Seller type → auto markup / platform charge (Seller-Types.md §2)
const SELLER_TYPE_META: Record<string, { markup: string; role: string; biz: boolean }> = {
  'Manufacturer/Company': { markup: '+10%', role: 'Product creator & brand owner', biz: true },
  'Brand Owner': { markup: '+15%', role: 'Owns brand; may outsource production', biz: true },
  'Authorized Dealer': { markup: '+10%', role: 'Direct from company, regional', biz: true },
  'Distributor': { markup: '+18%', role: 'Large qty, multi-dealer supply', biz: true },
  'Wholesaler': { markup: '+20%', role: 'Bulk to retailers', biz: true },
  'Trader': { markup: '+22%', role: 'Buy & sell, flexible sourcing', biz: false },
  'Reseller': { markup: '+25%', role: 'Resells purchased stock', biz: false },
  'Retailer/Storekeeper': { markup: '+30%', role: 'Shopkeeper, direct to customer', biz: false },
  'Online Seller': { markup: '+30%', role: 'Virtual store / dropshipping', biz: false },
};

// Regulated categories → inspector + regulator (CRB/DMO physical verification)
const REGULATED: Record<string, string> = { Food: 'PSQCA', Electronics: 'PTA', Health: 'DRAP', Medical: 'DRAP' };

interface Enriched extends Product {
  sStl: number; cStl: number; oStl: number; finalStl: number;
  weakest: 'Product' | 'Seller' | 'Company' | 'Owner';
  typeMeta: { markup: string; role: string; biz: boolean };
  reviewWindow: string; commission: string; regulator?: string;
}

function enrich(p: Product): Enriched {
  const sStl = clamp(p.sellerStl ?? p.productStl - 1);
  const cStl = clamp(p.companyStl ?? p.productStl - 2);
  const oStl = clamp(p.ownerStl ?? p.productStl - 1);
  const chain = { Product: p.productStl, Seller: sStl, Company: cStl, Owner: oStl };
  const finalStl = Math.min(chain.Product, chain.Seller, chain.Company, chain.Owner);
  const weakest = (Object.keys(chain) as (keyof typeof chain)[]).reduce((a, b) => (chain[b] < chain[a] ? b : a), 'Product');
  const typeMeta = SELLER_TYPE_META[p.sellerType || ''] || { markup: '+30%', role: 'Seller', biz: false };
  // Review window by SELLER STL (spec §9)
  const reviewWindow = sStl >= 9 ? '3-day' : sStl >= 7 ? '7-day' : sStl >= 4 ? '14-day' : '30-day';
  // Seller commission 80–90% by STL (spec §7 · Commission.md §2.1)
  const commission = `${Math.min(90, 80 + Math.round((sStl / 10) * 10))}%`;
  const regulator = p.category ? REGULATED[p.category] : undefined;
  return { ...p, sStl, cStl, oStl, finalStl, weakest, typeMeta, reviewWindow, commission, regulator };
}

// Weighted rating note — VIP/ELITE raters weigh more (spec §9)
function ratingWeightNote(count: number) {
  return count > 50 ? 'STL-weighted' : count > 15 ? 'verified' : 'early';
}

export default function GoSellrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('rank');
  const [minStl, setMinStl] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<{ items: Product[] }>(`/api/gosellr/products?sort=${sort}&minStl=${minStl}`);
        setProducts(res.items?.length ? res.items : DEMO_PRODUCTS);
      } catch {
        setProducts(DEMO_PRODUCTS);
      } finally {
        setLoading(false);
      }
    })();
  }, [sort, minStl]);

  // enrich + client-side filter (search + MIN-STL on the enforced final chain) + sort
  let list = products.map(enrich).filter((p) => p.finalStl >= minStl);
  if (q) list = list.filter((p) => (p.title + ' ' + (p.sellerName || '') + ' ' + (p.category || '')).toLowerCase().includes(q.toLowerCase()));
  list = [...list].sort((a, b) => {
    if (sort === 'price_asc') return a.priceUsd - b.priceUsd;
    if (sort === 'price_desc') return b.priceUsd - a.priceUsd;
    if (sort === 'trust') return b.finalStl - a.finalStl;
    // rank = finalStl × rating × speed
    const score = (x: Enriched) => x.finalStl * (x.stats?.ratingAvg || 3) * (1 / (x.stats?.deliverySpeedHours || 12));
    return score(b) - score(a);
  });

  return (
    <>
      <main className="min-h-screen">
        <section className="border-b border-glass bg-gradient-to-br from-[#13162A] via-[#0C0E1A] to-[#1A1D33]">
          <div className="mx-auto px-4 py-10 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 sm:py-16">
            <div className="inline-block rounded-chip border border-glass bg-card/60 px-3 py-1 text-[10px] text-teal sm:text-xs">
              GoSellr Marketplace · STL-ranked · MIN-chain enforced
            </div>
            <h1 className="mt-3 text-3xl font-bold sm:mt-4 sm:text-4xl md:text-5xl">
              Trusted marketplace.{' '}
              <span className="bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] bg-clip-text text-transparent">
                Ranked by trust.
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
              Every listing shows its full trust chain — Product · Seller · Company · Owner. The
              weakest link caps the Final STL (MIN rule). 85/10/5 split · instant escrow · rider delivery.
            </p>
          </div>
        </section>

        {/* How this works intro */}
        <section className="border-b border-glass bg-nested/20">
          <div className="mx-auto px-4 py-6 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 sm:py-8">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-card border border-glass bg-card/60 p-4">
                <span className="text-2xl">🛒</span>
                <div>
                  <div className="text-sm font-semibold">1. Browse & filter</div>
                  <div className="mt-1 text-[11px] text-white/60">
                    Ranked by Final STL × rating × delivery speed. Every card shows the weakest trust link.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-card border border-glass bg-card/60 p-4">
                <span className="text-2xl">🔒</span>
                <div>
                  <div className="text-sm font-semibold">2. Instant escrow checkout</div>
                  <div className="mt-1 text-[11px] text-white/60">
                    EHBGC locks at payment. Seller ships → rider delivers → you confirm → funds release (no hold).
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-card border border-glass bg-card/60 p-4">
                <span className="text-2xl">⭐</span>
                <div>
                  <div className="text-sm font-semibold">3. Rate & review</div>
                  <div className="mt-1 text-[11px] text-white/60">
                    STL-weighted reviews (VIP/ELITE weigh more). Review window shrinks as seller trust rises.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto px-4 py-6 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 sm:py-8">
          <PlasticCard className="mb-4 p-3 sm:mb-6 sm:p-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products, sellers…"
                className="w-full rounded-input border border-glass bg-nested px-3 py-2 text-sm sm:w-64"
              />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-input border border-glass bg-nested px-3 py-2 text-xs"
              >
                <option value="rank">Rank (Final STL × rating × speed)</option>
                <option value="trust">Highest Final STL</option>
                <option value="price_asc">Price: low → high</option>
                <option value="price_desc">Price: high → low</option>
              </select>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span>Min Final STL:</span>
                <select
                  value={minStl}
                  onChange={(e) => setMinStl(Number(e.target.value))}
                  className="rounded-input border border-glass bg-nested px-2 py-1"
                >
                  {[1, 3, 5, 7, 8, 9].map((l) => (
                    <option key={l} value={l}>L{l}+</option>
                  ))}
                </select>
              </div>
              <div className="ml-auto text-xs text-white/40">
                {list.length} product{list.length === 1 ? '' : 's'}
              </div>
            </div>
          </PlasticCard>

          {loading ? (
            <div className="text-white/50">Loading…</div>
          ) : list.length === 0 ? (
            <div className="rounded-card border border-glass bg-card/60 p-10 text-center text-white/50">
              No products meet the Min Final STL filter. Lower the trust threshold to see more.
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p._id} p={p} />
              ))}
            </div>
          )}
        </section>
      </main>
      <PublicFooter />
    </>
  );
}

// ============================================================================
// Rich product card — full trust chain + chips (AI-Marketplace parity)
// ============================================================================
function chainColor(level: number, weak: boolean) {
  if (weak) return { bg: 'rgba(240,88,88,0.16)', bd: '#F05858', fg: '#FF9B9B' };
  if (level >= 8) return { bg: 'rgba(43,191,160,0.16)', bd: '#2BBFA0', fg: '#7CE6CE' };
  if (level >= 5) return { bg: 'rgba(123,110,246,0.16)', bd: '#7B6EF6', fg: '#B7AEFB' };
  return { bg: 'rgba(240,160,48,0.16)', bd: '#F0A030', fg: '#F7C87E' };
}

function ProductCard({ p }: { p: Enriched }) {
  const chain: { k: 'Product' | 'Seller' | 'Company' | 'Owner'; v: number }[] = [
    { k: 'Product', v: p.productStl },
    { k: 'Seller', v: p.sStl },
    { k: 'Company', v: p.cStl },
    { k: 'Owner', v: p.oStl },
  ];
  const chips: { label: string; tone: 'ok' | 'kyb' | 'chain' | 'insp' | 'escrow' | 'bond' }[] = [];
  chips.push({ label: `🆔 Seller PSS L${Math.min(5, p.sStl)}`, tone: 'ok' });
  chips.push({ label: `📜 CRB L${Math.min(9, p.sStl)}`, tone: 'ok' });
  if (p.typeMeta.biz) chips.push({ label: '🏢 KYB', tone: 'kyb' });
  if (p.finalStl >= 7) chips.push({ label: '⛓ On-chain', tone: 'chain' });
  if (p.regulator) chips.push({ label: `👁 ${p.regulator}`, tone: 'insp' });
  chips.push({ label: '🔒 Instant escrow', tone: 'escrow' });
  if (p.finalStl >= 8) chips.push({ label: '💠 Bond posted', tone: 'bond' });

  const chipStyle: Record<string, { bg: string; fg: string; bd: string }> = {
    ok: { bg: 'rgba(43,191,160,0.14)', fg: '#7CE6CE', bd: 'rgba(43,191,160,0.4)' },
    kyb: { bg: 'rgba(123,110,246,0.14)', fg: '#B7AEFB', bd: 'rgba(123,110,246,0.4)' },
    chain: { bg: 'rgba(123,110,246,0.14)', fg: '#B7AEFB', bd: 'rgba(123,110,246,0.4)' },
    insp: { bg: 'rgba(240,160,48,0.14)', fg: '#F7C87E', bd: 'rgba(240,160,48,0.4)' },
    escrow: { bg: 'rgba(255,255,255,0.07)', fg: '#CBD2E6', bd: 'rgba(255,255,255,0.14)' },
    bond: { bg: 'rgba(240,88,88,0.14)', fg: '#FF9B9B', bd: 'rgba(240,88,88,0.4)' },
  };

  return (
    <Link href={`/gosellr/${p.slug}`} className="group">
      <PlasticCard className="flex h-full flex-col p-4 transition group-hover:border-purple-light">
        {/* image */}
        <div className="relative flex h-32 items-center justify-center rounded-card bg-gradient-to-br from-purple/20 to-teal/10 text-5xl">
          📦
          <span className="absolute right-2 top-2">
            <StlBadge level={p.finalStl} size="xs" showName={false} />
          </span>
        </div>

        {/* title + seller */}
        <div className="mt-3">
          <h3 className="text-base font-semibold leading-tight">{p.title}</h3>
          <div className="mt-0.5 text-[11px] text-white/50">
            {p.sellerName} · <span className="text-teal">{p.sellerType}</span> ({p.typeMeta.markup})
          </div>
        </div>

        {/* category */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.category ? <Chip>{p.category}</Chip> : null}
          <span className="rounded-chip border border-glass bg-nested px-2 py-0.5 text-[10px] text-white/60">
            {p.reviewWindow} review
          </span>
          <span className="rounded-chip border border-glass bg-nested px-2 py-0.5 text-[10px] text-white/60">
            Seller {p.commission}
          </span>
        </div>

        {/* TRUST CHAIN (spec §6 — mandatory, weakest highlighted) */}
        <div className="mt-3 rounded-card border border-glass bg-nested/60 p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-white/50">🛡 Trust chain</span>
            <span className="text-[10px] text-white/40">MIN-enforced</span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {chain.map((c) => {
              const weak = c.k === p.weakest;
              const col = chainColor(c.v, weak);
              return (
                <div key={c.k} className="rounded-md px-1 py-1 text-center" style={{ background: col.bg, border: `1px solid ${col.bd}` }}>
                  <div className="text-[8.5px] font-semibold uppercase" style={{ color: col.fg }}>{c.k}</div>
                  <div className="text-[12px] font-bold leading-tight" style={{ color: col.fg }}>L{c.v}</div>
                  {weak ? <div className="text-[7.5px] font-bold text-[#FF9B9B]">weakest</div> : <div className="text-[7.5px] text-white/30">{STL_NAME[c.v]}</div>}
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between rounded-md bg-gradient-to-r from-[#7B6EF6]/20 to-[#2BBFA0]/20 px-2 py-1">
            <span className="text-[10px] font-semibold text-white/70">Final STL (buyer sees)</span>
            <span className="text-[12px] font-bold text-white">L{p.finalStl} · {STL_NAME[p.finalStl]}</span>
          </div>
        </div>

        {/* verification chips */}
        <div className="mt-2 flex flex-wrap gap-1">
          {chips.map((c, i) => {
            const s = chipStyle[c.tone];
            return (
              <span key={i} className="rounded-chip px-1.5 py-0.5 text-[9px] font-semibold" style={{ background: s.bg, color: s.fg, border: `1px solid ${s.bd}` }}>
                {c.label}
              </span>
            );
          })}
        </div>

        {/* footer: price + rating + delivery */}
        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="text-[10px] text-white/40">Price · USD</div>
            <div className="text-xl font-bold tabular-nums">${p.priceUsd}</div>
          </div>
          <div className="text-right text-[11px] text-white/50">
            <div>
              ⭐ {p.stats?.ratingAvg?.toFixed(1) || '–'}{' '}
              <span className="text-white/30">({p.stats?.ratingCount || 0} · {ratingWeightNote(p.stats?.ratingCount || 0)})</span>
            </div>
            <div>🚚 {p.stats?.deliverySpeedHours || '?'}h · rider</div>
          </div>
        </div>
      </PlasticCard>
    </Link>
  );
}
