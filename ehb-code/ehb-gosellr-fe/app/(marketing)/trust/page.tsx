import { ContentPage, Section } from '@/components/marketing/content-page';

export const metadata = { title: 'Trust & Safety · GoSellr' };

export default function TrustPage() {
  return (
    <ContentPage
      title="Trust & Safety"
      lead="Every seller verified. Every product qualified. Here's how GoSellr keeps the marketplace safe."
    >
      <Section heading="SQ-verified sellers">
        <p>
          Sellers must pass Seller Qualification (SQ) checks — identity, business and quality
          verification through EHB&apos;s PSS system — before they can list products. Each seller
          carries an SQ level badge so buyers know exactly who they&apos;re dealing with.
        </p>
      </Section>
      <Section heading="Qualified products">
        <p>
          Listings are reviewed and badged (Verified / Pending / Unverified) so you can shop with
          confidence. Verified products have passed quality and authenticity checks.
        </p>
      </Section>
      <Section heading="Buyer protection">
        <p>
          Secure checkout, order tracking and a clear returns process protect every purchase. If
          something goes wrong, our support team is here to help resolve it.
        </p>
      </Section>
      <Section heading="Report a concern">
        <p>
          Spotted something suspicious? Contact us at support@gosellr.app and our Trust &amp; Safety
          team will investigate.
        </p>
      </Section>
    </ContentPage>
  );
}
