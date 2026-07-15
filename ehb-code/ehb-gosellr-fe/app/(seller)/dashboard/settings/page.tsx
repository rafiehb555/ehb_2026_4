'use client';

import { useState, useEffect } from 'react';
import { useGetStoreProfileQuery, useUpdateStoreProfileMutation } from '@/lib/store/api/store.api';
import { ShieldCheck, Clock, FileText, CheckCircle2, AlertCircle, Save, RotateCcw, Loader2 } from 'lucide-react';
import { PageHeader, SectionCard, SoftBadge, IconTile, type Tone } from '@/components/seller/page-kit';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';

const BUSINESS_TYPES = ['Retail', 'Wholesale', 'Manufacturing', 'Service', 'Other'];
const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Food', 'Health', 'Other'];

const INPUT =
  'w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30';
const LABEL = 'mb-1.5 block text-sm font-medium text-foreground';

export default function SellerSettingsPage() {
  const { data: profile, isLoading, isError, error: profileErr, refetch } = useGetStoreProfileQuery();
  const [updateProfile, { isLoading: isSaving }] = useUpdateStoreProfileMutation();

  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountTitle, setAccountTitle] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [iban, setIban] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile) return;
    setBusinessName(profile.business_name ?? '');
    setBusinessType(profile.business_type ?? '');
    setBusinessCategory(profile.business_category ?? '');
    setStoreDescription(profile.store_description ?? '');
    setBankName(profile.bank_info?.bank_name ?? '');
    setAccountTitle(profile.bank_info?.account_title ?? '');
    setAccountNumber(profile.bank_info?.account_number ?? '');
    setIban(profile.bank_info?.iban ?? '');
  }, [profile]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await updateProfile({
        business_name: businessName,
        business_type: businessType,
        business_category: businessCategory,
        store_description: storeDescription,
        ...(bankName ? {
          bank_info: { bank_name: bankName, account_title: accountTitle, account_number: accountNumber, iban },
        } : {}),
      }).unwrap();
      setSuccess('Store profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: unknown) {
      const msg = (err as { data?: { message?: string } }).data?.message;
      setError(msg ?? 'Failed to update profile');
    }
  }

  function resetForm() {
    if (!profile) return;
    setBusinessName(profile.business_name ?? '');
    setBusinessType(profile.business_type ?? '');
    setBusinessCategory(profile.business_category ?? '');
    setStoreDescription(profile.store_description ?? '');
    setBankName(profile.bank_info?.bank_name ?? '');
    setAccountTitle(profile.bank_info?.account_title ?? '');
    setAccountNumber(profile.bank_info?.account_number ?? '');
    setIban(profile.bank_info?.iban ?? '');
    setError(''); setSuccess('');
  }

  if (isLoading) return (
    <div className="flex items-center justify-center py-16 text-muted-foreground">
      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading…
    </div>
  );

  const sqTone: Tone = profile?.sq_status === 'approved' ? 'success' : profile?.sq_status === 'pending' ? 'warning' : 'neutral';
  const SqIcon = profile?.sq_status === 'approved' ? ShieldCheck : profile?.sq_status === 'pending' ? Clock : FileText;

  if (isError && !profile) return (
    <ErrorState title="Couldn’t load your settings" message={getErrorMessage(profileErr)} onRetry={refetch} />
  );

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Store Settings" subtitle="Update your store information and payout bank details." />

      {profile && (
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
          <IconTile icon={SqIcon} tone={sqTone} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              SQ Status <SoftBadge tone={sqTone} dot>{profile.sq_badge_label ?? profile.sq_status}</SoftBadge>
            </div>
            {profile.sq_level && <p className="text-xs text-muted-foreground">Trust Level {profile.sq_level}</p>}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <SectionCard title="Store Information">
          <div className="space-y-4">
            <div>
              <label className={LABEL}>Store / Business name <span className="text-destructive">*</span></label>
              <input required value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Sara's Online Store" className={INPUT} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL}>Business type <span className="text-destructive">*</span></label>
                <select required value={businessType} onChange={(e) => setBusinessType(e.target.value)} className={INPUT}>
                  <option value="">Select…</option>
                  {BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className={LABEL}>Category <span className="text-destructive">*</span></label>
                <select required value={businessCategory} onChange={(e) => setBusinessCategory(e.target.value)} className={INPUT}>
                  <option value="">Select…</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL}>Store description</label>
              <textarea rows={3} value={storeDescription} onChange={(e) => setStoreDescription(e.target.value)}
                placeholder="Tell buyers about your store, what you sell, and why they should trust you…"
                className={`${INPUT} resize-none`} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Bank Details" subtitle="Used for payouts. Kept secure and never shared publicly.">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL}>Bank name</label>
                <input value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="HBL, MCB, Meezan…" className={INPUT} />
              </div>
              <div>
                <label className={LABEL}>Account title</label>
                <input value={accountTitle} onChange={(e) => setAccountTitle(e.target.value)} placeholder="As on CNIC / bank statement" className={INPUT} />
              </div>
            </div>
            <div>
              <label className={LABEL}>Account number</label>
              <input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} placeholder="00427901298630" className={INPUT} />
            </div>
            <div>
              <label className={LABEL}>IBAN</label>
              <input value={iban} onChange={(e) => setIban(e.target.value)} placeholder="PK36HABB0000427901298630" className={`${INPUT} font-mono`} />
            </div>
          </div>
        </SectionCard>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm text-success-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {success}
          </div>
        )}

        <div className="flex gap-3">
          <button type="submit" disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-full bg-primary-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800 disabled:opacity-50">
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {isSaving ? 'Saving…' : 'Save changes'}
          </button>
          <button type="button" onClick={resetForm}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-surface-alt hover:text-foreground">
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>
      </form>
    </div>
  );
}
