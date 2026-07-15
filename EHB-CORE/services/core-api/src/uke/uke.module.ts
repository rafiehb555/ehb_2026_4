import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { KnowledgeUnit, KnowledgeUnitSchema } from './knowledge.schema';
import { UkeService } from './uke.service';
import { UkeController } from './uke.controller';

/** E7 — UKE module. Mongo document store + vector-ref (Vol 6 §3) + EventBus (global). */
@Module({
  imports: [MongooseModule.forFeature([{ name: KnowledgeUnit.name, schema: KnowledgeUnitSchema }])],
  controllers: [UkeController],
  providers: [UkeService],
  exports: [UkeService],
})
export class UkeModule {}
