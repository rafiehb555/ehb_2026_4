import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { ProductDocument, SqStatus } from './product.schema';
import { PssClientService } from '../pss-client/pss-client.service';
import { JpsClientService } from '../jps-client/jps-client.service';
import { FranchisesClientService } from '../franchises-client/franchises-client.service';
import { JpsProfilePublic } from '../../../../../libs/gosellr-types/src';

export interface CreateProductDto {
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
}

export interface UpdateProductDto {
  title?: string;
  description?: string;
  price?: number;
  category?: string;
  images?: string[];
  stock?: number;
  is_active?: boolean;
}

export interface GetProductsQuery {
  category?: string;
  page?: number;
  limit?: number;
  /** Free-text search across title + description */
  q?: string;
  /** Sort order. Defaults to `newest`. */
  sort?: 'newest' | 'popular' | 'price_asc' | 'price_desc';
  /** Filter by owner_user_id (used by brand-store pages). */
  owner_user_id?: string;
  /**
   * SQ status filter:
   *   'approved' (default) — only SQ-verified products
   *   'all'                — every active product, including pending/rejected/not_submitted
   */
  status?: 'approved' | 'all';
  /** Price range (inclusive). */
  min_price?: number;
  max_price?: number;
}

function getSqBadgeLabel(level: number | null): string {
  const map: Record<number, string> = {
    1: 'SQ1 · Iron',
    2: 'SQ2 · Bronze',
    3: 'SQ3 · Copper',
    4: 'SQ4 · Silver',
    5: 'SQ5 · Gold',
    6: 'SQ6 · Platinum',
    7: 'SQ7 · Titanium',
    8: 'SQ8 · Diamond',
    9: 'SQ9 · Obsidian',
    10: 'SQ10 · Mythic',
  };
  if (level === null) return '';
  return map[level] ?? `SQ${level}`;
}

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly pssClient: PssClientService,
    private readonly jpsClient: JpsClientService,
    private readonly franchisesClient: FranchisesClientService,
  ) {}

  // ── Public: products for buyers ──────────────────────────────────────────

  async getApprovedProducts(query: GetProductsQuery) {
    const {
      category, page = 1, limit = 20, q, sort = 'newest', owner_user_id,
      status = 'approved', min_price, max_price,
    } = query;
    const where: Prisma.ProductWhereInput = { is_active: true };
    if (status === 'approved') where.sq_status = 'approved';
    if (category) where.category = category;
    if (owner_user_id) {
      where.owner_user_id = owner_user_id;
    }
    if (q && q.trim().length > 0) {
      const term = q.trim();
      where.OR = [
        { title: { contains: term, mode: 'insensitive' } },
        { description: { contains: term, mode: 'insensitive' } },
      ];
    }
    // Price range (inclusive). `price` is indexed so the range stays fast.
    const priceRange: Prisma.FloatFilter = {};
    if (typeof min_price === 'number' && !Number.isNaN(min_price)) priceRange.gte = min_price;
    if (typeof max_price === 'number' && !Number.isNaN(max_price)) priceRange.lte = max_price;
    if (Object.keys(priceRange).length > 0) where.price = priceRange;

    const sortMap: Record<string, Prisma.ProductOrderByWithRelationInput[]> = {
      newest:     [{ sq_decided_at: 'desc' }, { created_at: 'desc' }],
      popular:    [{ sq_level: 'desc' }, { sq_decided_at: 'desc' }],
      price_asc:  [{ price: 'asc' }],
      price_desc: [{ price: 'desc' }],
    };
    const orderBy = sortMap[sort] ?? sortMap['newest'];

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { data, total, page, limit, total_pages: Math.ceil(total / limit) };
  }

  /**
   * Returns the distinct categories present in approved products,
   * with product counts. Used by the landing page Popular Categories carousel.
   */
  async getCategoriesWithCounts(): Promise<Array<{ name: string; count: number }>> {
    const grouped = await this.prisma.product.groupBy({
      by: ['category'],
      where: { is_active: true },
      _count: { _all: true },
    });
    const result = grouped
      .map((g) => ({ name: g.category, count: g._count._all }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    return result;
  }

  async getProductById(id: string): Promise<ProductDocument> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  /**
   * Buyer-facing product detail with the linked seller's JPS profile attached.
   * Returns the product object + an `owner` field (or null when JPS is
   * unavailable or the seller hasn't linked a profile).
   */
  async getProductByIdWithOwner(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    const [store, owner] = await Promise.all([
      this.getStoreForSeller(product.owner_user_id),
      this.getOwnerForSeller(product.owner_user_id),
    ]);
    return { ...product, store, owner };
  }

  /**
   * Buyer-safe view of the seller's STORE (GoSellr business profile).
   * Returns null when the seller has no profile (shouldn't happen for an
   * active product but the type is permissive for safety).
   */
  async getStoreForSeller(sellerUserId: string) {
    const seller = await this.prisma.store.findFirst({
      where: { user_id: sellerUserId },
      select: {
        business_name: true,
        business_category: true,
        business_type: true,
        store_description: true,
        store_logo_url: true,
        sq_status: true,
        sq_level: true,
        sq_badge_label: true,
      },
    });
    if (!seller) return null;
    return {
      business_name: seller.business_name,
      business_category: seller.business_category,
      business_type: seller.business_type,
      store_description: seller.store_description ?? '',
      store_logo_url: seller.store_logo_url ?? null,
      sq_status: seller.sq_status,
      sq_level: seller.sq_level ?? null,
      sq_badge_label: seller.sq_badge_label ?? null,
    };
  }

  /**
   * Buyer-facing browse list with a compact owner summary on each item.
   * One JPS public-profile lookup per UNIQUE seller in the page (cached
   * 5 min in jps-client) — typical 20-item page hits at most ~20 ids,
   * usually far fewer thanks to repeat sellers.
   */
  async getApprovedProductsWithOwner(query: GetProductsQuery) {
    const result = await this.getApprovedProducts(query);
    const sellerUserIds = Array.from(
      new Set(
        result.data
          .map((p) => p.owner_user_id ?? '')
          .filter(Boolean),
      ),
    );
    if (sellerUserIds.length === 0) return result;

    const sellers = await this.prisma.store.findMany({
      where: { user_id: { in: sellerUserIds } },
      select: { user_id: true, jps_profile_id: true },
    });
    const userIdToJpsProfileId = new Map(
      sellers
        .filter((s) => s.jps_profile_id)
        .map((s) => [s.user_id, s.jps_profile_id as string]),
    );

    const profileIds = Array.from(new Set(userIdToJpsProfileId.values()));
    const profiles = await this.jpsClient.getManyPublic(profileIds);

    // Also pull each seller's compact store summary (business name + badge)
    // so the card shows the real store name instead of "Owner's Store".
    const sellerStores = await this.prisma.store.findMany({
      where: { user_id: { in: sellerUserIds } },
      select: {
        user_id: true,
        business_name: true,
        business_category: true,
        sq_badge_label: true,
        sq_status: true,
      },
    });
    const userIdToStore = new Map(
      sellerStores.map((s) => [
        s.user_id,
        {
          business_name: s.business_name,
          business_category: s.business_category,
          sq_badge_label: s.sq_badge_label ?? null,
          sq_status: s.sq_status,
        },
      ]),
    );

    const data = result.data.map((p) => {
      const sid = p.owner_user_id ?? '';
      const jpsId = userIdToJpsProfileId.get(sid);
      const full = jpsId ? profiles[jpsId] : undefined;
      const owner_summary = full
        ? {
            id: full.id,
            display_name: full.display_name,
            sq_badge_label: full.sq_badge_label,
            is_verified: full.is_verified,
          }
        : null;
      const store_summary = userIdToStore.get(sid) ?? null;
      return { ...p, owner_summary, store_summary };
    });

    return { ...result, data };
  }

  // ── Store: own products ──────────────────────────────────────────────────

  async getMyProducts(sellerId: string, query: GetProductsQuery) {
    const { page = 1, limit = 20 } = query;
    const where: Prisma.ProductWhereInput = { owner_user_id: sellerId };

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { data, total, page, limit, total_pages: Math.ceil(total / limit) };
  }

  // ── Create ────────────────────────────────────────────────────────────────

  async createProduct(sellerId: string, dto: CreateProductDto): Promise<ProductDocument> {
    // ── Store existence guard ────────────────────────────────────────────
    // The JPS profile linkage check was deliberately removed: sellers can
    // upload products even with a missing, draft, or unverified JPS profile.
    // The buyer-facing detail page already renders gracefully when no profile
    // is linked (owner card hides — see `getOwnerForSeller` below). Verified
    // profiles still unlock the SQ badges on product cards / detail.
    const seller = await this.prisma.store.findFirst({
      where: { user_id: sellerId },
    });
    if (!seller) {
      throw new NotFoundException('Store profile not found — register as seller first');
    }

    return this.prisma.product.create({
      data: {
        title: dto.title,
        description: dto.description,
        price: dto.price,
        category: dto.category,
        images: dto.images,
        stock: dto.stock,
        owner_user_id: sellerId,
        sq_status: 'not_submitted' as SqStatus,
      },
    });
  }

  /**
   * Hydrate a product (or list of products) with the linked seller's
   * JPS profile public view, so buyers see "Owner: <name> · SQ5".
   * Returns null when no profile is linked or JPS is unavailable.
   */
  async getOwnerForSeller(sellerUserId: string): Promise<JpsProfilePublic | null> {
    const seller = await this.prisma.store.findFirst({
      where: { user_id: sellerUserId },
      select: { jps_profile_id: true },
    });
    if (!seller?.jps_profile_id) return null;
    return this.jpsClient.getProfilePublic(seller.jps_profile_id);
  }

  // ── Update ────────────────────────────────────────────────────────────────

  async updateProduct(
    id: string,
    sellerId: string,
    dto: UpdateProductDto,
  ): Promise<ProductDocument> {
    const product = await this.getProductById(id);
    if (product.owner_user_id !== sellerId) {
      throw new ForbiddenException('You can only edit your own products');
    }
    return this.prisma.product.update({
      where: { id },
      data: { ...dto },
    });
  }

  // ── Submit for SQ ─────────────────────────────────────────────────────────

  async submitForSQ(productId: string, sellerId: string) {
    const product = await this.getProductById(productId);

    if (product.owner_user_id !== sellerId) {
      throw new ForbiddenException('You can only submit your own products');
    }

    const allowedStatuses: SqStatus[] = ['not_submitted', 'rejected', 'changes_requested'];
    if (!allowedStatuses.includes(product.sq_status as SqStatus)) {
      throw new BadRequestException(
        `Cannot submit: product SQ status is "${product.sq_status}". ` +
        `Only not_submitted or rejected products can be submitted.`,
      );
    }

    // Resolve the sub-franchise covering this store's territory so PSS can route
    // a 'franchise' decision to the right franchise dashboard (best-effort).
    //
    // NOTE: `sellerId` here is the seller's USER id (req.user.id) — the same value
    // stored on product.owner_user_id. Stores are registered with the franchises
    // service under the Store row's id (store.service.notifyStoreRegistered uses
    // `store_id: saved.id`), NOT the user id. So resolve the Store row first and
    // look it up by seller.id; otherwise lookupByStore misses, franchise_id is
    // never attached, and PSS falls back to the (invisible) PSS-admin queue
    // instead of the covering franchise dashboard.
    const sellerRow = await this.prisma.store.findFirst({
      where: { user_id: sellerId },
      select: { id: true },
    });
    const franchiseLookup = sellerRow
      ? await this.franchisesClient.lookupByStore(sellerRow.id)
      : null;
    const franchiseId = franchiseLookup?.sub?.id;

    const entityData: Record<string, unknown> = {
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      images: product.images,
      stock: product.stock,
      owner_user_id: sellerId,
      area: 'lahore',
      ...(franchiseId ? { franchise_id: franchiseId } : {}),
    };

    const result = await this.pssClient.submitForSQ(
      productId,
      sellerId,
      'product',
      entityData,
      product.category,
    );

    const pssUnavailable =
      'error' in result && (result as { error?: string }).error === 'PSS unavailable';

    if (!result.success && !pssUnavailable) {
      throw new BadRequestException(
        (result as { error?: string }).error ?? result.message ?? 'PSS submission failed',
      );
    }

    await this.prisma.product.update({
      where: { id: productId },
      data: {
        sq_status: 'pending',
        sq_request_id: (!pssUnavailable && result.sq_request_id)
          ? result.sq_request_id
          : null,
      },
    });

    if (pssUnavailable) {
      this.logger.warn(
        `Product ${productId} marked pending locally — PSS unavailable at submission time`,
      );
      return {
        sq_request_id: null,
        status: 'pending',
        message:
          'Submitted for approval. PSS is temporarily unreachable — ' +
          'your request will be processed once connectivity is restored.',
      };
    }

    this.logger.log(`Product ${productId} submitted for SQ: req=${result.sq_request_id ?? 'n/a'}`);

    return {
      sq_request_id: result.sq_request_id,
      status: 'pending',
      message: result.message ?? 'SQ request submitted successfully',
    };
  }

  // ── Get SQ Status ─────────────────────────────────────────────────────────

  async getSQStatus(productId: string, sellerId: string) {
    const product = await this.getProductById(productId);
    if (product.owner_user_id !== sellerId) {
      throw new ForbiddenException('You can only check status of your own products');
    }

    const pssStatus = await this.pssClient.getSQStatus(productId);

    const pssOk = !('error' in pssStatus);
    if (pssOk) {
      const synced = await this.syncFromPss(product, pssStatus as {
        status: string;
        sq_level: number | null;
        approved_at?: string;
        rejected_at?: string;
        rejection_reason?: string;
        badge_label?: string;
        message?: string;
        requested_items?: string[];
      });
      if (synced) {
        this.logger.log(
          `Refresh-status reconciled product ${productId}: ` +
          `local "${synced.from}" → PSS "${synced.to}"`,
        );
      }
    } else {
      const reason = (pssStatus as { error?: string }).error;
      if (reason === 'not_found') {
        // Expected when the product isn't in PSS yet (not submitted) — not a fault.
        this.logger.debug(
          `Refresh-status: product ${productId} not in PSS yet — ` +
          `keeping local sq_status="${product.sq_status}"`,
        );
      } else {
        this.logger.warn(
          `Refresh-status: PSS unavailable for product ${productId} — ` +
          `keeping local sq_status="${product.sq_status}"`,
        );
      }
    }

    // Re-read so the response reflects any sync performed above.
    const fresh = await this.prisma.product.findUnique({ where: { id: productId } });
    return {
      product_sq_status: fresh?.sq_status ?? product.sq_status,
      pss_status: pssStatus,
    };
  }

  // ── PSS sync helper ───────────────────────────────────────────────────────

  private async syncFromPss(
    product: ProductDocument,
    pss: {
      status: string;
      sq_level: number | null;
      approved_at?: string;
      rejected_at?: string;
      rejection_reason?: string;
      badge_label?: string;
      message?: string;
      requested_items?: string[];
    },
  ): Promise<{ from: SqStatus; to: SqStatus } | null> {
    const prev = product.sq_status as SqStatus;
    let next: SqStatus | null = null;

    if (pss.status === 'approved' || pss.status === 'conditional') {
      next = 'approved';
    } else if (pss.status === 'rejected') {
      next = 'rejected';
    } else if (pss.status === 'pending') {
      next = 'pending';
    } else if (pss.status === 'pending_franchise') {
      next = 'pending_franchise';
    } else if (pss.status === 'pending_edr') {
      next = 'pending_edr';
    } else if (pss.status === 'changes_requested') {
      next = 'changes_requested';
    } else {
      return null;
    }

    if (prev === next) {
      if (next === 'approved' && product.sq_level !== pss.sq_level) {
        await this.prisma.product.update({
          where: { id: product.id },
          data: {
            sq_level: pss.sq_level,
            sq_badge_label: pss.badge_label ?? getSqBadgeLabel(pss.sq_level),
          },
        });
      }
      return null;
    }

    if (next === 'approved') {
      await this.prisma.product.update({
        where: { id: product.id },
        data: {
          sq_status: next,
          sq_level: pss.sq_level,
          sq_badge_label: pss.badge_label ?? getSqBadgeLabel(pss.sq_level),
          sq_decided_at: pss.approved_at ? new Date(pss.approved_at) : new Date(),
          sq_rejection_reason: null,
        },
      });
    } else if (next === 'rejected') {
      await this.prisma.product.update({
        where: { id: product.id },
        data: {
          sq_status: next,
          sq_level: null,
          sq_badge_label: null,
          sq_rejection_reason: pss.rejection_reason ?? null,
          sq_decided_at: pss.rejected_at ? new Date(pss.rejected_at) : new Date(),
        },
      });
    } else if (next === 'changes_requested') {
      await this.prisma.product.update({
        where: { id: product.id },
        data: {
          sq_status: next,
          sq_rejection_reason: pss.message ?? null,
          sq_resubmit_items: pss.requested_items ?? [],
          sq_decided_at: new Date(),
        },
      });
    } else {
      await this.prisma.product.update({
        where: { id: product.id },
        data: { sq_status: next },
      });
    }

    return { from: prev, to: next };
  }

  // ── Webhook handler ───────────────────────────────────────────────────────

  async updateSqFromWebhook(
    productId: string,
    _event: string,
    decision: string,
    sqLevel: number | null,
    rejectionReason: string | null | undefined,
    decidedAt: string | undefined,
  ): Promise<void> {
    let product: ProductDocument | null = null;
    try {
      product = await this.prisma.product.findUnique({ where: { id: productId } });
    } catch {
      // Malformed id (e.g. non-UUID) — treat as unknown product, same as the
      // previous ObjectId.isValid guard.
      this.logger.warn('Webhook for invalid product id ignored: ' + productId);
      return;
    }
    if (!product) {
      this.logger.warn('Webhook for unknown product ignored: ' + productId);
      return;
    }
    const synced = await this.syncFromPss(product, {
      status: decision,
      sq_level: sqLevel,
      approved_at: decision === 'approved' ? decidedAt : undefined,
      rejected_at: decision === 'rejected' ? decidedAt : undefined,
      rejection_reason: rejectionReason ?? undefined,
    });
    if (synced) {
      this.logger.log('Webhook applied to product ' + productId + ': ' + synced.from + ' to ' + synced.to);
    }
  }
}
