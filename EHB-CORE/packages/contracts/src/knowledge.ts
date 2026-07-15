/** UKE — knowledge contracts. Vol 2 §12, Vol 3 §3.12, Vol 5 §2.8. */

export type SourceClass =
  | 'ministry'
  | 'ehb_curated'
  | 'institution'
  | 'ai_generated'
  | 'research'
  | 'external';

export type KnowledgeKind =
  | 'canon'
  | 'policy'
  | 'doc'
  | 'lesson'
  | 'explainer'
  | 'example'
  | 'exercise';

export type Lifecycle = 'draft' | 'review' | 'official' | 'deprecated' | 'quarantined';

export interface IndexKnowledgeInput {
  sourceClass: SourceClass;
  kind: KnowledgeKind;
  title: string;
  content: string;
  authoredBy: string; // human author (UIDE id)
  trustFloor?: number;
  hallucinationClear?: boolean; // required for ai_generated to publish
  graphLinks?: string[];
}

export interface KnowledgeUnitRecord {
  id: string;
  sourceClass: SourceClass;
  kind: KnowledgeKind;
  title: string;
  content: string;
  trustFloor: number;
  lifecycle: Lifecycle;
  authoredBy: string;
  approvedBy?: string;
  updatedAt: string;
}

export interface RetrieveChunk {
  id: string;
  title: string;
  snippet: string;
  trustFloor: number;
}
