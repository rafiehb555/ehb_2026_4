import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchiseService } from '../franchise/franchise.service';
import { FranchiseDocument } from '../franchise/franchise.schema';
import { StoreLinkService } from '../store-link/store-link.service';
import { StoreLinkDocument } from '../store-link/store-link.schema';

export interface CatalogListPayload {
  country: FranchiseDocument[];
  master: FranchiseDocument[];
  corporate: FranchiseDocument[];
  sub: FranchiseDocument[];
  counts: { country: number; master: number; corporate: number; sub: number; total: number };
  /**
   * Franchise _ids that currently have a pending purchase request. Used by the
   * landing page to badge cards as "Pending review" without doing one round
   * trip per card.
   */
  pending_request_franchise_ids: string[];
}

export interface CatalogDetailPayload {
  franchise: FranchiseDocument;
  /** Ordered from the immediate parent up to the root. Empty for a Corporate. */
  parents: FranchiseDocument[];
  /** Direct child Corporates (only populated when the franchise is a Country). */
  child_corporates?: FranchiseDocument[];
  /** Direct child Masters (only populated when the franchise is a Corporate). */
  child_masters: FranchiseDocument[];
  /**
   * Direct child Subs:
   *   - franchise is Master    -> its Subs
   *   - franchise is Corporate -> every Sub under each of its Masters
   *   - franchise is Sub       -> []
   */
  child_subs: FranchiseDocument[];
  /** All store_links sitting under this franchise's subtree. */
  stores: StoreLinkDocument[];
  /** Whether the franchise is publicly available to buy (no owner + no pending request). */
  is_available_for_purchase: boolean;
  /**
   * True when an admin-pending purchase request exists for this franchise.
   * Used by the UI to disable the Buy button for everyone (one buyer at a
   * time — no races between two visitors clicking Buy on the same row).
   */
  has_pending_request: boolean;
  /**
   * Set when the franchise has been bought via the purchase flow (admin
   * approved). null otherwise. Used to surface "Owned by …" on the public
   * detail page.
   */
  buyer: { name: string; email: string } | null;
}

/**
 * Store-centric lookup payload — what a single store needs to know about its
 * place in the network. Returned by GET /catalog/stores/:store_id and consumed
 * by GoSellr's "My Franchise" page in the seller dashboard.
 */
export interface StoreLookupPayload {
  store: StoreLinkDocument;
  sub: FranchiseDocument;
  /** Middle layer in the new hierarchy — direct parent of the Sub. */
  master: FranchiseDocument | null;
  /** Top of the territory — grandparent of the Sub. */
  corporate: FranchiseDocument | null;
  /** Tree root - the country the store's franchise belongs to. */
  country: FranchiseDocument | null;
}

/**
 * CatalogService - public, unauthenticated read surface for the landing page
 * and the franchise detail page. Returns hierarchy bundles so the frontend
 * doesn't have to chain dependent fetches.
 */
@Injectable()
export class CatalogService {
  constructor(
    private readonly franchiseService: FranchiseService,
    private readonly storeLinkService: StoreLinkService,
    private readonly prisma: PrismaService,
  ) {}

  async list(): Promise<CatalogListPayload> {
    const all = await this.franchiseService.findAll({});
    const country = all.filter((f) => f.level === 'country');
    const master = all.filter((f) => f.level === 'master');
    const corporate = all.filter((f) => f.level === 'corporate');
    const sub = all.filter((f) => f.level === 'sub');

    // Single distinct query pulls every franchise_id with an open request so
    // the UI can paint "Pending review" badges without N round trips.
    const pendingRows = await this.prisma.purchaseRequest.findMany({
      where: { status: 'pending' },
      distinct: ['franchise_id'],
      select: { franchise_id: true },
    });
    const pendingIds = pendingRows.map((r) => r.franchise_id);

    return {
      country,
      master,
      corporate,
      sub,
      counts: {
        country: country.length,
        master: master.length,
        corporate: corporate.length,
        sub: sub.length,
        total: all.length,
      },
      pending_request_franchise_ids: pendingIds.map(String),
    };
  }

  async detail(id: string): Promise<CatalogDetailPayload> {
    const franchise = await this.franchiseService.findById(id);

    // ── Walk up the parent chain (immediate parent first) ─────────────────
    const parents: FranchiseDocument[] = [];
    let cursor: FranchiseDocument | null = franchise;
    while (cursor && cursor.parent_id) {
      const parent: FranchiseDocument | null = await this.franchiseService
        .findById(cursor.parent_id)
        .catch(() => null);
      if (!parent) break;
      parents.push(parent);
      cursor = parent;
    }

    // ── Walk down the tree by level ───────────────────────────────────────
    let child_corporates: FranchiseDocument[] = [];
    let child_masters: FranchiseDocument[] = [];
    let child_subs: FranchiseDocument[] = [];
    let stores: StoreLinkDocument[] = [];
    const idStr = franchise.id;

    if (franchise.level === 'country') {
      // Tree root: child Corporates -> Masters -> Subs -> stores.
      child_corporates = await this.franchiseService.findChildren(idStr);
      for (const c of child_corporates) {
        const masters = await this.franchiseService.findChildren(c.id);
        child_masters.push(...masters);
      }
      for (const m of child_masters) {
        const subs = await this.franchiseService.findChildren(m.id);
        child_subs.push(...subs);
      }
      for (const s of child_subs) {
        const links = await this.storeLinkService.findByFranchise(s.id);
        stores.push(...links);
      }
    } else if (franchise.level === 'corporate') {
      // Top of territory: child Masters -> grandchild Subs -> great-grandchild stores.
      child_masters = await this.franchiseService.findChildren(idStr);
      for (const m of child_masters) {
        const subs = await this.franchiseService.findChildren(m.id);
        child_subs.push(...subs);
      }
      for (const s of child_subs) {
        const links = await this.storeLinkService.findByFranchise(s.id);
        stores.push(...links);
      }
    } else if (franchise.level === 'master') {
      // Middle layer: direct child Subs + their stores.
      child_subs = await this.franchiseService.findChildren(idStr);
      for (const s of child_subs) {
        const links = await this.storeLinkService.findByFranchise(s.id);
        stores.push(...links);
      }
    } else {
      stores = await this.storeLinkService.findByFranchise(idStr);
    }

    if (!franchise) throw new NotFoundException(`Franchise ${id} not found`);

    // One pending purchase request locks the franchise for everyone else.
    const pending = await this.prisma.purchaseRequest.count({
      where: { franchise_id: idStr, status: 'pending' },
    });
    const has_pending_request = pending > 0;

    const hasOwner = franchise.owner_id !== null || franchise.owner_email !== null;
    const isAvailableStatus =
      franchise.status === 'Auto-Created' || franchise.status === 'Available';

    // Buyer info, surfaced once the franchise has been bought through the
    // purchase flow. Falls back to email-only when the franchise was
    // assigned the old way (EHB SSO).
    const buyer =
      franchise.owner_email
        ? {
            name: franchise.owner_name ?? franchise.owner_email,
            email: franchise.owner_email,
          }
        : null;

    return {
      franchise,
      parents,
      child_corporates,
      child_masters,
      child_subs,
      stores,
      is_available_for_purchase: !hasOwner && isAvailableStatus && !has_pending_request,
      has_pending_request,
      buyer,
    };
  }

  /**
   * Resolve a store to its franchise + parent chain. Used by GoSellr's seller
   * dashboard so a store owner can see which Sub / Corporate / Master they sit
   * under. Source platform defaults to 'gosellr' (the only one wired today).
   */
  async lookupByStore(
    storeId: string,
    sourcePlatform: 'gosellr' = 'gosellr',
  ): Promise<StoreLookupPayload> {
    const link = await this.storeLinkService.findByStore(storeId, sourcePlatform);
    if (!link) {
      throw new NotFoundException(`Store ${storeId} is not linked to any franchise yet`);
    }

    const sub = await this.franchiseService.findById(link.franchise_id);
    // Walk up: Sub -> Master -> Corporate (new hierarchy).
    const master: FranchiseDocument | null = sub.parent_id
      ? await this.franchiseService.findById(sub.parent_id).catch(() => null)
      : null;
    const corporate: FranchiseDocument | null =
      master && master.parent_id
        ? await this.franchiseService.findById(master.parent_id).catch(() => null)
        : null;
    const country: FranchiseDocument | null =
      corporate && corporate.parent_id
        ? await this.franchiseService.findById(corporate.parent_id).catch(() => null)
        : null;

    return { store: link, sub, master, corporate, country };
  }
}
