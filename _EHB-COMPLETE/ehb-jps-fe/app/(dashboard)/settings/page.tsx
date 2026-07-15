'use client';

import { useAppSelector } from '@/lib/store/hooks';
import { User, Info } from 'lucide-react';
import { PageHeader, SectionCard } from '@/components/dashboard/ui-kit';

export default function SettingsPage() {
  const user = useAppSelector((s) => s.auth.user);
  const initials = user?.full_name
    ? user.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Settings" subtitle="Your account information on JPS." />

      <SectionCard title="Account" icon={User} bodyClassName="">
        <div className="flex items-center gap-4 px-5 py-5">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-100 text-lg font-semibold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
            {initials}
          </span>
          <div>
            <p className="font-bold text-gray-900 dark:text-gray-100">{user?.full_name ?? '—'}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email ?? '—'}</p>
          </div>
        </div>
        <dl className="space-y-4 border-t border-gray-50 px-5 py-5 dark:border-gray-800">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="text-sm text-gray-500 dark:text-gray-400 sm:w-40 sm:shrink-0">JPS User ID</dt>
            <dd className="min-w-0 break-all font-mono text-sm text-gray-800 dark:text-gray-100">{user?.id ?? '—'}</dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="text-sm text-gray-500 dark:text-gray-400 sm:w-40 sm:shrink-0">EHB User ID</dt>
            <dd className="min-w-0 break-all font-mono text-sm text-gray-800 dark:text-gray-100">{user?.ehb_user_id ?? '—'}</dd>
          </div>
        </dl>
      </SectionCard>

      <SectionCard title="About JPS" icon={Info}>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          JPS (Job Providing Service) is an EHB platform that connects workers, employers,
          freelancers, trainers, and recruiters. All profiles go through PSS (Platform Support
          Service) SQ verification to ensure quality and trust across the EHB ecosystem.
        </p>
        <div className="mt-3 flex gap-3 text-xs text-gray-400 dark:text-gray-500">
          <span>Backend: port 3006</span><span>·</span><span>Frontend: port 4006</span>
        </div>
      </SectionCard>
    </div>
  );
}
