import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { StoreDocument, GeoPoint } from './store.schema';
import { PssClientService } from '../pss-client/pss-client.service';
import { JpsClientService } from '../jps-client/jps-client.service';
import { FranchisesClientService } from '../franchises-client/franchises-client.service';

export interface CreateStoreDto {
  user_id: string;
  business_name: string;
  business_type: string;
  business_category: string;
  store_description?: string;
  /** Optional store geolocation - when present, the new seller is forwarded to
   *  ehb-franchises for auto-creation/assignment to a Sub franchise. */
  store_lat?: number;
  store_lng?: number;
}

export interface UpdateStoreDto {
  business_name?: string;
  business_type?: string;
  business_category?: string;
  store_description?: string;
  store_logo_url?: string;
  document_urls?: string[];
  bank_info?: {
    bank_name: string;
    account_title: string;
    account_number: string;
    iban: string;
  };
}

@Injectable()
export class StoreService {
  private readonly logger = new Logger(StoreService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly pssClient: PssClientService,
    private readonly jpsClient: JpsClientService,
    private readonly franchisesClient: FranchisesClientService,
  ) {}

  /** Typed view of the seller's store_location Json column. */
  private storeLocationOf(seller: StoreDocument): GeoPoint | null {
    return (seller.store_location as unknown as GeoPoint | null) ?? null;
  }

  async create(dto: CreateStoreDto): Promise<StoreDocument> {
    // findByUserId self-heals across sibling user rows sharing the same email,
    // so a re-login under a different local `users` row recovers the existing
    // store instead of being allowed to create a duplicate.
    const existing = await this.findByUserId(dto.user_id);
    if (existing) throw new ConflictException('Store profile already exists for this account');

    const hasLocation =
      typeof dto.store_lat === 'number' && typeof dto.store_lng === 'number';

    const data: Prisma.StoreCreateInput = {
      user_id: dto.user_id,
      business_name: dto.business_name,
      business_type: dto.business_type,
      business_category: dto.business_category,
      store_description: dto.store_description ?? '',
    };
    // Only set store_location when we actually have coords.
    if (hasLocation) {
      data.store_location = {
        type: 'Point',
        coordinates: [dto.store_lng as number, dto.store_lat as number],
      } as unknown as Prisma.InputJsonValue;
    }
    const saved = await this.prisma.store.create({ data });
    // PSS verification is NOT submitted automatically.
    // The seller must manually trigger it via POST /store/pss-submit.

    // Phase 2 franchise integration: notify ehb-franchises so it can run the
    // auto-creation pipeline. Fire-and-forget - registration never fails just
    // because franchises is down.
    if (hasLocation) {
      void this.franchisesClient.notifyStoreRegistered({
        store_id: saved.id,
        lat: dto.store_lat as number,
        lng: dto.store_lng as number,
        store_name: dto.business_name,
      });
    } else {
      this.logger.warn(
        `Store ${saved.id} registered without store_location - skipping franchises notify`,
      );
    }

    return saved;
  }

  async findByUserId(userId: string): Promise<StoreDocument | null> {
    const direct = await this.prisma.store.findFirst({ where: { user_id: userId } });
    if (direct) return direct;

    // ── Self-heal across duplicate user rows ─────────────────────────────────
    // An account can end up with more than one local `users` row for the same
    // email (e.g. native register + later EHB-SSO login, or rows created before
    // the EHB de-dup existed). The store is pinned to whichever users.id owned
    // it at registration time, so on re-login under a different row the lookup
    // misses and the UI offers to "register" again (creating a duplicate).
    //
    // Recover it: find the seller under any sibling user row sharing this email
    // and RE-POINT it (and its products) to the current users.id. Idempotent and
    // safe — sellers.user_id is @unique and the direct lookup above already
    // proved the current row owns no seller.
    const me = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });
    const email = me?.email?.toLowerCase().trim();
    if (!email) return null;

    const siblings = await this.prisma.user.findMany({
      where: { email },
      select: { id: true },
    });
    const siblingIds = siblings.map((u) => u.id).filter((id) => id !== userId);
    if (!siblingIds.length) return null;

    const orphan = await this.prisma.store.findFirst({
      where: { user_id: { in: siblingIds } },
      orderBy: { created_at: 'asc' },
    });
    if (!orphan) return null;

    this.logger.warn(
      `Store relink: store ${orphan.id} was under user ${orphan.user_id} — ` +
      `re-pointing to current user ${userId} (same email ${email})`,
    );
    const [relinked] = await this.prisma.$transaction([
      this.prisma.store.update({
        where: { id: orphan.id },
        data: { user_id: userId },
      }),
      // Products are keyed by owner_user_id = the owner's USER id, so move them too.
      this.prisma.product.updateMany({
        where: { owner_user_id: orphan.user_id },
        data: { owner_user_id: userId },
      }),
    ]);
    return relinked;
  }

  async findById(sellerId: string): Promise<StoreDocument | null> {
    return this.prisma.store.findUnique({ where: { id: sellerId } });
  }

  /**
   * Resolve the franchise hierarchy a seller's store sits under.
   * Returns `null` when the seller hasn't been linked to any franchise yet
   * (typically because they registered without a store_location).
   */
  async getMyFranchise(userId: string) {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found - register as seller first');

    const sellerIdStr = seller.id;
    const storeLocation = this.storeLocationOf(seller);
    const hasGeo = !!storeLocation?.coordinates;
    const lookup = await this.franchisesClient.lookupByStore(sellerIdStr);

    return {
      seller: {
        id: sellerIdStr,
        business_name: seller.business_name,
        store_location: storeLocation ?? null,
      },
      has_store_location: hasGeo,
      // `lookup` is null when ehb-franchises is unreachable OR the store has
      // not been linked yet. The frontend distinguishes these via has_store_location.
      hierarchy: lookup,
    };
  }

  async update(userId: string, dto: UpdateStoreDto): Promise<StoreDocument> {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');

    const { bank_info, ...rest } = dto;
    const data: Prisma.StoreUpdateInput = { ...rest };
    if (bank_info !== undefined) {
      data.bank_info = bank_info as unknown as Prisma.InputJsonValue;
    }
    return this.prisma.store.update({
      where: { id: seller.id },
      data,
    });
  }

  /**
   * Manually submit the seller's store profile to PSS for SQ verification.
   * Can only be triggered when sq_status is 'not_submitted' or 'rejected'.
   * Throws BadRequestException if a submission is already in-flight or approved.
   */
  async manualSubmitToPss(userId: string): Promise<{ sq_status: string; sq_request_id: string | null }> {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');

    const blockedStatuses = ['pending', 'pending_franchise', 'pending_edr', 'approved'];
    if (blockedStatuses.includes(seller.sq_status)) {
      throw new BadRequestException(
        `Cannot submit — current status is "${seller.sq_status}". ` +
        'Resubmission is only allowed when status is "not_submitted" or "rejected".',
      );
    }

    const franchiseLookup = await this.franchisesClient.lookupByStore(seller.id);
    const franchiseId = franchiseLookup?.sub?.id;
    const entityData = {
      business_name: seller.business_name,
      business_category: seller.business_category,
      business_type: seller.business_type,
      ...(franchiseId ? { franchise_id: franchiseId } : {}),
    };

    const result = await this.pssClient.submitForSQ(
      seller.id,
      userId,
      'seller',
      entityData,
      seller.business_type,
    );

    const updated = await this.prisma.store.update({
      where: { id: seller.id },
      data: {
        sq_status: result.success ? 'pending' : 'not_submitted',
        sq_request_id: result.sq_request_id ?? null,
      },
    });

    return {
      sq_status: updated?.sq_status ?? 'not_submitted',
      sq_request_id: updated?.sq_request_id ?? null,
    };
  }

  /**
   * Internal helper used by other services (e.g. webhooks) to update PSS status.
   */
  async submitToPss(
    sellerId: string,
    userId: string,
    entityData: Record<string, unknown>,
  ): Promise<void> {
    const fr = await this.franchisesClient.lookupByStore(sellerId);
    const mergedData = fr?.sub?.id ? { ...entityData, franchise_id: fr.sub.id } : entityData;
    const result = await this.pssClient.submitForSQ(sellerId, userId, 'seller', mergedData, mergedData['business_type'] as string | undefined);
    await this.prisma.store.update({
      where: { id: sellerId },
      data: {
        sq_status: result.success ? 'pending' : 'not_submitted',
        sq_request_id: result.sq_request_id ?? null,
      },
    });
  }

  async getStats(userId: string): Promise<{
    sq_status: string;
    sq_level: number | null;
    sq_badge_label: string | null;
    is_active: boolean;
  }> {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');
    return {
      sq_status: seller.sq_status,
      sq_level: seller.sq_level,
      sq_badge_label: seller.sq_badge_label,
      is_active: seller.is_active,
    };
  }

  toPublic(seller: StoreDocument) {
    return {
      id: seller.id,
      user_id: seller.user_id,
      business_name: seller.business_name,
      business_type: seller.business_type,
      business_category: seller.business_category,
      store_description: seller.store_description,
      store_logo_url: seller.store_logo_url,
      bank_info: seller.bank_info,
      document_urls: seller.document_urls,
      sq_status: seller.sq_status,
      sq_level: seller.sq_level,
      sq_badge_label: seller.sq_badge_label,
      is_active: seller.is_active,
      jps_profile_id: seller.jps_profile_id,
      jps_profile_linked_at: seller.jps_profile_linked_at,
    };
  }

  // ── PSS Webhook handler ───────────────────────────────────────────────────

  /** Material-name badge labels matching PSS SQ_LEVEL_LABELS */
  private static readonly BADGE_LABELS: Record<number, string> = {
    1: 'Iron', 2: 'Bronze', 3: 'Copper', 4: 'Silver', 5: 'Gold',
    6: 'Platinum', 7: 'Titanium', 8: 'Diamond', 9: 'Obsidian', 10: 'Mythic',
  };

  /**
   * Called by WebhooksService when PSS fires an sq.decision event for
   * entity_type='seller'. Updates sq_status, sq_level, sq_badge_label,
   * and sq_decided_at on the seller record.
   *
   * Always resolves — never throws — so the webhook controller always returns 200.
   */
  async updateSqFromWebhook(
    sellerId: string,
    decision: string,
    sqLevel: number | null,
    rejectionReason: string | null | undefined,
    decidedAt: string | undefined,
  ): Promise<void> {
    const seller = await this.prisma.store.findUnique({ where: { id: sellerId } });
    if (!seller) {
      this.logger.warn(`PSS webhook for unknown seller ignored: ${sellerId}`);
      return;
    }

    const decidedAtDate = decidedAt ? new Date(decidedAt) : new Date();

    if (decision === 'approved') {
      await this.prisma.store.update({
        where: { id: sellerId },
        data: {
          sq_status: 'approved',
          sq_level: sqLevel,
          sq_badge_label: sqLevel ? (StoreService.BADGE_LABELS[sqLevel] ?? null) : null,
          sq_decided_at: decidedAtDate,
        },
      });
      this.logger.log(
        `Store ${sellerId} approved by PSS: SQ${sqLevel} (${StoreService.BADGE_LABELS[sqLevel ?? 0] ?? 'unknown'})`,
      );
    } else if (decision === 'rejected') {
      await this.prisma.store.update({
        where: { id: sellerId },
        data: {
          sq_status: 'rejected',
          sq_level: null,
          sq_badge_label: null,
          sq_decided_at: decidedAtDate,
        },
      });
      this.logger.log(
        `Store ${sellerId} rejected by PSS. Reason: ${rejectionReason ?? 'none'}`,
      );
    } else {
      this.logger.warn(`PSS webhook for seller ${sellerId}: unknown decision "${decision}" — ignored`);
    }
  }

  // ── JPS profile linkage ────────────────────────────────────────────────────

  /**
   * Returns the JPS profiles owned by the calling user that are eligible to be
   * attached to this GoSellr seller account (platform=gosellr, role=seller).
   * Marks each as already_linked when another seller (or this seller) has it.
   */
  async listEligibleJpsProfiles(userId: string, email: string) {
    const profiles = await this.jpsClient.listEligibleByEmail(email);

    // Find which of these profiles are already linked anywhere in our DB.
    const ids = profiles.map((p) => p.id);
    const linked = await this.prisma.store.findMany({
      where: { jps_profile_id: { in: ids } },
      select: { jps_profile_id: true, user_id: true },
    });
    const linkedMap = new Map(
      linked.map((l) => [l.jps_profile_id ?? '', l.user_id]),
    );

    return profiles.map((p) => ({
      id: p.id,
      platform: p.platform,
      role: p.role,
      display_name: p.display_name,
      bio: p.bio,
      status: p.status,
      sq_level: p.sq_level,
      already_linked: linkedMap.has(p.id),
      linked_to_me: linkedMap.get(p.id) === userId,
    }));
  }

  /**
   * Returns the JPS profile currently linked to the seller's account, fully
   * hydrated from JPS (so badge / status reflect live JPS state).
   * Returns null when no profile is linked.
   */
  async getLinkedJpsProfile(userId: string, email: string) {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');
    if (!seller.jps_profile_id) return null;
    return this.jpsClient.getProfileForEmail(seller.jps_profile_id, email);
  }

  /**
   * Attach an existing JPS profile to this seller. Validates that:
   *   - the profile actually belongs to the calling user (JPS will 404 if not)
   *   - platform=gosellr, role=seller
   *   - no other seller has already claimed this profile (unique index)
   *
   * Any JPS status (draft / submitted / approved) is acceptable — buyers
   * will see a "Pending verification" pill until JPS marks it approved.
   */
  async attachJpsProfile(userId: string, email: string, profileId: string) {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');

    const jpsProfile = await this.jpsClient.getProfileForEmail(profileId, email);
    if (!jpsProfile) {
      throw new NotFoundException(
        'JPS profile not found, deleted, or does not belong to you',
      );
    }
    if (jpsProfile.platform !== 'gosellr') {
      throw new BadRequestException(
        `Profile must be for platform "gosellr" (got "${jpsProfile.platform}")`,
      );
    }
    if (jpsProfile.role !== 'seller') {
      throw new BadRequestException(
        `Profile must have role "seller" (got "${jpsProfile.role}")`,
      );
    }

    // Re-attaching the same profile is a no-op.
    if (seller.jps_profile_id === profileId) {
      return this.toPublic(seller);
    }

    // Partial-unique guard: prevent two gosellr sellers from claiming the same
    // JPS profile (was enforced by a partial-unique Mongo index).
    const claimedByOther = await this.prisma.store.findFirst({
      where: { jps_profile_id: profileId, id: { not: seller.id } },
      select: { id: true },
    });
    if (claimedByOther) {
      throw new ConflictException(
        'This JPS profile is already linked to another GoSellr account',
      );
    }

    let updated: StoreDocument;
    try {
      updated = await this.prisma.store.update({
        where: { id: seller.id },
        data: { jps_profile_id: profileId, jps_profile_linked_at: new Date() },
      });
    } catch (err: unknown) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        throw new ConflictException(
          'This JPS profile is already linked to another GoSellr account',
        );
      }
      throw err;
    }

    // Ensure buyers see fresh data on the next product render.
    this.jpsClient.invalidateCache(profileId);
    this.logger.log(`Store ${updated.id} linked to JPS profile ${profileId}`);
    return this.toPublic(updated);
  }

  /**
   * Used by the JPS deep-link return flow:
   * after the user creates a brand-new profile in JPS, JPS redirects them
   * back to GoSellr with no specific profile id — we then look up the
   * user's most recent unlinked gosellr+seller profile and attach it.
   *
   * If multiple eligible profiles exist, returns the newest one.
   */
  async autoAttachLatestJpsProfile(userId: string, email: string) {
    const eligible = await this.jpsClient.listEligibleByEmail(email);
    if (eligible.length === 0) {
      throw new NotFoundException(
        'No eligible JPS profile found. Create a profile in JPS first.',
      );
    }
    // Already-linked profiles
    const linkedDocs = await this.prisma.store.findMany({
      where: { jps_profile_id: { in: eligible.map((p) => p.id) } },
      select: { jps_profile_id: true, user_id: true },
    });
    const claimedByOthers = new Set(
      linkedDocs
        .filter((l) => l.user_id !== userId)
        .map((l) => l.jps_profile_id),
    );

    const unclaimed = eligible.filter((p) => !claimedByOthers.has(p.id));
    if (unclaimed.length === 0) {
      throw new ConflictException(
        'All your eligible JPS profiles are already linked to other GoSellr accounts',
      );
    }

    // Pick newest by created_at desc; JPS returns this order already.
    return this.attachJpsProfile(userId, email, unclaimed[0].id);
  }

  /**
   * Detach the JPS profile from this seller. Disallowed when the seller
   * has any products — products carry implicit owner identity through this
   * link, and unlinking would orphan the buyer's "Owner" sub-section.
   */
  async unlinkJpsProfile(userId: string) {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');
    if (!seller.jps_profile_id) {
      return this.toPublic(seller);
    }

    const productCount = await this.prisma.product.count({
      where: { owner_user_id: seller.user_id },
    });
    if (productCount > 0) {
      throw new ConflictException(
        `Cannot unlink — you have ${productCount} active product(s). ` +
        'Delete or migrate them first, or attach a different JPS profile.',
      );
    }

    const oldId = seller.jps_profile_id;
    const updated = await this.prisma.store.update({
      where: { id: seller.id },
      data: { jps_profile_id: null, jps_profile_linked_at: null },
    });
    this.jpsClient.invalidateCache(oldId);
    this.logger.log(`Store ${updated.id} unlinked from JPS profile ${oldId}`);
    return this.toPublic(updated);
  }

  /**
   * Hard guard for the product upload flow: throws if no JPS profile is linked.
   * Called by ProductsService.createProduct().
   */
  async assertHasJpsProfile(userId: string): Promise<StoreDocument> {
    const seller = await this.findByUserId(userId);
    if (!seller) throw new NotFoundException('Store profile not found');
    if (!seller.jps_profile_id) {
      // Use a structured 409 so the frontend can route the user to /jps-profile.
      throw new ConflictException({
        error: 'JPS_PROFILE_REQUIRED',
        message:
          'You must link a JPS profile before uploading products. ' +
          'Create one at JPS or attach an existing seller profile.',
        next: '/dashboard/jps-profile',
      });
    }
    return seller;
  }
}
