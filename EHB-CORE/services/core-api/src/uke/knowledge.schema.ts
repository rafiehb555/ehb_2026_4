import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { SourceClass, KnowledgeKind, Lifecycle } from '@ehb/contracts';

/**
 * KnowledgeUnit (Mongo per Vol 6 §3) — Vol 3 §3.12. Canon is human-authored;
 * UKE indexes + serves. `embeddingRef` points at the vector store (RAG) wired later.
 */
@Schema({ collection: 'knowledge_units' })
export class KnowledgeUnit {
  @Prop({ required: true, index: true })
  sourceClass!: SourceClass;

  @Prop({ required: true, index: true })
  kind!: KnowledgeKind;

  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  content!: string;

  @Prop({ default: 60 })
  trustFloor!: number;

  @Prop({ default: 'draft', index: true })
  lifecycle!: Lifecycle;

  @Prop()
  embeddingRef?: string;

  @Prop({ type: [String], default: [] })
  graphLinks!: string[];

  @Prop({ required: true })
  authoredBy!: string;

  @Prop()
  approvedBy?: string;

  @Prop({ default: false })
  hallucinationClear!: boolean;

  @Prop({ default: () => new Date() })
  updatedAt!: Date;
}

export type KnowledgeUnitDocument = HydratedDocument<KnowledgeUnit>;
export const KnowledgeUnitSchema = SchemaFactory.createForClass(KnowledgeUnit);
