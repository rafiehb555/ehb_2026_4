import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Passport, PassportSchema } from './passport.schema';
import { UppeService } from './uppe.service';
import { UppeController } from './uppe.controller';

/** E4 — UPPE module. Mongo document store (Vol 6 §3) + EventBus (global). */
@Module({
  imports: [MongooseModule.forFeature([{ name: Passport.name, schema: PassportSchema }])],
  controllers: [UppeController],
  providers: [UppeService],
  exports: [UppeService],
})
export class UppeModule {}
