// ─── ehb-backoffice shared types ──────────────────────────────────────────────

/** Staff roles for the EHB internal admin panel. */
export type StaffRole = 'admin' | 'viewer';

export interface IStaff {
  _id: string;
  email: string;
  full_name: string;
  role: StaffRole;
  is_active: boolean;
  created_at: Date;
}

/** Franchise shape as returned by the ehb-franchises API (read-only mirror). */
export type FranchiseLevel = 'sub' | 'corporate' | 'master';
export type FranchiseStatus = 'Auto-Created' | 'Available' | 'Assigned' | 'Active';

export interface FranchiseSummary {
  _id: string;
  level: FranchiseLevel;
  parent_id: string | null;
  name: string;
  region: string;
  radius_km: number;
  store_count: number;
  child_count: number;
  status: FranchiseStatus;
  owner_id: string | null;
  created_at: string;
}

/** An EHB user as returned by EHB Main's user-search API. */
export interface EhbUserSummary {
  ehb_user_id: string;
  email: string;
  full_name: string;
}
