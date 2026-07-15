/**
 * /industries/ai
 *
 * EHB Dev AI ka dedicated landing page already exists at /dev-ai.
 * Yahan se redirect kar dete hain taa-keh URL kaam kare aur
 * single source of truth maintain ho.
 *
 * Spec: ehb-info/10-ai-system/PRODUCTION-BLUEPRINT.md
 */
import { redirect } from 'next/navigation';

export default function IndustriesAiRedirect() {
  redirect('/dev-ai');
}
