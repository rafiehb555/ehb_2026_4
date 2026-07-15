'use client';

/**
 * /ai-marketplace — EHB AI Marketplace
 *
 * Redesigned (2026-07-03): merged the living single-file prototype
 * (EHB-AI-MARKETPLACE.html — 38 industries, entity catalog, PSS/CRB/DMO trust
 * chips, JPS, refill cycles) WITH the legacy AI-service catalog (Resume, Tutor,
 * Business, Lawyer, Diagnosis, Fraud, Recommender → /ai-marketplace/[service]).
 *
 * The prototype is served fresh by the /ai-marketplace/embed route handler and
 * shown full-screen here under the site nav. Legacy React page backed up at
 * backup/ai-marketplace-page-2026-07-03/.
 */

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function MarketplaceFrame() {
  const sp = useSearchParams();
  const qs = sp.toString();
  const src = '/ai-marketplace/embed' + (qs ? `?${qs}` : '');
  return (
    <iframe
      src={src}
      title="EHB AI Marketplace"
      style={{
        width: '100%',
        height: 'calc(100vh - 60px)',
        border: 'none',
        display: 'block',
        background: '#F1F5F9',
      }}
    />
  );
}

export default function AiMarketplacePage() {
  return (
    <>
      <Suspense fallback={<div style={{ padding: 40, color: '#64748B' }}>Loading marketplace…</div>}>
        <MarketplaceFrame />
      </Suspense>
    </>
  );
}
