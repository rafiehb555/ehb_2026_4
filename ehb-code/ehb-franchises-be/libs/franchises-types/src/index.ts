// ─── ehb-franchises shared types ──────────────────────────────────────────────
// Imported across modules via the @ehb-franchises/types path alias.

/** Franchise hierarchy levels, ascending (sub -> corporate -> master -> country root). */
export type FranchiseLevel = 'sub' | 'corporate' | 'master' | 'country';

/**
 * Franchise lifecycle status.
 *  Auto-Created → freshly minted by the allocation engine, not yet reviewed.
 *  Available    → reviewed by backoffice staff, ready to be assigned to a user.
 *  Assigned     → an owner_id is set, awaiting first login / activation.
 *  Active       → owner has logged in; dashboard access is live.
 */
export type FranchiseStatus = 'Auto-Created' | 'Available' | 'Assigned' | 'Active';

/** Who/what created a franchise record. */
export type FranchiseCreatedBy = 'auto' | 'admin';

/** GeoJSON Point — MongoDB 2dsphere compatible. coordinates = [lng, lat]. */
export interface GeoPoint {
  type: 'Point';
  coordinates: [number, number];
}

/** GeoJSON Polygon — MongoDB 2dsphere compatible territory boundary. */
export interface GeoPolygon {
  type: 'Polygon';
  coordinates: number[][][];
}

/** A plain lat/lng pair as received from callers (e.g. GoSellr store registration). */
export interface LatLng {
  lat: number;
  lng: number;
}

/** Source platforms that can register stores into the franchise system. */
export type SourcePlatform = 'gosellr';

/** Franchise-owner roles used for dashboard routing + role guards. */
export type FranchiseOwnerRole = FranchiseLevel;

/** Assignment-history action types. */
export type AssignmentAction = 'assign' | 'reassign' | 'revoke';

/** Audit-log action categories emitted by the engines. */
export type AuditAction =
  | 'franchise.auto_created'
  | 'franchise.assigned'
  | 'franchise.reassigned'
  | 'franchise.revoked'
  | 'franchise.renamed'
  | 'store.assigned'
  | 'store.redistributed'
  | 'hierarchy.corporate_created'
  | 'hierarchy.master_created'
  | 'hierarchy.country_created'
  | 'compliance.violation_blocked';

/** Public-facing franchise shape returned to dashboards / backoffice. */
export interface IFranchise {
  _id: string;
  level: FranchiseLevel;
  parent_id: string | null;
  /** Immutable identity, e.g. "SUB-LHR-001". Auto-generated on creation, never edited. */
  code: string;
  /** Mutable display label. Owner-editable post-assignment. Defaults to a meaningful auto-generated value. */
  display_name: string;
  /** @deprecated mirror of display_name kept for one release. */
  name: string;
  region: string;
  /** ISO 3166-1 alpha-2 country code (e.g. "PK") this franchise belongs to. Null on legacy rows. */
  country_code?: string | null;
  center: GeoPoint;
  radius_km: number;
  polygon?: GeoPolygon;
  store_count: number;
  child_count: number;
  status: FranchiseStatus;
  owner_id: string | null;
  created_by: FranchiseCreatedBy;
  created_at: Date;
  updated_at: Date;
}

/** Hierarchy thresholds — loaded from env, passed to the engines. */
export interface HierarchyConfig {
  subRadiusKm: number;
  subMaxStores: number;
  corporateTriggerSubCount: number;
  masterTriggerCorporateCount: number;
}
