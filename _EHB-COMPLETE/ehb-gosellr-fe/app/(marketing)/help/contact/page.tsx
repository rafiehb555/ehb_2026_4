import { ContentPage, Section } from '@/components/marketing/content-page';
import { Mail, Phone, Clock } from 'lucide-react';

export const metadata = { title: 'Contact Us · GoSellr' };

export default function ContactPage() {
  return (
    <ContentPage
      title="Contact Us"
      lead="We're here to help. Reach the GoSellr support team through any of the channels below."
    >
      <Section heading="Get in touch">
        <div className="space-y-3">
          <a
            href="mailto:support@gosellr.app"
            className="flex items-center gap-2.5 text-foreground hover:text-accent transition-colors"
          >
            <Mail className="w-4 h-4 text-accent" />
            support@gosellr.app
          </a>
          <a
            href="tel:08004673557"
            className="flex items-center gap-2.5 text-foreground hover:text-accent transition-colors"
          >
            <Phone className="w-4 h-4 text-accent" />
            0800-GO-SELLR
          </a>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-accent" />
            Mon–Sat, 9:00 AM – 9:00 PM (PKT)
          </div>
        </div>
      </Section>
      <Section heading="Order help">
        <p>
          For questions about a specific order, open <strong>My Orders</strong>, select the order,
          and use the help options there so we can assist you faster.
        </p>
      </Section>
      <Section heading="Sell or deliver with us">
        <p>
          Interested in becoming a seller or rider? Visit the <strong>Sell on GoSellr</strong>
          {' '}section or start from the Create Account page.
        </p>
      </Section>
    </ContentPage>
  );
}
