import { ContentPage, Section } from '@/components/marketing/content-page';

export const metadata = { title: 'Terms & Conditions · GoSellr' };

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms & Conditions"
      updated="June 2026"
      lead="Please read these terms carefully before using GoSellr. (Placeholder content — final legal copy to follow.)"
    >
      <Section heading="1. Acceptance of terms">
        <p>
          By accessing or using GoSellr you agree to be bound by these Terms &amp; Conditions and
          all applicable EHB platform policies.
        </p>
      </Section>
      <Section heading="2. Accounts">
        <p>
          You are responsible for maintaining the confidentiality of your account and for all
          activity that occurs under it. Accounts are managed through your EHB identity.
        </p>
      </Section>
      <Section heading="3. Orders & payments">
        <p>
          All orders are subject to seller acceptance and product availability. Prices are shown in
          PKR and may change without notice.
        </p>
      </Section>
      <Section heading="4. Prohibited use">
        <p>
          You may not use GoSellr for any unlawful purpose, to sell prohibited items, or to
          circumvent the SQ verification process.
        </p>
      </Section>
      <Section heading="5. Limitation of liability">
        <p>
          GoSellr and EHB Technologies provide the platform on an &quot;as is&quot; basis and are not
          liable for indirect or consequential damages to the extent permitted by law.
        </p>
      </Section>
    </ContentPage>
  );
}
