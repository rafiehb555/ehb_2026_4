import { ContentPage, Section } from '@/components/marketing/content-page';

export const metadata = { title: 'Returns & Refunds · GoSellr' };

export default function ReturnsPage() {
  return (
    <ContentPage
      title="Returns & Refunds"
      lead="Not happy with an order? Here's how returns and refunds work on GoSellr. (Placeholder policy — final terms to follow.)"
    >
      <Section heading="Return window">
        <p>
          Most items can be returned within 7 days of delivery, provided they are unused and in
          their original packaging.
        </p>
      </Section>
      <Section heading="How to start a return">
        <p>
          Go to <strong>My Orders</strong>, open the order, and select <strong>Request Return</strong>.
          Tell us what went wrong and our team will guide you through the next steps.
        </p>
      </Section>
      <Section heading="Refunds">
        <p>
          Once your return is received and inspected, your refund is processed back to your original
          payment method, typically within 5–7 business days.
        </p>
      </Section>
      <Section heading="Non-returnable items">
        <p>
          Perishable goods, personal-care items and custom orders may not be eligible for return.
          Check the product page for details.
        </p>
      </Section>
    </ContentPage>
  );
}
