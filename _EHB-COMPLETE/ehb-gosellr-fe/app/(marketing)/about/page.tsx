import { ContentPage, Section } from '@/components/marketing/content-page';

export const metadata = { title: 'About EHB · GoSellr' };

export default function AboutPage() {
  return (
    <ContentPage
      title="About EHB"
      lead="GoSellr is the e-commerce marketplace of EHB Technologies — built on the Seller Qualification (SQ) trust infrastructure that powers every EHB platform."
    >
      <Section heading="Who we are">
        <p>
          EHB Technologies (Education · Health · Business) is a multi-platform ecosystem that
          brings verified services to millions of users across Pakistan. GoSellr is the
          marketplace pillar — where every seller is SQ-verified and every product is qualified
          before it reaches a buyer.
        </p>
      </Section>
      <Section heading="The SQ trust layer">
        <p>
          Sellers and riders complete identity and quality verification through EHB&apos;s PSS
          (Personal Security Score) system before they can transact. This is what makes GoSellr
          different from an ordinary marketplace — trust is built in, not bolted on.
        </p>
      </Section>
      <Section heading="Our mission">
        <p>
          To make online commerce safe, transparent and accessible for everyone — connecting
          qualified sellers with buyers they can trust.
        </p>
      </Section>
    </ContentPage>
  );
}
