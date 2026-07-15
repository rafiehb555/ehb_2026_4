import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { PassportSections } from '@ehb/contracts';

/**
 * Passport document (Mongo per Vol 6 §3) — Vol 3 §3.5. Employee-owned, lifelong,
 * portable, never deleted. `sections` holds the 25 named record arrays.
 */
@Schema({ collection: 'passports' })
export class Passport {
  @Prop({ required: true, unique: true, index: true })
  ownerId!: string;

  @Prop()
  serial?: string;

  @Prop({ type: Object, default: {} })
  sections!: PassportSections;

  @Prop({ default: () => new Date() })
  updatedAt!: Date;
}

export type PassportDocument = HydratedDocument<Passport>;
export const PassportSchema = SchemaFactory.createForClass(Passport);
