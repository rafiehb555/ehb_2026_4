'use client';

import { Building2, ChevronUp, Crown, ExternalLink, Globe, MapPin, Network, Store } from 'lucide-react';
import {
  useGetMyFranchiseQuery,
  type FranchiseSummary,
  type FranchiseLevel,
  type FranchiseStatus,
} from '@/lib/store/api/store.api';
import { PageHeader, IconTile, SoftBadge, type Tone } from '@/components/seller/page-kit';

/** ISO 3166-1 alpha-2 -> English country name (e.g. "PK" -> "Pakistan"). */
function countryName(iso2: string): string {
  const code = (iso2 ?? '').toUpperCase().trim();
  if (!/^[A-Z]{2}$/.test(code)) return iso2;
  try {
    const name = new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
    return name && name !== code && !/^Unknown/i.test(name) ? name : code;
  } catch {
    return code;
  }
}

export default function MyFranchisePage() {
  const { data, isLoading, isError } = useGetMyFranchiseQuery();
  const franchisesFrontend =
    process.env.NEXT_PUBLIC_FRANCHISES_FRONTEND_URL ?? 'http://localhost:4010';

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-3xl bg-surface-muted" />;
  }
  if (isError || !data) {
    return (
      <p className="text-sm text-destructive">
        Could not load franchise info. Make sure GoSellr backend is running.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Franchise"
        subtitle="The franchise hierarchy your store belongs to — your Sub franchise at the bottom, with the parent Corporate and Master above it."
      />

      <SellerSummary
        businessName={data.seller.business_name}
        location={data.seller.store_location}
      />

      {!data.has_store_location && (
        <LinkState
          title="No store location on file"
          body="Your seller profile does not have a store location yet. Franchise auto-creation only runs when a store has coordinates. Update your profile in Settings and re-submit to be linked to a franchise."
        />
      )}

      {data.has_store_location && !data.hierarchy && (
        <LinkState
          title="Waiting to be linked"
          body="Your store has coordinates, but the franchise system has not assigned it yet. This can happen if the franchise service was offline at registration time. Try again shortly, or contact EHB support."
        />
      )}

      {data.hierarchy && (
        <div className="space-y-3">
          {data.hierarchy.country && (
            <>
              <HierarchyCard level="country" franchise={data.hierarchy.country} detailHref={`${franchisesFrontend}/franchises/${data.hierarchy.country.id}`} />
              <ChainConnector />
            </>
          )}
          {data.hierarchy.master && (
            <HierarchyCard level="master" franchise={data.hierarchy.master} detailHref={`${franchisesFrontend}/franchises/${data.hierarchy.master.id}`} />
          )}
          {data.hierarchy.master && data.hierarchy.corporate && <ChainConnector />}
          {data.hierarchy.corporate && (
            <HierarchyCard level="corporate" franchise={data.hierarchy.corporate} detailHref={`${franchisesFrontend}/franchises/${data.hierarchy.corporate.id}`} />
          )}
          {data.hierarchy.corporate && <ChainConnector />}
          <HierarchyCard level="sub" franchise={data.hierarchy.sub} detailHref={`${franchisesFrontend}/franchises/${data.hierarchy.sub.id}`} isMine />
        </div>
      )}
    </div>
  );
}

// ── pieces ────────────────────────────────────────────────────────────────────

function SellerSummary({
  businessName,
  location,
}: {
  businessName: string;
  location: { coordinates: [number, number] } | null;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
      <IconTile icon={Store} tone="accent" />
      <div className="min-w-0">
        <p className="font-bold text-foreground">{businessName}</p>
        {location && (
          <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {location.coordinates[1].toFixed(4)}, {location.coordinates[0].toFixed(4)}
          </p>
        )}
      </div>
    </div>
  );
}

function HierarchyCard({
  level,
  franchise,
  detailHref,
  isMine = false,
}: {
  level: FranchiseLevel;
  franchise: FranchiseSummary;
  detailHref: string;
  isMine?: boolean;
}) {
  const Icon =
    level === 'country' ? Globe : level === 'master' ? Crown : level === 'corporate' ? Network : Building2;
  const labelMap: Record<FranchiseLevel, string> = {
    sub: 'Sub Franchise (your store)',
    corporate: 'Parent Corporate Franchise',
    master: 'Master Franchise',
    country: 'Country Franchise',
  };
  return (
    <a
      href={detailHref}
      target="_blank"
      rel="noreferrer"
      className={`block rounded-2xl border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-md ${
        isMine ? 'border-accent/40 ring-1 ring-accent/20' : 'border-border'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <IconTile icon={Icon} tone={isMine ? 'accent' : 'neutral'} />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-neutral-400">{labelMap[level]}</p>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-foreground">{franchise.display_name ?? franchise.name}</p>
              {franchise.code && (
                <span className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{franchise.code}</span>
              )}
              {isMine && <SoftBadge tone="accent">Your store</SoftBadge>}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <StatusBadge status={franchise.status} />
              <span>Region: <span className="font-medium text-foreground">{level === 'country' ? `${franchise.region} · ${countryName(franchise.region)}` : franchise.region}</span></span>
              <span>Radius: {franchise.radius_km} km</span>
              {level === 'sub' ? <span>Stores: {franchise.store_count}</span> : <span>Children: {franchise.child_count}</span>}
            </div>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>
    </a>
  );
}

function ChainConnector() {
  return (
    <div className="flex justify-center text-neutral-300">
      <ChevronUp className="h-4 w-4" />
    </div>
  );
}

function LinkState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface-alt/50 p-6 text-center">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: FranchiseStatus }) {
  const tone: Record<FranchiseStatus, Tone> = {
    'Auto-Created': 'neutral',
    Available: 'accent',
    Assigned: 'warning',
    Active: 'success',
  };
  return <SoftBadge tone={tone[status]} dot>{status}</SoftBadge>;
}
