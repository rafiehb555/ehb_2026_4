/**
 * EHB AI · STL Display Components
 *
 * Complete card library with STL display per File 3 §6 (Integration Master Plan).
 * 7 card types: Product · ServiceProvider · Course · Job · AIToolCard · Franchise · UserProfile
 * Plus: enhanced StlBadge · StlTrustBreakdown · StlLockedOverlay · StlRefillPill
 *
 * 🚨 STL display rules (founder priority · 2026-05-08):
 * - Every card shows STL badge (top-right default)
 * - Color-coded per 10-level ladder
 * - MIN-chain math displayed (Final EHB-STL = MIN of components)
 * - L9/L10 locked padlock if user STL < tier
 * - Refill warning · 7-day amber · expired red
 * - Drill-in modal on click
 *
 * Used by:
 * - /education (subject + course cards)
 * - /gosellr (product cards)
 * - /seller/* (provider cards)
 * - /jobs (job cards)
 * - /ai-marketplace (AI tool cards)
 * - /franchise (franchise cards)
 * - /profile (user profile cards)
 */

'use client';

import React, { useState } from 'react';
import {
  type StlLevel,
  type MinChainInput,
  computeMinChain,
  getLevelDef,
  levelName,
  getStlGradient,
  getRefillStatus,
  isCardLocked,
  type RefillStatus,
} from '@/lib/stl/min-chain';

// ═════════════════════════════════════════════════════════════════════════════
// 1 · ENHANCED STL BADGE (universal · all 10 levels · refill-aware · lock-aware)
// ═════════════════════════════════════════════════════════════════════════════

interface StlBadgeProps {
  level: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  isCurrentUser?: boolean; // adds "★ YOU" badge
  isLocked?: boolean; // adds padlock overlay
  refill?: RefillStatus;
}

export function StlBadge({
  level,
  size = 'sm',
  showName = true,
  isCurrentUser = false,
  isLocked = false,
  refill,
}: StlBadgeProps) {
  const l = Math.max(1, Math.min(10, Math.round(level))) as StlLevel;
  const g = getStlGradient(l);
  const def = getLevelDef(l);

  const sizes = {
    xs: 'h-5 min-w-[28px] text-[10px] px-1.5',
    sm: 'h-6 min-w-[32px] text-[11px] px-2',
    md: 'h-7 min-w-[40px] text-xs px-2.5',
    lg: 'h-9 min-w-[48px] text-sm px-3',
    xl: 'h-12 min-w-[64px] text-base px-4',
  };

  const refillState =
    refill?.due && (refill.expiredDays ?? 0) > 0
      ? 'expired'
      : refill?.due
        ? 'warning'
        : 'ok';

  return (
    <span
      className={`relative inline-flex items-center justify-center gap-1.5 rounded-md font-bold tracking-wide text-white ${sizes[size]} ${isLocked ? 'opacity-60' : ''}`}
      style={{
        background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.15) inset, 0 2px 6px ${g.to}55`,
        border: refillState === 'expired'
          ? '1px solid #EF4444'
          : refillState === 'warning'
            ? '1px solid #F59E0B'
            : 'none',
      }}
      title={`${levelName(l)}${isLocked ? ' · LOCKED' : ''}${refill?.due ? ' · refill due' : ''}`}
    >
      {isLocked && <span aria-hidden className="absolute inset-0 flex items-center justify-center text-base">🔒</span>}
      <span>L{l}</span>
      {showName && def && <span className="opacity-90">{def.name}</span>}
      {isCurrentUser && (
        <span
          className="absolute -top-2 -right-2 rounded-full bg-amber-500 text-[8px] font-bold text-black px-1.5 py-0.5"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }}
        >
          ★ YOU
        </span>
      )}
    </span>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 2 · STL TRUST BREAKDOWN BOX (shows MIN-chain math)
// ═════════════════════════════════════════════════════════════════════════════

interface StlTrustBreakdownProps {
  components: Array<{ label: string; level: number }>;
  finalLevel: number;
}

export function StlTrustBreakdown({ components, finalLevel }: StlTrustBreakdownProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Trust breakdown</div>
      {components.map((c) => (
        <div key={c.label} className="flex items-center justify-between">
          <span className="text-white/70">{c.label}</span>
          <StlBadge level={c.level} size="xs" showName />
        </div>
      ))}
      <div className="flex items-center justify-between pt-2 mt-2 border-t border-white/10">
        <span className="font-semibold text-white">Final EHB-STL</span>
        <StlBadge level={finalLevel} size="sm" showName />
      </div>
      <div className="text-[10px] text-white/40 italic">MIN-chain: lowest wins</div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 3 · STL REFILL PILL (warning + expired badges)
// ═════════════════════════════════════════════════════════════════════════════

export function StlRefillPill({ refill }: { refill: RefillStatus }) {
  if (!refill.due) return null;
  const expired = (refill.expiredDays ?? 0) > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
        expired
          ? 'bg-red-500/20 text-red-300 border border-red-500/40'
          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
      }`}
    >
      <span>{expired ? '🔴' : '🟡'}</span>
      <span>
        {expired
          ? `Expired ${refill.expiredDays}d ago`
          : `Refill in ${refill.warningWindow}d`}
      </span>
    </span>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 4 · CARD · PRODUCT (GoSellr · marketplace items)
// ═════════════════════════════════════════════════════════════════════════════

export interface ProductCardData {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  currency?: string; // default ₨
  rating?: number;
  reviewCount?: number;
  productStl: number;
  sellerName: string;
  sellerStl: number;
  onAddToCart?: () => void;
}

export function ProductCard(p: ProductCardData & { currentUserStl?: number }) {
  const final = computeMinChain({
    productStl: p.productStl,
    sellerStl: p.sellerStl,
  });
  const locked = p.currentUserStl !== undefined && isCardLocked(p.currentUserStl, final);

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] overflow-hidden hover:border-purple-500/40 transition-all hover:-translate-y-0.5">
      <div className="relative">
        <img src={p.imageUrl} alt={p.title} className="w-full h-44 object-cover" />
        <div className="absolute top-2 right-2">
          <StlBadge level={p.productStl} size="sm" isLocked={locked} />
        </div>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-white line-clamp-2 text-sm">{p.title}</h3>
        {p.rating !== undefined && (
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span>⭐ {p.rating.toFixed(1)}</span>
            {p.reviewCount && <span>({p.reviewCount})</span>}
          </div>
        )}
        <div className="text-lg font-bold text-amber-400">
          {p.currency ?? '₨'} {p.price.toLocaleString()}
        </div>
        <StlTrustBreakdown
          components={[
            { label: 'Product', level: p.productStl },
            { label: `Seller · ${p.sellerName}`, level: p.sellerStl },
          ]}
          finalLevel={final}
        />
        <button
          onClick={p.onAddToCart}
          disabled={locked}
          className={`w-full py-2 rounded-md font-medium text-sm transition ${
            locked
              ? 'bg-white/5 text-white/30 cursor-not-allowed'
              : 'bg-purple-500 hover:bg-purple-400 text-white'
          }`}
        >
          {locked ? `Reach L${final} to unlock` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 5 · CARD · SERVICE PROVIDER (doctor · lawyer · tutor · rider)
// ═════════════════════════════════════════════════════════════════════════════

export interface ServiceProviderCardData {
  id: string;
  name: string;
  avatarUrl?: string;
  specialty: string;
  location: string;
  rating?: number;
  reviewCount?: number;
  providerStl: number;
  pssLevel: number;
  crbCert?: string; // e.g., "Cardiology · 2026"
  crbExpiry?: string; // ISO date
  onBook?: () => void;
}

export function ServiceProviderCard(p: ServiceProviderCardData & { currentUserStl?: number }) {
  const refill = getRefillStatus(p.crbExpiry);
  const final = computeMinChain({ providerStl: p.providerStl });
  const locked = p.currentUserStl !== undefined && isCardLocked(p.currentUserStl, final);

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition-all">
      <div className="flex items-start gap-3 mb-4">
        <img
          src={p.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${p.name}`}
          alt={p.name}
          className="w-14 h-14 rounded-full object-cover bg-white/5"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-white">{p.name}</h3>
          <div className="text-xs text-white/60">{p.specialty} · {p.location}</div>
          {p.rating !== undefined && (
            <div className="text-xs text-white/60 mt-1">
              ⭐ {p.rating.toFixed(1)} ({p.reviewCount ?? 0} reviews)
            </div>
          )}
        </div>
        <StlBadge level={p.providerStl} size="md" isLocked={locked} />
      </div>
      <div className="space-y-2 mb-4">
        <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs">
          <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Trust</div>
          <div className="flex items-center justify-between">
            <span className="text-white/70">STL</span>
            <span className="font-medium">{levelName(p.providerStl)}</span>
          </div>
          {p.crbCert && (
            <div className="flex items-center justify-between">
              <span className="text-white/70">CRB cert</span>
              <span className="font-medium text-emerald-400">✓ {p.crbCert}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-white/70">PSS</span>
            <span className="font-medium">L{p.pssLevel} (verified)</span>
          </div>
          {refill.due && (
            <div className="pt-1.5 mt-1.5 border-t border-white/10">
              <StlRefillPill refill={refill} />
            </div>
          )}
        </div>
      </div>
      <button
        onClick={p.onBook}
        disabled={locked}
        className={`w-full py-2 rounded-md font-medium text-sm transition ${
          locked
            ? 'bg-white/5 text-white/30 cursor-not-allowed'
            : 'bg-purple-500 hover:bg-purple-400 text-white'
        }`}
      >
        {locked ? `Reach L${final} to book` : 'Book consultation'}
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 6 · CARD · COURSE / LESSON (Education)
// ═════════════════════════════════════════════════════════════════════════════

export interface CourseCardData {
  id: string;
  title: string;
  subject: string;
  classGrade: string;
  chapter?: string;
  coverEmoji?: string;
  tutorName?: string;
  tutorStl?: number;
  institutionName?: string;
  institutionStl?: number;
  courseStl: number;
  progressPct?: number;
  onResume?: () => void;
}

export function CourseCard(p: CourseCardData & { currentUserStl?: number }) {
  const final = computeMinChain({
    courseStl: p.courseStl,
    tutorStl: p.tutorStl,
    institutionStl: p.institutionStl,
  });
  const locked = p.currentUserStl !== undefined && isCardLocked(p.currentUserStl, final);

  const components = [{ label: 'Course', level: p.courseStl }];
  if (p.tutorStl) components.push({ label: `Tutor · ${p.tutorName}`, level: p.tutorStl });
  if (p.institutionStl) components.push({ label: `Inst · ${p.institutionName}`, level: p.institutionStl });

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{p.coverEmoji ?? '📚'}</div>
        <StlBadge level={p.courseStl} size="sm" isLocked={locked} />
      </div>
      <div className="text-xs text-white/60 mb-1">{p.subject} · {p.classGrade}</div>
      <h3 className="font-semibold text-white mb-3">{p.title}</h3>
      {p.chapter && (
        <div className="text-xs text-white/60 mb-3">Last: {p.chapter}</div>
      )}
      <StlTrustBreakdown components={components} finalLevel={final} />
      {p.progressPct !== undefined && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-white/60 mb-1">
            <span>{p.progressPct}% complete</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-emerald-500"
              style={{ width: `${p.progressPct}%` }}
            />
          </div>
        </div>
      )}
      <button
        onClick={p.onResume}
        disabled={locked}
        className={`w-full mt-4 py-2 rounded-md font-medium text-sm transition ${
          locked
            ? 'bg-white/5 text-white/30 cursor-not-allowed'
            : 'bg-purple-500 hover:bg-purple-400 text-white'
        }`}
      >
        {locked ? `Reach L${final} to access` : p.progressPct ? 'Resume' : 'Start →'}
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 7 · CARD · JOB POSTING (JPS)
// ═════════════════════════════════════════════════════════════════════════════

export interface JobCardData {
  id: string;
  title: string;
  companyName: string;
  employerStl: number;
  location: string;
  jobType: 'full-time' | 'part-time' | 'contract' | 'remote';
  salaryRange?: { min: number; max: number; currency?: string };
  requiredStl: number;
  requiredCrb?: number;
  requiredPss?: number;
  onApply?: () => void;
}

export function JobCard(p: JobCardData & { currentUserStl?: number }) {
  const canApply = p.currentUserStl !== undefined && p.currentUserStl >= p.requiredStl;

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white text-lg">{p.title}</h3>
          <div className="text-sm text-white/60">{p.companyName}</div>
        </div>
        <StlBadge level={p.employerStl} size="sm" />
      </div>
      <div className="flex items-center gap-3 text-xs text-white/60 mb-3">
        <span>📍 {p.location}</span>
        <span>·</span>
        <span className="capitalize">{p.jobType.replace('-', ' ')}</span>
        {p.salaryRange && (
          <>
            <span>·</span>
            <span className="text-amber-400 font-medium">
              {p.salaryRange.currency ?? '₨'} {p.salaryRange.min.toLocaleString()}-{p.salaryRange.max.toLocaleString()}/mo
            </span>
          </>
        )}
      </div>
      <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs mb-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Requirements</div>
        <div className="flex items-center justify-between">
          <span className="text-white/70">Min STL</span>
          <span className="font-medium">{levelName(p.requiredStl)}</span>
        </div>
        {p.requiredCrb !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Min CRB</span>
            <span className="font-medium">L{p.requiredCrb} (any cert)</span>
          </div>
        )}
        {p.requiredPss !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Min PSS</span>
            <span className="font-medium">L{p.requiredPss} (verified)</span>
          </div>
        )}
      </div>
      <button
        onClick={p.onApply}
        disabled={!canApply}
        className={`w-full py-2 rounded-md font-medium text-sm transition ${
          !canApply
            ? 'bg-white/5 text-white/30 cursor-not-allowed'
            : 'bg-purple-500 hover:bg-purple-400 text-white'
        }`}
      >
        {!canApply ? `Reach L${p.requiredStl} to apply` : 'Apply now'}
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 8 · CARD · AI TOOL (AI Marketplace)
// ═════════════════════════════════════════════════════════════════════════════

export interface AIToolCardData {
  id: string;
  name: string;
  emoji: string;
  description: string;
  minStl: number; // gate
  freeQuotaPerDay?: number; // null = unlimited
  paidTier?: string; // e.g., "Pro+"
  sourceStl?: number; // KB STL
  onTry?: () => void;
}

export function AIToolCard(p: AIToolCardData & { currentUserStl?: number }) {
  const canAccess = p.currentUserStl !== undefined && p.currentUserStl >= p.minStl;

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="text-4xl">{p.emoji}</div>
        <StlBadge level={p.minStl} size="xs" />
      </div>
      <h3 className="font-semibold text-white mb-2">{p.name}</h3>
      <p className="text-sm text-white/60 mb-4 line-clamp-3">{p.description}</p>
      <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs mb-4">
        <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Access</div>
        <div className="flex items-center justify-between">
          <span className="text-white/70">Min STL</span>
          <span className="font-medium">{levelName(p.minStl)}</span>
        </div>
        {p.freeQuotaPerDay !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Free tier</span>
            <span className="font-medium">{p.freeQuotaPerDay} uses/day</span>
          </div>
        )}
        {p.paidTier && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Unlimited</span>
            <span className="font-medium text-amber-400">{p.paidTier}+</span>
          </div>
        )}
        {p.sourceStl && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Source</span>
            <span className="font-medium">KB · {levelName(p.sourceStl)}</span>
          </div>
        )}
      </div>
      <button
        onClick={p.onTry}
        disabled={!canAccess}
        className={`w-full py-2 rounded-md font-medium text-sm transition ${
          !canAccess
            ? 'bg-white/5 text-white/30 cursor-not-allowed'
            : 'bg-purple-500 hover:bg-purple-400 text-white'
        }`}
      >
        {!canAccess ? `Reach L${p.minStl} to try` : 'Try now'}
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 9 · CARD · FRANCHISE (Sub · Master · Country)
// ═════════════════════════════════════════════════════════════════════════════

export interface FranchiseCardData {
  id: string;
  name: string;
  type: 'Sub-Tutor' | 'Sub-Academy' | 'Sub-Online' | 'Master' | 'Country' | string;
  industry: string;
  location: string;
  ownerStl: number;
  facultyAvgStl?: number;
  complianceScore?: number; // 0-100
  operationsScore?: number; // 0-100
  membersCount?: number;
  studentsCount?: number;
  revenueMtd?: number;
  currency?: string;
  onView?: () => void;
}

export function FranchiseCard(p: FranchiseCardData) {
  // Per F.11 §9.1: Sub STL = MIN(Owner · Faculty · Compliance · Operations) · capped 80 first 12mo
  const compl = p.complianceScore ?? 50;
  const ops = p.operationsScore ?? 50;
  const complLevel = Math.max(1, Math.round(compl / 10));
  const opsLevel = Math.max(1, Math.round(ops / 10));
  const finalSubStl = computeMinChain({
    ownerStl: p.ownerStl,
    facultyAvgStl: p.facultyAvgStl,
    productStl: complLevel, // reusing field as compliance proxy
    sellerStl: opsLevel, // reusing field as operations proxy
  });

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs text-white/60 mb-1">🌐 {p.type} · {p.industry}</div>
          <h3 className="font-semibold text-white">{p.name}</h3>
          <div className="text-xs text-white/60">{p.location}</div>
        </div>
        <StlBadge level={finalSubStl} size="md" />
      </div>
      <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs mb-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Franchise STL breakdown</div>
        <div className="flex items-center justify-between">
          <span className="text-white/70">Owner STL</span>
          <span className="font-medium">{levelName(p.ownerStl)}</span>
        </div>
        {p.facultyAvgStl !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Faculty avg</span>
            <span className="font-medium">L{p.facultyAvgStl}</span>
          </div>
        )}
        {p.complianceScore !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Compliance</span>
            <span className="font-medium">{p.complianceScore}/100</span>
          </div>
        )}
        {p.operationsScore !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-white/70">Operations</span>
            <span className="font-medium">{p.operationsScore}/100</span>
          </div>
        )}
        <div className="flex items-center justify-between pt-1.5 mt-1.5 border-t border-white/10">
          <span className="font-semibold text-white">Final Sub STL</span>
          <StlBadge level={finalSubStl} size="xs" />
        </div>
      </div>
      {(p.membersCount || p.studentsCount || p.revenueMtd) && (
        <div className="text-xs text-white/60 mb-3 flex flex-wrap gap-2">
          {p.membersCount !== undefined && <span>{p.membersCount} members</span>}
          {p.studentsCount !== undefined && <span>· {p.studentsCount} students</span>}
          {p.revenueMtd !== undefined && (
            <span>· {p.currency ?? '₨'} {p.revenueMtd.toLocaleString()} MTD</span>
          )}
        </div>
      )}
      <button
        onClick={p.onView}
        className="w-full py-2 rounded-md bg-purple-500 hover:bg-purple-400 text-white text-sm font-medium"
      >
        View dashboard
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 10 · CARD · USER PROFILE (the user's own STL view)
// ═════════════════════════════════════════════════════════════════════════════

export interface UserProfileCardData {
  userId: string;
  name: string;
  handle?: string;
  avatarUrl?: string;
  pss: number;
  pssDetails?: string; // e.g., "CNIC ✓ · address ✓"
  crb: number;
  crbCertCount?: number;
  dmo: number;
  dmoStatus?: 'clean' | 'warn' | 'flagged';
  memberSince?: string;
  streak?: number;
  badgesEarned?: number;
  badgesTotal?: number;
  onImprove?: () => void;
}

export function UserProfileCard(p: UserProfileCardData) {
  const finalStl = computeMinChain({
    productStl: p.pss,
    sellerStl: p.crb,
    companyStl: p.dmo,
  });

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5">
      <div className="flex items-start gap-3 mb-4">
        <img
          src={p.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${p.name}`}
          alt={p.name}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-white text-lg">{p.name}</h3>
          {p.handle && <div className="text-xs text-white/60">@{p.handle}</div>}
          {p.memberSince && (
            <div className="text-xs text-white/40 mt-1">Member since {p.memberSince}</div>
          )}
        </div>
        <StlBadge level={finalStl} size="lg" isCurrentUser />
      </div>
      <div className="rounded-lg border border-white/10 bg-black/20 p-3 space-y-1.5 text-xs mb-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">My STL</div>
        <div className="flex items-center justify-between text-base font-semibold">
          <span className="text-white">Final EHB-STL</span>
          <span>{levelName(finalStl)}</span>
        </div>
        <div className="space-y-1.5 pt-2 mt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white/70">PSS</div>
              {p.pssDetails && <div className="text-[10px] text-white/40">{p.pssDetails}</div>}
            </div>
            <span className="font-medium">L{p.pss}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white/70">CRB</div>
              {p.crbCertCount !== undefined && (
                <div className="text-[10px] text-white/40">{p.crbCertCount} cert(s)</div>
              )}
            </div>
            <span className="font-medium">L{p.crb}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white/70">DMO</div>
              {p.dmoStatus && (
                <div
                  className={`text-[10px] ${
                    p.dmoStatus === 'clean'
                      ? 'text-emerald-400'
                      : p.dmoStatus === 'warn'
                        ? 'text-amber-400'
                        : 'text-red-400'
                  }`}
                >
                  {p.dmoStatus === 'clean'
                    ? '✓ clean record'
                    : p.dmoStatus === 'warn'
                      ? '⚠ warning'
                      : '🚨 flagged'}
                </div>
              )}
            </div>
            <span className="font-medium">L{p.dmo}</span>
          </div>
        </div>
      </div>
      {(p.streak || p.badgesEarned !== undefined) && (
        <div className="flex items-center gap-3 text-xs text-white/60 mb-3">
          {p.streak !== undefined && p.streak > 0 && (
            <span>🔥 {p.streak}-day streak</span>
          )}
          {p.badgesEarned !== undefined && (
            <span>🏆 {p.badgesEarned}/{p.badgesTotal ?? 10} badges</span>
          )}
        </div>
      )}
      <button
        onClick={p.onImprove}
        className="w-full py-2 rounded-md bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-sm font-medium border border-purple-500/40"
      >
        🤖 How to grow my STL?
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// EXPORT INDEX
// ═════════════════════════════════════════════════════════════════════════════

export const StlCardsLibrary = {
  StlBadge,
  StlTrustBreakdown,
  StlRefillPill,
  ProductCard,
  ServiceProviderCard,
  CourseCard,
  JobCard,
  AIToolCard,
  FranchiseCard,
  UserProfileCard,
};
