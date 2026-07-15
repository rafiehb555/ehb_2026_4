/** UPRE — reputation contracts. Vol 2 §4, Vol 3 §3.6, Vol 5 §2.3. */

export type SignalSource =
  | 'performance'
  | 'rating'
  | 'learning'
  | 'research'
  | 'innovation'
  | 'collaboration'
  | 'work_quality';

export type ReputationBand =
  | 'Beginner'
  | 'Developing'
  | 'Professional'
  | 'Advanced'
  | 'Expert'
  | 'Elite';

export interface RecordSignalInput {
  source: SignalSource;
  value: number; // -1..1
  weight?: number; // default from source
  refId?: string;
}

/** Public view = summary only (Vol 2 §4). */
export interface ReputationSummary {
  ownerId: string;
  score: number; // 0..100
  band: ReputationBand;
  updatedAt: string;
}
