'use client';

import { HelpCircle, Mail, ExternalLink } from 'lucide-react';
import { PageHeader, SectionCard } from '@/components/dashboard/ui-kit';

const FAQS = [
  { q: 'How do I get my profile verified?', a: 'Create a profile, fill in your details, then click "Submit for SQ". PSS will review your profile and assign an SQ level within 24–48 hours.' },
  { q: 'Can I have multiple profiles?', a: 'Yes. You can have one profile per role type — Worker, Employer, Freelancer, Trainer, and Recruiter.' },
  { q: 'What does "Resubmit Required" mean?', a: 'PSS reviewed your profile but needs additional information or corrections. Update your profile details and resubmit.' },
  { q: 'What is an SQ Level?', a: 'SQ (Service Quality) Levels are assigned by PSS after verification. Higher levels indicate greater trust and unlock more features across EHB platforms.' },
  { q: 'How do I delete my account?', a: 'Account deletion is managed through EHB Main. You can delete individual profiles from the profile detail page while they are in Draft or Rejected status.' },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Support" subtitle="Frequently asked questions and contact info." />

      <SectionCard title="Frequently Asked Questions" icon={HelpCircle} bodyClassName="">
        <div className="divide-y divide-gray-50 dark:divide-gray-800">
          {FAQS.map((faq, i) => (
            <div key={i} className="px-5 py-4">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{faq.q}</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Contact" icon={Mail}>
        <p className="text-sm text-gray-600 dark:text-gray-300">For issues not covered here, reach out to EHB support.</p>
        <a href="mailto:support@ehb.com" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:underline dark:text-teal-400">
          support@ehb.com <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </SectionCard>
    </div>
  );
}
