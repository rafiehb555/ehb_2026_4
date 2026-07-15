import { baseApi } from './base-api';

export interface StoreProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type: string;
  business_category: string;
  store_description: string;
  store_logo_url: string | null;
  bank_info: {
    bank_name: string;
    account_title: string;
    account_number: string;
    iban: string;
  } | null;
  document_urls: string[];
  sq_status: string;
  sq_level: number | null;
  sq_badge_label: string | null;
  sq_request_id: string | null;
  sq_decided_at: string | null;
  sq_rejection_reason: string | null;
  is_active: boolean;
  jps_profile_id: string | null;
  jps_profile_linked_at: string | null;
}

interface CreateStoreProfileBody {
  business_name: string;
  business_type: string;
  business_category: string;
  store_description?: string;
  /** Store geolocation. When present, GoSellr forwards the new seller to
   *  ehb-franchises for Sub/Corporate/Master auto-creation. */
  store_lat?: number;
  store_lng?: number;
}

interface UpdateStoreProfileBody {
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

interface StoreStats {
  sq_status: string;
  sq_level: number | null;
  sq_badge_label: string | null;
  is_active: boolean;
}

interface PssSubmitResult {
  sq_status: string;
  sq_request_id: string | null;
}

// ── JPS profile types ────────────────────────────────────────────────────────

export interface EligibleJpsProfile {
  id: string;
  platform: string;
  role: string;
  display_name: string;
  bio: string;
  status:
    | 'draft'
    | 'submitted'
    | 'under_review'
    | 'approved'
    | 'rejected'
    | 'resubmit_required';
  sq_level: number | null;
  already_linked: boolean;
  linked_to_me: boolean;
}

/** Full JPS profile object — what JPS returns from GET /profiles/:id */
export interface LinkedJpsProfile {
  _id: string;
  platform: string;
  role: string;
  display_name: string;
  bio: string;
  description: string;
  status:
    | 'draft'
    | 'submitted'
    | 'under_review'
    | 'approved'
    | 'rejected'
    | 'resubmit_required';
  sq_level: number | null;
  rejection_reason?: string | null;
  created_at?: string;
  updated_at?: string;
}

interface AttachJpsBody {
  jps_profile_id: string;
}

// ── Franchise hierarchy lookup ──────────────────────────────────────────────

export type FranchiseLevel = 'sub' | 'corporate' | 'master' | 'country';
export type FranchiseStatus = 'Auto-Created' | 'Available' | 'Assigned' | 'Active';

export interface FranchiseSummary {
  _id: string;
  level: FranchiseLevel;
  parent_id: string | null;
  /** Immutable identity (e.g. "SUB-LHR-001"). */
  code: string;
  /** Mutable display label set by the franchise owner. */
  display_name: string;
  /** @deprecated mirror of display_name. */
  name: string;
  region: string;
  region_label?: string;
  center: { type: 'Point'; coordinates: [number, number] };
  radius_km: number;
  store_count: number;
  child_count: number;
  status: FranchiseStatus;
  owner_id: string | null;
  created_at: string;
}

export interface MyFranchiseResponse {
  seller: {
    id: string;
    business_name: string;
    store_location: { type: 'Point'; coordinates: [number, number] } | null;
  };
  /** True when the seller has a store_location stored on their profile. */
  has_store_location: boolean;
  /** Null when ehb-franchises is unreachable OR the store has not been linked yet. */
  hierarchy: {
    store: {
      _id: string;
      store_id: string;
      franchise_id: string;
      store_location: { type: 'Point'; coordinates: [number, number] };
    };
    sub: FranchiseSummary;
    corporate: FranchiseSummary | null;
    master: FranchiseSummary | null;
    country: FranchiseSummary | null;
  } | null;
}

export const storeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    registerStore: build.mutation<StoreProfile, CreateStoreProfileBody>({
      query: (body) => ({ url: '/store/register', method: 'POST', body }),
      invalidatesTags: ['Seller'],
    }),
    getStoreProfile: build.query<StoreProfile | null, void>({
      query: () => '/store/profile',
      providesTags: ['Seller'],
    }),
    updateStoreProfile: build.mutation<StoreProfile, UpdateStoreProfileBody>({
      query: (body) => ({ url: '/store/profile', method: 'PATCH', body }),
      invalidatesTags: ['Seller'],
    }),
    getStoreStats: build.query<StoreStats, void>({
      query: () => '/store/stats',
      providesTags: ['Seller'],
    }),
    submitStoreToPss: build.mutation<PssSubmitResult, void>({
      query: () => ({ url: '/store/pss-submit', method: 'POST' }),
      invalidatesTags: ['Seller'],
    }),

    // ── JPS profile linkage ──────────────────────────────────────────────────
    getEligibleJpsProfiles: build.query<EligibleJpsProfile[], void>({
      query: () => '/store/jps-profile/eligible',
      providesTags: ['Seller'],
    }),
    getLinkedJpsProfile: build.query<LinkedJpsProfile | null, void>({
      query: () => '/store/jps-profile',
      providesTags: ['Seller'],
    }),
    attachJpsProfile: build.mutation<StoreProfile, AttachJpsBody>({
      query: (body) => ({ url: '/store/jps-profile/attach', method: 'POST', body }),
      invalidatesTags: ['Seller', 'Product'],
    }),
    autoAttachLatestJpsProfile: build.mutation<StoreProfile, void>({
      query: () => ({ url: '/store/jps-profile/return', method: 'POST' }),
      invalidatesTags: ['Seller', 'Product'],
    }),
    unlinkJpsProfile: build.mutation<StoreProfile, void>({
      query: () => ({ url: '/store/jps-profile', method: 'DELETE' }),
      invalidatesTags: ['Seller', 'Product'],
    }),

    // ── Franchise hierarchy this seller belongs to ─────────────────────────
    getMyFranchise: build.query<MyFranchiseResponse, void>({
      query: () => '/store/franchise',
      providesTags: ['Seller'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useRegisterStoreMutation,
  useGetStoreProfileQuery,
  useUpdateStoreProfileMutation,
  useGetStoreStatsQuery,
  useSubmitStoreToPssMutation,
  useGetEligibleJpsProfilesQuery,
  useGetLinkedJpsProfileQuery,
  useAttachJpsProfileMutation,
  useAutoAttachLatestJpsProfileMutation,
  useUnlinkJpsProfileMutation,
  useGetMyFranchiseQuery,
} = storeApi;
