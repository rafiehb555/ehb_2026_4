'use client';

import { useState } from 'react';
import { useGetMyOrdersQuery, useUpdateOrderStatusMutation } from '@/lib/store/api/orders.api';
import type { Order, OrderStatus } from '@/lib/store/api/orders.api';
import { AssignRiderModal } from '@/components/seller/AssignRiderModal';
import { DeliveryRequestStatus } from '@/components/seller/DeliveryRequestStatus';
import { useOrdersSocket } from '@/lib/hooks/useOrdersSocket';
import { PageHeader, IconTile, SoftBadge, EmptyState, type Tone } from '@/components/seller/page-kit';
import { Package, MapPin } from 'lucide-react';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';
import { toast } from '@/components/ui/toaster';

const TONE: Record<string, Tone> = {
  pending: 'warning',
  confirmed: 'accent',
  ready_for_delivery: 'accent',
  picked: 'accent',
  out_for_delivery: 'accent',
  delivered: 'success',
  cancelled: 'danger',
};

const SELLER_ACTIONS: Record<string, OrderStatus | null> = {
  pending: 'confirmed',
  confirmed: 'ready_for_delivery',
  ready_for_delivery: null,
  picked: null,
  out_for_delivery: null,
  delivered: null,
  cancelled: null,
};

const ACTION_LABELS: Record<string, string> = {
  confirmed: 'Confirm order',
  ready_for_delivery: 'Mark ready for pickup',
};

export default function SellerOrdersPage() {
  const { data: orders = [], isLoading, isError, error, refetch } = useGetMyOrdersQuery();
  const [updateStatus] = useUpdateOrderStatusMutation();
  const [filter, setFilter] = useState<string>('all');
  const [busy, setBusy] = useState<string | null>(null);
  const [assignFor, setAssignFor] = useState<Order | null>(null);

  useOrdersSocket();

  const statuses = [
    'all', 'pending', 'confirmed', 'ready_for_delivery',
    'picked', 'out_for_delivery', 'delivered', 'cancelled',
  ];
  const countFor = (s: string) => (s === 'all' ? orders.length : orders.filter((o) => o.status === s).length);
  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  async function advance(order: Order) {
    const next = SELLER_ACTIONS[order.status];
    if (!next) return;
    setBusy(order.id);
    try {
      await updateStatus({ id: order.id, status: next }).unwrap();
      toast({
        title: next === 'confirmed' ? 'Order confirmed' : 'Order updated',
        description: `Order #${order.id.slice(-8).toUpperCase()} is now "${next.replace(/_/g, ' ')}".`,
      });
    } catch (e) {
      toast({
        title: 'Couldn’t update order',
        description: getErrorMessage(e),
        variant: 'destructive',
      });
    } finally {
      setBusy(null);
      refetch();
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Orders" subtitle="Confirm, prepare and dispatch your customer orders." />

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => {
          const on = filter === s;
          const n = countFor(s);
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold capitalize transition-colors ${
                on
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'border border-border bg-card text-muted-foreground hover:bg-surface-alt hover:text-foreground'
              }`}
            >
              {s.replace(/_/g, ' ')}
              {n > 0 && <span className={on ? 'text-white/80' : 'text-neutral-400'}>{n}</span>}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="grid gap-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-surface-muted" />)}
        </div>
      ) : isError && orders.length === 0 ? (
        <ErrorState title="Couldn’t load orders" message={getErrorMessage(error)} onRetry={refetch} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Package} title="No orders found" hint="Orders matching this filter will show up here." />
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const nextAction = SELLER_ACTIONS[order.status];
            const showRiderWidget = order.status === 'ready_for_delivery';
            const tone = TONE[order.status] ?? 'neutral';
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <IconTile icon={Package} tone={tone} className="h-11 w-11" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-foreground">#{order.id.slice(-8).toUpperCase()}</span>
                        <SoftBadge tone={tone} dot>{order.status.replace(/_/g, ' ')}</SoftBadge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''} · <span className="font-semibold text-foreground">PKR {order.total.toLocaleString()}</span>
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {order.delivery_address.area}, {order.delivery_address.city}
                      </p>
                    </div>
                  </div>

                  {showRiderWidget ? (
                    <DeliveryRequestStatus orderId={order.id} onClickAssign={() => setAssignFor(order)} />
                  ) : nextAction && ACTION_LABELS[nextAction] ? (
                    <button
                      onClick={() => advance(order)}
                      disabled={busy === order.id}
                      className="whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-600 disabled:opacity-50"
                    >
                      {busy === order.id ? '…' : ACTION_LABELS[nextAction]}
                    </button>
                  ) : null}
                </div>

                <div className="mt-4 space-y-1.5 rounded-xl bg-surface-alt/70 p-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.product_name} × {item.quantity}</span>
                      <span className="font-medium text-foreground">PKR {item.subtotal.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {assignFor && (
        <AssignRiderModal
          open={!!assignFor}
          onOpenChange={(open) => !open && setAssignFor(null)}
          orderId={assignFor.id}
          orderArea={`${assignFor.delivery_address.area}, ${assignFor.delivery_address.city}`}
        />
      )}
    </div>
  );
}
