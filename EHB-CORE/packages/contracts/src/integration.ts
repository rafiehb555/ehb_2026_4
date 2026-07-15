/** Integration Bus contracts — Vol 5 §4. The only path to third parties. */

/** External capability domains (owner engine in comments). */
export type IntegrationDomain =
  | 'payments' // USE
  | 'messaging' // UNE
  | 'kyc' // PSS -> UIDE
  | 'regulators' // CRB / UGE
  | 'ai_models' // AI Ocean
  | 'chain' // UGE / UIDE (anchoring)
  | 'maps'; // products

/** A product/engine raises an intent; an adapter fulfils it. Provider-agnostic. */
export interface Intent<T = unknown> {
  domain: IntegrationDomain;
  capability: string; // e.g. 'send', 'anchor', 'verify', 'charge'
  payload: T;
  idempotencyKey?: string;
}

export interface IntegrationResult<R = unknown> {
  ok: boolean;
  provider: string;
  data?: R;
  error?: { code: string; message: string };
}
