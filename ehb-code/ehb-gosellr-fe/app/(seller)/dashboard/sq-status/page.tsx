'use client';

import { useState } from 'react';
import { useGetStoreProfileQuery, useSubmitStoreToPssMutation } from '@/lib/store/api/store.api';
import { getSqStatusConfig } from '@/lib/utils';
import type { SqStatus } from '@/lib/store/api/products.api';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';
import {
  Shield, CheckCircle, Clock, XCircle, AlertCircle, Send, Loader2,
} from 'lucide-react';
import { PageHeader, SectionCard, SoftBadge, type Tone } from '@/components/seller/page-kit';

const STEPS = [
  { status: 'not_submitted', label: 'Not submitted', icon: AlertCircle },
  { status: 'pending', label: 'Under review', icon: Clock },
  { status: 'pending_franchise', label: 'Franchise review', icon: Clock },
  { status: 'pending_edr', label: 'EDR verification', icon: Clock },
  { status: 'approved', label: 'Approved', icon: CheckCircle },
];

const CAN_SUBMIT_STATUSES = ['not_submitted', 'rejected'];

export default function SellerSqStatusPage() {
  const { data: profile, isLoading, isError, error, refetch } = useGetStoreProfileQuery();
  const [submitToPss, { isLoading: isSubmitting }] = useSubmitStoreToPssMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading…</p>;
  if (isError && !profile) return <ErrorState title="Couldn’t load your trust status" message={getErrorMessage(error)} onRetry={refetch} />;
  if (!profile) return <p className="text-muted-foreground text-sm">No seller profile found</p>;

  const sqConfig = getSqStatusConfig(profile.sq_status as SqStatus);
  const isApproved = profile.sq_status === 'approved';
  const isRejected = profile.sq_status === 'rejected';
  const canSubmit = CAN_SUBMIT_STATUSES.includes(profile.sq_status);
  const badgeTone: Tone = isApproved ? 'success' : isRejected ? 'danger' : 'warning';

  async function handleSubmit() {
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      await submitToPss().unwrap();
      setSubmitSuccess(true);
    } catch (err: unknown) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ??
        'Failed to submit verification request. Please try again.';
      setSubmitError(message);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Trust Score (SQ)" subtitle="Your PSS verification status, level and progress." />

      {/* Main badge */}
      <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-6 shadow-card">
        <span
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${
            isApproved ? 'bg-success-50 text-success-600' : isRejected ? 'bg-red-50 text-red-600' : 'bg-warning-50 text-warning-500'
          }`}
        >
          <Shield className="h-8 w-8" />
        </span>
        <div>
          <SoftBadge tone={badgeTone} dot>{sqConfig.label}</SoftBadge>
          {profile.sq_level !== null && (
            <p className="mt-1.5 text-3xl font-extrabold tracking-tight text-foreground">Level {profile.sq_level}</p>
          )}
          {profile.sq_badge_label && (
            <p className="text-sm text-muted-foreground">{profile.sq_badge_label}</p>
          )}
        </div>
      </div>

      {/* Submit / resubmit */}
      {canSubmit && (
        <div className="space-y-3 rounded-3xl border border-dashed border-accent/40 bg-accent-50/40 p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent">
              <Send className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-bold text-foreground">
                {isRejected ? 'Resubmit for PSS Verification' : 'Submit for PSS Verification'}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {isRejected
                  ? 'Your previous submission was rejected. Review the reason, then resubmit when ready.'
                  : 'Your store has not been submitted yet. Send a request to PSS to start the SQ review.'}
              </p>
            </div>
          </div>

          {isRejected && profile.sq_rejection_reason && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <span className="font-semibold">Rejection reason: </span>{profile.sq_rejection_reason}
            </div>
          )}
          {submitSuccess && (
            <div className="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm text-success-700">
              <CheckCircle className="h-4 w-4 shrink-0" />
              Verification request sent. Your status is now <strong>Under review</strong>.
            </div>
          )}
          {submitError && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <XCircle className="h-4 w-4 shrink-0" />{submitError}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={isSubmitting || submitSuccess}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>)
              : (<><Send className="h-4 w-4" /> {isRejected ? 'Resubmit Verification Request' : 'Send Verification Request'}</>)}
          </button>
        </div>
      )}

      {/* Progress timeline */}
      <SectionCard title="Verification progress">
        <div className="space-y-3">
          {STEPS.map(({ status, label, icon: Icon }, i) => {
            const currentIdx = STEPS.findIndex((s) => s.status === profile.sq_status);
            const isDone = i < currentIdx || isApproved;
            const isCurrent = i === currentIdx;
            return (
              <div key={status} className="flex items-center gap-3">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                  isDone ? 'bg-success-50 text-success-600' : isCurrent ? 'bg-accent-50 text-accent' : 'bg-surface-alt text-muted-foreground'
                }`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className={`text-sm ${isCurrent ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>{label}</span>
                {isCurrent && <SoftBadge tone="accent">Current</SoftBadge>}
              </div>
            );
          })}
          {isRejected && (
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600"><XCircle className="h-4 w-4" /></span>
              <div>
                <span className="text-sm font-semibold text-red-600">Rejected</span>
                {profile.sq_rejection_reason && <p className="text-xs text-muted-foreground">{profile.sq_rejection_reason}</p>}
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      <p className="text-xs text-muted-foreground">
        Your trust score is managed by PSS (Platform Security System). Contact support if you have questions.
      </p>
    </div>
  );
}
