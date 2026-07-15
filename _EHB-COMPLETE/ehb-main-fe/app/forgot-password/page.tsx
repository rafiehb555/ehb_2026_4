'use client';

import { useState, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { authTheme, accentTheme } from '@/lib/auth-theme';
import { Loader2, ArrowLeft, MailCheck } from 'lucide-react';

const schema = z.object({
  email: z.string().email('Invalid email address'),
});

type FormValues = z.infer<typeof schema>;

const platformLabels: Record<string, string> = {
  gosellr: 'GoSellr',
  ols: 'OLS — Legal Marketplace',
  hps: 'HPS — Healthcare',
  jps: 'JPS — Workforce',
  wms: 'WMS — Hospital Management',
  obs: 'OBS — Book Retail',
  franchises: 'EHB Franchises',
};

function ForgotPasswordForm() {
  const searchParams = useSearchParams();
  const redirectPlatform = searchParams.get('redirect') ?? undefined;

  // Same theme handover as the login/register pages: the redirecting platform
  // passes `?theme=light` (light app) and `?redirect=<platform>` (brand accent),
  // so this screen matches wherever the user came from. No params → EHB dark.
  const isLight = searchParams.get('theme') === 'light';
  const themeQuery = isLight ? '&theme=light' : '';
  const t = authTheme(isLight, redirectPlatform);
  const a = accentTheme(redirectPlatform, isLight);
  const platformLabel = redirectPlatform ? (platformLabels[redirectPlatform] ?? redirectPlatform) : null;

  const [sent, setSent] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    if (isSubmitting || submitted) return;
    setSubmitted(true);
    // TODO(backend): call the reset endpoint once it exists, e.g.
    //   await ehbApi.forgotPassword({ email: data.email }, redirectPlatform);
    // Until then we show the standard non-revealing confirmation so the flow is
    // complete and ready to wire up. (No email is actually sent yet.)
    setSentTo(data.email);
    setSent(true);
    setSubmitted(false);
  };

  const loginHref = redirectPlatform
    ? `/login?redirect=${redirectPlatform}${themeQuery}`
    : `/login${isLight ? '?theme=light' : ''}`;

  return (
    <div className="min-h-screen flex" style={{ background: t.page }}>

      {/* ── LEFT: Form Panel ── */}
      <div className="flex flex-col justify-center w-full lg:w-1/2 px-8 sm:px-16 xl:px-24 py-12">
        <div className="max-w-sm w-full mx-auto space-y-7">

          {/* Logo mark */}
          <div className="flex items-center gap-2.5 mb-2">
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: a.gradient, color: '#fff' }}
            >
              E
            </div>
            <span className="font-bold" style={{ fontSize: 16, color: t.textPrimary }}>EHB Portal</span>
          </div>

          {!sent ? (
            <>
              {/* Heading */}
              <div className="space-y-2">
                <h1 className="font-bold tracking-tight" style={{ fontSize: 30, color: t.textPrimary }}>
                  Forgot password?
                </h1>
                <p className="leading-relaxed" style={{ fontSize: 13, color: t.textSecondary }}>
                  Enter the email linked to your account and we&apos;ll send you a link to reset your{' '}
                  <span style={{ color: t.textSpan, fontWeight: 600 }}>EHB Portal</span> password.
                </p>
              </div>

              {/* Redirected banner */}
              {platformLabel && (
                <div
                  className="rounded-xl px-4 py-2.5 text-sm"
                  style={{ background: a.pillBg, border: `1px solid ${a.ringSoft}`, color: a.text }}
                >
                  Redirected from <span className="font-semibold">{platformLabel}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <input
                    id="email"
                    type="email"
                    placeholder="Email address"
                    {...register('email')}
                    className="w-full outline-none transition"
                    style={{
                      background: t.surface,
                      border: `1px solid ${t.surfaceBorder}`,
                      borderRadius: 12,
                      padding: '12px 16px',
                      fontSize: 13,
                      color: t.textPrimary,
                    }}
                    onFocus={e => { e.currentTarget.style.border = `1px solid ${a.ring}`; }}
                    onBlur={e => { e.currentTarget.style.border = `1px solid ${t.surfaceBorder}`; }}
                  />
                  {errors.email && (
                    <p className="mt-1 ml-1 text-xs" style={{ color: '#EF4444' }}>{errors.email.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="w-full font-semibold flex items-center justify-center gap-2 transition"
                  style={{
                    borderRadius: 12,
                    padding: '13px 0',
                    fontSize: 14,
                    background: a.button,
                    color: a.buttonText,
                    opacity: (isSubmitting || submitted) ? 0.55 : 1,
                    cursor: (isSubmitting || submitted) ? 'not-allowed' : 'pointer',
                    border: 'none',
                    letterSpacing: '0.02em',
                  }}
                >
                  {(isSubmitting || submitted) && <Loader2 className="h-4 w-4 animate-spin" />}
                  {(isSubmitting || submitted) ? 'Sending…' : 'Send reset link'}
                </button>
              </form>

              {/* Back to login */}
              <Link
                href={loginHref}
                className="flex items-center justify-center gap-1.5 text-sm font-semibold transition"
                style={{ color: a.text }}
              >
                <ArrowLeft className="h-4 w-4" /> Back to login
              </Link>
            </>
          ) : (
            /* ── Confirmation state ── */
            <div className="space-y-6">
              <div
                className="h-14 w-14 rounded-2xl flex items-center justify-center"
                style={{ background: a.pillBg, border: `1px solid ${a.ringSoft}` }}
              >
                <MailCheck className="h-7 w-7" style={{ color: a.solid }} />
              </div>
              <div className="space-y-2">
                <h1 className="font-bold tracking-tight" style={{ fontSize: 28, color: t.textPrimary }}>
                  Check your email
                </h1>
                <p className="leading-relaxed" style={{ fontSize: 13, color: t.textSecondary }}>
                  If an account exists for{' '}
                  <span style={{ color: t.textSpan, fontWeight: 600 }}>{sentTo}</span>, we&apos;ve sent a
                  password reset link. It may take a minute to arrive — remember to check your spam folder.
                </p>
              </div>

              <Link
                href={loginHref}
                className="w-full font-semibold flex items-center justify-center gap-2 transition"
                style={{
                  borderRadius: 12,
                  padding: '13px 0',
                  fontSize: 14,
                  background: a.button,
                  color: a.buttonText,
                  border: 'none',
                  letterSpacing: '0.02em',
                }}
              >
                Back to login
              </Link>

              <button
                type="button"
                onClick={() => setSent(false)}
                className="w-full text-center text-sm transition"
                style={{ color: t.textSecondary, background: 'transparent', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = a.text; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = t.textSecondary; }}
              >
                Use a different email
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── RIGHT: Branded Panel ── */}
      <div
        className="hidden lg:flex items-center justify-center w-1/2 m-4 rounded-3xl relative overflow-hidden"
        style={{
          background: a.rightPanel,
          border: `1px solid ${a.rightPanelBorder}`,
        }}
      >
        {/* Glow blobs */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 320, height: 320, top: -60, right: -60, background: `radial-gradient(circle, ${a.glow1} 0%, transparent 70%)` }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 220, height: 220, bottom: -40, left: -40, background: `radial-gradient(circle, ${a.glow2} 0%, transparent 70%)` }}
        />

        {/* Content */}
        <div className="relative flex flex-col items-center text-center px-10 gap-6">
          <div
            className="h-20 w-20 rounded-2xl flex items-center justify-center font-bold text-3xl"
            style={{ background: a.gradient, color: '#fff' }}
          >
            E
          </div>
          <div>
            <p className="font-bold" style={{ fontSize: 24, color: t.textPrimary }}>Reset your password</p>
            <p className="mt-2 leading-relaxed" style={{ fontSize: 13, color: t.textSecondary, maxWidth: 280 }}>
              Recover access to your unified EHB identity — one account across GoSellr, OLS, HPS, and more.
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-col gap-2 w-full mt-2">
            {['Secure reset link by email', 'Works across all EHB platforms', 'Your data stays protected'].map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
                style={{ background: a.pillBg, border: `1px solid ${a.ringSoft}` }}
              >
                <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: a.solid }} />
                <span style={{ fontSize: 12, color: t.textSpan }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <ForgotPasswordForm />
    </Suspense>
  );
}
