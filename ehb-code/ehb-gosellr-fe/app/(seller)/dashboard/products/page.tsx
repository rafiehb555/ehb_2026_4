'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetMyProductsQuery, useSubmitForSQMutation } from '@/lib/store/api/products.api';
import { toast } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { SqStatusPill } from '@/components/sq/sq-status-pill';
import { SqBadge } from '@/components/sq/sq-badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPrice } from '@/lib/utils';
import { Plus, Send, Package } from 'lucide-react';
import { PageHeader, IconTile, EmptyState, PrimaryLink } from '@/components/seller/page-kit';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';

const SQ_STATUSES: Array<{ value: string; label: string }> = [
  { value: 'all', label: 'All Statuses' },
  { value: 'not_submitted', label: 'Not Submitted' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export default function MyProductsPage() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, refetch } = useGetMyProductsQuery({ page, limit: 20 });
  const [submitSQ, { isLoading: isSubmitting }] = useSubmitForSQMutation();

  const products = (data?.data ?? []).filter(
    (p) => filterStatus === 'all' || p.sq_status === filterStatus,
  );

  const handleSubmit = async (id: string, title: string) => {
    try {
      await submitSQ(id).unwrap();
      toast({ title: 'Submitted!', description: `"${title}" sent for SQ approval` });
      refetch();
    } catch (err: unknown) {
      const e = err as { data?: { message?: string } };
      toast({ title: 'Submission failed', description: e?.data?.message ?? 'Try again', variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Products"
        subtitle="Manage your catalog and submit items for SQ approval."
        action={
          <PrimaryLink href="/dashboard/products/new">
            <Plus className="h-4 w-4" /> Add Product
          </PrimaryLink>
        }
      />

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-48 rounded-xl">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            {SQ_STATUSES.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="rounded-pill bg-surface-alt px-3 py-1 text-xs font-semibold text-muted-foreground">
          {products.length} product{products.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-44 w-full rounded-2xl" />)}
        </div>
      ) : isError && products.length === 0 ? (
        <ErrorState title="Couldn’t load your products" message={getErrorMessage(error)} onRetry={refetch} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products found"
          hint="Add your first product to start selling on GoSellr."
          action={<PrimaryLink href="/dashboard/products/new"><Plus className="h-4 w-4" /> Add Product</PrimaryLink>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((p) => {
            const canSubmit = p.sq_status === 'not_submitted' || p.sq_status === 'rejected' || p.sq_status === 'changes_requested';
            return (
              <div
                key={p.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <IconTile icon={Package} tone="accent" />
                    <div className="min-w-0">
                      <p className="truncate font-bold text-foreground">{p.title}</p>
                      <p className="text-xs capitalize text-muted-foreground">{p.category}</p>
                    </div>
                  </div>
                  <SqBadge level={p.sq_level} label={p.sq_badge_label} size="sm" />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-foreground">{formatPrice(p.price)}</span>
                  <SqStatusPill status={p.sq_status} />
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
                  <Link href={`/dashboard/products/${p.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full rounded-lg">View details</Button>
                  </Link>
                  {canSubmit && (
                    <Button
                      size="sm"
                      className="rounded-lg"
                      disabled={isSubmitting}
                      onClick={() => handleSubmit(p.id, p.title)}
                    >
                      <Send className="mr-1 h-3 w-3" /> Submit SQ
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {data && data.total_pages > 1 && (
        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" className="rounded-lg" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
          <span className="text-sm text-muted-foreground">{page} / {data.total_pages}</span>
          <Button variant="outline" size="sm" className="rounded-lg" disabled={page >= data.total_pages} onClick={() => setPage((p) => p + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}
