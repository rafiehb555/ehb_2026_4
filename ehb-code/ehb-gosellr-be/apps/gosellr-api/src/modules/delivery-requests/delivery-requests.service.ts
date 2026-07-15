import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  ConflictException,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  DeliveryRequestDocument,
  DeliveryRequestStatus,
  DELIVERY_REQUEST_TTL_MS,
} from './delivery-request.schema';
import { OrdersService } from '../orders/orders.service';
import { OrdersGateway } from '../orders/orders.gateway';
import { NotificationsService } from '../notifications/notifications.service';
import type { NotificationType } from '../notifications/notification.schema';

/**
 * Manages the seller → rider request/accept handshake that fronts the
 * existing `order.rider_id` assignment. The flow:
 *
 *   seller hits "Assign Rider"
 *      → POST /orders/:id/delivery-requests  (this service.create)
 *      → DeliveryRequest{status=pending, expires_at=+60s}
 *      → WS push "delivery_request:new" to rider room
 *
 *   rider accepts
 *      → POST /delivery-requests/:id/accept  (this service.accept)
 *      → order.rider_id locked via OrdersService.assignRiderInternal
 *      → status=accepted
 *      → WS push "delivery_request:accepted" to seller room
 *
 *   rider rejects / seller cancels / 60s timeout
 *      → status=rejected | cancelled | expired
 *      → WS push to the other party
 *
 * Order status itself is NOT advanced here. The rider still has to hit
 * "Picked" manually later, which triggers the existing
 * ready_for_delivery → picked transition in OrdersService.updateStatus.
 */
@Injectable()
export class DeliveryRequestsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DeliveryRequestsService.name);
  private sweepHandle: NodeJS.Timeout | null = null;
  private static readonly SWEEP_INTERVAL_MS = 10_000;

  constructor(
    private readonly prisma: PrismaService,
    private readonly ordersService: OrdersService,
    private readonly ordersGateway: OrdersGateway,
    private readonly notifications: NotificationsService,
  ) {}

  /**
   * Same fire-and-forget pattern as OrdersService.notify — persist a
   * notification row + push it over the WS, never throw.
   */
  private notify(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    link: string | null,
    metadata: Record<string, unknown> = {},
  ): void {
    void this.notifications
      .createSafe({ user_id: userId, type, title, message, link, metadata })
      .then((doc) => {
        if (doc) {
          this.ordersGateway.emitNotificationToUser(
            userId,
            this.notifications.toPublic(doc),
          );
        }
      })
      .catch(() => undefined);
  }

  // ── Lifecycle: periodic expiry sweep ───────────────────────────────────────
  onModuleInit() {
    this.sweepHandle = setInterval(
      () => void this.sweepExpired().catch((err) => this.logger.error(`sweep failed: ${String(err)}`)),
      DeliveryRequestsService.SWEEP_INTERVAL_MS,
    );
    // Don't keep the event loop alive just for this.
    this.sweepHandle.unref?.();
  }

  onModuleDestroy() {
    if (this.sweepHandle) clearInterval(this.sweepHandle);
  }

  // ── Commands ───────────────────────────────────────────────────────────────

  async create(params: {
    orderId: string;
    sellerId: string;
    riderUserId: string;
    riderJpsProfileId: string;
    riderDisplayName: string;
    deliveryFee: number;
  }): Promise<DeliveryRequestDocument> {
    // Verify the order exists, belongs to this seller, and is in the right state.
    const order = await this.ordersService.findById(params.orderId);
    if (!order) throw new NotFoundException('Order not found');
    if (order.owner_user_id !== params.sellerId) {
      throw new ForbiddenException('Not your order');
    }
    if (order.status !== 'ready_for_delivery') {
      throw new BadRequestException(
        `Order must be ready_for_delivery to assign a rider (current: ${order.status})`,
      );
    }
    if (order.rider_id) {
      throw new ConflictException('Order already has a rider assigned');
    }

    // Reject if there's already an open pending request on this order.
    const existing = await this.prisma.deliveryRequest.findFirst({
      where: { order_id: params.orderId, status: 'pending' },
    });
    if (existing) {
      throw new ConflictException(
        'A delivery request is already pending for this order. Cancel it before requesting another rider.',
      );
    }

    const now = new Date();
    const doc = await this.prisma.deliveryRequest.create({
      data: {
        order_id: params.orderId,
        owner_user_id: params.sellerId,
        rider_user_id: params.riderUserId,
        rider_jps_profile_id: params.riderJpsProfileId,
        rider_display_name: params.riderDisplayName,
        status: 'pending' as DeliveryRequestStatus,
        requested_at: now,
        expires_at: new Date(now.getTime() + DELIVERY_REQUEST_TTL_MS),
        delivery_fee: params.deliveryFee,
      },
    });

    this.emit('delivery_request:new', doc);

    // Notify the rider that they have a pending request.
    const shortId = params.orderId.slice(-8);
    this.notify(
      params.riderUserId,
      'delivery_request:new',
      'New delivery request',
      `Order #${shortId} · PKR ${params.deliveryFee.toLocaleString()} fee · 60s to accept`,
      `/dashboard/rider/requests`,
      { order_id: params.orderId, request_id: doc.id },
    );

    return doc;
  }

  async accept(requestId: string, riderUserId: string): Promise<DeliveryRequestDocument> {
    const req = await this.findOpenForRider(requestId, riderUserId);
    // Lock the order to this rider via the internal assignment path.
    await this.ordersService.assignRiderInternal(
      req.order_id,
      riderUserId,
      'Accepted via delivery request',
    );
    const saved = await this.prisma.deliveryRequest.update({
      where: { id: req.id },
      data: { status: 'accepted', responded_at: new Date() },
    });
    this.emit('delivery_request:accepted', saved);

    // Tell the seller their request was accepted.
    const shortId = saved.order_id.slice(-8);
    this.notify(
      saved.owner_user_id,
      'delivery_request:accepted',
      'Rider accepted',
      `${saved.rider_display_name} accepted the delivery request for order #${shortId}.`,
      `/dashboard/orders`,
      { order_id: saved.order_id, request_id: saved.id },
    );

    return saved;
  }

  async reject(
    requestId: string,
    riderUserId: string,
    reason?: string,
  ): Promise<DeliveryRequestDocument> {
    const req = await this.findOpenForRider(requestId, riderUserId);
    const saved = await this.prisma.deliveryRequest.update({
      where: { id: req.id },
      data: { status: 'rejected', responded_at: new Date(), reject_reason: reason ?? null },
    });
    this.emit('delivery_request:rejected', saved);

    const shortId = saved.order_id.slice(-8);
    this.notify(
      saved.owner_user_id,
      'delivery_request:rejected',
      'Rider declined',
      `${saved.rider_display_name} declined order #${shortId}. Pick another rider.`,
      `/dashboard/orders`,
      { order_id: saved.order_id, request_id: saved.id },
    );

    return saved;
  }

  async cancel(requestId: string, sellerId: string): Promise<DeliveryRequestDocument> {
    const req = await this.prisma.deliveryRequest.findUnique({ where: { id: requestId } });
    if (!req) throw new NotFoundException('Delivery request not found');
    if (req.owner_user_id !== sellerId) {
      throw new ForbiddenException('Not your request');
    }
    if (req.status !== 'pending') {
      throw new BadRequestException(`Cannot cancel a request in status "${req.status}"`);
    }
    const saved = await this.prisma.deliveryRequest.update({
      where: { id: req.id },
      data: { status: 'cancelled', responded_at: new Date() },
    });
    this.emit('delivery_request:cancelled', saved);

    const shortId = saved.order_id.slice(-8);
    this.notify(
      saved.rider_user_id,
      'delivery_request:cancelled',
      'Request withdrawn',
      `The seller cancelled their delivery request for order #${shortId}.`,
      `/dashboard/rider/requests`,
      { order_id: saved.order_id, request_id: saved.id },
    );

    return saved;
  }

  // ── Queries ────────────────────────────────────────────────────────────────

  /** What's open in the rider's inbox right now. */
  async listPendingForRider(riderUserId: string): Promise<DeliveryRequestDocument[]> {
    return this.prisma.deliveryRequest.findMany({
      where: {
        rider_user_id: riderUserId,
        status: 'pending',
        expires_at: { gt: new Date() },
      },
      orderBy: { requested_at: 'desc' },
    });
  }

  /** What's the live state of the seller's request on this order (if any). */
  async findActiveForOrder(orderId: string): Promise<DeliveryRequestDocument | null> {
    return this.prisma.deliveryRequest.findFirst({
      where: { order_id: orderId },
      orderBy: { created_at: 'desc' },
    });
  }

  async findById(requestId: string): Promise<DeliveryRequestDocument | null> {
    return this.prisma.deliveryRequest.findUnique({ where: { id: requestId } });
  }

  // ── Internals ──────────────────────────────────────────────────────────────

  private async findOpenForRider(
    requestId: string,
    riderUserId: string,
  ): Promise<DeliveryRequestDocument> {
    const req = await this.prisma.deliveryRequest.findUnique({ where: { id: requestId } });
    if (!req) throw new NotFoundException('Delivery request not found');
    if (req.rider_user_id !== riderUserId) {
      throw new ForbiddenException('This request is not addressed to you');
    }
    if (req.status !== 'pending') {
      throw new BadRequestException(`Request is already ${req.status}`);
    }
    if (req.expires_at <= new Date()) {
      // Lazy expiration on read — sweep will mark it persistently.
      const expired = await this.prisma.deliveryRequest
        .update({ where: { id: req.id }, data: { status: 'expired' } })
        .catch(() => ({ ...req, status: 'expired' as DeliveryRequestStatus }));
      this.emit('delivery_request:expired', expired as DeliveryRequestDocument);
      throw new BadRequestException('Request has expired');
    }
    return req;
  }

  private async sweepExpired(): Promise<void> {
    const cutoff = new Date();
    const expired = await this.prisma.deliveryRequest.findMany({
      where: { status: 'pending', expires_at: { lte: cutoff } },
      take: 100,
    });
    if (expired.length === 0) return;
    this.logger.log(`expiring ${expired.length} stale delivery request(s)`);
    for (const r of expired) {
      try {
        const saved = await this.prisma.deliveryRequest.update({
          where: { id: r.id },
          data: { status: 'expired', responded_at: cutoff },
        });
        this.emit('delivery_request:expired', saved);

        // Inform both parties the window closed.
        const shortId = saved.order_id.slice(-8);
        this.notify(
          saved.owner_user_id,
          'delivery_request:expired',
          'Request expired',
          `${saved.rider_display_name} didn't respond to order #${shortId} in 60 seconds.`,
          `/dashboard/orders`,
          { order_id: saved.order_id, request_id: saved.id },
        );
        this.notify(
          saved.rider_user_id,
          'delivery_request:expired',
          'Request missed',
          `You didn't respond to order #${shortId} in 60 seconds.`,
          `/dashboard/rider/requests`,
          { order_id: saved.order_id, request_id: saved.id },
        );
      } catch (err) {
        this.logger.warn(`could not expire ${r.id}: ${String(err)}`);
      }
    }
  }

  // ── WS bridge ──────────────────────────────────────────────────────────────

  private emit(
    event:
      | 'delivery_request:new'
      | 'delivery_request:accepted'
      | 'delivery_request:rejected'
      | 'delivery_request:expired'
      | 'delivery_request:cancelled',
    doc: DeliveryRequestDocument,
  ) {
    const payload = this.toPublic(doc);
    this.ordersGateway.emitDeliveryRequest(event, payload);
  }

  toPublic(doc: DeliveryRequestDocument) {
    return {
      id: doc.id,
      order_id: doc.order_id,
      owner_user_id: doc.owner_user_id,
      rider_user_id: doc.rider_user_id,
      rider_jps_profile_id: doc.rider_jps_profile_id,
      rider_display_name: doc.rider_display_name,
      status: doc.status,
      requested_at: doc.requested_at.toISOString(),
      expires_at: doc.expires_at.toISOString(),
      responded_at: doc.responded_at?.toISOString() ?? null,
      reject_reason: doc.reject_reason,
      delivery_fee: doc.delivery_fee,
    };
  }
}

export type DeliveryRequestPublic = ReturnType<DeliveryRequestsService['toPublic']>;
