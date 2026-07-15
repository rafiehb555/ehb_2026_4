import { ContentPage, Section } from '@/components/marketing/content-page';

export const metadata = { title: 'Privacy Policy · GoSellr' };

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy Policy"
      updated="June 2026"
      lead="How GoSellr and EHB Technologies collect, use and protect your information. (Placeholder content — final policy to follow.)"
    >
      <Section heading="Information we collect">
        <p>
          We collect the information you provide when you create an EHB account, place an order, or
          contact support — such as your name, contact details and delivery address.
        </p>
      </Section>
      <Section heading="How we use your information">
        <p>
          To process orders, deliver products, verify identity through the SQ system, and improve
          your experience on the platform.
        </p>
      </Section>
      <Section heading="Sharing">
        <p>
          We share only the information necessary to fulfil your order (e.g. delivery details with
          the assigned rider) and never sell your personal data.
        </p>
      </Section>
      <Section heading="Your rights">
        <p>
          You can access, update or request deletion of your personal data by contacting
          support@gosellr.app.
        </p>
      </Section>
    </ContentPage>
  );
}
