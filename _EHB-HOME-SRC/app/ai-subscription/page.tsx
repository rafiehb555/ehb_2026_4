/**
 * EHB AI Subscription page (`/ai-subscription`)
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md
 *
 * Displays the 11 AI plans (L0-L10) with pricing.
 * AUTO-SAVE: Any change here MUST update AI-LEVEL-SYSTEM.md.
 */
import { AiPlanPicker } from '@/components/ai';

export const metadata = {
  title: 'AI Subscription · EHB',
  description: 'Choose your AI power level — L0 Free to L10 God Mode. STL is your trust score; AI Level is your power.',
};

export default function AiSubscriptionPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#0C0E1A' }}>
      <AiPlanPicker />
    </main>
  );
}
